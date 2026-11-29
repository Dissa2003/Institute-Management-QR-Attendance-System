<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('student_id')->constrained();
            $table->foreignId('course_id')->constrained();
            $table->char('billing_month', 7);
            $table->decimal('amount_due', 10, 2);
            $table->date('due_date');
            $table->enum('status', ['unpaid', 'paid', 'waived'])->default('unpaid');
            $table->timestamps();

            $table->unique(['student_id', 'course_id', 'billing_month']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
