import { Head } from '@inertiajs/react';
import {
    AlertTriangle,
    Camera,
    CameraOff,
    CheckCircle2,
    CircleAlert,
    ScanLine,
    Users,
    XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import type {
    AttendanceScanResponse,
    AttendanceScanStatus,
    AttendanceScannerProps,
    FeeStatus,
    ScannerRecentScan,
} from '@/types/models';

type CameraState = 'stopped' | 'starting' | 'running';
type BannerStatus = AttendanceScanStatus | 'idle' | 'error';

interface ScanBanner {
    status: BannerStatus;
    message: string;
    student: ScannerRecentScan['student'] | null;
    feeStatus: FeeStatus | null;
}

interface RecentScansResponse {
    attendance_count: number;
    recent_scans: ScannerRecentScan[];
}

const bannerStyles: Record<BannerStatus, string> = {
    idle: 'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100',
    marked_paid:
        'border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-700',
    marked_free_card:
        'border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-700',
    marked_grace_period:
        'border-emerald-500 bg-emerald-600 text-white dark:bg-emerald-700',
    marked_unpaid_warning:
        'border-amber-500 bg-amber-400 text-amber-950 dark:bg-amber-500',
    duplicate: 'border-red-600 bg-red-700 text-white dark:bg-red-800',
    not_enrolled: 'border-red-600 bg-red-700 text-white dark:bg-red-800',
    invalid_qr: 'border-red-600 bg-red-700 text-white dark:bg-red-800',
    error: 'border-red-600 bg-red-700 text-white dark:bg-red-800',
};

const feeBadgeStyles: Record<FeeStatus, string> = {
    paid: 'border-emerald-600 bg-emerald-100 text-emerald-900',
    free_card: 'border-blue-600 bg-blue-100 text-blue-900',
    grace_period: 'border-amber-600 bg-amber-100 text-amber-950',
    unpaid: 'border-red-600 bg-red-100 text-red-900',
};

const statusIcon: Record<BannerStatus, typeof CheckCircle2> = {
    idle: ScanLine,
    marked_paid: CheckCircle2,
    marked_free_card: CheckCircle2,
    marked_grace_period: CheckCircle2,
    marked_unpaid_warning: AlertTriangle,
    duplicate: XCircle,
    not_enrolled: CircleAlert,
    invalid_qr: XCircle,
    error: CircleAlert,
};

function formatScanTime(value: string): string {
    return new Intl.DateTimeFormat(undefined, {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
    }).format(new Date(value));
}

function feeStatusLabel(status: FeeStatus): string {
    return status.replaceAll('_', ' ');
}

export default function AttendanceScanner({
    sessions,
    selectedSessionId,
    recentScans: initialScans,
}: AttendanceScannerProps) {
    const [activeSessionId, setActiveSessionId] = useState<number | null>(
        selectedSessionId,
    );
    const [attendanceCount, setAttendanceCount] = useState(
        sessions.find((session) => session.id === selectedSessionId)
            ?.attendances_count ?? 0,
    );
    const [recentScans, setRecentScans] = useState(initialScans);
    const [manualToken, setManualToken] = useState('');
    const [cameraState, setCameraState] = useState<CameraState>('stopped');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [banner, setBanner] = useState<ScanBanner>({
        status: 'idle',
        message: 'Select today’s open session, then scan or enter a QR token.',
        student: null,
        feeStatus: null,
    });

    const scannerRef = useRef<import('html5-qrcode').Html5Qrcode | null>(null);
    const mountedRef = useRef(true);
    const recentRequestIdRef = useRef(0);
    const lastCameraScanAtRef = useRef(0);
    const cameraScanPendingRef = useRef(false);
    const submittingRef = useRef(false);

    useEffect(() => {
        mountedRef.current = true;

        return () => {
            mountedRef.current = false;
            recentRequestIdRef.current += 1;
            const scanner = scannerRef.current;
            scannerRef.current = null;
            if (scanner?.isScanning) {
                void scanner
                    .stop()
                    .catch(() => {})
                    .finally(() => scanner.clear());
            }
        };
    }, []);

    const loadRecentScans = useCallback(async (sessionId: number) => {
        const requestId = ++recentRequestIdRef.current;
        try {
            const response = await fetch(
                `/attendance/sessions/${sessionId}/recent-scans`,
                {
                    headers: { Accept: 'application/json' },
                    credentials: 'same-origin',
                },
            );
            if (!response.ok) {
                throw new Error(
                    'Could not load recent scans for this session.',
                );
            }

            const data = (await response.json()) as RecentScansResponse;
            if (
                !mountedRef.current ||
                requestId !== recentRequestIdRef.current
            ) {
                return;
            }
            setAttendanceCount(data.attendance_count);
            setRecentScans(data.recent_scans);
        } catch (error) {
            if (
                !mountedRef.current ||
                requestId !== recentRequestIdRef.current
            ) {
                return;
            }
            setBanner({
                status: 'error',
                message:
                    error instanceof Error
                        ? error.message
                        : 'Could not load recent scans for this session.',
                student: null,
                feeStatus: null,
            });
        }
    }, []);

    const selectSession = (value: string) => {
        const sessionId = Number(value);
        setActiveSessionId(sessionId);
        const session = sessions.find((item) => item.id === sessionId);
        setAttendanceCount(session?.attendances_count ?? 0);
        setRecentScans([]);
        setBanner({
            status: 'idle',
            message: 'Ready to scan for the selected session.',
            student: null,
            feeStatus: null,
        });
        void loadRecentScans(sessionId);
    };

    const submitToken = useCallback(
        async (qrToken: string) => {
            if (
                !mountedRef.current ||
                !activeSessionId ||
                submittingRef.current
            ) {
                return;
            }

            const csrfToken = document.querySelector<HTMLMetaElement>(
                'meta[name="csrf-token"]',
            )?.content;
            if (!csrfToken) {
                setBanner({
                    status: 'error',
                    message:
                        'Security token is missing. Refresh the page and try again.',
                    student: null,
                    feeStatus: null,
                });
                return;
            }

            submittingRef.current = true;
            setIsSubmitting(true);

            try {
                const response = await fetch('/attendance/scan', {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    body: JSON.stringify({
                        qr_token: qrToken,
                        class_session_id: activeSessionId,
                    }),
                });
                const data =
                    (await response.json()) as AttendanceScanResponse & {
                        message?: string;
                        errors?: Record<string, string[]>;
                    };
                if (!mountedRef.current) {
                    return;
                }
                const message =
                    data.errors?.qr_token?.[0] ??
                    data.errors?.class_session_id?.[0] ??
                    data.message ??
                    'The scan could not be completed.';

                if (!response.ok && !data.status) {
                    setBanner({
                        status: 'error',
                        message,
                        student: null,
                        feeStatus: null,
                    });
                    return;
                }

                setBanner({
                    status: data.status,
                    message: data.message,
                    student: data.student,
                    feeStatus: data.fee_status_snapshot,
                });

                if (data.attendance) {
                    setRecentScans((current) =>
                        [
                            data.attendance as ScannerRecentScan,
                            ...current.filter(
                                (scan) => scan.id !== data.attendance?.id,
                            ),
                        ].slice(0, 20),
                    );
                }
                setAttendanceCount(data.attendance_count);
            } catch {
                setBanner({
                    status: 'error',
                    message:
                        'Could not reach the attendance service. Please try again.',
                    student: null,
                    feeStatus: null,
                });
            } finally {
                submittingRef.current = false;
                if (mountedRef.current) {
                    setIsSubmitting(false);
                }
            }
        },
        [activeSessionId],
    );

    const handleCameraResult = useCallback(
        (decodedText: string) => {
            const now = Date.now();
            if (
                now - lastCameraScanAtRef.current < 2500 ||
                cameraScanPendingRef.current
            ) {
                return;
            }

            lastCameraScanAtRef.current = now;
            cameraScanPendingRef.current = true;
            void submitToken(decodedText.trim()).finally(() => {
                cameraScanPendingRef.current = false;
            });
        },
        [submitToken],
    );

    const startCamera = async () => {
        if (!activeSessionId || scannerRef.current) {
            return;
        }

        setCameraState('starting');
        try {
            const { Html5Qrcode, Html5QrcodeSupportedFormats } =
                await import('html5-qrcode');
            if (!mountedRef.current) {
                return;
            }

            const scanner = new Html5Qrcode('attendance-qr-reader', {
                verbose: false,
                formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
            });
            scannerRef.current = scanner;
            await scanner.start(
                { facingMode: 'environment' },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                handleCameraResult,
                () => {},
            );

            if (!mountedRef.current) {
                if (scanner.isScanning) {
                    await scanner.stop();
                }
                scanner.clear();
                if (scannerRef.current === scanner) {
                    scannerRef.current = null;
                }
                return;
            }

            setCameraState('running');
        } catch (error) {
            const scanner = scannerRef.current;
            scannerRef.current = null;
            if (scanner) {
                if (scanner.isScanning) {
                    await scanner.stop().catch(() => {});
                }
                scanner.clear();
            }
            if (mountedRef.current) {
                setCameraState('stopped');
                setBanner({
                    status: 'error',
                    message:
                        error instanceof Error
                            ? `Camera could not start: ${error.message}`
                            : 'Camera could not start. Check camera permissions.',
                    student: null,
                    feeStatus: null,
                });
            }
        }
    };

    const stopCamera = async () => {
        const scanner = scannerRef.current;
        scannerRef.current = null;
        if (!scanner) {
            setCameraState('stopped');
            return;
        }

        try {
            if (scanner.isScanning) {
                await scanner.stop();
            }
            scanner.clear();
        } catch (error) {
            setBanner({
                status: 'error',
                message:
                    error instanceof Error
                        ? `Camera could not stop cleanly: ${error.message}`
                        : 'Camera could not stop cleanly.',
                student: null,
                feeStatus: null,
            });
        } finally {
            setCameraState('stopped');
        }
    };

    const handleManualSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const token = manualToken.trim();
        if (!token) {
            setBanner({
                status: 'error',
                message: 'Enter a QR token before submitting.',
                student: null,
                feeStatus: null,
            });
            return;
        }

        void submitToken(token);
    };

    const BannerIcon = statusIcon[banner.status];

    return (
        <AppLayout>
            <Head title="Live Gate Scanner" />
            <main className="flex flex-1 flex-col gap-5 p-4 md:p-6">
                <header className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 flex-col gap-1">
                        <label
                            htmlFor="active-session"
                            className="text-sm font-medium"
                        >
                            Today’s open class session
                        </label>
                        <select
                            id="active-session"
                            value={activeSessionId ?? ''}
                            onChange={(event) =>
                                selectSession(event.target.value)
                            }
                            disabled={
                                sessions.length === 0 ||
                                cameraState !== 'stopped'
                            }
                            className="h-10 min-w-0 rounded-md border border-input bg-background px-3 text-sm sm:min-w-[22rem]"
                        >
                            {sessions.length === 0 && (
                                <option value="">No open sessions today</option>
                            )}
                            {sessions.map((session) => (
                                <option key={session.id} value={session.id}>
                                    {session.course.title} (
                                    {session.starts_at.slice(0, 5)}–
                                    {session.ends_at.slice(0, 5)})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div
                        className="flex items-center gap-3 rounded-lg bg-primary px-4 py-3 text-primary-foreground"
                        aria-live="polite"
                        aria-label={`${attendanceCount} attendees recorded`}
                    >
                        <Users className="size-5" aria-hidden="true" />
                        <div>
                            <div className="text-2xl leading-none font-bold">
                                {attendanceCount}
                            </div>
                            <div className="mt-1 text-xs opacity-85">
                                present this session
                            </div>
                        </div>
                    </div>
                </header>

                <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                    <Card>
                        <CardHeader>
                            <CardTitle>Scan student QR pass</CardTitle>
                            <CardDescription>
                                Allow camera access or enter the token manually.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div
                                id="attendance-qr-reader"
                                className="min-h-56 overflow-hidden rounded-lg border bg-black/5 dark:bg-white/5"
                            />
                            <Button
                                type="button"
                                onClick={() =>
                                    cameraState === 'running'
                                        ? void stopCamera()
                                        : void startCamera()
                                }
                                disabled={
                                    !activeSessionId ||
                                    cameraState === 'starting'
                                }
                                className="w-full"
                                variant={
                                    cameraState === 'running'
                                        ? 'destructive'
                                        : 'default'
                                }
                            >
                                {cameraState === 'running' ? (
                                    <CameraOff />
                                ) : (
                                    <Camera />
                                )}
                                {cameraState === 'starting'
                                    ? 'Starting camera…'
                                    : cameraState === 'running'
                                      ? 'Stop Camera'
                                      : 'Start Camera'}
                            </Button>

                            <div className="border-t pt-4">
                                <h2 className="mb-2 text-sm font-semibold">
                                    Manual fallback
                                </h2>
                                <form
                                    className="flex flex-col gap-2 sm:flex-row"
                                    onSubmit={handleManualSubmit}
                                >
                                    <Input
                                        aria-label="Student QR token"
                                        autoComplete="off"
                                        placeholder="Paste or type a QR token"
                                        value={manualToken}
                                        onChange={(event) =>
                                            setManualToken(event.target.value)
                                        }
                                        disabled={
                                            !activeSessionId || isSubmitting
                                        }
                                    />
                                    <Button
                                        type="submit"
                                        disabled={
                                            !activeSessionId ||
                                            isSubmitting ||
                                            manualToken.trim().length === 0
                                        }
                                        className="shrink-0"
                                    >
                                        <ScanLine />
                                        Submit Token
                                    </Button>
                                </form>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    Manual submissions are not cooldown-limited,
                                    so repeat a token to test duplicate
                                    protection.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-5">
                        <section
                            className={`rounded-xl border-2 p-5 shadow-sm ${bannerStyles[banner.status]}`}
                            role="status"
                            aria-live="assertive"
                        >
                            <div className="flex items-start gap-4">
                                <BannerIcon
                                    className="mt-0.5 size-8 shrink-0"
                                    aria-hidden="true"
                                />
                                <div className="min-w-0">
                                    <h2 className="text-lg font-bold">
                                        {banner.status === 'idle'
                                            ? 'Scanner ready'
                                            : banner.status === 'duplicate'
                                              ? 'Duplicate scan'
                                              : banner.status === 'not_enrolled'
                                                ? 'Not enrolled'
                                                : banner.status === 'invalid_qr'
                                                  ? 'Invalid QR pass'
                                                  : banner.status ===
                                                      'marked_unpaid_warning'
                                                    ? 'Attendance recorded — fee unpaid'
                                                    : banner.status === 'error'
                                                      ? 'Scanner error'
                                                      : 'Attendance recorded'}
                                    </h2>
                                    <p className="mt-1 text-sm font-medium">
                                        {banner.message}
                                    </p>
                                    {banner.student && (
                                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                                            <span className="font-semibold">
                                                {banner.student.name}
                                            </span>
                                            <span className="opacity-90">
                                                {
                                                    banner.student
                                                        .registration_number
                                                }
                                            </span>
                                            {banner.feeStatus && (
                                                <Badge
                                                    variant="outline"
                                                    className="border-current bg-white/15 text-current capitalize"
                                                >
                                                    {feeStatusLabel(
                                                        banner.feeStatus,
                                                    )}
                                                </Badge>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>

                        <Card className="min-h-0">
                            <CardHeader>
                                <CardTitle>Recent scans this session</CardTitle>
                                <CardDescription>
                                    Latest successful attendance records appear
                                    here immediately.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Student</TableHead>
                                            <TableHead>Registration</TableHead>
                                            <TableHead>Fee status</TableHead>
                                            <TableHead className="text-right">
                                                Time
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentScans.map((scan) => (
                                            <TableRow key={scan.id}>
                                                <TableCell className="font-medium">
                                                    {scan.student.name}
                                                </TableCell>
                                                <TableCell>
                                                    {
                                                        scan.student
                                                            .registration_number
                                                    }
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={`capitalize ${feeBadgeStyles[scan.fee_status_snapshot]}`}
                                                    >
                                                        {feeStatusLabel(
                                                            scan.fee_status_snapshot,
                                                        )}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    {formatScanTime(
                                                        scan.scanned_at,
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {recentScans.length === 0 && (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={4}
                                                    className="h-24 text-center text-muted-foreground"
                                                >
                                                    {activeSessionId
                                                        ? 'No attendance scans recorded for this session yet.'
                                                        : 'Open a session to see its recent scans.'}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
