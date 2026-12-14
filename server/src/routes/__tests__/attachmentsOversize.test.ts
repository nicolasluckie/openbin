import http from 'node:http';
import type { AddressInfo } from 'node:net';
import type { Express } from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createTestBin, createTestLocation, createTestUser } from '../../__tests__/helpers.js';
import { createApp } from '../../index.js';
import { MAX_ATTACHMENT_BYTES, MAX_ATTACHMENT_SIZE_MB } from '../../lib/uploadConfig.js';

let app: Express;
beforeEach(() => {
  app = createApp();
});

describe('POST /api/bins/:id/attachments — payload size cap', () => {
  it('rejects an oversize upload with a structured 413 (not 500 with empty body)', async () => {
    const { token } = await createTestUser(app);
    const location = await createTestLocation(app, token);
    const bin = await createTestBin(app, token, location.id);

    // The Content-Length pre-check rejects before the body is read, so declare an
    // oversize length without streaming it. Streaming MBs into a socket the server
    // has already answered and closed races into EPIPE.
    const declaredLength = MAX_ATTACHMENT_BYTES + 1024 * 1024;
    const server = app.listen(0);
    const { port } = server.address() as AddressInfo;
    const res = await new Promise<{ status: number; body: { error?: string; message?: string } }>((resolve, reject) => {
      const req = http.request(
        {
          port,
          method: 'POST',
          path: `/api/bins/${bin.id}/attachments`,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data; boundary=x',
            'Content-Length': declaredLength,
            Connection: 'close',
          },
        },
        (r) => {
          let data = '';
          r.on('data', (c) => { data += c; });
          r.on('end', () => resolve({ status: r.statusCode ?? 0, body: JSON.parse(data) }));
        },
      );
      req.on('error', reject);
      req.flushHeaders();
    }).finally(() => server.close());

    expect(res.status).toBe(413);
    expect(res.body).toMatchObject({
      error: 'PAYLOAD_TOO_LARGE',
    });
    expect(typeof res.body.message).toBe('string');
    expect(res.body.message!.length).toBeGreaterThan(0);
    expect(res.body.message).toContain(String(MAX_ATTACHMENT_SIZE_MB));
  });

  it('still accepts a normal under-cap upload', async () => {
    const { token } = await createTestUser(app);
    const location = await createTestLocation(app, token);
    const bin = await createTestBin(app, token, location.id);

    const PDF_BUFFER = Buffer.from('%PDF-1.4\n%EOF', 'utf-8');
    const res = await request(app)
      .post(`/api/bins/${bin.id}/attachments`)
      .set('Authorization', `Bearer ${token}`)
      .attach('file', PDF_BUFFER, { filename: 'small.pdf', contentType: 'application/pdf' });

    expect(res.status).toBe(201);
    expect(typeof res.body.id).toBe('string');
  });
});
