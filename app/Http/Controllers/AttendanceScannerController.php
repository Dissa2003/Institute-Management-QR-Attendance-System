<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\AttendanceScanResult;
use App\Http\Requests\StoreAttendanceScanRequest;
use App\Models\Attendance;
use App\Models\ClassSession;
use App\Models\User;
use App\Services\AttendanceService;
use Illuminate\Http\JsonResponse;
use LogicException;

class AttendanceScannerController extends Controller
{
    public function scan(
        StoreAttendanceScanRequest $request,
        AttendanceService $attendanceService,
    ): JsonResponse {
        $scanner = $request->user();

        if (! $scanner instanceof User) {
            throw new LogicException('An authenticated scanner user is required.');
        }

        $validated = $request->validated();
        $classSessionId = (int) $validated['class_session_id'];
        $result = $attendanceService->markAttendance(
            $validated['qr_token'],
            $classSessionId,
            $scanner,
        );

        $attendance = $result->httpStatusCode === 201
            ? Attendance::query()
                ->with('student.user:id,name')
                ->where('class_session_id', $classSessionId)
                ->whereHas('student', fn ($query) => $query->where('qr_token', $validated['qr_token']))
                ->first()
            : null;

        return response()->json([
            ...self::resultPayload($result),
            'attendance' => $attendance instanceof Attendance
                ? self::attendancePayload($attendance)
                : null,
            'attendance_count' => ClassSession::query()
                ->findOrFail($classSessionId)
                ->attendances()
                ->count(),
        ], $result->httpStatusCode);
    }

    public function recentScans(ClassSession $classSession): JsonResponse
    {
        abort_unless(
            $classSession->status === 'open' && $classSession->session_date->isToday(),
            404,
        );

        return response()->json([
            'attendance_count' => $classSession->attendances()->count(),
            'recent_scans' => LiveScannerController::recentScansFor($classSession),
        ]);
    }

    /**
     * @return array{
     *     status: string,
     *     message: string,
     *     student: array{name: string, registration_number: string}|null,
     *     fee_status_snapshot: string|null
     * }
     */
    private static function resultPayload(AttendanceScanResult $result): array
    {
        return [
            'status' => $result->status->value,
            'message' => $result->message,
            'student' => $result->studentSummary,
            'fee_status_snapshot' => $result->feeStatusSnapshot,
        ];
    }

    /**
     * @return array{
     *     id: int,
     *     scanned_at: string,
     *     fee_status_snapshot: string,
     *     student: array{name: string, registration_number: string}
     * }
     */
    private static function attendancePayload(Attendance $attendance): array
    {
        return [
            'id' => (int) $attendance->getKey(),
            'scanned_at' => $attendance->scanned_at->toIso8601String(),
            'fee_status_snapshot' => $attendance->fee_status_snapshot,
            'student' => [
                'name' => $attendance->student->user->name,
                'registration_number' => $attendance->student->registration_number,
            ],
        ];
    }
}
