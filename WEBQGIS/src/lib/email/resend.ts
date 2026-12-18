import { Resend } from 'resend';

import { env } from '@/configs/env.config';
import { themeConfig } from '@/configs/theme.config';

const resend = new Resend(env.RESEND_API_KEY);

export async function sendPasswordResetEmail(params: {
  to: string;
  fullName: string;
  resetUrl: string;
}) {
  const { to, fullName, resetUrl } = params;
  const theme = themeConfig.light;
  const { data, error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: [to],
    subject: 'Reset Kata Sandi - ACEH POWER MAP',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:${theme.foreground};background:${theme.card.background};border:1px solid ${theme.border};border-radius:12px">
        <h2 style="color:${theme.primary.background}">ACEH POWER MAP</h2>
        <p>Halo <strong>${escapeHtml(fullName)}</strong>,</p>
        <p>Kami menerima permintaan untuk mengatur ulang kata sandi Anda. Gunakan tombol berikut untuk membuat kata sandi baru:</p>
        <p style="text-align:center;margin:28px 0"><a href="${escapeHtml(resetUrl)}" style="background:${theme.primary.background};color:${theme.primary.foreground};text-decoration:none;padding:12px 24px;border-radius:8px">Reset kata sandi</a></p>
        <p style="font-size:13px;color:${theme.muted.foreground}">Tautan berlaku selama 1 jam dan hanya dapat digunakan satu kali. Jika Anda tidak meminta reset, abaikan email ini.</p>
        <p style="font-size:12px;color:${theme.muted.foreground};word-break:break-all">${escapeHtml(resetUrl)}</p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend error: ${error.message}`);
  return data;
}

export async function sendVerificationEmail(params: {
  to: string;
  fullName: string;
  verificationUrl: string;
}) {
  const { to, fullName, verificationUrl } = params;
  const theme = themeConfig.light;
  const { data, error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: [to],
    subject: 'Verifikasi Email - ACEH POWER MAP',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:${theme.foreground};background:${theme.card.background};border:1px solid ${theme.border};border-radius:12px">
        <h2 style="color:${theme.primary.background}">ACEH POWER MAP</h2>
        <p>Halo <strong>${escapeHtml(fullName)}</strong>,</p>
        <p>Verifikasi alamat email untuk melanjutkan pendaftaran. Setelah verifikasi, akun baru menunggu persetujuan Administrator sebelum dapat masuk. Tautan berlaku 24 jam dan hanya dapat digunakan satu kali.</p>
        <p style="text-align:center;margin:28px 0"><a href="${escapeHtml(verificationUrl)}" style="background:${theme.primary.background};color:${theme.primary.foreground};text-decoration:none;padding:12px 24px;border-radius:8px">Verifikasi email</a></p>
        <p style="font-size:12px;color:${theme.muted.foreground};word-break:break-all">Jika tombol tidak berfungsi, buka: ${escapeHtml(verificationUrl)}</p>
        <p style="font-size:12px;color:${theme.muted.foreground}">Setelah akun disetujui Administrator dan email terverifikasi, masuk menggunakan email dan kata sandi Anda.</p>
      </div>
    `,
  });
  if (error) throw new Error(`Resend error: ${error.message}`);
  return data;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
