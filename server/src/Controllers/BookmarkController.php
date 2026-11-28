<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Bookmark;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class BookmarkController
{
    public function listMine(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');

        $bookmarks = Bookmark::where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->pluck('task_key')
            ->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'bookmarks' => $bookmarks,
        ]);
    }

    public function toggle(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);
        $taskKey = trim((string) ($body['taskKey'] ?? ''));

        if ($taskKey === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'taskKey is required.',
            ], 422);
        }

        $existing = Bookmark::where('user_id', $user->id)
            ->where('task_key', $taskKey)
            ->first();

        if ($existing) {
            $existing->delete();
        } else {
            Bookmark::create([
                'user_id' => $user->id,
                'task_key' => $taskKey,
            ]);
        }

        return $this->listMine($request, $response);
    }
}
