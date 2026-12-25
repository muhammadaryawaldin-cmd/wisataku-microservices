import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 10 }, // Ramp-up ke 10 virtual users
    { duration: '30s', target: 30 }, // Beban stabil 30 virtual users
    { duration: '15s', target: 0 },  // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% request di bawah 500ms
    http_req_failed: ['rate<0.01'],   // Error rate maksimal 1%
  },
};

export default function () {
  const resV1 = http.get('http://localhost:3000/v1/destinasi');
  check(resV1, { 'v1 status 200': (r) => r.status === 200 });

  const resV2 = http.get('http://localhost:3000/v2/destinasi');
  check(resV2, { 'v2 status 200': (r) => r.status === 200 });

  sleep(1);
}