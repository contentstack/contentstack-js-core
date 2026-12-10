/**
 * @jest-environment node
 */
import { httpClient } from '../src/lib/contentstack-core';

// Regression test for window-less bundles (edge functions, sandboxes). A browser-platform build stubs
// `http` and `https` as modules without an `Agent`; creating the keep-alive agents must then fall back
// to `false` instead of throwing "Agent is not a constructor".
jest.mock('http', () => ({}));
jest.mock('https', () => ({}));

describe('httpClient in a window-less runtime with stubbed http/https modules', () => {
  it('should not throw when http and https stubs have no Agent', () => {
    expect(() => httpClient({})).not.toThrow();
  });

  it('should fall back to false agents when the http and https stubs have no Agent', () => {
    const instance = httpClient({});

    expect(instance.defaults.httpAgent).toBe(false);
    expect(instance.defaults.httpsAgent).toBe(false);
  });
});
