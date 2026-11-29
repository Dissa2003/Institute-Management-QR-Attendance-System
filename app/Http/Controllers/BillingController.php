<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StorePaymentRequest;
use App\Models\Invoice;
use App\Models\User;
use App\Services\BillingService;
use Illuminate\Http\JsonResponse;
use LogicException;

class BillingController
{
    public function store(
        StorePaymentRequest $request,
        Invoice $invoice,
        BillingService $billingService,
    ): JsonResponse {
        $staffUser = $request->user();

        if (! $staffUser instanceof User) {
            throw new LogicException('An authenticated staff user is required to collect fees.');
        }

        $validated = $request->validated();
        $payment = $billingService->recordPayment(
            (int) $invoice->getKey(),
            $staffUser,
            $validated['payment_method'],
        );

        return response()->json([
            'payment' => $payment,
            'receipt_url' => route('payments.receipt', $payment),
        ], JsonResponse::HTTP_CREATED);
    }
}
