<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\TeacherPayoutLedger;
use App\Models\User;

class TeacherPayoutLedgerPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'teacher']);
    }

    public function view(User $user, TeacherPayoutLedger $ledger): bool
    {
        return $user->hasRole('admin')
            || (
                $user->hasRole('teacher')
                && (string) $ledger->teacher?->user_id === (string) $user->getKey()
            );
    }

    public function create(User $user): bool
    {
        return false;
    }

    public function update(User $user, TeacherPayoutLedger $ledger): bool
    {
        return false;
    }

    public function delete(User $user, TeacherPayoutLedger $ledger): bool
    {
        return false;
    }
}
