<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\ContactMessage;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class ContactController
{
    public function send(Request $request, Response $response): Response
    {
        $body = ResponseHelper::getBody($request);
        $name = trim((string) ($body['name'] ?? ''));
        $email = trim((string) ($body['email'] ?? ''));
        $subject = trim((string) ($body['subject'] ?? ''));
        $message = trim((string) ($body['message'] ?? ''));

        if ($name === '' || $email === '' || $message === '') {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Name, email, and message are required.',
            ], 422);
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ResponseHelper::json($response, [
                'ok' => false,
                'message' => 'Please enter a valid email address.',
            ], 422);
        }

        $record = ContactMessage::create([
            'name' => $name,
            'email' => $email,
            'subject' => $subject !== '' ? $subject : null,
            'message' => $message,
        ]);

        return ResponseHelper::json($response, [
            'ok' => true,
            'id' => $record->id,
            'message' => "Message sent successfully! We'll get back to you soon.",
        ], 201);
    }
}
