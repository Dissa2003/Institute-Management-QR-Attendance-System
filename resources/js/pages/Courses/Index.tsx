import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatLkr } from '@/lib/format';
import type { CourseRecord } from '@/types/models';

export default function CoursesIndex({ courses }: { courses: CourseRecord[] }) {
    return (
        <AppLayout>
            <Head title="Courses & Sessions" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Courses</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Review course fees and open today's class session.</p>
                </div>
                <Card>
                    <CardHeader><CardTitle>Active courses</CardTitle></CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Teacher</TableHead>
                                    <TableHead>Monthly fee</TableHead>
                                    <TableHead>Commission</TableHead>
                                    <TableHead>Schedule</TableHead>
                                    <TableHead className="text-right">Today's session</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {courses.map((course) => (
                                    <TableRow key={course.id}>
                                        <TableCell>
                                            <p className="font-medium">{course.title}</p>
                                            <p className="text-xs text-muted-foreground">{course.code}</p>
                                        </TableCell>
                                        <TableCell>{course.teacher_name}</TableCell>
                                        <TableCell>{formatLkr(course.monthly_fee)}</TableCell>
                                        <TableCell>{course.effective_commission_rate}%</TableCell>
                                        <TableCell className="max-w-56 whitespace-normal">{course.schedule_summary}</TableCell>
                                        <TableCell className="text-right">
                                            {course.is_active ? (
                                                <Button size="sm" onClick={() => router.post(`/courses/${course.id}/sessions/today`)}>
                                                    Open session
                                                </Button>
                                            ) : (
                                                <Badge variant="outline">Inactive</Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {courses.length === 0 && (
                                    <TableRow><TableCell colSpan={6} className="py-8 text-center text-muted-foreground">No courses available.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
