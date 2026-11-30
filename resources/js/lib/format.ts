export function formatLkr(amount: string | number): string {
    return `LKR ${new Intl.NumberFormat('en-LK', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(amount))}`;
}

export function feeTypeLabel(feeType: string): string {
    return {
        full: 'Full',
        half_card: 'Half Card',
        free_card: 'Free Card',
    }[feeType] ?? feeType;
}

export function feeStatusLabel(status: string): string {
    return {
        paid: 'Paid',
        grace_period: 'Grace Period',
        unpaid: 'Unpaid',
        free_card: 'Free Card',
    }[status] ?? status;
}
