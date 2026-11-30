<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Payment;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class PaymentReceiptController
{
    public function __invoke(Request $request, Payment $payment): Response
    {
        $payment->loadMissing([
            'receivedBy',
            'invoice.student.user',
            'invoice.course',
        ]);

        $user = $request->user();
        $student = $payment->invoice?->student;
        $userId = $user?->getAuthIdentifier();

        abort_unless(
            $userId !== null
                && (
                    (string) $payment->received_by === (string) $userId
                    || (string) $student?->user_id === (string) $userId
                    || $user?->can('view-all-ledgers') === true
                ),
            Response::HTTP_FORBIDDEN,
        );

        return Pdf::loadView('pdf.receipt', ['payment' => $payment])
            ->download("{$payment->receipt_number}.pdf");
    }
}
