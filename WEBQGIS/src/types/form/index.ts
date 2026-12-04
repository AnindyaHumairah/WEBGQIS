export type {
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
} from '@/lib/validations/auth.schema';

export interface FormLoginType {
  email: string;
  password: string;
}

export interface FormRegisterType {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface FormForgotPasswordType {
  email: string;
}

export interface FormResetPasswordType {
  token: string;
  password: string;
  confirmPassword: string;
}
