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

class StaffController
{
    public function listSubmissions(Request $request, Response $response): Response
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

    public function gradeSubmission(Request $request, Response $response, array $args): Response
    {
        /** @var User $staff */
        $staff = $request->getAttribute('user');
        $id = (int) ($args['id'] ?? 0);
        $body = ResponseHelper::getBody($request);

        $submission = Submission::with('user')->find($id);
        if (!$submission) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Submission not found.',
            ], 404);
        }

        if (isset($body['marks'])) {
            $marks = max(0, min(100, (int) $body['marks']));
            $submission->marks = $marks;
        }
        if (isset($body['status'])) {
            $status = trim((string) $body['status']);
            if (in_array($status, ['Pending', 'Graded', 'Needs Revision'], true)) {
                $submission->status = $status;
            }
        }
        if (array_key_exists('feedback', $body)) {
            $feedback = trim((string) ($body['feedback'] ?? ''));
            $submission->feedback = $feedback !== '' ? $feedback : null;
        }

        $submission->graded_by = $staff->id;
        $submission->save();

        return ResponseHelper::json($response, [
            'ok' => true,
            'submission' => $submission->toApiArray(),
        ]);
    }

    public function listContacts(Request $request, Response $response): Response
    {
        $rows = ContactMessage::orderByDesc('created_at')
            ->get()
            ->map(fn (ContactMessage $m) => [
                'id' => $m->id,
                'name' => $m->name,
                'email' => $m->email,
                'subject' => $m->subject ?? 'General Inquiry',
                'message' => $m->message,
                'status' => $m->status ?? 'new',
                'createdAt' => $m->created_at,
            ])
            ->values()
            ->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'contacts' => $rows,
        ]);
    }

    public function updateContactStatus(Request $request, Response $response, array $args): Response
    {
        $id = (int) ($args['id'] ?? 0);
        $body = ResponseHelper::getBody($request);
        $status = trim((string) ($body['status'] ?? ''));

        if (!in_array($status, ['new', 'in_progress', 'resolved'], true)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Invalid ticket status.',
            ], 422);
        }

        $msg = ContactMessage::find($id);
        if (!$msg) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Contact ticket not found.',
            ], 404);
        }

        $msg->status = $status;
        $msg->save();

        return ResponseHelper::json($response, [
            'ok' => true,
            'contact' => [
                'id' => $msg->id,
                'status' => $msg->status,
            ],
        ]);
    }

    public function deleteReview(Request $request, Response $response, array $args): Response
    {
        $id = (int) ($args['id'] ?? 0);
        $review = Review::find($id);
        if (!$review) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Review not found.',
            ], 404);
        }

        $review->delete();

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'Review removed by moderator.',
        ]);
    }
}
