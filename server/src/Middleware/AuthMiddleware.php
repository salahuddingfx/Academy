<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Models\User;
use App\Services\JwtService;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface as RequestHandler;
use Slim\Psr7\Response as SlimResponse;

class AuthMiddleware implements MiddlewareInterface
{
    private JwtService $jwtService;

    public function __construct(?JwtService $jwtService = null)
    {
        $this->jwtService = $jwtService ?? new JwtService();
    }

    public function process(Request $request, RequestHandler $handler): Response
    {
        $token = $this->extractToken($request);
        if (!$token) {
            return ResponseHelper::json(new SlimResponse(), [
                'ok' => false,
                'message' => 'Authentication required.',
            ], 401);
        }

        $payload = $this->jwtService->verifyToken($token);
        if (!$payload || empty($payload['sub'])) {
            return ResponseHelper::json(new SlimResponse(), [
                'ok' => false,
                'message' => 'Invalid or expired session.',
            ], 401);
        }

        $user = User::find((int) $payload['sub']);
        if (!$user) {
            return ResponseHelper::json(new SlimResponse(), [
                'ok' => false,
                'message' => 'User account not found.',
            ], 401);
        }

        $request = $request->withAttribute('user', $user);
        return $handler->handle($request);
    }

    private function extractToken(Request $request): ?string
    {
        $cookies = $request->getCookieParams();
        if (!empty($cookies['token'])) {
            return (string) $cookies['token'];
        }

        $authHeader = $request->getHeaderLine('Authorization');
        if (str_starts_with($authHeader, 'Bearer ')) {
            return trim(substr($authHeader, 7));
        }

        return null;
    }
}
