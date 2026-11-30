<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Attendance;
use App\Models\ClassSession;
use App\Models\Course;
use App\Models\Invoice;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\TeacherPayoutLedger;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class PortalDataService
{
    /**
     * @return array{role: string|null, metrics: list<array{label: string, value: int|string}>}
     */
    public function dashboard(User $user): array
    {
        $role = $user->getRoleNames()->first();

        return [
            'role' => $role,
            'metrics' => match ($role) {
                'admin', 'staff' => [
                    ['label' => "Today's Scans", 'value' => Attendance::query()->whereDate('scanned_at', today())->count()],
                    ['label' => 'Unpaid Invoices', 'value' => Invoice::query()->where('status', 'unpaid')->count()],
                    ['label' => 'Paid This Month', 'value' => Invoice::query()->where('status', 'paid')->whereMonth('updated_at', now()->month)->whereYear('updated_at', now()->year)->count()],
                    ['label' => 'Accrued Teacher Commission', 'value' => $this->commissionTotal()],
                ],
                'teacher' => [
                    ['label' => "Today's Classes", 'value' => $this->teacherSessions($user)->whereDate('session_date', today())->count()],
                    ['label' => "Today's Attendance", 'value' => $this->teacherAttendanceCount($user)],
                    ['label' => 'Accrued Commission', 'value' => $this->teacherCommissionTotal($user)],
                ],
                'student' => [
                    ['label' => 'Attendance Records', 'value' => $user->student?->attendances()->count() ?? 0],
                    ['label' => 'Unpaid Invoices', 'value' => $user->student?->invoices()->where('status', 'unpaid')->count() ?? 0],
                    ['label' => 'Paid Invoices', 'value' => $user->student?->invoices()->where('status', 'paid')->count() ?? 0],
                ],
                default => [],
            },
        ];
    }

    public function students(?string $search): LengthAwarePaginator
    {
        return Student::query()
            ->with(['user', 'guardian', 'enrollments.course'])
            ->when($search !== null && $search !== '', function (Builder $query) use ($search): void {
                $query->where(function (Builder $studentQuery) use ($search): void {
                    $studentQuery
                        ->where('registration_number', 'like', "%{$search}%")
                        ->orWhereHas('user', fn (Builder $userQuery) => $userQuery->where('name', 'like', "%{$search}%"))
                        ->orWhereHas('guardian', fn (Builder $guardianQuery) => $guardianQuery->where('phone', 'like', "%{$search}%"));
                });
            })
            ->orderBy('registration_number')
            ->paginate(20)
            ->withQueryString();
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function courses(): array
    {
        return Course::query()
            ->with('teacher.user')
            ->orderBy('title')
            ->get()
            ->map(static fn (Course $course): array => [
                'id' => $course->getKey(),
                'title' => $course->title,
                'code' => $course->code,
                'monthly_fee' => $course->monthly_fee,
                'schedule_summary' => $course->schedule_summary,
                'is_active' => $course->is_active,
                'teacher_name' => $course->teacher?->user?->name ?? 'Unassigned',
                'effective_commission_rate' => $course->effectiveCommissionRate(),
            ])
            ->all();
    }

    public function sessions(User $user, bool $forTeacher = false): LengthAwarePaginator
    {
        $query = ClassSession::query()
            ->with('course')
            ->withCount('attendances')
            ->orderByDesc('session_date')
            ->orderByDesc('starts_at');

        if ($forTeacher) {
            $query->whereHas('course.teacher', fn (Builder $teacherQuery) => $teacherQuery->where('user_id', $user->getKey()));
        }

        return $query->paginate(20)->withQueryString();
    }

    public function openTodaySession(Course $course): ClassSession
    {
        return DB::transaction(function () use ($course): ClassSession {
            $lockedCourse = Course::query()->whereKey($course->getKey())->lockForUpdate()->firstOrFail();
            $existingSession = ClassSession::query()
                ->where('course_id', $lockedCourse->getKey())
                ->whereDate('session_date', today())
                ->first();

            if ($existingSession instanceof ClassSession) {
                if ($existingSession->status !== 'open') {
                    $existingSession->status = 'open';
                    $existingSession->save();
                }

                return $existingSession;
            }

            $startsAt = now();

            return ClassSession::query()->create([
                'course_id' => $lockedCourse->getKey(),
                'session_date' => today()->toDateString(),
                'starts_at' => $startsAt->format('H:i:s'),
                'ends_at' => $startsAt->copy()->addHours(2)->format('H:i:s'),
                'status' => 'open',
            ]);
        });
    }

    /**
     * @return LengthAwarePaginator<TeacherPayoutLedger>
     */
    public function teacherLedger(User $user): LengthAwarePaginator
    {
        $teacher = Teacher::query()->where('user_id', $user->getKey())->firstOrFail();

        return TeacherPayoutLedger::query()
            ->with(['course', 'payment'])
            ->where('teacher_id', $teacher->getKey())
            ->where('status', 'accrued')
            ->latest()
            ->paginate(20);
    }

    /**
     * @return LengthAwarePaginator<TeacherPayoutLedger>
     */
    public function allLedgers(): LengthAwarePaginator
    {
        return TeacherPayoutLedger::query()
            ->with(['teacher.user', 'course', 'payment'])
            ->latest()
            ->paginate(30);
    }

    public function teacherCommissionTotal(User $user): string
    {
        $teacherId = Teacher::query()->where('user_id', $user->getKey())->value('id');

        return $this->sumCents(
            TeacherPayoutLedger::query()
                ->where('teacher_id', $teacherId)
                ->where('status', 'accrued'),
            'teacher_share',
        );
    }

    public function commissionTotal(): string
    {
        return $this->sumCents(
            TeacherPayoutLedger::query()->where('status', 'accrued'),
            'teacher_share',
        );
    }

    public function invoices(
        ?string $search = null,
        ?string $billingMonth = null,
        string $status = 'all',
    ): LengthAwarePaginator {
        return Invoice::query()
            ->with(['student.user', 'course', 'payment'])
            ->when($search !== null && $search !== '', function (Builder $query) use ($search): void {
                $query->whereHas('student', function (Builder $studentQuery) use ($search): void {
                    $studentQuery
                        ->where('registration_number', 'like', "%{$search}%")
                        ->orWhereHas('user', fn (Builder $userQuery) => $userQuery->where('name', 'like', "%{$search}%"));
                });
            })
            ->when($billingMonth !== null && $billingMonth !== '', fn (Builder $query) => $query->where('billing_month', $billingMonth))
            ->when($status !== 'all', fn (Builder $query) => $query->where('status', $status))
            ->latest()
            ->paginate(30)
            ->withQueryString();
    }

    /**
     * @return LengthAwarePaginator<ClassSession>
     */
    public function openSessions(): LengthAwarePaginator
    {
        return ClassSession::query()
            ->with('course')
            ->withCount('attendances')
            ->where('status', 'open')
            ->whereDate('session_date', today())
            ->orderBy('starts_at')
            ->paginate(30);
    }

    private function teacherSessions(User $user): Builder
    {
        return ClassSession::query()
            ->whereHas('course.teacher', fn (Builder $query) => $query->where('user_id', $user->getKey()));
    }

    private function teacherAttendanceCount(User $user): int
    {
        return Attendance::query()
            ->whereDate('scanned_at', today())
            ->whereHas('classSession.course.teacher', fn (Builder $query) => $query->where('user_id', $user->getKey()))
            ->count();
    }

    private function sumCents(Builder $query, string $column): string
    {
        $sum = $query->selectRaw("COALESCE(SUM({$column}), 0.00) AS total")->first()?->getAttribute('total');

        if (! is_string($sum) && ! is_numeric($sum)) {
            return '0.00';
        }

        $decimal = (string) $sum;

        if (preg_match('/^(\d+)(?:\.(\d{1,2}))?$/D', $decimal, $parts) !== 1) {
            return '0.00';
        }

        $cents = ((int) $parts[1] * 100) + (int) str_pad($parts[2] ?? '', 2, '0', STR_PAD_RIGHT);

        return sprintf('%d.%02d', intdiv($cents, 100), $cents % 100);
    }
}
