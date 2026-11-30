<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAttendanceScanRequest extends FormRequest
{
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
