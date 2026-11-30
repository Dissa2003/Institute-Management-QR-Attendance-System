<?php

declare(strict_types=1);

namespace App\Services\Sms;

use App\Contracts\SmsGatewayInterface;
use Illuminate\Support\Facades\Log;

class LogSmsDriver implements SmsGatewayInterface
{
    public function send(string $phoneNumber, string $message): bool
    {
        Log::channel('sms')->info('sms.sent', [
            'phone_number' => $phoneNumber,
            'message' => $message,
        ]);

        return true;
    }
}
