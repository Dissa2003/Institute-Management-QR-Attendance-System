<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\ClassSession;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Guardian;
use App\Models\Invoice;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $admin = $this->user('Institute Admin', 'admin@institute.test', 'admin');
        $staff = $this->user('Institute Staff', 'staff@institute.test', 'staff');
        $teacherUser = $this->user('Demo Teacher', 'teacher@institute.test', 'teacher');
        $studentUser = $this->user('Demo Student', 'student@institute.test', 'student');

        $guardian = Guardian::query()->firstOrCreate(
            ['phone' => '+94770000001'],
            ['name' => 'Demo Guardian', 'email' => 'guardian@institute.test'],
        );

        $student = Student::query()->firstOrCreate(
            ['user_id' => $studentUser->getKey()],
            [
                'guardian_id' => $guardian->getKey(),
                'registration_number' => 'STU-DEMO-0001',
                'status' => 'active',
            ],
        );

        $teacher = Teacher::query()->firstOrCreate(
            ['user_id' => $teacherUser->getKey()],
            ['subject_specialty' => 'Mathematics', 'default_commission_rate' => '70.00'],
        );

        $course = Course::query()->firstOrCreate(
            ['code' => 'MATH-DEMO'],
            [
                'teacher_id' => $teacher->getKey(),
                'title' => 'Mathematics',
                'monthly_fee' => '12000.00',
                'commission_rate_override' => null,
                'schedule_summary' => 'Weekdays, 4:00 PM',
                'is_active' => true,
            ],
        );

        Enrollment::query()->firstOrCreate(
            ['student_id' => $student->getKey(), 'course_id' => $course->getKey()],
            ['fee_type' => 'full', 'enrolled_at' => today()->toDateString(), 'status' => 'active'],
        );

        ClassSession::query()->firstOrCreate(
            ['course_id' => $course->getKey(), 'session_date' => today()->toDateString()],
            ['starts_at' => '16:00:00', 'ends_at' => '18:00:00', 'status' => 'open'],
        );

        Invoice::query()->firstOrCreate(
            [
                'student_id' => $student->getKey(),
                'course_id' => $course->getKey(),
                'billing_month' => now()->format('Y-m'),
            ],
            [
                'fee_type_snapshot' => 'full',
                'amount_due' => '12000.00',
                'due_date' => now()->startOfMonth()->toDateString(),
                'status' => 'unpaid',
            ],
        );

        $admin->syncRoles('admin');
        $staff->syncRoles('staff');
        $teacherUser->syncRoles('teacher');
        $studentUser->syncRoles('student');
    }

    private function user(string $name, string $email, string $role): User
    {
        $user = User::query()->firstOrCreate(
            ['email' => $email],
            ['name' => $name, 'password' => 'password'],
        );

        $user->forceFill(['email_verified_at' => now()])->save();
        $user->syncRoles($role);

        return $user;
    }
}
