<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\Review;
use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class ReviewController
{
    public function listAll(Request $request, Response $response): Response
    {
        $rows = Review::with('user')
            ->orderByDesc('created_at')
            ->get()
            ->map(fn (Review $r) => $r->toApiArray())
            ->values()
            ->all();

        return ResponseHelper::json($response, [
            'ok' => true,
            'reviews' => $rows,
        ]);
    }

    public function create(Request $request, Response $response): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $body = ResponseHelper::getBody($request);

        $name = trim((string) ($body['name'] ?? $user->name));
        $track = trim((string) ($body['track'] ?? $body['course'] ?? 'Full-Stack Web Development'));
        $rating = (float) ($body['rating'] ?? 5.0);
        $description = trim((string) ($body['description'] ?? $body['comment'] ?? ''));
        $imageUrl = trim((string) ($body['imageUrl'] ?? $body['imageData'] ?? ''));
        $videoUrl = trim((string) ($body['videoUrl'] ?? ''));

        if ($description === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Review description is required.',
            ], 422);
        }

        $rating = max(1.0, min(5.0, $rating));

        $review = Review::create([
            'user_id' => $user->id,
            'name' => $name !== '' ? $name : $user->name,
            'track' => $track !== '' ? $track : 'Full-Stack Web Development',
            'rating' => $rating,
            'description' => $description,
            'image_url' => $imageUrl !== '' ? $imageUrl : null,
            'video_url' => $videoUrl !== '' ? $videoUrl : null,
        ]);

        $review->load('user');

        return ResponseHelper::json($response, [
            'ok' => true,
            'review' => $review->toApiArray(),
        ], 201);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        /** @var User $user */
        $user = $request->getAttribute('user');
        $reviewId = (int) ($args['id'] ?? 0);

        $review = Review::where('id', $reviewId)
            ->where('user_id', $user->id)
            ->first();

        if (!$review) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Review not found or unauthorized.',
            ], 404);
        }

        $review->delete();

        return ResponseHelper::json($response, [
            'ok' => true,
            'message' => 'Review deleted.',
        ]);
    }
}
