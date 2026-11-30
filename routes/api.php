<?php

declare(strict_types=1);

use App\Http\Controllers\Api\V1\AttendanceScanController;
use App\Http\Controllers\Api\V1\AuthTokenController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::post('/auth/token', [AuthTokenController::class, 'store'])
        ->middleware('throttle:10,1')
        ->name('api.v1.auth.token.store');

    Route::delete('/auth/token', [AuthTokenController::class, 'destroy'])
        ->middleware('auth:sanctum')
        ->name('api.v1.auth.token.destroy');

    Route::post('/attendance/scan', AttendanceScanController::class)
        ->middleware(['auth:sanctum', 'ability:attendance:scan'])
        ->name('api.v1.attendance.scan');
});
