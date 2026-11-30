import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Paginator, SessionRecord } from '@/types/models';

export default function LiveScanner({ sessions }: { sessions: Paginator<SessionRecord> }) {
    return (
        <AppLayout>
            <Head title="Live Attendance Scanner" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Live Attendance Scanner</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Open sessions accepting QR check-ins today.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" asChild><Link href="/courses">Open a course session</Link></Button>
                    <Button variant="outline" asChild><Link href="/sessions">View all sessions</Link></Button>
                </div>
                <Card>
                    <CardHeader><CardTitle>Open sessions</CardTitle></CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow><TableHead>Course</TableHead><TableHead>Session time</TableHead><TableHead>Attendance count</TableHead><TableHead>Status</TableHead></TableRow>
                            </TableHeader>
                            <TableBody>
                                {sessions.data.map((session) => (
                                    <TableRow key={session.id}>
                                        <TableCell className="font-medium">{session.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{session.starts_at.slice(0, 5)}–{session.ends_at.slice(0, 5)}</TableCell>
                                        <TableCell>{session.attendances_count ?? 0}</TableCell>
                                        <TableCell><Badge>{session.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                                {sessions.data.length === 0 && (
                                    <TableRow><TableCell colSpan={4} className="py-8 text-center text-muted-foreground">There are no open sessions today.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
