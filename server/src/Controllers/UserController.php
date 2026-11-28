<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class UserController
{
    public function getProfile(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ]);
    }

    public function updateProfile(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);

        if (isset($body['name']) && trim((string) $body['name']) !== '') {
            $user->name = trim((string) $body['name']);
        }
        if (array_key_exists('phone', $body)) {
            $phone = trim((string) ($body['phone'] ?? ''));
            $user->phone = $phone !== '' ? $phone : null;
        }
        if (array_key_exists('profileImage', $body)) {
            $user->profile_image = $body['profileImage'] ?: null;
        }
        if (isset($body['domains']) && is_array($body['domains']) && count($body['domains']) > 0) {
            $user->domains = array_values(array_map('strval', $body['domains']));
        }

        $user->save();

        return ResponseHelper::json($response, [
            'ok' => true,
            'user' => $user->toPublicArray(),
        ]);
    }
}
