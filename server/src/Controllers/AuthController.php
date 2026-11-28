<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Otp;
use App\Models\User;
use App\Services\JwtService;
use App\Services\MailService;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class AuthController
{
    private JwtService $jwtService;
    private MailService $mailService;

    public function __construct(?JwtService $jwtService = null, ?MailService $mailService = null)
    {
        $this->jwtService = $jwtService ?? new JwtService();
        $this->mailService = $mailService ?? new MailService();
    }

    public function signup(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $name = trim((string) ($body['name'] ?? ''));
        $username = trim((string) ($body['username'] ?? ''));
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $phone = trim((string) ($body['phone'] ?? ''));
        $password = (string) ($body['password'] ?? '');
        $confirmPassword = (string) ($body['confirmPassword'] ?? $password);

        if ($name === '' || $username === '' || $email === '' || $password === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Name, username, email, and password are required.',
            ], 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Please enter a valid email address.',
            ], 422);
        }

        if ($password !== $confirmPassword) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Passwords do not match!',
            ], 422);
        }

        if (strlen($password) < 6) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Password must be at least 6 characters long!',
            ], 422);
        }

        if (User::where('email', $email)->exists()) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'User with this email already exists!',
            ], 409);
        }

        if (User::where('username', $username)->exists()) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Username is already taken!',
            ], 409);
        }

        $user = User::create([
            'name' => $name,
            'username' => $username,
            'email' => $email,
            'phone' => $phone !== '' ? $phone : null,
            'password_hash' => password_hash($password, PASSWORD_BCRYPT),
            'domains' => ['Frontend', 'Backend & APIs'],
        ]);

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ], 201);
    }

    public function login(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $identifier = strtolower(trim((string) ($body['emailOrUsername'] ?? $body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');

        if ($identifier === '' || $password === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Email/username and password are required.',
            ], 422);
        }

        $user = User::whereRaw('LOWER(email) = ?', [$identifier])
            ->orWhereRaw('LOWER(username) = ?', [$identifier])
            ->first();

        if (!$user || !password_verify($password, $user->password_hash)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Invalid email/username or password!',
            ], 401);
        }

        if (!$user->is_active) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Your account has been suspended. Contact an administrator.',
            ], 403);
        }

        $user->last_login_at = date('Y-m-d H:i:s');
        $user->save();

        $token = $this->jwtService->generateToken((int) $user->id, $user->email);
        $this->jwtService->setAuthCookie($token);

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ]);
    }

    public function logout(Request $request, Response $response): Response
    {
        $this->jwtService->clearAuthCookie();
        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'Logged out successfully.',
        ]);
    }

    public function me(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ]);
    }

    public function forgotPassword(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $query = strtolower(trim((string) ($body['emailOrUsername'] ?? $body['email'] ?? '')));
        $method = ($body['method'] ?? 'otp') === 'link' ? 'link' : 'otp';

        if ($query === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Please enter your email or username.',
            ], 422);
        }

        $user = User::whereRaw('LOWER(email) = ?', [$query])
            ->orWhereRaw('LOWER(username) = ?', [$query])
            ->first();

        if (!$user) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'No account found with that email or username.',
            ], 404);
        }

        // Invalidate prior unused OTPs of this type
        Otp::where('email', $user->email)
            ->where('type', $method)
            ->where('used', false)
            ->update(['used' => true]);

        $parts = explode('@', $user->email);
        $maskedEmail = substr($parts[0], 0, 2) . '***@' . ($parts[1] ?? 'academy.dev');
        $expiresAt = date('Y-m-d H:i:s', time() + 600);

        if ($method === 'link') {
            $rawToken = bin2hex(random_bytes(24));
            Otp::create([
                'email' => $user->email,
                'code_hash' => hash('sha256', $rawToken),
                'type' => 'link',
                'expires_at' => $expiresAt,
                'used' => false,
            ]);

            $clientUrl = rtrim($_ENV['CLIENT_URL'] ?? 'http://localhost:5173', '/');
            $resetUrl = $clientUrl . '/login?resetToken=' . urlencode($rawToken) . '&account=' . urlencode($user->email);
            $this->mailService->sendPasswordReset($user->email, $user->name, $resetUrl, 'link');

            return ResponseHelper::json($response, [
                'ok' => true,
                'method' => 'link',
                'maskedEmail' => $maskedEmail,
                'message' => "A password reset link has been sent to {$maskedEmail}. Check your inbox.",
            ]);
        }

        $otpCode = (string) random_int(100000, 999999);
        Otp::create([
            'email' => $user->email,
            'code_hash' => password_hash($otpCode, PASSWORD_BCRYPT),
            'type' => 'otp',
            'expires_at' => $expiresAt,
            'used' => false,
        ]);

        $this->mailService->sendPasswordReset($user->email, $user->name, $otpCode, 'otp');

        return ResponseHelper::json($response, [
            'ok' => true,
            'method' => 'otp',
            'maskedEmail' => $maskedEmail,
            'message' => "A 6-digit verification OTP has been sent to {$maskedEmail}.",
        ]);
    }

    public function verifyOtp(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $query = strtolower(trim((string) ($body['emailOrUsername'] ?? $body['email'] ?? '')));
        $otpInput = trim((string) ($body['otp'] ?? ''));

        if ($query === '' || $otpInput === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Email/username and OTP code are required.',
            ], 422);
        }

        $user = User::whereRaw('LOWER(email) = ?', [$query])
            ->orWhereRaw('LOWER(username) = ?', [$query])
            ->first();

        if (!$user) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Invalid OTP request.',
            ], 404);
        }

        $record = Otp::where('email', $user->email)
            ->where('type', 'otp')
            ->where('used', false)
            ->where('expires_at', '>', date('Y-m-d H:i:s'))
            ->orderByDesc('id')
            ->first();

        if (!$record || !password_verify($otpInput, $record->code_hash)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Invalid or expired OTP code. Please try again.',
            ], 400);
        }

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'OTP verified! You can now set a new password.',
        ]);
    }

    public function verifyResetToken(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $tokenInput = trim((string) ($body['token'] ?? ''));
        if ($tokenInput === '') {
            return ResponseHelper::json($response, ['ok' => false], 400);
        }

        $record = Otp::where('code_hash', hash('sha256', $tokenInput))
            ->where('type', 'link')
            ->where('used', false)
            ->where('expires_at', '>', date('Y-m-d H:i:s'))
            ->first();

        if (!$record) {
            return ResponseHelper::json($response, ['ok' => false], 400);
        }

        return ResponseHelper::json($response, [
            'ok' => true,
            'email' => $record->email,
        ]);
    }

    public function resetPassword(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $query = strtolower(trim((string) ($body['emailOrUsername'] ?? $body['email'] ?? '')));
        $newPassword = (string) ($body['newPassword'] ?? '');

        if ($query === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Please enter your email or username.',
            ], 422);
        }

        if (strlen($newPassword) < 6) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'New password must be at least 6 characters.',
            ], 422);
        }

        $user = User::whereRaw('LOWER(email) = ?', [$query])
            ->orWhereRaw('LOWER(username) = ?', [$query])
            ->first();

        if (!$user) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'No account found with that email or username.',
            ], 404);
        }

        $user->password_hash = password_hash($newPassword, PASSWORD_BCRYPT);
        $user->save();

        Otp::where('email', $user->email)->where('used', false)->update(['used' => true]);

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'Password updated! You can now sign in.',
        ]);
    }

    public function changePassword(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);
        $currentPassword = (string) ($body['currentPassword'] ?? '');
        $newPassword = (string) ($body['newPassword'] ?? '');

        if (!password_verify($currentPassword, $user->password_hash)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Current password is incorrect.',
            ], 400);
        }

        if (strlen($newPassword) < 6) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'New password must be at least 6 characters.',
            ], 422);
        }

        $user->password_hash = password_hash($newPassword, PASSWORD_BCRYPT);
        $user->save();

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'Password changed successfully!',
        ]);
    }
}
