<?php

declare(strict_types=1);

use App\Http\Controllers\AdminLedgerController;
use App\Http\Controllers\AttendanceScannerController;
use App\Http\Controllers\BillingController;
use App\Http\Controllers\BillingPageController;
use App\Http\Controllers\ClassSessionController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GenerateMonthlyInvoicesController;
use App\Http\Controllers\LiveScannerController;
use App\Http\Controllers\PaymentReceiptController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\StudentPortalController;
use App\Http\Controllers\TeacherLedgerController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function (): void {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    Route::middleware('role:admin|staff')->group(function (): void {
        Route::get('/students', [StudentController::class, 'index'])->name('students.index');
        Route::get('/students/{student}/qr-pass', [StudentController::class, 'qrPass'])->name('students.qr-pass');
        Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
        Route::post('/courses/{course}/sessions/today', [CourseController::class, 'openTodaySession'])
            ->name('courses.sessions.today');
        Route::get('/sessions', [ClassSessionController::class, 'index'])->name('sessions.index');
        Route::get('/scanner', LiveScannerController::class)->name('scanner.index');
        Route::post('/attendance/scan', [AttendanceScannerController::class, 'scan'])
            ->name('attendance.scan');
        Route::get('/attendance/sessions/{classSession}/recent-scans', [AttendanceScannerController::class, 'recentScans'])
            ->name('attendance.recent-scans');
        Route::get('/billing/invoices', [BillingPageController::class, 'index'])->name('billing.invoices.index');
        Route::post('/billing/invoices/{invoice}/payments', [BillingController::class, 'store'])
            ->name('billing.payments.store');
        Route::middleware('role:admin')->post('/billing/invoices/generate', GenerateMonthlyInvoicesController::class)
            ->name('billing.invoices.generate');
    });

    Route::middleware('role:admin')->get('/admin/ledgers', AdminLedgerController::class)
        ->name('admin.ledgers.index');

    Route::middleware('role:teacher')->group(function (): void {
        Route::get('/teacher/ledger', TeacherLedgerController::class)->name('teacher.ledger');
        Route::get('/my-classes', [ClassSessionController::class, 'index'])->name('teacher.sessions.index');
    });

    Route::middleware('role:student')->get('/portal', StudentPortalController::class)
        ->name('student.portal');

    Route::get('/payments/{payment}/receipt', PaymentReceiptController::class)
        ->name('payments.receipt');
});

require __DIR__.'/settings.php';
