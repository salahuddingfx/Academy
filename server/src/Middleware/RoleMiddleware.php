<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface as RequestHandler;
use Slim\Psr7\Response as SlimResponse;

class RoleMiddleware implements MiddlewareInterface
{
    /** @var string[] */
    private array $allowedRoles;

    /** @param string[] $allowedRoles */
    public function __construct(array $allowedRoles)
    {
        $this->allowedRoles = $allowedRoles;
    }

    public function process(Request $request, RequestHandler $handler): Response
    {
        /** @var User|null $user */
        $user = $request->getAttribute('user');
        $role = $user?->role ?? 'student';

        if (!$user || !in_array($role, $this->allowedRoles, true)) {
            return ResponseHelper::json(new SlimResponse(), [
                'ok' => false,
                'message' => 'Forbidden: insufficient permissions.',
            ], 403);
        }

        return $handler->handle($request);
    }
}
