import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatLkr } from '@/lib/format';
import type { InvoiceRecord, Paginator } from '@/types/models';

export default function BillingInvoices({ invoices }: { invoices: Paginator<InvoiceRecord & { student?: { user?: { name: string }; registration_number: string } }> }) {
    return (
        <AppLayout>
            <Head title="Billing & Invoices" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Billing & Invoices</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Review student balances and record payments.</p>
                </div>
                <Card>
                    <CardHeader><CardTitle>Invoices</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow><TableHead>Student</TableHead><TableHead>Course</TableHead><TableHead>Month</TableHead><TableHead>Amount due</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Action</TableHead></TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.data.map((invoice) => (
                                    <TableRow key={invoice.id}>
                                        <TableCell>
                                            <p className="font-medium">{invoice.student?.user?.name ?? 'Student'}</p>
                                            <p className="text-xs text-muted-foreground">{invoice.student?.registration_number}</p>
                                        </TableCell>
                                        <TableCell>{invoice.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{invoice.billing_month}</TableCell>
                                        <TableCell>{formatLkr(invoice.amount_due)}</TableCell>
                                        <TableCell><Badge variant={invoice.status === 'unpaid' ? 'destructive' : 'secondary'}>{invoice.status}</Badge></TableCell>
                                        <TableCell className="text-right">
                                            {invoice.payment ? (
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href={`/payments/${invoice.payment.id}/receipt`}>Receipt</Link>
                                                </Button>
                                            ) : invoice.status === 'unpaid' ? (
                                                <Button size="sm" onClick={() => router.post(`/billing/invoices/${invoice.id}/payments`, { payment_method: 'cash' }, { preserveScroll: true })}>
                                                    Collect fee
                                                </Button>
                                            ) : '—'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {invoices.data.length === 0 && (
                                    <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No invoices found.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination paginator={invoices} />
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
