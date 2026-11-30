import { Head, Link } from '@inertiajs/react';
import { QRCodeSVG } from 'qrcode.react';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { feeStatusLabel, feeTypeLabel, formatLkr } from '@/lib/format';
import type { StudentRecord } from '@/types/models';

export default function StudentPortal({ student }: { student: StudentRecord }) {
    return (
        <AppLayout>
            <Head title="My Student Portal" />
            <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">My Student Portal</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Your QR pass, attendance, and billing records.</p>
                </div>
                <Card className="max-w-xl">
                    <CardHeader>
                        <CardTitle>{student.user?.name ?? 'Student'}</CardTitle>
                        <p className="text-sm text-muted-foreground">{student.registration_number}</p>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center gap-6">
                        <div className="rounded-lg border bg-white p-3">
                            <QRCodeSVG value={student.qr_token} size={160} level="M" includeMargin />
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm font-medium">My QR pass</p>
                            <p className="max-w-xs break-all font-mono text-xs text-muted-foreground">{student.qr_token}</p>
                            <p className="text-sm text-muted-foreground">
                                Enrolled fee tiers:{' '}
                                {student.enrollments?.map((enrollment) => feeTypeLabel(enrollment.fee_type)).join(', ') || 'None'}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card id="attendance">
                    <CardHeader><CardTitle>My Attendance History</CardTitle></CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow><TableHead>Date</TableHead><TableHead>Course</TableHead><TableHead>Check-in</TableHead><TableHead>Fee snapshot</TableHead></TableRow>
                            </TableHeader>
                            <TableBody>
                                {student.attendances?.map((attendance) => (
                                    <TableRow key={attendance.id}>
                                        <TableCell>{attendance.class_session?.session_date ?? attendance.scanned_at.slice(0, 10)}</TableCell>
                                        <TableCell>{attendance.class_session?.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{new Date(attendance.scanned_at).toLocaleTimeString()}</TableCell>
                                        <TableCell><Badge variant={attendance.fee_status_snapshot === 'unpaid' ? 'destructive' : 'secondary'}>{feeStatusLabel(attendance.fee_status_snapshot)}</Badge></TableCell>
                                    </TableRow>
                                ))}
                                {!student.attendances?.length && (
                                    <TableRow><TableCell colSpan={4} className="py-8 text-center text-muted-foreground">No attendance records yet.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card id="invoices">
                    <CardHeader><CardTitle>My Invoices & Receipts</CardTitle></CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow><TableHead>Month</TableHead><TableHead>Course</TableHead><TableHead>Fee tier</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Receipt</TableHead></TableRow>
                            </TableHeader>
                            <TableBody>
                                {student.invoices?.map((invoice) => (
                                    <TableRow key={invoice.id}>
                                        <TableCell>{invoice.billing_month}</TableCell>
                                        <TableCell>{invoice.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{invoice.fee_type_snapshot ? feeTypeLabel(invoice.fee_type_snapshot) : '—'}</TableCell>
                                        <TableCell>{formatLkr(invoice.amount_due)}</TableCell>
                                        <TableCell><Badge variant={invoice.status === 'unpaid' ? 'destructive' : 'secondary'}>{invoice.status}</Badge></TableCell>
                                        <TableCell className="text-right">
                                            {invoice.payment ? (
                                                <Button size="sm" variant="outline" asChild>
                                                    <Link href={`/payments/${invoice.payment.id}/receipt`}>Download PDF Receipt</Link>
                                                </Button>
                                            ) : '—'}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!student.invoices?.length && (
                                    <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No invoices found.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
