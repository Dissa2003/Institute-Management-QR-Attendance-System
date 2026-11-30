<?php

declare(strict_types=1);

namespace App\Services;

use App\Data\AttendanceScanResult;
use App\Data\AttendanceScanStatus;
use App\Jobs\SendAttendanceAlert;
use App\Models\Attendance;
use App\Models\ClassSession;
use App\Models\Enrollment;
use App\Models\Invoice;
use App\Models\Student;
use App\Models\User;
use Illuminate\Database\QueryException;
use LogicException;

class AttendanceService
{
    public function markAttendance(
        string $qrToken,
        int $classSessionId,
        User $scanner,
    ): AttendanceScanResult {
        $student = Student::query()
            ->with(['guardian', 'user'])
            ->where('qr_token', $qrToken)
            ->first();

        if ($student === null) {
            return new AttendanceScanResult(
                AttendanceScanStatus::InvalidQr,
                404,
                'The QR code is invalid.',
                null,
                null,
            );
        }

        $studentSummary = [
            'name' => $student->user->name,
            'registration_number' => $student->registration_number,
        ];

        $classSession = ClassSession::query()
            ->with('course')
            ->where('status', 'open')
            ->findOrFail($classSessionId);

        $enrollment = Enrollment::query()
            ->where('student_id', $student->getKey())
            ->where('course_id', $classSession->course_id)
            ->where('status', 'active')
            ->first();

        if ($enrollment === null) {
            return new AttendanceScanResult(
                AttendanceScanStatus::NotEnrolled,
                422,
                'The student is not actively enrolled in this course.',
                $studentSummary,
                null,
            );
        }

        $billingMonth = $classSession->session_date->format('Y-m');
        $invoice = Invoice::query()
            ->where('student_id', $student->getKey())
            ->where('course_id', $classSession->course_id)
            ->where('billing_month', $billingMonth)
            ->first();

        $feeStatusSnapshot = match (true) {
            $enrollment->fee_type === 'free_card',
            $invoice?->status === 'waived' => 'free_card',
            $invoice?->status === 'paid' => 'paid',
            now()->day <= 10 => 'grace_period',
            default => 'unpaid',
        };

        if (! $scanner->exists || $scanner->getKey() === null) {
            throw new LogicException('A persisted scanner user is required to record attendance.');
        }

        try {
            $attendance = Attendance::query()->create([
                'student_id' => $student->getKey(),
                'class_session_id' => $classSession->getKey(),
                'scanned_by' => $scanner->getKey(),
                'scanned_at' => now(),
                'fee_status_snapshot' => $feeStatusSnapshot,
            ]);
        } catch (QueryException $exception) {
            if (
                (string) $exception->getCode() === '23000'
                && (int) ($exception->errorInfo[1] ?? 0) === 1062
            ) {
                return new AttendanceScanResult(
                    AttendanceScanStatus::Duplicate,
                    409,
                    'Attendance has already been recorded for this session.',
                    $studentSummary,
                    $feeStatusSnapshot,
                );
            }

            throw $exception;
        }

        SendAttendanceAlert::dispatch((int) $attendance->getKey())->afterCommit();

        $successStatus = match ($feeStatusSnapshot) {
            'paid' => AttendanceScanStatus::MarkedPaid,
            'free_card' => AttendanceScanStatus::MarkedFreeCard,
            'grace_period' => AttendanceScanStatus::MarkedGracePeriod,
            default => AttendanceScanStatus::MarkedUnpaidWarning,
        };

        return new AttendanceScanResult(
            $successStatus,
            201,
            match ($feeStatusSnapshot) {
                'paid' => 'Attendance recorded. Fees are paid.',
                'free_card' => 'Attendance recorded. The student has a free card.',
                'grace_period' => 'Attendance recorded during the fee grace period.',
                default => 'Attendance recorded. The monthly fee is unpaid.',
            },
            $studentSummary,
            $feeStatusSnapshot,
        );
    }
}
