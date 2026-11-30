<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            'manage-courses',
            'manage-students',
            'scan-attendance',
            'collect-fees',
            'view-all-ledgers',
            'view-own-ledger',
            'view-own-portal',
        ];

        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission, 'web');
        }

        $roles = [
            'admin' => $permissions,
            'staff' => ['manage-students', 'scan-attendance', 'collect-fees'],
            'teacher' => ['view-own-ledger'],
            'student' => ['view-own-portal'],
        ];

        foreach ($roles as $roleName => $rolePermissions) {
            Role::findOrCreate($roleName, 'web')
                ->syncPermissions($rolePermissions);
        }
    }
}
