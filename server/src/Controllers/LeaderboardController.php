<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\User;
use App\Services\ResponseHelper;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class LeaderboardController
{
    public function index(Request $request, Response $response): Response
    {
        /** @var User $currentUser */
        $currentUser = $request->getAttribute('user');

        $users = User::with(['submissions', 'quizScores'])->get();
        $entries = [];

        foreach ($users as $user) {
            $tasks = $user->submissions->count();
            $taskMarks = (int) $user->submissions->sum('marks');
            $quizPoints = (int) $user->quizScores->sum('points');
            $totalMarks = $taskMarks + $quizPoints;

            $uniqueDays = $user->submissions
                ->map(fn ($s) => substr((string) $s->created_at, 0, 10))
                ->filter()
                ->unique()
                ->count();
            $streak = max($uniqueDays, $tasks > 0 ? 1 : 0);

            $hasHighScore = $user->submissions->contains(fn ($s) => (int) $s->marks >= 95);
            $domainsCount = is_array($user->domains) ? count($user->domains) : 0;
            $quizzesCount = $user->quizScores->count();

            $badges = [];
            if ($tasks >= 1) {
                $badges[] = 'First Commit';
            }
            if ($streak >= 5) {
                $badges[] = '5-Day Streak';
            }
            if ($hasHighScore) {
                $badges[] = '95+ Scorer';
            }
            if ($domainsCount >= 2 || $quizzesCount >= 1) {
                $badges[] = 'Domain Specialist';
            }

            $entries[] = [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'profileImage' => $user->profile_image ?? '',
                'track' => $quizPoints > 0 ? "Enrolled (+{$quizPoints} quiz pts)" : 'Enrolled Student',
                'tasks' => $tasks,
                'totalMarks' => $totalMarks,
                'avgMarks' => $tasks > 0 ? (int) round($taskMarks / $tasks) : 0,
                'streak' => $streak,
                'badges' => $badges,
                'isCurrentUser' => $user->id === $currentUser->id,
            ];
        }

        usort($entries, function (array $a, array $b): int {
            if ($b['totalMarks'] !== $a['totalMarks']) {
                return $b['totalMarks'] <=> $a['totalMarks'];
            }
            return $b['tasks'] <=> $a['tasks'];
        });

        foreach ($entries as $idx => &$entry) {
            $entry['rank'] = $idx + 1;
        }
        unset($entry);

        return ResponseHelper::json($response, [
            'ok' => true,
            'leaderboard' => $entries,
        ]);
    }
}
