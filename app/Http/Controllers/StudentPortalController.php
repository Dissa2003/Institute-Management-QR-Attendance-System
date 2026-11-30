<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use LogicException;

class StudentPortalController
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new LogicException('An authenticated student is required to view the portal.');
        }

        $student = Student::query()
            ->with([
                'user',
                'enrollments.course',
                'attendances.classSession.course',
                'invoices.course',
                'invoices.payment',
            ])
            ->where('user_id', $user->getKey())
            ->firstOrFail();

        return Inertia::render('Student/Portal', ['student' => $student]);
    }
}
