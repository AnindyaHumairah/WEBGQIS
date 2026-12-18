'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound, Lock } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/atoms';
import { FormField, StatusAlert } from '@/components/molecules';
import { ActionButton } from '@/components/wrapper';
import { useChangePasswordMutation } from '@/hooks/auth/useAuth';
import { type ChangePasswordInput,changePasswordSchema } from '@/lib/validations/auth.schema';

export function ChangePasswordForm({
  onCancel,
  onSuccess,
}: {
  onCancel?: () => void;
  onSuccess?: () => void;
} = {}) {
  const [successMessage, setSuccessMessage] = React.useState('');
  const changePasswordMutation = useChangePasswordMutation();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (values: ChangePasswordInput) => {
    setSuccessMessage('');
    changePasswordMutation.mutate(values, {
      onSuccess: (response) => {
        setSuccessMessage(response.message || 'Kata sandi berhasil diperbarui.');
        reset();
        onSuccess?.();
      },
      onError: (error) => {
        error.errors?.forEach(({ field, message }) => {
          if (field === 'currentPassword' || field === 'password' || field === 'confirmPassword') {
            setError(field, { message });
          }
        });
      },
    });
  };

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Konfirmasi kata sandi saat ini, lalu masukkan kata sandi baru. Setelah disimpan, Anda tetap
        berada di halaman ini.
      </p>

      {successMessage ? <StatusAlert variant="success" message={successMessage} /> : null}
      {changePasswordMutation.isError && !changePasswordMutation.error?.errors?.length ? (
        <StatusAlert
          variant="error"
          message={changePasswordMutation.error?.message || 'Kata sandi gagal diperbarui.'}
        />
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField
          id="currentPassword"
          label="Kata Sandi Saat Ini"
          type="password"
          placeholder="Masukkan kata sandi saat ini"
          autoComplete="current-password"
          iconLeft={<Lock className="size-5" />}
          error={errors.currentPassword?.message}
          disabled={changePasswordMutation.isPending}
          {...register('currentPassword')}
        />
        <FormField
          id="password"
          label="Kata Sandi Baru"
          type="password"
          placeholder="Minimal 8 karakter, huruf dan angka"
          autoComplete="new-password"
          iconLeft={<Lock className="size-5" />}
          helperText="Gunakan minimal 8 karakter dengan kombinasi huruf dan angka."
          error={errors.password?.message}
          disabled={changePasswordMutation.isPending}
          {...register('password')}
        />
        <FormField
          id="confirmPassword"
          label="Konfirmasi Kata Sandi Baru"
          type="password"
          placeholder="Ulangi kata sandi baru"
          autoComplete="new-password"
          iconLeft={<Lock className="size-5" />}
          error={errors.confirmPassword?.message}
          disabled={changePasswordMutation.isPending}
          {...register('confirmPassword')}
        />
        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          {onCancel ? (
            <Button
              type="button"
              variant="outline"
              disabled={changePasswordMutation.isPending}
              onClick={() => {
                reset();
                setSuccessMessage('');
                onCancel();
              }}
            >
              Batal
            </Button>
          ) : null}
          <ActionButton
            type="submit"
            isPending={changePasswordMutation.isPending}
            iconLeft={<KeyRound className="size-5" />}
            className="h-10 w-full rounded-xl text-sm font-semibold text-primary-foreground shadow-sm sm:w-auto sm:min-w-48 sm:px-6"
          >
            {changePasswordMutation.isPending ? 'Menyimpan...' : 'Simpan'}
          </ActionButton>
        </div>
      </form>
    </div>
  );
}
