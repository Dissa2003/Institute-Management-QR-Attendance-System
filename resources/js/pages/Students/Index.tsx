import { Head, Link, router } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Pagination } from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { feeTypeLabel } from '@/lib/format';
import type { Paginator, StudentRecord } from '@/types/models';

interface StudentsIndexProps {
    students: Paginator<StudentRecord>;
    search: string;
}

export default function StudentsIndex({ students, search }: StudentsIndexProps) {
    const [term, setTerm] = useState(search);

    function submitSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        router.get('/students', { search: term }, { preserveState: true, replace: true });
    }

    return (
        <AppLayout>
            <Head title="Students & QR Passes" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Students</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Find a student and manage their QR pass.</p>
                    </div>
                    <form onSubmit={submitSearch} className="flex w-full gap-2 sm:w-auto">
                        <Input
                            aria-label="Search students"
                            placeholder="Name, registration, or guardian phone"
                            value={term}
                            onChange={(event) => setTerm(event.target.value)}
                            className="w-full sm:w-80"
                        />
                        <Button type="submit" variant="outline">Search</Button>
                    </form>
                </div>
                <Card>
                    <CardHeader><CardTitle>Student directory</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Registration</TableHead>
                                    <TableHead>Guardian</TableHead>
                                    <TableHead>Fee tiers</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Pass</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.data.map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell className="font-medium">{student.user?.name ?? 'Unknown student'}</TableCell>
                                        <TableCell>{student.registration_number}</TableCell>
                                        <TableCell>{student.guardian?.name ?? '—'}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {student.enrollments?.length
                                                    ? student.enrollments.map((enrollment) => (
                                                        <Badge key={enrollment.id} variant="secondary">
                                                            {feeTypeLabel(enrollment.fee_type)}
                                                        </Badge>
                                                    ))
                                                    : <span className="text-muted-foreground">No enrollment</span>}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={student.status === 'active' ? 'default' : 'outline'}>
                                                {student.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link href={`/students/${student.id}/qr-pass`}>View QR pass</Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {students.data.length === 0 && (
                                    <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No students found.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Pagination paginator={students} />
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
