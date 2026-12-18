import { z } from 'zod';

const passwordRule = z
  .string()
  .min(8, 'Kata sandi minimal 8 karakter')
  .max(100, 'Kata sandi maksimal 100 karakter')
  .regex(/[A-Za-z]/, 'Kata sandi harus mengandung minimal satu huruf')
  .regex(/[0-9]/, 'Kata sandi harus mengandung minimal satu angka');

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid')
    .toLowerCase(),
  password: z.string().min(1, 'Kata sandi wajib diisi').max(100, 'Kata sandi terlalu panjang'),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Nama lengkap minimal 2 karakter')
      .max(150, 'Nama lengkap maksimal 150 karakter'),
    email: z
      .string()
      .trim()
      .min(1, 'Email wajib diisi')
      .email('Format email tidak valid')
      .max(150, 'Email maksimal 150 karakter')
      .toLowerCase(),
    password: passwordRule,
    confirmPassword: z.string().min(1, 'Konfirmasi kata sandi wajib diisi'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Konfirmasi kata sandi tidak cocok',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid')
    .toLowerCase(),
});

export const resetPasswordSchema = z
  .object({
    token: z
      .string()
      .trim()
      .min(1, 'Token reset kata sandi wajib ada')
      .refine(
        (value) => !value.startsWith('ml_') && !value.startsWith('ev_'),
        'Token reset kata sandi tidak valid'
      ),
    password: passwordRule,
    confirmPassword: z.string().min(1, 'Konfirmasi kata sandi wajib diisi'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Konfirmasi kata sandi tidak cocok',
    path: ['confirmPassword'],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, 'Kata sandi saat ini wajib diisi')
      .max(100, 'Kata sandi terlalu panjang'),
    password: passwordRule,
    confirmPassword: z.string().min(1, 'Konfirmasi kata sandi wajib diisi'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Konfirmasi kata sandi tidak cocok',
    path: ['confirmPassword'],
  })
  .refine((data) => data.password !== data.currentPassword, {
    message: 'Kata sandi baru harus berbeda dari kata sandi saat ini',
    path: ['password'],
  });

export const updateProfileSchema = z.object({
  nama: z.string().trim().min(2, 'Nama lengkap minimal 2 karakter').max(150),
  email: z.string().trim().email('Format email tidak valid').max(150).toLowerCase(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
