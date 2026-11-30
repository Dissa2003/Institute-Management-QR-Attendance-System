import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatLkr } from '@/lib/format';
import type { LedgerRecord, Paginator } from '@/types/models';

export default function AdminLedgers({ ledger }: { ledger: Paginator<LedgerRecord> }) {
    return (
        <AppLayout>
            <Head title="Teacher Payout Ledgers" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Teacher Payout Ledgers</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Immutable payment-time commission snapshots.</p>
                </div>
                <Card>
                    <CardHeader><CardTitle>Ledger entries</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow><TableHead>Teacher</TableHead><TableHead>Course</TableHead><TableHead>Date</TableHead><TableHead>Gross</TableHead><TableHead>Rate</TableHead><TableHead>Teacher share</TableHead><TableHead>Institute share</TableHead><TableHead>Status</TableHead></TableRow>
                            </TableHeader>
                            <TableBody>
                                {ledger.data.map((entry) => (
                                    <TableRow key={entry.id}>
                                        <TableCell>{entry.teacher?.user?.name ?? 'Teacher'}</TableCell>
                                        <TableCell>{entry.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{entry.payment?.paid_at?.slice(0, 10) ?? entry.created_at.slice(0, 10)}</TableCell>
                                        <TableCell>{formatLkr(entry.gross_amount)}</TableCell>
                                        <TableCell>{entry.commission_rate}%</TableCell>
                                        <TableCell>{formatLkr(entry.teacher_share)}</TableCell>
                                        <TableCell>{formatLkr(entry.institute_share)}</TableCell>
                                        <TableCell><Badge variant="secondary">{entry.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                                {ledger.data.length === 0 && (
                                    <TableRow><TableCell colSpan={8} className="py-8 text-center text-muted-foreground">No ledger entries found.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination paginator={ledger} />
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
