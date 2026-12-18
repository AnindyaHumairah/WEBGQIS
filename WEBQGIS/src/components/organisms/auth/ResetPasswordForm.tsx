'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, KeyRound, Lock } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

import { AuthBrandHeader, FormField, StatusAlert } from '@/components/molecules';
import { ActionButton } from '@/components/wrapper';
import { useResetPasswordMutation } from '@/hooks/auth/useAuth';
import { type ResetPasswordInput, resetPasswordSchema } from '@/lib/validations/auth.schema';

export interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const resetMutation = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token,
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (values: ResetPasswordInput) => {
    resetMutation.mutate(values, {
      onError: (err) => {
        err.errors?.forEach((item) => {
          if (item.field === 'password' || item.field === 'confirmPassword') {
            setError(item.field, { message: item.message });
          }
        });
      },
    });
  };

  const hasToken = Boolean(token?.trim());

  return (
    <div className="flex flex-col gap-6">
      <AuthBrandHeader
        title="Atur Ulang Kata Sandi"
        description="Buat kata sandi baru yang kuat untuk mengamankan akun Anda."
      />

      {!hasToken && (
        <StatusAlert
          variant="error"
          message="Token reset kata sandi tidak ditemukan di URL. Silakan ajukan permintaan reset baru."
        />
      )}

      {resetMutation.isError && resetMutation.error?.message && (
        <StatusAlert variant="error" message={resetMutation.error.message} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <input type="hidden" {...register('token')} />

        <FormField
          id="password"
          label="Kata Sandi Baru"
          type="password"
          placeholder="Minimal 8 karakter (huruf & angka)"
          autoComplete="new-password"
          iconLeft={<Lock className="size-4" />}
          helperText="Minimal 8 karakter, kombinasi huruf dan angka."
          error={errors.password?.message}
          disabled={!hasToken || resetMutation.isPending}
          {...register('password')}
        />

        <FormField
          id="confirmPassword"
          label="Konfirmasi Kata Sandi Baru"
          type="password"
          placeholder="Ulangi kata sandi baru"
          autoComplete="new-password"
          iconLeft={<Lock className="size-4" />}
          error={errors.confirmPassword?.message}
          disabled={!hasToken || resetMutation.isPending}
          {...register('confirmPassword')}
        />

        <ActionButton
          type="submit"
          isPending={resetMutation.isPending}
          disabled={!hasToken}
          iconLeft={<KeyRound className="size-5" />}
          className="gradient-primary mt-2 h-14 w-full rounded-2xl text-base font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 sm:text-lg"
        >
          {resetMutation.isPending ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}
        </ActionButton>
      </form>

      <Link
        href="/login"
        className="text-muted-foreground hover:text-primary inline-flex items-center justify-center gap-1.5 text-sm font-medium"
      >
        <ArrowLeft className="size-4" />
        <span>Kembali ke halaman masuk</span>
      </Link>
    </div>
  );
}
