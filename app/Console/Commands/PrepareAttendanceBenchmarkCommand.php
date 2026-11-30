<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\ClassSession;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Guardian;
use App\Models\Student;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use RuntimeException;

class PrepareAttendanceBenchmarkCommand extends Command
{
    protected $signature = 'benchmark:prepare';

    protected $description = 'Prepare isolated students and a Sanctum token for attendance load tests';

    public function handle(): int
    {
        $staff = User::query()->where('email', 'staff@institute.test')->first();

        if (! $staff instanceof User || ! $staff->hasAnyRole(['admin', 'staff'])) {
            $this->error('Seed the demo staff account before preparing a benchmark.');

            return self::FAILURE;
        }

        $course = Course::query()
            ->where('is_active', true)
            ->orderBy('id')
            ->first();

        if (! $course instanceof Course) {
            $this->error('Create or seed at least one active course before preparing a benchmark.');

            return self::FAILURE;
        }

        $payload = DB::transaction(function () use ($course, $staff): array {
            $startsAt = now();
            $session = ClassSession::query()->create([
                'course_id' => $course->getKey(),
                'session_date' => today()->toDateString(),
                'starts_at' => $startsAt->format('H:i:s'),
                'ends_at' => $startsAt->copy()->addHour()->format('H:i:s'),
                'status' => 'open',
            ]);

            $qrTokens = [];

            for ($number = 1; $number <= 100; $number++) {
                $suffix = str_pad((string) $number, 3, '0', STR_PAD_LEFT);
                $user = User::query()->firstOrCreate(
                    ['email' => "benchmark.student.{$suffix}@institute.test"],
                    [
                        'name' => "Benchmark Student {$suffix}",
                        'password' => Str::random(64),
                    ],
                );
                $user->forceFill(['email_verified_at' => now()])->save();

                $guardian = Guardian::query()->firstOrCreate(
                    ['phone' => "+947799900{$suffix}"],
                    [
                        'name' => "Benchmark Guardian {$suffix}",
                        'email' => "benchmark.guardian.{$suffix}@institute.test",
                    ],
                );

                $student = Student::query()->firstOrCreate(
                    ['user_id' => $user->getKey()],
                    [
                        'guardian_id' => $guardian->getKey(),
                        'registration_number' => "STU-BENCH-{$suffix}",
                        'status' => 'active',
                    ],
                );

                Enrollment::query()->updateOrCreate(
                    [
                        'student_id' => $student->getKey(),
                        'course_id' => $course->getKey(),
                    ],
                    [
                        'fee_type' => 'full',
                        'enrolled_at' => today()->toDateString(),
                        'status' => 'active',
                    ],
                );

                $qrTokens[] = $student->qr_token;
            }

            $staff->tokens()->where('name', 'benchmark-scanner')->delete();
            $token = $staff->createToken(
                'benchmark-scanner',
                ['attendance:scan'],
            )->plainTextToken;

            return [
                'token' => $token,
                'class_session_id' => (int) $session->getKey(),
                'qr_tokens' => $qrTokens,
            ];
        });

        $payloadPath = base_path('benchmarks/payloads.json');
        File::ensureDirectoryExists(dirname($payloadPath));
        $encodedPayload = json_encode(
            $payload,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR,
        );

        if (! is_string($encodedPayload)) {
            throw new RuntimeException('Benchmark payload could not be encoded as JSON.');
        }

        if (File::put($payloadPath, $encodedPayload) === false) {
            throw new RuntimeException("Unable to write benchmark payload to {$payloadPath}.");
        }

        $this->info(sprintf(
            'Prepared session %d with %d unique QR tokens. Payload written to benchmarks/payloads.json.',
            $payload['class_session_id'],
            count($payload['qr_tokens']),
        ));

        return self::SUCCESS;
    }
}
