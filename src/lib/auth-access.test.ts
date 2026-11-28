import { deepEqual, equal, rejects } from 'node:assert/strict';
import { describe, it } from 'node:test';
import { requireSignedInUser, safeReturnPath } from './auth-access';

describe('account-only access', () => {
  it('denies signed-out visitors', async () => {
    await rejects(requireSignedInUser(async () => null), /SIGN_IN_REQUIRED/);
  });
  it('allows a verified signed-in user', async () => {
    deepEqual(await requireSignedInUser(async () => ({ id: 'user-123' })), { id: 'user-123' });
  });
  it('preserves the requested stay search after login', () => {
    equal(safeReturnPath('/stays?destination=Diani&adults=2'), '/stays?destination=Diani&adults=2');
  });
  it('rejects off-site login destinations', () => {
    for (const path of ['https://example.com', '//example.com', '/\\example.com', '/auth']) equal(safeReturnPath(path), '/');
  });
});