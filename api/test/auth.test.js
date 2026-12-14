import test from 'node:test';
import assert from 'node:assert/strict';
import { createPasswordHash, validateSignupInput, verifyPassword } from '../auth.js';

test('normalizes and validates signup credentials', () => {
  assert.deepEqual(validateSignupInput('  Person@example.com ', 'long-enough-password'), {
    value: { email: 'person@example.com', password: 'long-enough-password' }
  });
  assert.match(validateSignupInput('not-an-email', 'long-enough-password').error, /geldig e-mailadres/);
  assert.match(validateSignupInput('person@example.com', 'short').error, /12 tot 128 tekens/);
});

test('hashes passwords with unique salts and verifies them safely', async () => {
  const password = 'a-secure-test-password';
  const first = await createPasswordHash(password);
  const second = await createPasswordHash(password);

  assert.notEqual(first.salt, second.salt);
  assert.equal(await verifyPassword(password, first.salt, first.hash), true);
  assert.equal(await verifyPassword('wrong-password', first.salt, first.hash), false);
  assert.equal(await verifyPassword(password, 'invalid', first.hash), false);
});
