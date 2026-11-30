<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BillingInvoiceIndexRequest extends FormRequest
{
    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:100'],
            'billing_month' => ['nullable', 'date_format:Y-m'],
            'status' => ['nullable', 'string', 'in:all,unpaid,paid,waived'],
        ];
    }
}
