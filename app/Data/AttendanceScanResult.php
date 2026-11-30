<?php

declare(strict_types=1);

namespace App\Data;

final readonly class AttendanceScanResult
{
    /**
     * @param  array{name: string, registration_number: string}|null  $studentSummary
     */
    public function __construct(
        public AttendanceScanStatus $status,
        public int $httpStatusCode,
        public string $message,
        public ?array $studentSummary,
        public ?string $feeStatusSnapshot,
    ) {}
}
