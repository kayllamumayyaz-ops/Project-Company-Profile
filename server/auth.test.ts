import test from 'node:test';
import assert from 'node:assert/strict';
import type { Request } from 'express';
import {
  extractRequestToken,
  signSessionToken,
  verifySessionToken,
} from './auth';

test('signSessionToken and verifySessionToken accept valid non-expired token', () => {
  const token = signSessionToken({
    userId: 1,
    email: 'admin@parador-hotels.com',
    exp: Date.now() + 60_000,
  });
  const payload = verifySessionToken(token);
  assert.ok(payload);
  assert.equal(payload.userId, 1);
  assert.equal(payload.email, 'admin@parador-hotels.com');
});

test('verifySessionToken rejects tampered or expired tokens', () => {
  const expired = signSessionToken({
    userId: 1,
    email: 'admin@parador-hotels.com',
    exp: Date.now() - 1_000,
  });
  assert.equal(verifySessionToken(expired), null);
  assert.equal(verifySessionToken('invalid.token'), null);
});

test('extractRequestToken prioritizes Bearer header, then query token, then cookie', () => {
  const reqBearer = {
    headers: { authorization: 'Bearer abc.def', cookie: 'parador_admin_session=old.tok' },
    query: { token: 'q.tok' },
  } as unknown as Request;
  assert.equal(extractRequestToken(reqBearer), 'abc.def');

  const reqQuery = {
    headers: {},
    query: { token: 'query.tok' },
  } as unknown as Request;
  assert.equal(extractRequestToken(reqQuery), 'query.tok');

  const reqCookie = {
    headers: { cookie: 'other=1; parador_admin_session=cookie.tok' },
    query: {},
  } as unknown as Request;
  assert.equal(extractRequestToken(reqCookie), 'cookie.tok');
});
