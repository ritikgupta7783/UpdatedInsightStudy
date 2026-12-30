import test from 'node:test';
import assert from 'node:assert/strict';
import { requireAdmin } from '../src/middleware/admin.middleware.js';

test('blocks unauthenticated requests', () => {
  let status;
  let body;
  const res = { status(code) { status = code; return this; }, json(value) { body = value; return this; } };
  requireAdmin({}, res, () => assert.fail('next must not run'));
  assert.equal(status, 403);
  assert.match(body.message, /Administrator/);
});

test('blocks regular users', () => {
  let status;
  const res = { status(code) { status = code; return this; }, json() { return this; } };
  requireAdmin({ user: { role: 'user' } }, res, () => assert.fail('next must not run'));
  assert.equal(status, 403);
});

test('allows administrators', () => {
  let called = false;
  requireAdmin({ user: { role: 'admin' } }, {}, () => { called = true; });
  assert.equal(called, true);
});
