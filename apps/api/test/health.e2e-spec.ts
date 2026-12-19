import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { NestFastifyApplication } from '@nestjs/platform-fastify';

import { createApp } from '../src/app.js';

/**
 * E2E-тест endpoint проверки состояния API.
 *
 * Manual QA:
 *
 * Endpoint:
 * GET /api/v1/health
 *
 * Curl Example:
 * curl -i http://localhost:3000/api/v1/health
 *
 * Expected HTTP status: 200 OK
 * Expected response body:
 * {
 *   "status": "ok",
 *   "service": "caseflow-api",
 *   "timestamp": "2026-09-29T..."
 * }
 */
describe('GET /api/v1/health', () => {
  let app: NestFastifyApplication;

  beforeEach(async () => {
    app = await createApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GIVEN running API WHEN requesting health status THEN returns 200 with service info', async () => {
    const response = await app
      .getHttpAdapter()
      .getInstance()
      .inject({
        method: 'GET',
        url: '/api/v1/health',
      });

    expect(response.statusCode).toBe(200);

    const body = response.json();
    expect(body.status).toBe('ok');
    expect(body.service).toBe('caseflow-api');
    expect(body).toHaveProperty('timestamp');
  });
});