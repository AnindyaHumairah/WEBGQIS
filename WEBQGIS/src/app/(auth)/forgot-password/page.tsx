import type { Metadata } from 'next';

import { ForgotPasswordForm } from '@/components/organisms';
import { AuthTemplate } from '@/components/templates';

export const metadata: Metadata = {
  title: 'Lupa Kata Sandi',
};

export default function ForgotPasswordPage() {
  return (
    <AuthTemplate>
      <ForgotPasswordForm />
    </AuthTemplate>
  );
}
