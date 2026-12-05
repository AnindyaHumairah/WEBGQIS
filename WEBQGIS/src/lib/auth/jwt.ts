import type { RoleName } from '@/generated/prisma/client';
import { type JWTPayload, jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';

import {
  APP_REFRESH_TOKEN_COOKIE_EXPIRES_IN,
  APP_SESSION_COOKIE_REFRESH,
  APP_SESSION_COOKIE_EXPIRES_IN,
  APP_SESSION_COOKIE_KEY,
  APP_SESSION_COOKIE_ROLE,
} from '@/configs/cookies.config';
import { env } from '@/configs/env.config';

export interface SessionJwtPayload extends JWTPayload {
  sub: string;
  email: string;
  role: RoleName;
}

function getSecretKey(): Uint8Array {
  return new TextEncoder().encode(env.AUTH_SECRET_KEY);
}

export async function signAuthToken(payload: {
  userId: number;
  email: string;
  role: RoleName;
}): Promise<string> {
  return new SignJWT({
    email: payload.email,
    role: payload.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(payload.userId))
    .setIssuedAt()
    .setExpirationTime(`${APP_SESSION_COOKIE_EXPIRES_IN}s`)
    .sign(getSecretKey());
}

export async function verifyAuthToken(token: string): Promise<SessionJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.sub || !payload.email || !payload.role) {
      return null;
    }
    return payload as SessionJwtPayload;
  } catch {
    return null;
  }
}

export async function setSessionCookies(token: string, refreshToken: string, role: RoleName): Promise<void> {
  const cookieStore = await cookies();
  const isProduction = env.NODE_ENV === 'production';

  cookieStore.set(APP_SESSION_COOKIE_KEY, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: APP_SESSION_COOKIE_EXPIRES_IN,
  });

  // Remove the earlier API-scoped cookie if a browser still has it.
  cookieStore.set(APP_SESSION_COOKIE_REFRESH, '', { httpOnly: true, path: '/api/auth', maxAge: 0 });
  cookieStore.set(APP_SESSION_COOKIE_REFRESH, refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: APP_REFRESH_TOKEN_COOKIE_EXPIRES_IN,
  });

  cookieStore.set(APP_SESSION_COOKIE_ROLE, role, {
    httpOnly: false,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: APP_SESSION_COOKIE_EXPIRES_IN,
  });
}

export async function clearSessionCookies(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(APP_SESSION_COOKIE_KEY, '', { httpOnly: true, path: '/', maxAge: 0 });
  cookieStore.set(APP_SESSION_COOKIE_REFRESH, '', { httpOnly: true, path: '/api/auth', maxAge: 0 });
  cookieStore.set(APP_SESSION_COOKIE_REFRESH, '', { httpOnly: true, path: '/', maxAge: 0 });
  cookieStore.set(APP_SESSION_COOKIE_ROLE, '', { httpOnly: false, path: '/', maxAge: 0 });
}

export async function getRefreshTokenFromCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(APP_SESSION_COOKIE_REFRESH)?.value ?? null;
}

export async function getSessionPayloadFromCookie(): Promise<SessionJwtPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(APP_SESSION_COOKIE_KEY)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}
