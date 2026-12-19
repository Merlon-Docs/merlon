/**
 * A fetch() that survives a flaky host. Maven Central answers bursts of 429 to
 * shared CI egress IPs, and one such reply used to redden unrelated pull
 * requests at the pinned-jar download. Retry retryable replies (and network
 * errors) with capped exponential backoff and full jitter; give up with one
 * clear error once the attempts run out.
 */
import { setTimeout as sleepMs } from 'node:timers/promises';

export const DEFAULT_ATTEMPTS = 5;
export const DEFAULT_BASE_DELAY_MS = 1000;
export const DEFAULT_MAX_DELAY_MS = 60_000;

/** @param {number} status */
export function isRetryableStatus(status) {
  return status === 408 || status === 429 || (status >= 500 && status <= 599);
}

/**
 * The wait before retry `attempt` (1-based): full jitter on the exponential
 * cap, so concurrent runners spread out instead of re-synchronizing.
 * @param {number} attempt 1-based retry number
 * @param {{ baseDelayMs: number, maxDelayMs: number }} backoff
 * @param {() => number} [rand] injected for tests
 * @returns {number} milliseconds to wait
 */
export function backoffDelayMs(attempt, { baseDelayMs, maxDelayMs }, rand = Math.random) {
  const cap = Math.min(maxDelayMs, baseDelayMs * 2 ** (attempt - 1));
  return Math.round(rand() * cap);
}

/**
 * GET `url`, retrying retryable statuses and network errors.
 *
 * Returns the response as soon as it is ok *or* a failure no retry can fix
 * (e.g. 404) — the caller reports those. Throws only when every attempt hit a
 * retryable failure, so the caller never mistakes a 429 for real content.
 *
 * @param {string} url
 * @param {{
 *   fetchImpl?: (url: string) => Promise<Response>,
 *   sleep?: (ms: number) => Promise<void>,
 *   attempts?: number,
 *   baseDelayMs?: number,
 *   maxDelayMs?: number,
 *   rand?: () => number,
 *   onRetry?: (attempt: number, delayMs: number, reason: string) => void,
 * }} [options]
 * @returns {Promise<Response>}
 */
export async function fetchWithRetry(url, options = {}) {
  const {
    fetchImpl = globalThis.fetch,
    sleep = (ms) => sleepMs(ms),
    attempts = DEFAULT_ATTEMPTS,
    baseDelayMs = DEFAULT_BASE_DELAY_MS,
    maxDelayMs = DEFAULT_MAX_DELAY_MS,
    rand = Math.random,
    onRetry = () => {},
  } = options;

  let lastReason = 'no attempt ran';
  for (let attempt = 1; attempt <= attempts; attempt++) {
    if (attempt > 1) {
      const delayMs = backoffDelayMs(attempt - 1, { baseDelayMs, maxDelayMs }, rand);
      onRetry(attempt, delayMs, lastReason);
      await sleep(delayMs);
    }
    try {
      const res = await fetchImpl(url);
      if (res.ok || !isRetryableStatus(res.status)) return res;
      lastReason = `HTTP ${res.status}`;
      // Drop the failed body so the connection is free while we back off.
      await Promise.resolve(res.body?.cancel()).catch(() => {});
    } catch (err) {
      lastReason = `network error: ${err instanceof Error ? err.message : String(err)}`;
    }
  }
  throw new Error(`fetch failed after ${attempts} attempts: ${url} (${lastReason})`);
}
