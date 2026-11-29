<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Invoice;
use App\Models\Payment;
use App\Models\Teacher;
use App\Models\User;
use DomainException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use LogicException;

class BillingService
{
    public function recordPayment(
        int $invoiceId,
        User $staffUser,
        string $paymentMethod = 'cash',
    ): Payment {
        if (! in_array($paymentMethod, ['cash', 'bank_transfer'], true)) {
            throw ValidationException::withMessages([
                'payment_method' => 'The payment method must be cash or bank_transfer.',
            ]);
        }

        if (! $staffUser->exists || $staffUser->getKey() === null) {
            throw new LogicException('A persisted staff user is required to record a payment.');
        }

        return DB::transaction(function () use ($invoiceId, $staffUser, $paymentMethod): Payment {
            $invoice = Invoice::query()
                ->whereKey($invoiceId)
                ->lockForUpdate()
                ->firstOrFail();

            if ($invoice->status !== 'unpaid') {
                throw ValidationException::withMessages([
                    'invoice' => 'Only unpaid invoices can receive a payment.',
                ]);
            }

            if ($invoice->payment()->exists()) {
                throw new LogicException('The unpaid invoice already has a payment record.');
            }

            $invoice->load('course.teacher');
            $course = $invoice->course;

            if ($course === null) {
                throw new LogicException("Invoice {$invoiceId} has no associated course.");
            }

            $teacher = $course->teacher;

            if (! $teacher instanceof Teacher) {
                throw new LogicException("Course {$course->getKey()} has no associated teacher.");
            }

            $grossCents = self::toMinorUnits((string) $invoice->amount_due);

            if ($grossCents <= 0) {
                throw ValidationException::withMessages([
                    'invoice' => 'An invoice with no positive balance cannot be paid.',
                ]);
            }

            $commissionRate = $course->effectiveCommissionRate();
            $commissionRateHundredths = self::toMinorUnits($commissionRate);

            if ($commissionRateHundredths > 10000) {
                throw new DomainException('The commission rate must not exceed 100 percent.');
            }

            $teacherShareCents = intdiv(
                ($grossCents * $commissionRateHundredths) + 5000,
                10000,
            );
            $instituteShareCents = $grossCents - $teacherShareCents;
            $paidAt = now();

            $payment = Payment::query()->create([
                'invoice_id' => $invoice->getKey(),
                'received_by' => $staffUser->getKey(),
                'amount_paid' => self::formatMinorUnits($grossCents),
                'payment_method' => $paymentMethod,
                'receipt_number' => sprintf(
                    'RCP-%s-%s',
                    $paidAt->format('Ym'),
                    Str::upper((string) Str::uuid()),
                ),
                'paid_at' => $paidAt,
            ]);

            $payment->payoutLedger()->create([
                'teacher_id' => $teacher->getKey(),
                'course_id' => $course->getKey(),
                'gross_amount' => self::formatMinorUnits($grossCents),
                'commission_rate' => $commissionRate,
                'teacher_share' => self::formatMinorUnits($teacherShareCents),
                'institute_share' => self::formatMinorUnits($instituteShareCents),
                'status' => 'accrued',
            ]);

            $invoice->status = 'paid';
            $invoice->save();

            return $payment;
        });
    }

    private static function toMinorUnits(string $amount): int
    {
        if (preg_match('/^(\d+)\.(\d{2})$/D', $amount, $parts) !== 1) {
            throw new DomainException("Invalid decimal amount: {$amount}");
        }

        return ((int) $parts[1] * 100) + (int) $parts[2];
    }

    private static function formatMinorUnits(int $amount): string
    {
        return sprintf('%d.%02d', intdiv($amount, 100), $amount % 100);
    }
}
