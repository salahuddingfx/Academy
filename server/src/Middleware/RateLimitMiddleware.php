<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface as RequestHandler;
use Slim\Psr7\Response as SlimResponse;

class RateLimitMiddleware implements MiddlewareInterface
{
    private int $maxRequests;
    private int $windowSeconds;
    private string $bucket;

    public function __construct(int $maxRequests = 60, int $windowSeconds = 900, string $bucket = 'default')
    {
        $this->maxRequests = $maxRequests;
        $this->windowSeconds = $windowSeconds;
        $this->bucket = $bucket;
    }

    public function process(Request $request, RequestHandler $handler): Response
    {
        $serverParams = $request->getServerParams();
        $ip = $serverParams['REMOTE_ADDR'] ?? '127.0.0.1';
        $dir = dirname(__DIR__, 2) . '/storage/ratelimit';
        if (!is_dir($dir)) {
            mkdir($dir, 0775, true);
        }

        $file = $dir . '/' . md5($this->bucket . '_' . $ip) . '.json';
        $now = time();
        $timestamps = [];

        if (is_file($file)) {
            $decoded = json_decode((string) file_get_contents($file), true);
            if (is_array($decoded)) {
                $timestamps = array_values(array_filter(
                    $decoded,
                    fn (int $ts) => ($now - $ts) < $this->windowSeconds
                ));
            }
        }

        if (count($timestamps) >= $this->maxRequests) {
            return ResponseHelper::json(new SlimResponse(), [
                'ok' => false,
                'message' => 'Too many requests. Please try again later.',
            ], 429);
        }

        $timestamps[] = $now;
        file_put_contents($file, json_encode($timestamps));

        return $handler->handle($request);
    }
}
