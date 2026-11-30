import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FileText, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { formatLkr } from '@/lib/format';
import type { BillingIndexProps, FeeType, InvoiceRecord } from '@/types/models';

const feeTypeLabels: Record<FeeType, string> = {
    full: 'Full',
    half_card: 'Half Card',
    free_card: 'Free Card',
};

function statusBadgeClass(status: InvoiceRecord['status']): string {
    switch (status) {
        case 'unpaid':
            return 'border-amber-600 bg-amber-100 text-amber-950';
        case 'paid':
            return 'border-emerald-600 bg-emerald-100 text-emerald-900';
        case 'waived':
            return 'border-slate-400 bg-slate-100 text-slate-800';
    }
}

export default function BillingIndex({ invoices, filters }: BillingIndexProps) {
    const { auth } = usePage().props;
    const isAdmin = auth.roles.includes('admin');
    const [search, setSearch] = useState(filters.search);
    const [billingMonth, setBillingMonth] = useState(filters.billing_month);
    const [status, setStatus] = useState(filters.status);
    const [selectedInvoice, setSelectedInvoice] =
        useState<InvoiceRecord | null>(null);
    const [paymentError, setPaymentError] = useState<string | null>(null);
    const paymentForm = useForm<{
        payment_method: 'cash' | 'bank_transfer';
    }>({
        payment_method: 'cash',
    });

    useEffect(() => {
        setSearch(filters.search);
        setBillingMonth(filters.billing_month);
        setStatus(filters.status);
    }, [filters]);

    const applyFilters = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get(
            '/billing/invoices',
            {
                search: search.trim() || undefined,
                billing_month: billingMonth || undefined,
                status,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const collectPayment = () => {
        if (!selectedInvoice) {
            return;
        }

        setPaymentError(null);
        paymentForm.post(`/billing/invoices/${selectedInvoice.id}/payments`, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedInvoice(null);
                paymentForm.reset();
            },
            onError: (errors) => {
                setPaymentError(
                    errors.invoice ??
                        errors.payment_method ??
                        'Payment could not be recorded.',
                );
            },
        });
    };

    return (
        <AppLayout>
            <Head title="Billing & Invoices" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Billing & Invoices
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Find invoices, collect fees, and download receipts.
                        </p>
                    </div>
                    {isAdmin && (
                        <Button
                            type="button"
                            onClick={() =>
                                router.post(
                                    '/billing/invoices/generate',
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                        >
                            <FileText />
                            Generate Current Month Invoices
                        </Button>
                    )}
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Invoice register</CardTitle>
                        <CardDescription>
                            Search by student name or registration number, then
                            narrow by month and payment status.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <form
                            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(16rem,1fr)_12rem_12rem_auto]"
                            onSubmit={applyFilters}
                        >
                            <div className="relative">
                                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    aria-label="Search students"
                                    className="pl-9"
                                    placeholder="Student name or registration number"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                />
                            </div>
                            <Input
                                aria-label="Billing month"
                                type="month"
                                value={billingMonth}
                                onChange={(event) =>
                                    setBillingMonth(event.target.value)
                                }
                            />
                            <select
                                aria-label="Invoice status"
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs"
                                value={status}
                                onChange={(event) =>
                                    setStatus(
                                        event.target.value as
                                            | 'all'
                                            | InvoiceRecord['status'],
                                    )
                                }
                            >
                                <option value="all">All statuses</option>
                                <option value="unpaid">Unpaid</option>
                                <option value="paid">Paid</option>
                                <option value="waived">Waived</option>
                            </select>
                            <div className="flex gap-2">
                                <Button type="submit">Apply filters</Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setSearch('');
                                        setBillingMonth('');
                                        setStatus('all');
                                        router.get(
                                            '/billing/invoices',
                                            {},
                                            {
                                                preserveScroll: true,
                                                replace: true,
                                            },
                                        );
                                    }}
                                >
                                    Clear
                                </Button>
                            </div>
                        </form>

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Month</TableHead>
                                    <TableHead>Fee type</TableHead>
                                    <TableHead>Amount due (LKR)</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Action
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.data.map((invoice) => (
                                    <TableRow key={invoice.id}>
                                        <TableCell>
                                            <p className="font-medium">
                                                {invoice.student?.user?.name ??
                                                    'Student'}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {invoice.student
                                                    ?.registration_number ??
                                                    '—'}
                                            </p>
                                        </TableCell>
                                        <TableCell>
                                            {invoice.course?.title ?? 'Course'}
                                        </TableCell>
                                        <TableCell>
                                            {invoice.billing_month}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">
                                                {
                                                    feeTypeLabels[
                                                        invoice.fee_type_snapshot ??
                                                            'full'
                                                    ]
                                                }
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-medium tabular-nums">
                                            {formatLkr(invoice.amount_due)}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className={`capitalize ${statusBadgeClass(invoice.status)}`}
                                            >
                                                {invoice.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {invoice.status === 'unpaid' ? (
                                                <Button
                                                    size="sm"
                                                    onClick={() => {
                                                        setPaymentError(null);
                                                        paymentForm.reset();
                                                        setSelectedInvoice(
                                                            invoice,
                                                        );
                                                    }}
                                                >
                                                    Collect Payment
                                                </Button>
                                            ) : invoice.payment ? (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/payments/${invoice.payment.id}/receipt`}
                                                    >
                                                        Download Receipt
                                                    </Link>
                                                </Button>
                                            ) : (
                                                <span className="text-muted-foreground">
                                                    —
                                                </span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {invoices.data.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            className="h-24 text-center text-muted-foreground"
                                        >
                                            No invoices match these filters.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination paginator={invoices} />
                    </CardContent>
                </Card>
            </main>

            <Dialog
                open={selectedInvoice !== null}
                onOpenChange={(open) => {
                    if (!open && !paymentForm.processing) {
                        setSelectedInvoice(null);
                        setPaymentError(null);
                    }
                }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Collect invoice payment</DialogTitle>
                        <DialogDescription>
                            Record a payment against this unpaid invoice. A
                            receipt and teacher ledger entry will be created.
                        </DialogDescription>
                    </DialogHeader>

                    {selectedInvoice && (
                        <div className="space-y-4">
                            <div className="rounded-lg border bg-muted/40 p-4">
                                <div className="font-medium">
                                    {selectedInvoice.student?.user?.name ??
                                        'Student'}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {
                                        selectedInvoice.student
                                            ?.registration_number
                                    }
                                    {' · '}
                                    {selectedInvoice.course?.title ?? 'Course'}
                                    {' · '}
                                    {selectedInvoice.billing_month}
                                </div>
                                <div className="mt-3 text-xl font-semibold tabular-nums">
                                    {formatLkr(selectedInvoice.amount_due)}
                                </div>
                            </div>

                            <label
                                htmlFor="payment-method"
                                className="grid gap-2 text-sm font-medium"
                            >
                                Payment method
                                <select
                                    id="payment-method"
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm font-normal shadow-xs"
                                    value={paymentForm.data.payment_method}
                                    onChange={(event) =>
                                        paymentForm.setData(
                                            'payment_method',
                                            event.target.value as
                                                | 'cash'
                                                | 'bank_transfer',
                                        )
                                    }
                                    disabled={paymentForm.processing}
                                >
                                    <option value="cash">Cash</option>
                                    <option value="bank_transfer">
                                        Bank transfer
                                    </option>
                                </select>
                            </label>

                            {paymentError && (
                                <p
                                    className="text-sm font-medium text-destructive"
                                    role="alert"
                                >
                                    {paymentError}
                                </p>
                            )}
                        </div>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setSelectedInvoice(null)}
                            disabled={paymentForm.processing}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={collectPayment}
                            disabled={
                                !selectedInvoice || paymentForm.processing
                            }
                        >
                            {paymentForm.processing
                                ? 'Recording…'
                                : 'Confirm Payment'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
