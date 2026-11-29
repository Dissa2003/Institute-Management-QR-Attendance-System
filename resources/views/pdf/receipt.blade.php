<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Payment receipt {{ $payment->receipt_number }}</title>
    <style>
        @page {
            margin: 36px;
        }

        body {
            color: #1f2937;
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            line-height: 1.5;
        }

        .receipt {
            border: 1px solid #d1d5db;
            padding: 28px;
            position: relative;
        }

        .header {
            border-bottom: 2px solid #1f2937;
            margin-bottom: 24px;
            padding-bottom: 16px;
            text-align: center;
        }

        .header h1 {
            font-size: 22px;
            margin: 0;
        }

        .header p {
            color: #6b7280;
            margin: 4px 0 0;
        }

        .receipt-number {
            background: #f3f4f6;
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 20px;
            padding: 10px 12px;
        }

        table {
            border-collapse: collapse;
            width: 100%;
        }

        td {
            border-bottom: 1px solid #e5e7eb;
            padding: 9px 4px;
            vertical-align: top;
        }

        td:first-child {
            color: #4b5563;
            width: 38%;
        }

        .amount {
            font-size: 16px;
            font-weight: bold;
        }

        .footer {
            border-top: 1px solid #d1d5db;
            color: #6b7280;
            font-size: 10px;
            margin-top: 32px;
            padding-top: 12px;
            text-align: center;
        }

        .watermark {
            color: #9ca3af;
            font-size: 9px;
            letter-spacing: 1px;
            margin-top: 6px;
            text-transform: uppercase;
        }
    </style>
</head>
<body>
    <main class="receipt">
        <header class="header">
            <h1>{{ config('app.name', 'Institute') }}</h1>
            <p>Official payment receipt</p>
        </header>

        <div class="receipt-number">
            Receipt number: {{ $payment->receipt_number }}
        </div>

        <table>
            <tbody>
                <tr>
                    <td>Payment timestamp</td>
                    <td>{{ $payment->paid_at->format('Y-m-d H:i:s') }}</td>
                </tr>
                <tr>
                    <td>Student name</td>
                    <td>{{ $payment->invoice->student->user->name }}</td>
                </tr>
                <tr>
                    <td>Registration number</td>
                    <td>{{ $payment->invoice->student->registration_number }}</td>
                </tr>
                <tr>
                    <td>Course</td>
                    <td>{{ $payment->invoice->course->title }}</td>
                </tr>
                <tr>
                    <td>Billing month</td>
                    <td>{{ $payment->invoice->billing_month }}</td>
                </tr>
                <tr>
                    <td>Fee tier</td>
                    <td>
                        {{ $payment->invoice->fee_type_snapshot
                            ? ucwords(str_replace('_', ' ', $payment->invoice->fee_type_snapshot))
                            : 'Not recorded' }}
                    </td>
                </tr>
                <tr>
                    <td>Amount paid</td>
                    <td class="amount">LKR {{ $payment->amount_paid }}</td>
                </tr>
                <tr>
                    <td>Payment method</td>
                    <td>{{ ucwords(str_replace('_', ' ', $payment->payment_method)) }}</td>
                </tr>
                <tr>
                    <td>Cashier</td>
                    <td>{{ $payment->receivedBy->name }}</td>
                </tr>
            </tbody>
        </table>

        <footer class="footer">
            Thank you for your payment.
            <div class="watermark">System Generated Official Receipt</div>
        </footer>
    </main>
</body>
</html>
