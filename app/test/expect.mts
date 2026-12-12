// Minimal expect() for the domain tests that were written for vitest.
import assert from "node:assert/strict";

export function expect<T>(actual: T) {
  return {
    toBe: (expected: T) => assert.strictEqual(actual, expected),
    toEqual: (expected: T) => assert.deepStrictEqual(actual, expected),
    toBeDefined: () => assert.notStrictEqual(actual, undefined),
    toBeUndefined: () => assert.strictEqual(actual, undefined),
    toBeTruthy: () => assert.ok(actual),
    toBeGreaterThanOrEqual: (n: number) =>
      assert.ok(Number(actual) >= n, `${String(actual)} >= ${n}`),
    toBeLessThanOrEqual: (n: number) =>
      assert.ok(Number(actual) <= n, `${String(actual)} <= ${n}`),
  };
}
