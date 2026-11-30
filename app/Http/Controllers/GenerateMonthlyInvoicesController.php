<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Illuminate\Console\Command;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Artisan;
use RuntimeException;

class GenerateMonthlyInvoicesController extends Controller
{
    public function __invoke(): RedirectResponse
    {
        $exitCode = Artisan::call('invoices:generate');
        $output = trim(Artisan::output());

        if ($exitCode !== Command::SUCCESS) {
            throw new RuntimeException("Invoice generation failed: {$output}");
        }

        return redirect()->back()->with('success', $output);
    }
}
