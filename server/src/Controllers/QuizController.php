<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\QuizScore;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class QuizController
{
    public function listMine(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');

        $rows = QuizScore::where('user_id', $user->id)->get();
        $scores = [];
        foreach ($rows as $row) {
            $scores[$row->domain] = [
                'correct' => (int) $row->correct,
                'total' => (int) $row->total,
                'points' => (int) $row->points,
                'updatedAt' => $row->updated_at,
            ];
        }

        return ResponseHelper::json($response, [
            'ok' => true,
            'scores' => $scores,
        ]);
    }

    public function save(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);

        $domain = trim((string) ($body['domain'] ?? ''));
        $correct = max(0, (int) ($body['correctCount'] ?? $body['correct'] ?? 0));
        $total = max(1, (int) ($body['totalCount'] ?? $body['total'] ?? 5));

        if ($domain === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Quiz domain is required.',
            ], 422);
        }

        $points = $correct * 20;
        $existing = QuizScore::where('user_id', $user->id)
            ->where('domain', $domain)
            ->first();

        if ($existing) {
            $existing->correct = max((int) $existing->correct, $correct);
            $existing->total = $total;
            $existing->points = max((int) $existing->points, $points);
            $existing->save();
        } else {
            QuizScore::create([
                'user_id' => $user->id,
                'domain' => $domain,
                'correct' => $correct,
                'total' => $total,
                'points' => $points,
            ]);
        }

        return $this->listMine($request, $response);
    }
}
