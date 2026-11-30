# Runtime Validation Report

**Target**: `C:\projects\php`

## Summary

| Step | Status | Exit Code | Details |
|---|---|---:|---|
| Startup | PASS | 0 | Docker Compose services were running; `/`, `/login`, and `/dashboard` rendered. |
| TypeScript | PASS | 0 | `npm run types:check` |
| Frontend build | PASS | 0 | `docker compose exec -T app npm run build` |
| Laravel tests | FAIL | 1 | 40 passed, 2 failed. |
| Browser/API checks | FAIL | N/A (manual) | Web flows and role checks passed; authenticated Sanctum scans returned 500 and PDF links opened an Inertia error dialog. |

**Overall**: FAIL — the Laravel test suite has two failures; authenticated Sanctum scans return 500, and receipt links do not navigate cleanly to the PDF.

## Environment

- Docker: AVAILABLE
- Node.js: AVAILABLE — v24.12.0
- Laravel: 13.44.1
- PHP: 8.4.28
- Browser UI: Integrated browser available.
- Standalone Playwright: UNAVAILABLE — Chromium download failed with `ECONNRESET`, followed by `ENOTFOUND cdn.playwright.dev`.

## Test Evidence

`docker compose exec -T app php artisan test` exited with code `1`:

- 40 passed
- 2 failed
- `Tests\Feature\Auth\EmailVerificationTest::unverified users are redirected to the email verification prompt` — expected redirect, got 200.
- `Tests\Feature\DashboardTest::authenticated users can visit the dashboard` — expected 200, got 403 for a user without an assigned role.

`npm run build` on the host could not run because PHP is not installed on the host. The equivalent container build passed.

## Browser and API Checks

- `/` and `/login` rendered without the Inertia context error.
- Admin, staff, teacher, and student logins succeeded and showed role-specific navigation.
- Admin scanned the demo student once (201), then rescanned the token (409); the session counter and recent-scan table remained at one attendance.
- The notification worker completed `SendAttendanceAlert`; Mailpit received one email and `storage/logs/sms.log` recorded one SMS.
- Admin collected the LKR 12,000 invoice. It became paid, with a ledger snapshot of LKR 8,400 teacher share and LKR 3,600 institute share at 70%.
- Teacher ledger and student portal displayed the expected payment-time split, attendance snapshot, paid invoice, and receipt link.
- Teacher, student, and staff requests to `/admin/ledgers` returned HTTP 403. Staff could open `/scanner` and `/billing/invoices`.
- Receipt endpoint content was PDF (`%PDF-1.7`), but clicking the Inertia receipt link opened an Inertia error dialog instead of a normal download.
- Sanctum token creation returned 201 with the `attendance:scan` ability; unauthenticated scan returned 401; student token creation returned 403; token revocation returned 200.
- Authenticated API scans returned 500 for both a duplicate QR and an unknown QR. The attendance count remained one, and the test token was revoked.

## Issues Found

| Severity | Description | Evidence |
|---|---|---|
| High | `/api/v1/attendance/scan` uses `ability:attendance:scan`, but the Sanctum `ability` middleware alias is missing. Laravel logs `Target class [ability] does not exist`, so requests fail before reaching `AttendanceService`. | `routes/api.php`, `bootstrap/app.php`, `storage/logs/laravel.log` |
| High | Receipt URLs are rendered with Inertia `Link` components. The PDF response is intercepted and shown in an Inertia error dialog instead of a standard download. | `resources/js/pages/Billing/Index.tsx`, `resources/js/pages/Billing/Invoices.tsx`, `resources/js/pages/Student/Portal.tsx` |

## Demo Data Side Effects

The local demo database now has one attendance record, one payment, and one payout ledger row; the seeded November invoice is paid. Notifications went only to local Mailpit and the local SMS logger.

## Known Gaps

- No approved testing strategy artifact was available to drive an automated browser suite; the integrated browser was used for manual end-to-end checks.
- Standalone Playwright installation was unavailable because its download host failed with `ECONNRESET`/`ENOTFOUND`; this did not prevent the integrated browser checks.
- The two Laravel test failures remain unresolved.
- The Sanctum middleware alias and receipt-link issues remain unresolved.
