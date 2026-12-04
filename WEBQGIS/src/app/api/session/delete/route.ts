import { NextResponse } from 'next/server';

import { clearSessionCookies } from '@/lib/auth/jwt';

export async function POST() {
  await clearSessionCookies();

  return NextResponse.json({ message: 'Session deleted' });
}

