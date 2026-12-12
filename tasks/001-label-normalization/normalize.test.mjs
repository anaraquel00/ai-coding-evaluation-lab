import assert from 'node:assert/strict';
import test from 'node:test';

const candidates = { A: './candidate-a.mjs', B: './candidate-b.mjs' };
const selection = process.env.CANDIDATE;
if (!Object.hasOwn(candidates, selection)) throw new Error('Set CANDIDATE=A or CANDIDATE=B');
const { normalizeLabels } = await import(candidates[selection]);

test('T01: empty input', () => assert.deepEqual(normalizeLabels([]), []));
test('T02: trim and lowercase', () => assert.deepEqual(normalizeLabels(['  ÉCHO ']), ['écho']));
test('T03: drop blank strings', () => assert.deepEqual(normalizeLabels([' ', '\t', '', 'alpha']), ['alpha']));
test('T04: deduplicate normalized values', () => assert.deepEqual(normalizeLabels([' Alpha ', 'ALPHA', 'alpha']), ['alpha']));
test('T05: preserve first occurrence order', () => assert.deepEqual(normalizeLabels(['zeta', 'alpha', 'ZETA', 'beta']), ['zeta', 'alpha', 'beta']));
test('T06: reject non-array input', () => assert.throws(() => normalizeLabels('alpha'), TypeError));
test('T07: reject non-string entries', () => {
  for (const invalid of [null, 7, {}, true, undefined]) {
    assert.throws(() => normalizeLabels(['alpha', invalid]), TypeError);
  }
});
test('T08: do not mutate input', () => {
  const input = Object.freeze([' Alpha ', 'beta']);
  assert.deepEqual(normalizeLabels(input), ['alpha', 'beta']);
  assert.deepEqual(input, [' Alpha ', 'beta']);
});
