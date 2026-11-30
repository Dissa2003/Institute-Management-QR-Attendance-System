import { Head } from '@inertiajs/react';
import { QRCodeSVG } from 'qrcode.react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { StudentRecord } from '@/types/models';

export default function StudentQrPass({ student }: { student: StudentRecord }) {
    return (
        <AppLayout>
            <Head title={`${student.user?.name ?? 'Student'} QR Pass`} />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Student QR Pass</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Print this pass for attendance check-in.</p>
                    </div>
                    <Button onClick={() => window.print()}>Print ID Card</Button>
                </div>
                <Card className="mx-auto w-full max-w-md print:border-0 print:shadow-none">
                    <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">INSTITUTE STUDENT PASS</p>
                            <h2 className="mt-2 text-xl font-semibold">{student.user?.name ?? 'Student'}</h2>
                            <p className="text-sm text-muted-foreground">{student.registration_number}</p>
                        </div>
                        <div className="rounded-xl border bg-white p-4">
                            <QRCodeSVG value={student.qr_token} size={208} level="M" includeMargin />
                        </div>
                        <p className="break-all font-mono text-xs text-muted-foreground">{student.qr_token}</p>
                        <p className="text-xs text-muted-foreground">Keep this pass secure. It is used to record class attendance.</p>
                    </CardContent>
                </Card>
            </main>
        </AppLayout>
    );
}
