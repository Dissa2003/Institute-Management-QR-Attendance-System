<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\PortalDataService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use LogicException;

class DashboardController
{
    public function __invoke(Request $request, PortalDataService $portalData): Response
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new LogicException('An authenticated user is required to view the dashboard.');
        }

        abort_unless($user->hasAnyRole(['admin', 'staff', 'teacher', 'student']), 403);

        return Inertia::render('Dashboard', $portalData->dashboard($user));
    }
}
