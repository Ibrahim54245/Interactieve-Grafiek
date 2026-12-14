import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);
const passwordHashLength = 64;

export function validateSignupInput(emailValue, passwordValue) {
  const email = typeof emailValue === 'string' ? emailValue.trim().toLowerCase() : '';
  const password = typeof passwordValue === 'string' ? passwordValue : '';

  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Vul een geldig e-mailadres in.' };
  }
  if (password.length < 12 || password.length > 128) {
    return { error: 'Gebruik een wachtwoord van 12 tot 128 tekens.' };
  }

  return { value: { email, password } };
}

export async function createPasswordHash(password) {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, passwordHashLength);
  return {
    salt: salt.toString('hex'),
    hash: hash.toString('hex')
  };
}

export async function verifyPassword(password, saltHex, hashHex) {
  if (
    typeof saltHex !== 'string' ||
    !/^[a-f0-9]{32}$/i.test(saltHex) ||
    typeof hashHex !== 'string' ||
    !/^[a-f0-9]{128}$/i.test(hashHex)
  ) {
    return false;
  }

  const salt = Buffer.from(saltHex, 'hex');
  const expectedHash = Buffer.from(hashHex, 'hex');
  const actualHash = await scrypt(password, salt, passwordHashLength);
  return timingSafeEqual(actualHash, expectedHash);
}
