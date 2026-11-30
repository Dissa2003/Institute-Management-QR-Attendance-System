import type { User } from '@/types/auth';

export type FeeType = 'full' | 'half_card' | 'free_card';
export type FeeStatus = 'paid' | 'grace_period' | 'unpaid' | 'free_card';
export type InvoiceStatus = 'unpaid' | 'paid' | 'waived';

export interface GuardianRecord {
    id: number;
    name: string;
    phone: string;
    email: string | null;
}

export interface EnrollmentRecord {
    id: number;
    fee_type: FeeType;
    status: 'active' | 'dropped';
    course?: CourseRecord;
}

export interface AttendanceRecord {
    id: number;
    scanned_at: string;
    fee_status_snapshot: FeeStatus;
    class_session?: {
        session_date: string;
        course?: Pick<CourseRecord, 'title' | 'code'>;
    };
}

export interface PaymentRecord {
    id: number;
    receipt_number: string;
    amount_paid: string;
    payment_method: 'cash' | 'bank_transfer';
    paid_at: string;
}

export interface InvoiceRecord {
    id: number;
    billing_month: string;
    amount_due: string;
    due_date: string;
    status: InvoiceStatus;
    fee_type_snapshot?: FeeType;
    course?: Pick<CourseRecord, 'title' | 'code'>;
    payment?: PaymentRecord | null;
    student?: {
        registration_number: string;
        user?: Pick<User, 'id' | 'name' | 'email'>;
    };
}

export interface BillingIndexProps {
    invoices: Paginator<InvoiceRecord>;
    filters: {
        search: string;
        billing_month: string;
        status: 'all' | InvoiceStatus;
    };
}

export interface StudentRecord {
    id: number;
    registration_number: string;
    qr_token: string;
    status: 'active' | 'inactive';
    user?: Pick<User, 'id' | 'name' | 'email'>;
    guardian?: GuardianRecord;
    enrollments?: EnrollmentRecord[];
    attendances?: AttendanceRecord[];
    invoices?: InvoiceRecord[];
}

export interface CourseRecord {
    id: number;
    title: string;
    code: string;
    monthly_fee: string;
    schedule_summary: string;
    is_active: boolean;
    teacher_name?: string;
    effective_commission_rate?: string;
}

export interface SessionRecord {
    id: number;
    session_date: string;
    starts_at: string;
    ends_at: string;
    status: 'scheduled' | 'open' | 'closed';
    attendances_count?: number;
    course?: Pick<CourseRecord, 'title' | 'code'>;
}

export interface ScannerSession {
    id: number;
    session_date: string;
    starts_at: string;
    ends_at: string;
    attendances_count: number;
    course: Pick<CourseRecord, 'title' | 'code'>;
}

export interface ScannerRecentScan {
    id: number;
    scanned_at: string;
    fee_status_snapshot: FeeStatus;
    student: {
        name: string;
        registration_number: string;
    };
}

export type AttendanceScanStatus =
    | 'marked_paid'
    | 'marked_free_card'
    | 'marked_grace_period'
    | 'marked_unpaid_warning'
    | 'duplicate'
    | 'not_enrolled'
    | 'invalid_qr';

export interface AttendanceScanResponse {
    status: AttendanceScanStatus;
    message: string;
    student: ScannerRecentScan['student'] | null;
    fee_status_snapshot: FeeStatus | null;
    attendance: ScannerRecentScan | null;
    attendance_count: number;
}

export interface AttendanceScannerProps {
    sessions: ScannerSession[];
    selectedSessionId: number | null;
    recentScans: ScannerRecentScan[];
}

export interface LedgerRecord {
    id: number;
    gross_amount: string;
    commission_rate: string;
    teacher_share: string;
    institute_share: string;
    status: 'accrued' | 'settled';
    created_at: string;
    payment?: Pick<PaymentRecord, 'receipt_number' | 'paid_at'>;
    course?: Pick<CourseRecord, 'title' | 'code'>;
    teacher?: {
        user?: Pick<User, 'name' | 'email'>;
    };
}

export interface Paginator<T> {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

export interface DashboardProps {
    role: string | null;
    metrics: Array<{
        label: string;
        value: number | string;
    }>;
}
