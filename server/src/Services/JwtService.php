<?php

declare(strict_types=1);

namespace App\Services;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Throwable;

class JwtService
{
    private string $secret;
    private int $expiresHours;

    public function __construct()
    {
        $this->secret = $_ENV['JWT_SECRET'] ?? 'wda-dev-secret-key';
        $this->expiresHours = (int) ($_ENV['JWT_EXPIRES_HOURS'] ?? 168);
    }

    public function generateToken(int $userId, string $email): string
    {
        $now = time();
        $payload = [
            'iss' => 'web-dev-academy',
            'sub' => $userId,
            'email' => $email,
            'iat' => $now,
            'exp' => $now + ($this->expiresHours * 3600),
        ];

        return JWT::encode($payload, $this->secret, 'HS256');
    }

    public function verifyToken(string $token): ?array
    {
        try {
            $decoded = JWT::decode($token, new Key($this->secret, 'HS256'));
            return (array) $decoded;
        } catch (Throwable) {
            return null;
        }
    }

    public function setAuthCookie(string $token): void
    {
        $isProd = ($_ENV['APP_ENV'] ?? 'development') === 'production';
        setcookie('token', $token, [
            'expires' => time() + ($this->expiresHours * 3600),
            'path' => '/',
            'httponly' => true,
            'secure' => $isProd,
            'samesite' => $isProd ? 'None' : 'Lax',
        ]);
    }

    public function clearAuthCookie(): void
    {
        $isProd = ($_ENV['APP_ENV'] ?? 'development') === 'production';
        setcookie('token', '', [
            'expires' => time() - 3600,
            'path' => '/',
            'httponly' => true,
            'secure' => $isProd,
            'samesite' => $isProd ? 'None' : 'Lax',
        ]);
    }
}
