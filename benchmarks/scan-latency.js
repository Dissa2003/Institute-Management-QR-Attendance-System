import { check, fail } from 'k6';
import execution from 'k6/execution';
import http from 'k6/http';

const payload = JSON.parse(open('./payloads.json'));
const baseUrl = __ENV.BASE_URL || 'http://localhost:8080';
const iterationCount = 50;

if (
    typeof payload.token !== 'string' ||
    !Number.isInteger(payload.class_session_id) ||
    !Array.isArray(payload.qr_tokens) ||
    payload.qr_tokens.length < iterationCount
) {
    fail('payloads.json must contain a bearer token, session id, and at least 50 QR tokens.');
}

export const options = {
    scenarios: {
        attendance_scans: {
            executor: 'shared-iterations',
            vus: 5,
            iterations: iterationCount,
        },
    },
    thresholds: {
        checks: ['rate==1'],
        http_req_failed: ['rate==0'],
    },
    summaryTrendStats: ['avg', 'p(50)', 'p(95)', 'max'],
};

export default function () {
    const iteration = execution.scenario.iterationInTest;
    const response = http.post(
        `${baseUrl}/api/v1/attendance/scan`,
        JSON.stringify({
            qr_token: payload.qr_tokens[iteration],
            class_session_id: payload.class_session_id,
        }),
        {
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${payload.token}`,
                'Content-Type': 'application/json',
            },
            tags: { endpoint: 'attendance-scan' },
        },
    );

    check(response, {
        'scan returns HTTP 201': (result) => result.status === 201,
    });
}

export function handleSummary(data) {
    const duration = data.metrics.http_req_duration.values;
    const requestsPerSecond = data.metrics.http_reqs.values.rate;

    return {
        stdout: [
            'Attendance scan benchmark',
            `HTTP request duration avg: ${duration.avg.toFixed(2)} ms`,
            `HTTP request duration p50: ${duration['p(50)'].toFixed(2)} ms`,
            `HTTP request duration p95: ${duration['p(95)'].toFixed(2)} ms`,
            `HTTP request duration max: ${duration.max.toFixed(2)} ms`,
            `Throughput: ${requestsPerSecond.toFixed(2)} req/s`,
            `Requests: ${data.metrics.http_reqs.values.count}`,
        ].join('\n'),
    };
}
