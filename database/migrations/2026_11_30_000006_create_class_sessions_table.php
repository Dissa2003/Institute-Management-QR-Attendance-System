<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('class_sessions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('course_id')->constrained();
            $table->date('session_date');
            $table->time('starts_at');
            $table->time('ends_at');
            $table->enum('status', ['scheduled', 'open', 'closed'])->default('open');
            $table->timestamps();

            $table->index(['course_id', 'session_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('class_sessions');
    }
};
