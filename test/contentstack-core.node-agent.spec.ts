/**
 * @jest-environment node
 */
import http from 'http';
import https from 'https';
import { AddressInfo, Socket } from 'net';
import { execFile } from 'child_process';
import * as path from 'path';
import { httpClient } from '../src/lib/contentstack-core';

describe('httpClient default connection agents (Node environment)', () => {
  it('should default httpAgent to a keepAlive http.Agent when not explicitly provided', () => {
    const instance = httpClient({});

    expect(instance.defaults.httpAgent).toBeInstanceOf(http.Agent);
    expect((instance.defaults.httpAgent as any).keepAlive).toBe(true);
  });

  it('should default httpsAgent to a keepAlive https.Agent when not explicitly provided', () => {
    const instance = httpClient({});

    expect(instance.defaults.httpsAgent).toBeInstanceOf(https.Agent);
    expect((instance.defaults.httpsAgent as any).keepAlive).toBe(true);
  });

  it('should keep custom http.Agent and https.Agent instances by reference', () => {
    const customHttpAgent = new http.Agent({ keepAlive: true, maxSockets: 10 });
    const customHttpsAgent = new https.Agent({ keepAlive: true, maxSockets: 10 });

    try {
      const instance = httpClient({
        httpAgent: customHttpAgent,
        httpsAgent: customHttpsAgent,
      });

      expect(instance.defaults.httpAgent).toBe(customHttpAgent);
      expect(instance.defaults.httpsAgent).toBe(customHttpsAgent);
    } finally {
      customHttpAgent.destroy();
      customHttpsAgent.destroy();
    }
  });

  it('should reuse pooled sockets and drain queued requests past maxSockets with a custom http.Agent', async () => {
    let connections = 0;
    const sockets = new Set<Socket>();
    const server = http.createServer((_req, res) => {
      setTimeout(() => {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      }, 10);
    });
    server.keepAliveTimeout = 60000;
    server.on('connection', (socket) => {
      connections += 1;
      sockets.add(socket);
      socket.once('close', () => sockets.delete(socket));
    });

    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });

    const { port } = server.address() as AddressInfo;
    const customAgent = new http.Agent({
      keepAlive: true,
      maxSockets: 2,
      maxFreeSockets: 1,
      timeout: 60000,
    });

    try {
      const instance = httpClient({
        insecure: true,
        defaultHostname: '127.0.0.1',
        port,
        httpAgent: customAgent,
        timeout: 5000,
      });

      // Sequential requests should reuse a single keep-alive TCP connection.
      for (let i = 0; i < 5; i += 1) {
        await instance.get(`/seq-${i}`);
      }
      expect(connections).toBe(1);

      // Concurrent requests exceeding maxSockets must drain cleanly rather than
      // deadlocking in agent.requests (regression for _.cloneDeep on http.Agent).
      const responses = await Promise.all(
        Array.from({ length: 6 }, (_unused, index) => instance.get(`/burst-${index}`))
      );

      expect(responses).toHaveLength(6);
      expect(responses.every((res) => res.status === 200)).toBe(true);
      expect(connections).toBeLessThanOrEqual(2);
      expect(Object.keys(customAgent.requests)).toHaveLength(0);
    } finally {
      customAgent.destroy();
      sockets.forEach((socket) => socket.destroy());
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    }
  });

  it('should not throw and fall back to false agents in native ESM (require is not defined)', (done) => {
    // Runs test/esm-compat.mjs as a native ESM child process.
    // Regression test for contentstack-js-core#246: ReferenceError: require is not defined.
    // Requires `npm run build` to have been run first.
    const script = path.join(__dirname, 'esm-compat.mjs');
    execFile(process.execPath, [script], (error, stdout, stderr) => {
      if (error) {
        done(new Error(`Native ESM test failed:\n${stderr || stdout}`));
      } else {
        done();
      }
    });
  });
});
