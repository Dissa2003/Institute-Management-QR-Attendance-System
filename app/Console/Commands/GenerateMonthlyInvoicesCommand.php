<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\Enrollment;
use App\Models\Invoice;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use LogicException;

class GenerateMonthlyInvoicesCommand extends Command
{
    protected $signature = 'invoices:generate {month? : Billing month in YYYY-MM format}';

    protected $description = 'Generate invoices for active course enrollments';

    public function handle(): int
    {
        $month = $this->argument('month') ?? now()->format('Y-m');

        if (! is_string($month) || preg_match('/^\d{4}-(0[1-9]|1[0-2])$/D', $month) !== 1) {
            $this->error('The month must be in YYYY-MM format.');

            return self::INVALID;
        }

        $billingMonth = CarbonImmutable::createFromFormat('!Y-m', $month);

        if ($billingMonth === false || $billingMonth->format('Y-m') !== $month) {
            $this->error('The month must be in YYYY-MM format.');

            return self::INVALID;
        }

        $dueDate = $billingMonth->startOfMonth()->toDateString();
        $enrollmentCutoff = $billingMonth->endOfMonth()->toDateString();
        $timestamp = now();
        $createdCount = 0;

        Enrollment::query()
            ->where('status', 'active')
            ->whereDate('enrolled_at', '<=', $enrollmentCutoff)
            ->whereHas('course', static function (Builder $query): void {
                $query->where('is_active', true);
            })
            ->with('course')
            ->chunkById(500, function (Collection $enrollments) use (
                $month,
                $dueDate,
                $timestamp,
                &$createdCount,
            ): void {
                foreach ($enrollments as $enrollment) {
                    if ($enrollment->course === null) {
                        throw new LogicException(
                            "Enrollment {$enrollment->getKey()} has no associated course.",
                        );
                    }

                    $monthlyFeeCents = self::toMinorUnits((string) $enrollment->course->monthly_fee);

                    if ($monthlyFeeCents < 0) {
                        throw new LogicException("Course {$enrollment->course_id} has a negative monthly fee.");
                    }

                    $amountDueCents = match ($enrollment->fee_type) {
                        'full' => $monthlyFeeCents,
                        'half_card' => intdiv($monthlyFeeCents + 1, 2),
                        'free_card' => 0,
                        default => throw new LogicException(
                            "Enrollment {$enrollment->getKey()} has an unsupported fee type.",
                        ),
                    };

                    $invoice = Invoice::query()->firstOrCreate(
                        [
                            'student_id' => $enrollment->student_id,
                            'course_id' => $enrollment->course_id,
                            'billing_month' => $month,
                        ],
                        [
                            'fee_type_snapshot' => $enrollment->fee_type,
                            'amount_due' => self::formatMinorUnits($amountDueCents),
                            'due_date' => $dueDate,
                            'status' => $enrollment->fee_type === 'free_card' ? 'waived' : 'unpaid',
                            'created_at' => $timestamp,
                            'updated_at' => $timestamp,
                        ],
                    );

                    if ($invoice->wasRecentlyCreated) {
                        $createdCount++;
                    }
                }
            });

        $this->info("Created {$createdCount} invoices for {$month}.");

        return self::SUCCESS;
    }

    private static function toMinorUnits(string $amount): int
    {
        if (preg_match('/^(\d+)\.(\d{2})$/D', $amount, $parts) !== 1) {
            throw new LogicException("Invalid decimal amount: {$amount}");
        }

        return ((int) $parts[1] * 100) + (int) $parts[2];
    }

    private static function formatMinorUnits(int $amount): string
    {
        return sprintf('%d.%02d', intdiv($amount, 100), $amount % 100);
    }
}
