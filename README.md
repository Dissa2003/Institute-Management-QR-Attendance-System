# Institute Management & QR Attendance System

[![CI](https://github.com/Dissa2003/Institute-Management-QR-Attendance-System/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/Dissa2003/Institute-Management-QR-Attendance-System/actions/workflows/tests.yml)

Laravel 13 application for institute operations: student enrollment, UUID-based QR attendance, monthly invoicing, ACID fee collection, teacher commission ledgers, and PDF receipts. The web UI uses React 19, TypeScript, and Inertia; gate scanners use a separate Sanctum bearer-token API.

## System architecture

```mermaid
flowchart LR
    Browser["Browser<br/>Inertia + React"]
    Scanner["Gate Scanner<br/>Sanctum bearer token"]
    Nginx["Nginx"]
    Laravel["Laravel 13 Services<br/>Web + API · PHP-FPM"]
    MySQL[("MySQL 8<br/>ACID transactions<br/>Unique constraints")]
    Redis[("Redis<br/>Queue + cache")]
    Worker["Queue Worker"]
    Mailpit["Mailpit"]
    Sms["LogSmsDriver<br/>storage/logs/sms.log"]

    Browser -->|"Session cookie"| Nginx
    Scanner -->|"Bearer token · attendance:scan"| Nginx
    Nginx --> Laravel
    Laravel -->|"Eloquent + transactions"| MySQL
    Laravel -->|"Queued alerts"| Redis
    Worker --> Redis
    Worker --> Mailpit
    Worker --> Sms
```

## Database ERD

The diagram includes the ten institute-domain tables and `users`, which is the referenced authentication table.

```mermaid
erDiagram
    USERS {
        bigint id PK
    }
    GUARDIANS {
        bigint id PK
        string phone INDEX
    }
    STUDENTS {
        bigint id PK
        bigint user_id FK UK
        bigint guardian_id FK
        string registration_number UK
        uuid qr_token UK
    }
    TEACHERS {
        bigint id PK
        bigint user_id FK UK
        decimal default_commission_rate
    }
    COURSES {
        bigint id PK
        bigint teacher_id FK
        string code UK
        decimal monthly_fee
        decimal commission_rate_override
    }
    ENROLLMENTS {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        string fee_type
        string student_course_unique UK
    }
    CLASS_SESSIONS {
        bigint id PK
        bigint course_id FK
        date session_date INDEX
    }
    ATTENDANCES {
        bigint id PK
        bigint student_id FK
        bigint class_session_id FK
        bigint scanned_by FK
        string attendances_student_session_unique UK
    }
    INVOICES {
        bigint id PK
        bigint student_id FK
        bigint course_id FK
        char billing_month
        decimal amount_due
        string student_course_month_unique UK
    }
    PAYMENTS {
        bigint id PK
        bigint invoice_id FK UK
        bigint received_by FK
        string receipt_number UK
        decimal amount_paid
    }
    TEACHER_PAYOUT_LEDGERS {
        bigint id PK
        bigint payment_id FK UK
        bigint teacher_id FK
        bigint course_id FK
        decimal gross_amount
        decimal commission_rate
        decimal teacher_share
        decimal institute_share
    }

    USERS ||--o| STUDENTS : account
    USERS ||--o| TEACHERS : account
    GUARDIANS ||--o{ STUDENTS : guardians
    TEACHERS ||--o{ COURSES : teaches
    STUDENTS ||--o{ ENROLLMENTS : enrolls
    COURSES ||--o{ ENROLLMENTS : includes
    COURSES ||--o{ CLASS_SESSIONS : schedules
    STUDENTS ||--o{ ATTENDANCES : attends
    CLASS_SESSIONS ||--o{ ATTENDANCES : records
    USERS ||--o{ ATTENDANCES : scans
    STUDENTS ||--o{ INVOICES : billed
    COURSES ||--o{ INVOICES : charges
    INVOICES ||--o| PAYMENTS : paid_by
    USERS ||--o{ PAYMENTS : receives
    PAYMENTS ||--o| TEACHER_PAYOUT_LEDGERS : snapshots
    TEACHERS ||--o{ TEACHER_PAYOUT_LEDGERS : earns
    COURSES ||--o{ TEACHER_PAYOUT_LEDGERS : allocates
```

`attendances_student_session_unique` prevents a student from being recorded twice for one class session. Invoices are unique per student, course, and billing month; payment and payout-ledger rows are one-to-one with their invoice/payment respectively. Money uses `DECIMAL(10,2)` and commission percentages use `DECIMAL(5,2)`.

## Key engineering decisions

- **Attendance concurrency:** a MySQL unique constraint on `(student_id, class_session_id)` is authoritative. `AttendanceService` translates duplicate-key violations into HTTP 409; a PHP pre-check is not relied on for race prevention.
- **Billing integrity:** payment, invoice status, and payout-ledger writes run in one transaction with `lockForUpdate()` on the invoice. The PHP image includes `bcmath`; the current split calculation uses integer minor units to avoid floating-point rounding, and derives institute share as gross minus teacher share.
- **Historical commission:** teacher and institute shares plus the applied commission rate are stored in the ledger at payment time; later rate changes do not recalculate past rows.
- **SMS strategy:** `SmsGatewayInterface` is bound to `LogSmsDriver` through `AppServiceProvider`; the driver writes structured events to the dedicated SMS log channel.
- **Authentication boundaries:** Inertia web routes use session authentication. `/api/v1/*` scanner routes require Sanctum bearer tokens with the `attendance:scan` ability.
- **Notifications:** attendance alerts are queued on Redis for the `notifications` queue; local email is delivered to Mailpit.

## Local Docker setup

Prerequisites: Git and Docker Compose.

```bash
git clone https://github.com/Dissa2003/Institute-Management-QR-Attendance-System.git
cd Institute-Management-QR-Attendance-System
cp .env.example .env
docker compose up -d --build
docker compose exec -T app php artisan key:generate --force
docker compose exec -T app php artisan migrate:fresh --seed --no-interaction
```

- Web application: <http://localhost:8080>
- Mailpit inbox: <http://localhost:8025>
- MySQL host port: `3307`; Redis host port: `6379`

`migrate:fresh` drops existing application tables. Use it only with a disposable local database.

## Demo accounts

These credentials are for seeded local development only.

| Role | Email | Password |
|---|---|---|
| Admin | `admin@institute.test` | `password` |
| Staff | `staff@institute.test` | `password` |
| Teacher | `teacher@institute.test` | `password` |
| Student | `student@institute.test` | `password` |

## CI

GitHub Actions runs on pushes and pull requests targeting `main`. The workflow starts MySQL 8 and Redis services, installs PHP/Composer and Node/npm dependencies, runs `php artisan test`, then runs the frontend TypeScript and lint checks.

## Queue latency benchmark

Run the sync and Redis cases as documented in [benchmarks/README.md](benchmarks/README.md). Replace these placeholders only with values from actual k6 runs under the same load and infrastructure.

| Metric | `QUEUE_CONNECTION=sync` | `QUEUE_CONNECTION=redis` | Improvement |
|---|---:|---:|---:|
| Average response time (ms) | Not run | Not run | Not available |
| p95 latency (ms) | Not run | Not run | Not available |
| Max latency (ms) | Not run | Not run | Not available |
| Throughput (req/s) | Not run | Not run | Not available |

## Demo media

Placeholder for a 45-second recording: Live QR scan → duplicate scan blocked (409) → fee payment → PDF receipt → Mailpit alert.

<!-- Add the final recording at docs/demo.gif. -->
![45-second QR attendance and billing demo](docs/demo.gif)
