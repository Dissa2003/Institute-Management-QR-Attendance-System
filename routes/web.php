<?php

declare(strict_types=1);

use App\Http\Controllers\BillingController;
use App\Http\Controllers\PaymentReceiptController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function (): void {
    Route::post('/billing/invoices/{invoice}/payments', [BillingController::class, 'store'])
        ->name('billing.payments.store');

    Route::get('/payments/{payment}/receipt', PaymentReceiptController::class)
        ->name('payments.receipt');
});
