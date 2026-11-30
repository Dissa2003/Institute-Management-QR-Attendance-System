import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Paginator, SessionRecord } from '@/types/models';

interface SessionsIndexProps {
    sessions: Paginator<SessionRecord>;
    teacherView: boolean;
}

export default function SessionsIndex({ sessions, teacherView }: SessionsIndexProps) {
    return (
        <AppLayout>
            <Head title={teacherView ? 'My Classes & Attendance' : 'Class Sessions'} />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">{teacherView ? 'My Classes & Attendance' : 'Class Sessions'}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Session schedule and recorded attendance.</p>
                    </div>
                    {!teacherView && <Button variant="outline" asChild><Link href="/courses">Open a session</Link></Button>}
                </div>
                <Card>
                    <CardHeader><CardTitle>Sessions</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Scans</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sessions.data.map((session) => (
                                    <TableRow key={session.id}>
                                        <TableCell className="font-medium">{session.course?.title ?? 'Course'}</TableCell>
                                        <TableCell>{session.session_date}</TableCell>
                                        <TableCell>{session.starts_at.slice(0, 5)}–{session.ends_at.slice(0, 5)}</TableCell>
                                        <TableCell><Badge variant={session.status === 'open' ? 'default' : 'secondary'}>{session.status}</Badge></TableCell>
                                        <TableCell>{session.attendances_count ?? 0}</TableCell>
                                    </TableRow>
                                ))}
                                {sessions.data.length === 0 && (
                                    <TableRow><TableCell colSpan={5} className="py-8 text-center text-muted-foreground">No class sessions found.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination paginator={sessions} />
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
