'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail, User, UserPlus } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

import { AuthBrandHeader, FormField, StatusAlert } from '@/components/molecules';
import { ActionButton } from '@/components/wrapper';
import { useRegisterMutation } from '@/hooks/auth/useAuth';
import { type RegisterInput, registerSchema } from '@/lib/validations/auth.schema';

export function RegisterForm() {
  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (values: RegisterInput) => {
    registerMutation.mutate(values, {
      onError: (err) => {
        err.errors?.forEach((item) => {
          if (
            item.field === 'fullName' ||
            item.field === 'email' ||
            item.field === 'password' ||
            item.field === 'confirmPassword'
          ) {
            setError(item.field, { message: item.message });
          }
        });
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <AuthBrandHeader
        title="Daftar Akun Baru"
        description="Isi nama, email, dan kata sandi. Verifikasi email diperlukan sebelum Anda masuk."
      />

      {registerMutation.isError && registerMutation.error?.message && (
        <StatusAlert variant="error" message={registerMutation.error.message} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField
          id="fullName"
          label="Nama Lengkap"
          type="text"
          placeholder="Nama lengkap Anda"
          autoComplete="name"
          iconLeft={<User className="size-4" />}
          error={errors.fullName?.message}
          disabled={registerMutation.isPending}
          {...register('fullName')}
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          placeholder="nama@email.com"
          autoComplete="email"
          iconLeft={<Mail className="size-4" />}
          error={errors.email?.message}
          disabled={registerMutation.isPending}
          {...register('email')}
        />

        <FormField
          id="password"
          label="Kata Sandi"
          type="password"
          placeholder="Minimal 8 karakter, huruf dan angka"
          autoComplete="new-password"
          iconLeft={<Lock className="size-4" />}
          error={errors.password?.message}
          disabled={registerMutation.isPending}
          {...register('password')}
        />

        <FormField
          id="confirmPassword"
          label="Konfirmasi Kata Sandi"
          type="password"
          placeholder="Ulangi kata sandi"
          autoComplete="new-password"
          iconLeft={<Lock className="size-4" />}
          error={errors.confirmPassword?.message}
          disabled={registerMutation.isPending}
          {...register('confirmPassword')}
        />

        <ActionButton
          type="submit"
          isPending={registerMutation.isPending}
          iconLeft={<UserPlus className="size-5" />}
          className="gradient-primary mt-2 h-14 w-full rounded-2xl text-base font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 sm:text-lg"
        >
          {registerMutation.isPending ? 'Mendaftarkan...' : 'Daftar'}
        </ActionButton>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Sudah memiliki akun?{' '}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
