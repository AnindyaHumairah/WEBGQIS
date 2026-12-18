'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, LogIn, Mail } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

import { AuthBrandHeader, FormField, StatusAlert } from '@/components/molecules';
import { ActionButton } from '@/components/wrapper';
import { useLoginMutation, useResendVerificationMutation } from '@/hooks/auth/useAuth';
import {
  type ForgotPasswordInput,
  type LoginInput,
  loginSchema,
} from '@/lib/validations/auth.schema';

export function LoginForm() {
  const [notice, setNotice] = React.useState<{
    variant: 'success' | 'info' | 'error';
    message: string;
  } | null>(null);
  const loginMutation = useLoginMutation();
  const resendMutation = useResendVerificationMutation();
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('verified') === '1' || params.get('emailSent') === '1') {
      setNotice({
        variant: 'success',
        message:
          params.get('verified') === '1'
            ? 'Email berhasil diverifikasi. Jika ini akun baru, tunggu persetujuan Administrator sebelum masuk.'
            : 'Pendaftaran berhasil. Verifikasi email dan tunggu persetujuan Administrator sebelum masuk.',
      });
    } else if (params.get('verification') === 'expired') {
      setNotice({
        variant: 'info',
        message:
          'Tautan verifikasi sudah kedaluwarsa. Masukkan email lalu pilih kirim ulang verifikasi.',
      });
    } else if (params.get('verification') === 'invalid') {
      setNotice({
        variant: 'error',
        message:
          'Tautan verifikasi tidak valid atau sudah digunakan. Anda dapat meminta tautan baru.',
      });
    }
  }, []);

  const onSubmit = (values: LoginInput) =>
    loginMutation.mutate(values, {
      onError: (err) =>
        err.errors?.forEach((item) => {
          if (item.field === 'email' || item.field === 'password')
            setError(item.field, { message: item.message });
        }),
    });

  const resendVerification = () => {
    const email = getValues('email').trim();
    const parsed = ((): ForgotPasswordInput | null => {
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('email', { message: 'Masukkan email yang valid terlebih dahulu.' });
        return null;
      }
      return { email };
    })();
    if (parsed) resendMutation.mutate(parsed);
  };

  return (
    <div className="flex flex-col gap-6">
      <AuthBrandHeader
        title="Masuk ke Sistem"
        description="Masukkan email dan kata sandi yang Anda daftarkan."
      />
      {notice && <StatusAlert variant={notice.variant} message={notice.message} />}
      {loginMutation.isError && loginMutation.error?.message && (
        <StatusAlert variant="error" message={loginMutation.error.message} />
      )}
      {resendMutation.isSuccess && (
        <StatusAlert
          variant="success"
          message="Jika akun terdaftar dan belum diverifikasi, tautan verifikasi telah dikirim. Periksa kotak masuk dan folder spam."
        />
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField
          id="email"
          label="Email"
          type="email"
          placeholder="nama@email.com"
          autoComplete="email"
          iconLeft={<Mail className="size-4" />}
          error={errors.email?.message}
          disabled={loginMutation.isPending || resendMutation.isPending}
          {...register('email')}
        />
        <FormField
          id="password"
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          iconLeft={<Lock className="size-4" />}
          rightLabelLink={{ href: '/forgot-password', text: 'Lupa kata sandi?' }}
          error={errors.password?.message}
          disabled={loginMutation.isPending}
          {...register('password')}
        />
        <ActionButton
          type="submit"
          isPending={loginMutation.isPending}
          iconLeft={<LogIn className="size-5" />}
          className="gradient-primary mt-2 h-14 w-full rounded-2xl text-base font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 sm:text-lg"
        >
          {loginMutation.isPending ? 'Memverifikasi...' : 'Masuk'}
        </ActionButton>
        <button
          type="button"
          onClick={resendVerification}
          disabled={resendMutation.isPending}
          className="text-primary text-sm font-semibold hover:underline disabled:opacity-60"
        >
          {resendMutation.isPending ? 'Mengirim verifikasi...' : 'Kirim ulang email verifikasi'}
        </button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Belum memiliki akun?{' '}
        <Link href="/register" className="text-primary font-semibold hover:underline">
          Daftar akun
        </Link>
      </p>
    </div>
  );
}
