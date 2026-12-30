import test from 'node:test';
import assert from 'node:assert/strict';
import User from '../src/model/User.models.js';

test('new users default to the non-admin role', () => {
  assert.equal(User.schema.path('role').defaultValue, 'user');
  assert.deepEqual(User.schema.path('role').enumValues, ['user', 'admin']);
});
