import { NextRequest, NextResponse } from 'next/server';

import { themeConfig } from '@/configs/theme.config';
import { StatusAkun } from '@/generated/prisma/client';
import { hashResetToken } from '@/lib/auth/token';
import { prisma } from '@/lib/prisma';
import { DEFAULT_SYSTEM_SETTINGS } from '@/lib/system-settings/config';
import { getPublicSystemSettings } from '@/lib/system-settings/data';

const VERIFICATION_TOKEN_PATTERN = /^ev_[a-f0-9]{64}$/;

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token');
  if (!token || !VERIFICATION_TOKEN_PATTERN.test(token)) {
    return new NextResponse('Tautan verifikasi tidak valid.', { status: 400 });
  }

  const theme = themeConfig.light;
  let appName: string = DEFAULT_SYSTEM_SETTINGS.appName;
  try {
    appName = (await getPublicSystemSettings()).appName;
  } catch (error) {
    console.error('[GET /api/auth/verify-email] Failed to load app name:', error);
  }
  const safeAppName = appName
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
  return new NextResponse(
    `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verifikasi email · ${safeAppName}</title><body style="font-family:Arial,sans-serif;max-width:440px;margin:12vh auto;padding:24px;color:${theme.foreground};background:${theme.background}"><h1 style="color:${theme.primary.background}">${safeAppName}</h1><p>Tekan tombol untuk mengonfirmasi alamat email. Akun baru tetap menunggu persetujuan Administrator sebelum dapat masuk.</p><form method="post"><input type="hidden" name="token" value="${token}"><button style="background:${theme.primary.background};color:${theme.primary.foreground};border:0;border-radius:8px;padding:12px 20px;font-size:16px;cursor:pointer">Verifikasi email</button></form></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }
  );
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const token = form.get('token');
  const loginUrl = new URL('/login', req.url);
  if (typeof token !== 'string' || !VERIFICATION_TOKEN_PATTERN.test(token)) {
    loginUrl.searchParams.set('verification', 'invalid');
    return NextResponse.redirect(loginUrl);
  }

  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashResetToken(token) },
    include: {
      pengguna: {
        select: {
          id: true,
          aktif: true,
          statusAkun: true,
          dihapusPada: true,
          emailTerverifikasiPada: true,
        },
      },
    },
  });
  if (
    !record ||
    record.usedAt ||
    record.expiresAt <= new Date() ||
    record.pengguna.dihapusPada ||
    record.pengguna.statusAkun === StatusAkun.NONAKTIF
  ) {
    loginUrl.searchParams.set(
      'verification',
      record?.expiresAt && record.expiresAt <= new Date() ? 'expired' : 'invalid'
    );
    return NextResponse.redirect(loginUrl);
  }

  await prisma.$transaction([
    prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
    prisma.pengguna.update({
      where: { id: record.penggunaId },
      data: { emailTerverifikasiPada: record.pengguna.emailTerverifikasiPada ?? new Date() },
    }),
    prisma.auditLog.create({
      data: {
        penggunaId: record.penggunaId,
        aksi: 'EMAIL_VERIFIED',
        entitas: 'PENGGUNA',
        entitasId: record.penggunaId,
      },
    }),
  ]);

  loginUrl.searchParams.set('verified', '1');
  return NextResponse.redirect(loginUrl);
}
