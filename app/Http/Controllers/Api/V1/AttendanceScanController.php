<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Data\AttendanceScanResult;
use App\Http\Controllers\Controller;
use App\Http\Requests\ScanAttendanceRequest;
use App\Models\User;
use App\Services\AttendanceService;
use Illuminate\Http\JsonResponse;
use LogicException;

class AttendanceScanController extends Controller
{
    public function __invoke(
        ScanAttendanceRequest $request,
        AttendanceService $attendanceService,
    ): JsonResponse {
        $scanner = $request->user();

        if (! $scanner instanceof User) {
            throw new LogicException('An authenticated scanner user is required.');
        }

        $validated = $request->validated();
        $result = $attendanceService->markAttendance(
            $validated['qr_token'],
            (int) $validated['class_session_id'],
            $scanner,
        );

        return response()->json(self::payload($result), $result->httpStatusCode);
    }

    /**
     * @return array{
     *     status: string,
     *     message: string,
     *     student: array{name: string, registration_number: string}|null,
     *     fee_status_snapshot: string|null
     * }
     */
    private static function payload(AttendanceScanResult $result): array
    {
        return [
            'status' => $result->status->value,
            'message' => $result->message,
            'student' => $result->studentSummary,
            'fee_status_snapshot' => $result->feeStatusSnapshot,
        ];
    }
}
