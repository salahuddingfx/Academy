<?php

declare(strict_types=1);

namespace App\Services;

use PHPMailer\PHPMailer\PHPMailer;
use Throwable;

class MailService
{
    public function sendPasswordReset(string $toEmail, string $toName, string $codeOrLink, string $method = 'otp'): bool
    {
        $smtpUser = trim((string) ($_ENV['SMTP_USERNAME'] ?? ''));
        $smtpPass = trim((string) ($_ENV['SMTP_PASSWORD'] ?? ''));

        $subject = $method === 'link'
            ? 'Web Dev Academy — Password Reset Link'
            : 'Web Dev Academy — Your Verification OTP';

        $body = $method === 'link'
            ? "<p>Hi {$toName},</p><p>Click the link below to reset your password (valid for 10 minutes):</p><p><a href=\"{$codeOrLink}\">{$codeOrLink}</a></p>"
            : "<p>Hi {$toName},</p><p>Your 6-digit password reset OTP is:</p><h2 style=\"letter-spacing:4px;\">{$codeOrLink}</h2><p>This code expires in 10 minutes.</p>";

        if ($smtpUser === '' || $smtpPass === '') {
            $logDir = dirname(__DIR__, 2) . '/storage/logs';
            if (!is_dir($logDir)) {
                mkdir($logDir, 0775, true);
            }
            $line = sprintf("[%s] (%s) To: %s | Payload: %s\n", date('c'), $method, $toEmail, $codeOrLink);
            file_put_contents($logDir . '/mail.log', $line, FILE_APPEND);
            return true;
        }

        try {
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = $_ENV['SMTP_HOST'] ?? 'smtp.gmail.com';
            $mail->SMTPAuth = true;
            $mail->Username = $smtpUser;
            $mail->Password = $smtpPass;
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = (int) ($_ENV['SMTP_PORT'] ?? 587);

            $fromEmail = $_ENV['SMTP_FROM_EMAIL'] ?? $smtpUser;
            $fromName = $_ENV['SMTP_FROM_NAME'] ?? 'Web Dev Academy';
            $mail->setFrom($fromEmail, $fromName);
            $mail->addAddress($toEmail, $toName);

            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body = $body;

            return $mail->send();
        } catch (Throwable $e) {
            error_log('[MailService] ' . $e->getMessage());
            return false;
        }
    }
}
