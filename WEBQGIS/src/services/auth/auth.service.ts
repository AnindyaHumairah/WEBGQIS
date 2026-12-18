import { axiosClient } from '@/lib/http/axios-client';
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
} from '@/lib/validations/auth.schema';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { AuthUser, AuthUserPayload } from '@/types/api';

export const authService = {
  async changePassword(payload: ChangePasswordInput): Promise<TResponse<{ changed: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ changed: boolean }>>(
      '/auth/change-password',
      payload
    );
    return data;
  },

  async login(payload: LoginInput): Promise<TResponse<AuthUserPayload>> {
    const { data } = await axiosClient.post<TResponse<AuthUserPayload>>('/auth/login', payload);
    return data;
  },

  async requestVerification(payload: ForgotPasswordInput): Promise<TResponse<{ sent: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ sent: boolean }>>(
      '/auth/resend-verification',
      payload
    );
    return data;
  },

  async register(payload: RegisterInput): Promise<TResponse<{ sent: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ sent: boolean }>>(
      '/auth/register',
      payload
    );
    return data;
  },

  async forgotPassword(payload: ForgotPasswordInput): Promise<TResponse<{ sent: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ sent: boolean }>>(
      '/auth/forgot-password',
      payload
    );
    return data;
  },

  async resetPassword(payload: ResetPasswordInput): Promise<TResponse<{ reset: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ reset: boolean }>>(
      '/auth/reset-password',
      payload
    );
    return data;
  },

  async logout(): Promise<TResponse<{ loggedOut: boolean }>> {
    const { data } = await axiosClient.post<TResponse<{ loggedOut: boolean }>>('/auth/logout');
    return data;
  },

  async getMe(): Promise<AuthUser | null> {
    try {
      const { data } = await axiosClient.get<TResponse<AuthUserPayload>>('/auth/me');
      return data.data?.user ?? null;
    } catch (error) {
      const err = error as TResponse<null>;
      if (err?.code === 401) {
        return null;
      }
      throw error;
    }
  },
};
