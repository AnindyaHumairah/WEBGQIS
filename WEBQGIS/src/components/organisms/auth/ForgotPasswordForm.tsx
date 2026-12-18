'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Mail, Send } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

import { AuthBrandHeader, FormField, StatusAlert } from '@/components/molecules';
import { ActionButton } from '@/components/wrapper';
import { useForgotPasswordMutation } from '@/hooks/auth/useAuth';
import { type ForgotPasswordInput, forgotPasswordSchema } from '@/lib/validations/auth.schema';

export function ForgotPasswordForm() {
  const forgotMutation = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (values: ForgotPasswordInput) => {
    forgotMutation.mutate(values, {
      onError: (err) => {
        err.errors?.forEach((item) => {
          if (item.field === 'email') {
            setError('email', { message: item.message });
          }
        });
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <AuthBrandHeader
        title="Lupa Kata Sandi"
        description="Masukkan email akun Anda. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi."
      />

      {forgotMutation.isSuccess && (
        <StatusAlert
          variant="success"
          message={
            forgotMutation.data?.message ||
            'Jika email terdaftar dan aktif, tautan reset kata sandi telah dikirim.'
          }
        />
      )}

      {forgotMutation.isError && forgotMutation.error?.message && (
        <StatusAlert variant="error" message={forgotMutation.error.message} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField
          id="email"
          label="Email Terdaftar"
          type="email"
          placeholder="nama@email.com"
          autoComplete="email"
          iconLeft={<Mail className="size-4" />}
          error={errors.email?.message}
          disabled={forgotMutation.isPending}
          {...register('email')}
        />

        <ActionButton
          type="submit"
          isPending={forgotMutation.isPending}
          iconLeft={<Send className="size-5" />}
          className="gradient-primary mt-2 h-14 w-full rounded-2xl text-base font-bold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 sm:text-lg"
        >
          {forgotMutation.isPending ? 'Mengirim Tautan...' : 'Kirim Tautan Reset'}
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
