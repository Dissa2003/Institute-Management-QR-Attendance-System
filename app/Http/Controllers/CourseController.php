<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Course;
use App\Services\PortalDataService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CourseController
{
    public function index(PortalDataService $portalData): Response
    {
        return Inertia::render('Courses/Index', ['courses' => $portalData->courses()]);
    }

    public function openTodaySession(Course $course, PortalDataService $portalData): RedirectResponse
    {
        $session = $portalData->openTodaySession($course);

        return redirect()
            ->route('sessions.index')
            ->with('success', "Today's session is open for {$course->title} ({$session->session_date->format('Y-m-d')}).");
    }
}
