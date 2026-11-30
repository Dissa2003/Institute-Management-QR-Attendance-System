<?php

declare(strict_types=1);

namespace App\Providers;

use App\Contracts\SmsGatewayInterface;
use App\Models\TeacherPayoutLedger;
use App\Policies\TeacherPayoutLedgerPolicy;
use App\Services\Sms\LogSmsDriver;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(SmsGatewayInterface::class, LogSmsDriver::class);
    }

    public function boot(): void
    {
        Gate::policy(TeacherPayoutLedger::class, TeacherPayoutLedgerPolicy::class);

        Date::use(CarbonImmutable::class);
        DB::prohibitDestructiveCommands(app()->isProduction());

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)->mixedCase()->letters()->numbers()->symbols()->uncompromised()
            : null);
    }
}
