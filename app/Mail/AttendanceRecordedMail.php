<?php

declare(strict_types=1);

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AttendanceRecordedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public readonly string $studentName,
        public readonly string $courseTitle,
        public readonly string $checkInTime,
        public readonly string $feeStatusNote,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Attendance recorded');
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.attendance-recorded',
            text: 'mail.attendance-recorded-text',
            with: [
                'studentName' => $this->studentName,
                'courseTitle' => $this->courseTitle,
                'checkInTime' => $this->checkInTime,
                'feeStatusNote' => $this->feeStatusNote,
            ],
        );
    }
}
