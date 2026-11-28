<?php

declare(strict_types=1);

namespace App;

use App\Controllers\AdminController;
use App\Controllers\AuthController;
use App\Controllers\BookmarkController;
use App\Controllers\ContactController;
use App\Controllers\LeaderboardController;
use App\Controllers\NoteController;
use App\Controllers\QuizController;
use App\Controllers\ReviewController;
use App\Controllers\StaffController;
use App\Controllers\SubmissionController;
use App\Controllers\UserController;
use App\Middleware\AuthMiddleware;
use App\Middleware\CorsMiddleware;
use App\Middleware\RateLimitMiddleware;
use App\Middleware\RoleMiddleware;
use App\Services\ResponseHelper;
use Dotenv\Dotenv;
use Illuminate\Database\Capsule\Manager as Capsule;
use Slim\App as SlimApp;
use Slim\Factory\AppFactory;
use Slim\Routing\RouteCollectorProxy;

class App
{
    public static function create(): SlimApp
    {
        $rootDir = dirname(__DIR__);
        if (is_file($rootDir . '/.env')) {
            Dotenv::createImmutable($rootDir)->safeLoad();
        }

        self::bootDatabase();

        $app = AppFactory::create();
        $app->addBodyParsingMiddleware();
        $app->add(new CorsMiddleware());

        $isDebug = ($_ENV['APP_DEBUG'] ?? 'false') === 'true';
        $app->addErrorMiddleware($isDebug, true, true);

        self::registerRoutes($app);

        return $app;
    }

    private static function bootDatabase(): void
    {
        $capsule = new Capsule();
        $capsule->addConnection([
            'driver' => 'mysql',
            'host' => $_ENV['DB_HOST'] ?? '127.0.0.1',
            'port' => $_ENV['DB_PORT'] ?? '3306',
            'database' => $_ENV['DB_DATABASE'] ?? 'web_dev_academy',
            'username' => $_ENV['DB_USERNAME'] ?? 'root',
            'password' => $_ENV['DB_PASSWORD'] ?? '',
            'charset' => 'utf8mb4',
            'collation' => 'utf8mb4_unicode_ci',
            'prefix' => '',
        ]);
        $capsule->setAsGlobal();
        $capsule->bootEloquent();
    }

    private static function registerRoutes(SlimApp $app): void
    {
        $app->options('/{routes:.+}', function ($request, $response) {
            return $response;
        });

        $app->get('/api/health', function ($request, $response) {
            return ResponseHelper::json($response, [
                'ok' => true,
                'service' => 'Web Dev Academy PHP Slim API',
                'timestamp' => date('c'),
            ]);
        });

        $authMiddleware = new AuthMiddleware();
        $authRateLimit = new RateLimitMiddleware(20, 900, 'auth');

        // Auth routes
        $app->group('/api/auth', function (RouteCollectorProxy $group) use ($authMiddleware, $authRateLimit) {
            $group->post('/signup', [AuthController::class, 'signup'])->add($authRateLimit);
            $group->post('/login', [AuthController::class, 'login'])->add($authRateLimit);
            $group->post('/logout', [AuthController::class, 'logout']);
            $group->get('/me', [AuthController::class, 'me'])->add($authMiddleware);
            $group->post('/forgot-password', [AuthController::class, 'forgotPassword'])->add($authRateLimit);
            $group->post('/verify-otp', [AuthController::class, 'verifyOtp'])->add($authRateLimit);
            $group->post('/verify-reset-token', [AuthController::class, 'verifyResetToken']);
            $group->post('/reset-password', [AuthController::class, 'resetPassword'])->add($authRateLimit);
            $group->put('/change-password', [AuthController::class, 'changePassword'])->add($authMiddleware);
        });

        // User profile
        $app->group('/api/users', function (RouteCollectorProxy $group) {
            $group->get('/profile', [UserController::class, 'getProfile']);
            $group->put('/profile', [UserController::class, 'updateProfile']);
        })->add($authMiddleware);

        // Submissions
        $app->group('/api/submissions', function (RouteCollectorProxy $group) {
            $group->get('', [SubmissionController::class, 'listMine']);
            $group->get('/all', [SubmissionController::class, 'listAll']);
            $group->post('', [SubmissionController::class, 'create']);
        })->add($authMiddleware);

        // Reviews (public GET, protected POST/DELETE)
        $app->get('/api/reviews', [ReviewController::class, 'listAll']);
        $app->post('/api/reviews', [ReviewController::class, 'create'])->add($authMiddleware);
        $app->delete('/api/reviews/{id}', [ReviewController::class, 'delete'])->add($authMiddleware);

        // Quizzes
        $app->group('/api/quizzes', function (RouteCollectorProxy $group) {
            $group->get('/scores', [QuizController::class, 'listMine']);
            $group->post('/scores', [QuizController::class, 'save']);
        })->add($authMiddleware);

        // Bookmarks
        $app->group('/api/bookmarks', function (RouteCollectorProxy $group) {
            $group->get('', [BookmarkController::class, 'listMine']);
            $group->post('/toggle', [BookmarkController::class, 'toggle']);
        })->add($authMiddleware);

        // Notes
        $app->group('/api/notes', function (RouteCollectorProxy $group) {
            $group->get('', [NoteController::class, 'listMine']);
            $group->put('/{taskKey}', [NoteController::class, 'upsert']);
            $group->delete('/{taskKey}', [NoteController::class, 'delete']);
        })->add($authMiddleware);

        // Leaderboard
        $app->get('/api/leaderboard', [LeaderboardController::class, 'index'])->add($authMiddleware);

        // Contact (public)
        $app->post('/api/contact', [ContactController::class, 'send']);

        // Admin routes (admin only)
        $adminRole = new RoleMiddleware(['admin']);
        $app->group('/api/admin', function (RouteCollectorProxy $group) {
            $group->get('/stats', [AdminController::class, 'stats']);
            $group->get('/users', [AdminController::class, 'listUsers']);
            $group->post('/users', [AdminController::class, 'createUser']);
            $group->put('/users/{id}', [AdminController::class, 'updateUser']);
            $group->delete('/users/{id}', [AdminController::class, 'deleteUser']);
        })->add($adminRole)->add($authMiddleware);

        // Staff / Employee routes
        $instructorRole = new RoleMiddleware(['admin', 'instructor']);
        $moderatorRole = new RoleMiddleware(['admin', 'moderator']);

        $app->group('/api/staff', function (RouteCollectorProxy $group) use ($instructorRole, $moderatorRole) {
            $group->get('/submissions', [StaffController::class, 'listSubmissions'])->add($instructorRole);
            $group->put('/submissions/{id}/grade', [StaffController::class, 'gradeSubmission'])->add($instructorRole);
            $group->get('/contacts', [StaffController::class, 'listContacts'])->add($moderatorRole);
            $group->put('/contacts/{id}', [StaffController::class, 'updateContactStatus'])->add($moderatorRole);
            $group->delete('/reviews/{id}', [StaffController::class, 'deleteReview'])->add($moderatorRole);
        })->add($authMiddleware);
    }
}
