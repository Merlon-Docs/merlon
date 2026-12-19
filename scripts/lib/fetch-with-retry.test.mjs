import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { backoffDelayMs, fetchWithRetry, isRetryableStatus } from './fetch-with-retry.mjs';

const URL = 'https://repo1.maven.org/maven2/org/alloytools/org.alloytools.alloy.dist/6.2.0/jar';

/** A fetch stub answering each call in order: status numbers throw nothing, Error instances reject. */
function fakeFetch(...replies) {
  const seen = [];
  const impl = async (url) => {
    seen.push(url);
    const reply = replies.shift();
    if (reply instanceof Error) throw reply;
    return { ok: reply >= 200 && reply < 300, status: reply, body: { cancel: async () => {} } };
  };
  return { impl, seen };
}

/** sleep that records the waits instead of taking them. */
function fakeSleep() {
  const waits = [];
  return { waits, sleep: async (ms) => void waits.push(ms) };
}

describe('isRetryableStatus', () => {
  it('retries 408, 429 and 5xx but not other failures', () => {
    assert.equal(isRetryableStatus(408), true);
    assert.equal(isRetryableStatus(429), true);
    assert.equal(isRetryableStatus(500), true);
    assert.equal(isRetryableStatus(503), true);
    assert.equal(isRetryableStatus(400), false);
    assert.equal(isRetryableStatus(404), false);
  });
});

describe('backoffDelayMs', () => {
  const backoff = { baseDelayMs: 1000, maxDelayMs: 60_000 };
  it('doubles the cap per attempt and takes full jitter of it', () => {
    assert.equal(
      backoffDelayMs(1, backoff, () => 1),
      1000,
    );
    assert.equal(
      backoffDelayMs(2, backoff, () => 1),
      2000,
    );
    assert.equal(
      backoffDelayMs(3, backoff, () => 0.5),
      2000,
    );
    assert.equal(
      backoffDelayMs(4, backoff, () => 0),
      0,
    );
  });
  it('never exceeds the cap', () => {
    assert.equal(
      backoffDelayMs(20, backoff, () => 1),
      60_000,
    );
  });
});

describe('fetchWithRetry', () => {
  it('returns a first ok response without sleeping', async () => {
    const { impl, seen } = fakeFetch(200);
    const { waits } = fakeSleep();
    const res = await fetchWithRetry(URL, { fetchImpl: impl, sleep: (ms) => waits.push(ms) });
    assert.equal(res.status, 200);
    assert.deepEqual(seen, [URL]);
    assert.deepEqual(waits, []);
  });

  it('retries 429 replies until one succeeds', async () => {
    const { impl, seen } = fakeFetch(429, 429, 200);
    const { waits } = fakeSleep();
    const res = await fetchWithRetry(URL, {
      fetchImpl: impl,
      sleep: async (ms) => void waits.push(ms),
      rand: () => 1,
    });
    assert.equal(res.status, 200);
    assert.equal(seen.length, 3);
    assert.deepEqual(waits, [1000, 2000]);
  });

  it('retries network errors and 5xx replies too', async () => {
    const { impl } = fakeFetch(new Error('ECONNRESET'), 503, 200);
    const { waits } = fakeSleep();
    const res = await fetchWithRetry(URL, {
      fetchImpl: impl,
      sleep: async (ms) => void waits.push(ms),
    });
    assert.equal(res.status, 200);
    assert.equal(waits.length, 2);
  });

  it('returns a permanent failure to the caller without retrying', async () => {
    const { impl, seen } = fakeFetch(404);
    const { waits } = fakeSleep();
    const res = await fetchWithRetry(URL, {
      fetchImpl: impl,
      sleep: async (ms) => void waits.push(ms),
    });
    assert.equal(res.status, 404);
    assert.equal(seen.length, 1);
    assert.deepEqual(waits, []);
  });

  it('gives up after the attempts with one clear error naming the url and last reply', async () => {
    const { impl, seen } = fakeFetch(429, 429, 429, 429, 429);
    const { waits } = fakeSleep();
    await assert.rejects(
      () => fetchWithRetry(URL, { fetchImpl: impl, sleep: async (ms) => void waits.push(ms) }),
      (err) => {
        assert.match(err.message, /after 5 attempts/);
        assert.match(err.message, new RegExp(URL.slice(0, 40)));
        assert.match(err.message, /HTTP 429/);
        return true;
      },
    );
    assert.equal(seen.length, 5);
    assert.equal(waits.length, 4);
  });

  it('reports the last network error when nothing ever connected', async () => {
    const { impl } = fakeFetch(new Error('ETIMEDOUT'), new Error('socket hang up'));
    await assert.rejects(
      () => fetchWithRetry(URL, { fetchImpl: impl, sleep: async () => {}, attempts: 2 }),
      /socket hang up/,
    );
  });

  it('tells onRetry each wait it takes', async () => {
    const { impl } = fakeFetch(429, 200);
    const notes = [];
    await fetchWithRetry(URL, {
      fetchImpl: impl,
      sleep: async () => {},
      rand: () => 1,
      onRetry: (attempt, delayMs, reason) => notes.push({ attempt, delayMs, reason }),
    });
    assert.deepEqual(notes, [{ attempt: 2, delayMs: 1000, reason: 'HTTP 429' }]);
  });
});
