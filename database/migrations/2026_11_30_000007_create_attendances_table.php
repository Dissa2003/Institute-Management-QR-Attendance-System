<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('attendances', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('student_id')->constrained();
            $table->foreignId('class_session_id')->constrained();
            $table->foreignId('scanned_by')->constrained('users');
            $table->timestamp('scanned_at');
            $table->enum('fee_status_snapshot', ['paid', 'grace_period', 'unpaid', 'free_card']);
            $table->timestamps();

            $table->unique(
                ['student_id', 'class_session_id'],
                'attendances_student_session_unique',
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('attendances');
    }
};
