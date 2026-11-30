<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\TeacherPayoutLedger;
use App\Models\User;
use App\Services\PortalDataService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use LogicException;

class TeacherLedgerController
{
    public function __invoke(Request $request, PortalDataService $portalData): Response
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new LogicException('An authenticated teacher is required to view a payout ledger.');
        }

        Gate::authorize('viewAny', TeacherPayoutLedger::class);

        return Inertia::render('Teacher/Ledger', [
            'ledger' => $portalData->teacherLedger($user),
            'totalAccrued' => $portalData->teacherCommissionTotal($user),
        ]);
    }
}
