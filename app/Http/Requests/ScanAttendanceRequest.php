<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Laravel\Sanctum\PersonalAccessToken;

class ScanAttendanceRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user instanceof User
            && $user->currentAccessToken() instanceof PersonalAccessToken
            && $user->tokenCan('attendance:scan');
    }

    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'qr_token' => ['required', 'uuid'],
            'class_session_id' => ['required', 'integer', 'exists:class_sessions,id'],
        ];
    }
}
