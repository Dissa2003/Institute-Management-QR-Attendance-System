import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatLkr } from '@/lib/format';
import type { LedgerRecord, Paginator } from '@/types/models';

interface TeacherLedgerProps {
    ledger: Paginator<LedgerRecord>;
    totalAccrued: string;
}

export default function TeacherLedger({ ledger, totalAccrued }: TeacherLedgerProps) {
    return (
        <AppLayout>
            <Head title="My Commission Ledger" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">My Commission Ledger</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Read-only record of your accrued course commissions.</p>
                </div>
                <Card className="max-w-sm">
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total accrued</CardTitle></CardHeader>
                    <CardContent><p className="text-2xl font-semibold">{formatLkr(totalAccrued)}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Accrued commission rows</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Receipt</TableHead>
                                    <TableHead>Gross</TableHead>
                                    <TableHead>Rate</TableHead>
                                    <TableHead>Teacher share</TableHead>
                                    <TableHead>Institute share</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ledger.data.map((entry) => (
                                    <TableRow key={entry.id}>
                                        <TableCell>{entry.payment?.paid_at?.slice(0, 10) ?? entry.created_at.slice(0, 10)}</TableCell>
                                        <TableCell>{entry.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{entry.payment?.receipt_number ?? '—'}</TableCell>
                                        <TableCell>{formatLkr(entry.gross_amount)}</TableCell>
                                        <TableCell>{entry.commission_rate}%</TableCell>
                                        <TableCell>{formatLkr(entry.teacher_share)}</TableCell>
                                        <TableCell>{formatLkr(entry.institute_share)}</TableCell>
                                        <TableCell><Badge variant="secondary">{entry.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                                {ledger.data.length === 0 && (
                                    <TableRow><TableCell colSpan={8} className="py-8 text-center text-muted-foreground">No accrued commission rows.</TableCell></TableRow>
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
