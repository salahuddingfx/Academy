<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\ContactMessage;
use App\Models\Review;
use App\Models\Submission;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class AdminController
{
    private const VALID_ROLES = ['student', 'instructor', 'moderator', 'admin'];

    public function stats(Request $request, Response $response): Response
    {
        $totalUsers = User::count();
        $students = User::where('role', 'student')->count();
        $instructors = User::where('role', 'instructor')->count();
        $moderators = User::where('role', 'moderator')->count();
        $admins = User::where('role', 'admin')->count();
        $submissions = Submission::count();
        $avgMarks = (int) round((float) (Submission::avg('marks') ?? 0));
        $reviews = Review::count();
        $openTickets = ContactMessage::where('status', '!=', 'resolved')->count();

        return ResponseHelper::json($response, [
            'ok' => true,
            'stats' => [
                'totalUsers' => $totalUsers,
                'students' => $students,
                'employees' => $instructors + $moderators + $admins,
                'instructors' => $instructors,
                'moderators' => $moderators,
                'admins' => $admins,
                'submissions' => $submissions,
                'avgMarks' => $avgMarks,
                'reviews' => $reviews,
                'openTickets' => $openTickets,
            ],
        ]);
    }

    public function listUsers(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $role = trim((string) ($params['role'] ?? ''));

        $query = User::query()->orderByDesc('created_at');
        if ($role !== '' && in_array($role, self::VALID_ROLES, true)) {
            $query->where('role', $role);
        }

        $users = $query->get()->map(fn (User $u) => $u->toPublicArray())->values()->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'users' => $users,
        ]);
    }

    public function createUser(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $name = trim((string) ($body['name'] ?? ''));
        $username = trim((string) ($body['username'] ?? ''));
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $phone = trim((string) ($body['phone'] ?? ''));
        $password = (string) ($body['password'] ?? '');
        $role = trim((string) ($body['role'] ?? 'instructor'));

        if ($name === '' || $username === '' || $email === '' || strlen($password) < 6) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Name, username, email, and a 6+ char password are required.',
            ], 422);
        }

        if (!in_array($role, self::VALID_ROLES, true)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Invalid role selected.',
            ], 422);
        }

        if (User::where('email', $email)->exists() || User::where('username', $username)->exists()) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Email or username is already registered.',
            ], 409);
        }

        $user = User::create([
            'name' => $name,
            'username' => $username,
            'email' => $email,
            'phone' => $phone !== '' ? $phone : null,
            'password_hash' => password_hash($password, PASSWORD_BCRYPT),
            'role' => $role,
            'is_active' => true,
            'domains' => ['Frontend', 'Backend & APIs'],
        ]);

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ], 201);
    }

    public function updateUser(Request $request, Response $response, array $args): Response
    {
        /** @var User $currentUser */
        $currentUser = $request->getAttribute('user');
        $targetId = (int) ($args['id'] ?? 0);
        $body = ResponseHelper::getBody($request);

        $target = User::find($targetId);
        if (!$target) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'User not found.',
            ], 404);
        }

        if (isset($body['role'])) {
            $newRole = trim((string) $body['role']);
            if (!in_array($newRole, self::VALID_ROLES, true)) {
                return ResponseHelper::json($response, [
                    'ok' => false,
                    'message' => 'Invalid role.',
                ], 422);
            }
            if ($target->id === $currentUser->id && $newRole !== 'admin') {
                return ResponseHelper::json($response, [
                    'ok' => false,
                    'message' => 'You cannot demote your own admin account.',
                ], 400);
            }
            $target->role = $newRole;
        }

        if (array_key_exists('isActive', $body)) {
            $active = (bool) $body['isActive'];
            if ($target->id === $currentUser->id && !$active) {
                return ResponseHelper::json($response, [
                    'ok' => false,
                    'message' => 'You cannot suspend your own account.',
                ], 400);
            }
            $target->is_active = $active;
        }

        $target->save();

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $target->toPublicArray(),
        ]);
    }

    public function deleteUser(Request $request, Response $response, array $args): Response
    {
        /** @var User $currentUser */
        $currentUser = $request->getAttribute('user');
        $targetId = (int) ($args['id'] ?? 0);

        if ($targetId === (int) $currentUser->id) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'You cannot delete your own account.',
            ], 400);
        }

        $target = User::find($targetId);
        if (!$target) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'User not found.',
            ], 404);
        }

        $target->delete();

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'User removed successfully.',
        ]);
    }
}
