<?php

declare(strict_types=1);

namespace App\Contracts;

interface SmsGatewayInterface
{
    public function send(string $phoneNumber, string $message): bool;
}
