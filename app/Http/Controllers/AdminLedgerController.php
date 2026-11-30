<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\TeacherPayoutLedger;
use App\Services\PortalDataService;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminLedgerController
{
    public function __invoke(PortalDataService $portalData): Response
    {
        Gate::authorize('viewAny', TeacherPayoutLedger::class);

        return Inertia::render('Admin/Ledgers', [
            'ledger' => $portalData->allLedgers(),
        ]);
    }
}
