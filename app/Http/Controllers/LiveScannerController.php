<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\ClassSession;
use Inertia\Inertia;
use Inertia\Response;

class LiveScannerController
{
    public function __invoke(): Response
    {
        $sessions = ClassSession::query()
            ->with('course:id,title,code')
            ->withCount('attendances')
            ->where('status', 'open')
            ->whereDate('session_date', today())
            ->orderBy('starts_at')
            ->get(['id', 'course_id', 'session_date', 'starts_at', 'ends_at', 'status']);

        $selectedSession = $sessions->first();

        return Inertia::render('Attendance/Scanner', [
            'sessions' => $sessions,
            'selectedSessionId' => $selectedSession?->getKey(),
            'recentScans' => $selectedSession instanceof ClassSession
                ? self::recentScansFor($selectedSession)
                : [],
        ]);
    }

    /**
     * @return list<array{
     *     id: int,
     *     scanned_at: string,
     *     fee_status_snapshot: string,
     *     student: array{name: string, registration_number: string}
     * }>
     */
    public static function recentScansFor(ClassSession $classSession): array
    {
        return Attendance::query()
            ->with('student.user:id,name')
            ->where('class_session_id', $classSession->getKey())
            ->latest('scanned_at')
            ->limit(20)
            ->get()
            ->map(static fn (Attendance $attendance): array => [
                'id' => (int) $attendance->getKey(),
                'scanned_at' => $attendance->scanned_at->toIso8601String(),
                'fee_status_snapshot' => $attendance->fee_status_snapshot,
                'student' => [
                    'name' => $attendance->student->user->name,
                    'registration_number' => $attendance->student->registration_number,
                ],
            ])
            ->all();
    }
}
