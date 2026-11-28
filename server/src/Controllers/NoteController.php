<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Note;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class NoteController
{
    public function listMine(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');

        $rows = Note::where('user_id', $user->id)->get();
        $notes = [];
        foreach ($rows as $row) {
            $notes[$row->task_key] = $row->content;
        }

        return ResponseHelper::json($response, [
            'ok' => true,
            'notes' => $notes,
        ]);
    }

    public function upsert(Request $request, Response $response, array $args): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $taskKey = trim((string) ($args['taskKey'] ?? ''));
        $body = ResponseHelper::getBody($request);
        $content = (string) ($body['content'] ?? '');

        if ($taskKey === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'taskKey is required.',
            ], 422);
        }

        if (trim($content) === '') {
            Note::where('user_id', $user->id)
                ->where('task_key', $taskKey)
                ->delete();
        } else {
            $existing = Note::where('user_id', $user->id)
                ->where('task_key', $taskKey)
                ->first();

            if ($existing) {
                $existing->content = $content;
                $existing->save();
            } else {
                Note::create([
                    'user_id' => $user->id,
                    'task_key' => $taskKey,
                    'content' => $content,
                ]);
            }
        }

        return $this->listMine($request, $response);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $taskKey = trim((string) ($args['taskKey'] ?? ''));

        Note::where('user_id', $user->id)
            ->where('task_key', $taskKey)
            ->delete();

        return $this->listMine($request, $response);
    }
}
