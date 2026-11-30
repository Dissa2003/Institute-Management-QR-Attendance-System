<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\BillingInvoiceIndexRequest;
use App\Services\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class BillingPageController
{
    public function index(
        BillingInvoiceIndexRequest $request,
        PortalDataService $portalData,
    ): Response {
        $filters = $request->validated();

        return Inertia::render('Billing/Index', [
            'invoices' => $portalData->invoices(
                $filters['search'] ?? null,
                $filters['billing_month'] ?? null,
                $filters['status'] ?? 'all',
            ),
            'filters' => [
                'search' => $filters['search'] ?? '',
                'billing_month' => $filters['billing_month'] ?? '',
                'status' => $filters['status'] ?? 'all',
            ],
        ]);
    }
}
