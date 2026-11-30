<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Contracts\SmsGatewayInterface;
use App\Mail\AttendanceRecordedMail;
use App\Models\Attendance;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Throwable;

class SendAttendanceAlert implements ShouldQueue
{
    use Dispatchable;
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 30, 60];

    public function __construct(public readonly int $attendanceId)
    {
        $this->onConnection('redis');
        $this->onQueue('notifications');
    }

    public function handle(SmsGatewayInterface $smsGateway): void
    {
        $attendance = Attendance::query()
            ->with([
                'student.guardian',
                'student.user',
                'classSession.course',
            ])
            ->findOrFail($this->attendanceId);

        $student = $attendance->student;
        $guardian = $student->guardian;
        $course = $attendance->classSession->course;

        if ($guardian === null || $course === null || $student->user === null) {
            throw new RuntimeException(
                "Attendance {$this->attendanceId} is missing required alert relationships.",
            );
        }

        $studentName = $student->user->name;
        $courseTitle = $course->title;
        $checkInTime = $attendance->scanned_at->format('Y-m-d H:i:s');
        $feeStatusNote = self::feeStatusNote($attendance->fee_status_snapshot);
        $message = sprintf(
            'Attendance recorded for %s in %s at %s. %s',
            $studentName,
            $courseTitle,
            $checkInTime,
            $feeStatusNote,
        );

        if (! $smsGateway->send($guardian->phone, $message)) {
            throw new RuntimeException("SMS gateway failed for attendance {$this->attendanceId}.");
        }

        if ($guardian->email !== null && $guardian->email !== '') {
            Mail::to($guardian->email)->send(new AttendanceRecordedMail(
                $studentName,
                $courseTitle,
                $checkInTime,
                $feeStatusNote,
            ));
        }
    }

    public function failed(Throwable $exception): void
    {
        Log::channel('sms')->error('attendance_alert.failed', [
            'attendance_id' => $this->attendanceId,
            'exception_class' => $exception::class,
            'exception_message' => $exception->getMessage(),
        ]);
    }

    private static function feeStatusNote(string $feeStatus): string
    {
        return match ($feeStatus) {
            'paid' => 'Fee status: paid.',
            'free_card' => 'Fee status: free-card student.',
            'grace_period' => 'Fee status: within the grace period.',
            'unpaid' => 'Fee status: unpaid.',
            default => throw new RuntimeException("Unknown attendance fee status: {$feeStatus}"),
        };
    }
}
