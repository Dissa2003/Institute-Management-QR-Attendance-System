<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\PortalDataService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use LogicException;

class ClassSessionController
{
    public function index(Request $request, PortalDataService $portalData): Response
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new LogicException('An authenticated user is required to view class sessions.');
        }

        $forTeacher = $user->hasRole('teacher');

        return Inertia::render('Sessions/Index', [
            'sessions' => $portalData->sessions($user, $forTeacher),
            'teacherView' => $forTeacher,
        ]);
    }
}
