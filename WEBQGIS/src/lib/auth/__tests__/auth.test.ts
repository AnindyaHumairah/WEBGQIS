import assert from 'node:assert/strict';
import test from 'node:test';

import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from '../../validations/auth.schema';
import { hashPassword, verifyPassword } from '../password';
import { generateResetToken, hashResetToken } from '../token';

test('hashPassword & verifyPassword match valid password and reject wrong password', async () => {
  const hash = await hashPassword('PlnAceh2026');
  assert.notEqual(hash, 'PlnAceh2026');
  assert.equal(await verifyPassword('PlnAceh2026', hash), true);
  assert.equal(await verifyPassword('SalahSandi123', hash), false);
});

test('generateResetToken produces 64-char hex token and deterministic SHA-256 hash', () => {
  const { rawToken, tokenHash } = generateResetToken();
  assert.equal(rawToken.length, 64);
  assert.equal(tokenHash.length, 64);
  assert.notEqual(rawToken, tokenHash);
  assert.equal(hashResetToken(rawToken), tokenHash);
});

test('signAuthToken & verifyAuthToken round-trip payload and reject tampered token', async () => {
  process.env.AUTH_SECRET_KEY ??= 'unit-test-auth-secret-key-minimum-32-chars';
  process.env.NEXT_INTERNAL_API_SECRET ??= 'unit-test-internal-secret';
  process.env.DATABASE_URL ??= 'postgresql://user:pass@localhost:5432/test?sslmode=require';
  process.env.DIRECT_URL ??= 'postgresql://user:pass@localhost:5432/test?sslmode=require';
  process.env.RESEND_API_KEY ??= 're_unit_test_key';
  process.env.RESEND_FROM_EMAIL ??= 'test@example.com';
  process.env.NEXT_PUBLIC_APP_URL ??= 'http://localhost:3000';
  process.env.NEXT_PUBLIC_BASEPATH ??= '/home';

  const { signAuthToken, verifyAuthToken } = await import('../jwt');

  const token = await signAuthToken({
    userId: 42,
    email: 'petugas@pln.co.id',
    role: 'PETUGAS',
  });

  const decoded = await verifyAuthToken(token);
  assert.ok(decoded);
  assert.equal(decoded.sub, '42');
  assert.equal(decoded.email, 'petugas@pln.co.id');
  assert.equal(decoded.role, 'PETUGAS');

  const tampered = await verifyAuthToken(`${token}tampered`);
  assert.equal(tampered, null);
});

test('Zod auth schemas validate expected payloads and reject invalid inputs', () => {
  const validLogin = loginSchema.safeParse({
    email: '  Admin@Pln.Co.Id ',
    password: 'Password123',
  });
  assert.equal(validLogin.success, true);
  if (validLogin.success) {
    assert.equal(validLogin.data.email, 'admin@pln.co.id');
  }

  const weakRegister = registerSchema.safeParse({
    fullName: 'Budi',
    email: 'budi@pln.co.id',
    password: 'password',
    confirmPassword: 'password',
  });
  assert.equal(weakRegister.success, false);

  const mismatchedRegister = registerSchema.safeParse({
    fullName: 'Budi Santoso',
    email: 'budi@pln.co.id',
    password: 'Password123',
    confirmPassword: 'Password456',
  });
  assert.equal(mismatchedRegister.success, false);

  const validForgot = forgotPasswordSchema.safeParse({ email: 'viewer@pln.co.id' });
  assert.equal(validForgot.success, true);

  const validReset = resetPasswordSchema.safeParse({
    token: 'abc123token',
    password: 'NewPassword1',
    confirmPassword: 'NewPassword1',
  });
  assert.equal(validReset.success, true);
});
