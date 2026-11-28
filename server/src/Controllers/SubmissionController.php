<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Submission;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class SubmissionController
{
    public function listMine(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');

        $rows = Submission::with('user')
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (Submission $s) => $s->toApiArray())
            ->values()
            ->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'submissions' => $rows,
        ]);
    }

    public function listAll(Request $request, Response $response): Response
    {
        $rows = Submission::with('user')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (Submission $s) => $s->toApiArray())
            ->values()
            ->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'submissions' => $rows,
        ]);
    }

    public function create(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);

        $taskId = (int) ($body['taskId'] ?? 0);
        $classNumber = (int) ($body['classNumber'] ?? 0);
        $fileName = trim((string) ($body['fileName'] ?? ''));
        $fileSize = trim((string) ($body['fileSize'] ?? ''));
        $notes = trim((string) ($body['notes'] ?? ''));

        if ($taskId <= 0 || $classNumber <= 0) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Valid taskId and classNumber are required.',
            ], 422);
        }

        $existing = Submission::with('user')
            ->where('user_id', $user->id)
            ->where('task_id', $taskId)
            ->where('class_number', $classNumber)
            ->first();

        if ($existing) {
            return ResponseHelper::json($response, [
                'ok' => true,
                'submission' => $existing->toApiArray(),
            ]);
        }

        $marks = 85 + (($classNumber * 7 + $taskId * 3) % 15);
        $submission = Submission::create([
            'user_id' => $user->id,
            'task_id' => $taskId,
            'class_number' => $classNumber,
            'file_name' => $fileName !== '' ? $fileName : null,
            'file_size' => $fileSize !== '' ? $fileSize : null,
            'notes' => $notes !== '' ? $notes : null,
            'marks' => $marks,
            'status' => 'Graded',
        ]);

        $submission->load('user');

        return ResponseHelper::json($response, [
            'ok' => true,
            'submission' => $submission->toApiArray(),
        ], 201);
    }
}
