<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StudentIndexRequest;
use App\Models\Student;
use App\Services\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class StudentController
{
    public function index(StudentIndexRequest $request, PortalDataService $portalData): Response
    {
        return Inertia::render('Students/Index', [
            'students' => $portalData->students($request->validated('search')),
            'search' => $request->validated('search') ?? '',
        ]);
    }

    public function qrPass(Student $student): Response
    {
        $student->load(['user', 'guardian', 'enrollments.course']);

        return Inertia::render('Students/QrPass', ['student' => $student]);
    }
}
