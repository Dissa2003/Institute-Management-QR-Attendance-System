<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    /** @var list<string> */
    protected $fillable = [
        'teacher_id',
        'title',
        'code',
        'monthly_fee',
        'commission_rate_override',
        'schedule_summary',
        'is_active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'monthly_fee' => 'decimal:2',
            'commission_rate_override' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function effectiveCommissionRate(): string
    {
        return $this->commission_rate_override ?? $this->teacher->default_commission_rate;
    }

    /**
     * @return BelongsTo<Teacher, $this>
     */
    public function teacher(): BelongsTo
    {
        return $this->belongsTo(Teacher::class);
    }

    /**
     * @return HasMany<Enrollment, $this>
     */
    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    /**
     * @return HasMany<ClassSession, $this>
     */
    public function classSessions(): HasMany
    {
        return $this->hasMany(ClassSession::class);
    }

    /**
     * @return HasMany<Invoice, $this>
     */
    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }

    /**
     * @return HasMany<TeacherPayoutLedger, $this>
     */
    public function payoutLedgers(): HasMany
    {
        return $this->hasMany(TeacherPayoutLedger::class);
    }
}
