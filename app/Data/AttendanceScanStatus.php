<?php

declare(strict_types=1);

namespace App\Data;

enum AttendanceScanStatus: string
{
    case MarkedPaid = 'marked_paid';
    case MarkedFreeCard = 'marked_free_card';
    case MarkedGracePeriod = 'marked_grace_period';
    case MarkedUnpaidWarning = 'marked_unpaid_warning';
    case Duplicate = 'duplicate';
    case NotEnrolled = 'not_enrolled';
    case InvalidQr = 'invalid_qr';
}
