import crypto from 'node:crypto';

import { env } from '@/configs/env.config';
import { hashResetToken } from '@/lib/auth/token';
import { sendVerificationEmail } from '@/lib/email/resend';
import { prisma } from '@/lib/prisma';

const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;

export async function sendVerificationEmailToUser(user: { id: number; nama: string; email: string }) {
  const rawToken = `ev_${crypto.randomBytes(32).toString('hex')}`;
  const tokenRecord = await prisma.passwordResetToken.create({
    data: {
      penggunaId: user.id,
      tokenHash: hashResetToken(rawToken),
      expiresAt: new Date(Date.now() + VERIFICATION_TTL_MS),
    },
  });

  try {
    const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
    const verificationUrl = `${baseUrl}/api/auth/verify-email?token=${rawToken}`;
    await sendVerificationEmail({ to: user.email, fullName: user.nama, verificationUrl });
  } catch (error) {
    await prisma.passwordResetToken.delete({ where: { id: tokenRecord.id } });
    throw error;
  }
}
