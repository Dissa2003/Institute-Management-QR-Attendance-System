<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('teacher_payout_ledgers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('payment_id')->unique()->constrained();
            $table->foreignId('teacher_id')->constrained();
            $table->foreignId('course_id')->constrained();
            $table->decimal('gross_amount', 10, 2);
            $table->decimal('commission_rate', 5, 2);
            $table->decimal('teacher_share', 10, 2);
            $table->decimal('institute_share', 10, 2);
            $table->enum('status', ['accrued', 'settled'])->default('accrued');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('teacher_payout_ledgers');
    }
};
