'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

import { queryKey } from '@/configs/query-key';
import { useAppDispatch } from '@/hooks/dispatch/dispatch';
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
} from '@/lib/validations/auth.schema';
import { useMutationWrapper } from '@/pkg/react-query/mutation-wrapper.pkg';
import { authService } from '@/services/auth/auth.service';
import { logout as logoutAction, setCurrentUser } from '@/stores/authSlice/authSlice';
import type { AuthUserPayload } from '@/types/api';

export function useCurrentUserQuery(enabled = true) {
  return useQuery({
    queryKey: queryKey.auth.me(),
    queryFn: () => authService.getMe(),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled,
  });
}

export function useChangePasswordMutation() {
  return useMutationWrapper<ChangePasswordInput, { changed: boolean }>({
    mutationFn: (payload) => authService.changePassword(payload),
    onSuccess: (res) => toast.success(res.message || 'Kata sandi berhasil diperbarui.'),
    onError: (err) => toast.error(err.message || 'Gagal memperbarui kata sandi.'),
  });
}

export function useLoginMutation() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutationWrapper<LoginInput, AuthUserPayload>({
    mutationFn: (payload) => authService.login(payload),
    onSuccess: async (res) => {
      const user = res.data?.user ?? null;
      dispatch(setCurrentUser(user));
      queryClient.setQueryData(queryKey.auth.me(), user);
      toast.success(res.message || 'Berhasil masuk.');
      const destination = user?.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';
      router.replace(destination);
    },
    onError: (err) => {
      toast.error(err.message || 'Gagal masuk.');
    },
  });
}

export function useResendVerificationMutation() {
  return useMutationWrapper<ForgotPasswordInput, { sent: boolean }>({
    mutationFn: (payload) => authService.requestVerification(payload),
    onSuccess: (res) =>
      toast.success(res.message || 'Jika akun perlu diverifikasi, email verifikasi telah dikirim.'),
    onError: (err) => toast.error(err.message || 'Gagal mengirim email verifikasi.'),
  });
}

export function useRegisterMutation() {
  const router = useRouter();

  return useMutationWrapper<RegisterInput, { sent: boolean }>({
    mutationFn: (payload) => authService.register(payload),
    onSuccess: async (res) => {
      toast.success(res.message || 'Pendaftaran berhasil.');
      router.replace('/login?emailSent=1');
    },
    onError: (err) => {
      toast.error(err.message || 'Pendaftaran gagal.');
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutationWrapper<ForgotPasswordInput, { sent: boolean }>({
    mutationFn: (payload) => authService.forgotPassword(payload),
    onSuccess: (res) => {
      toast.success(res.message || 'Permintaan reset kata sandi diproses.');
    },
    onError: (err) => {
      toast.error(err.message || 'Gagal memproses permintaan.');
    },
  });
}

export function useResetPasswordMutation() {
  const router = useRouter();

  return useMutationWrapper<ResetPasswordInput, { reset: boolean }>({
    mutationFn: (payload) => authService.resetPassword(payload),
    onSuccess: (res) => {
      toast.success(res.message || 'Kata sandi berhasil diperbarui.');
      router.replace('/login');
    },
    onError: (err) => {
      toast.error(err.message || 'Gagal memperbarui kata sandi.');
    },
  });
}

export function useLogoutMutation() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutationWrapper<void, { loggedOut: boolean }>({
    mutationFn: () => authService.logout(),
    onSuccess: (res) => {
      dispatch(logoutAction());
      queryClient.setQueryData(queryKey.auth.me(), null);
      queryClient.removeQueries({ queryKey: queryKey.auth.all });
      toast.success(res.message || 'Berhasil keluar.');
      router.replace('/login');
    },
    onError: (err) => {
      toast.error(err.message || 'Gagal keluar.');
    },
  });
}
