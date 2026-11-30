# Attendance scan benchmark

This benchmark uses 50 distinct students and a fresh open session for every run.
The preparation command writes a short-lived Sanctum bearer token to
`benchmarks/payloads.json`; that generated file is ignored by Git and must be
treated as a credential. Do not share or commit it.

## Prerequisites

- Docker Compose services, including MySQL, Redis, and Mailpit.
- `k6` installed on the host.
- Demo seed data with `staff@institute.test` and at least one active course.
- The Nginx service publishes the app at `http://localhost:8080`.

Initial setup (once):

```powershell
docker compose up -d
docker compose exec -T app php artisan migrate --seed --no-interaction
```

The commands below update `QUEUE_CONNECTION` in `.env`, clear Laravel's config
cache, and recreate the app container so Compose applies the setting. The queue
worker always uses Redis.

## Run 1 — synchronous notifications

Run:

```powershell
docker compose exec -T app sh -lc "sed -i 's/^QUEUE_CONNECTION=.*/QUEUE_CONNECTION=sync/' .env"
docker compose stop queue
docker compose up -d --force-recreate app nginx
docker compose exec -T app php artisan config:clear
docker compose exec -T app php artisan benchmark:prepare
k6 run benchmarks/scan-latency.js
```

## Run 2 — Redis queue

Run:

```powershell
docker compose exec -T app sh -lc "sed -i 's/^QUEUE_CONNECTION=.*/QUEUE_CONNECTION=redis/' .env"
docker compose up -d --force-recreate app queue nginx
docker compose exec -T app php artisan config:clear
docker compose exec -T app php artisan benchmark:prepare
k6 run benchmarks/scan-latency.js
```

Each `benchmark:prepare` invocation creates a new open session, enrolls 100
benchmark students in the first active course, revokes the previous
`benchmark-scanner` token for the demo staff account, and writes a new payload.
Each load-test iteration uses a different student token; 50 iterations run
across 5 virtual users. The test fails if any scan does not return HTTP 201.
Override the target URL if the host mapping differs:

```powershell
k6 run -e BASE_URL=http://localhost:8080 benchmarks/scan-latency.js
```

For the Redis run, confirm that the `queue` service is running before starting
k6. Mailpit is available at <http://localhost:8025>; the synchronous run waits
for notifications, while the Redis run measures request handling with queued
notifications.

## Results

Record the values printed by each k6 run. Do not compare runs if either run has
failed requests or was run with different infrastructure/load settings.

| Metric | `QUEUE_CONNECTION=sync` | `QUEUE_CONNECTION=redis` | Improvement |
|---|---:|---:|---:|
| Average response time (ms) | Not run | Not run | Not available |
| p95 latency (ms) | Not run | Not run | Not available |
| Max latency (ms) | Not run | Not run | Not available |
| Throughput (req/s) | Not run | Not run | Not available |

For response-time improvements, calculate `(sync - redis) / sync * 100`.
Throughput multiplier is `redis / sync`. The table is intentionally unfilled
until actual local runs are completed.
