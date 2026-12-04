import type { Metadata } from 'next';

import { ResetPasswordForm } from '@/components/organisms';
import { AuthTemplate } from '@/components/templates';

export const metadata: Metadata = {
  title: 'Atur Ulang Kata Sandi',
};

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const token = typeof params.token === 'string' ? params.token : '';

  return (
    <AuthTemplate>
      <ResetPasswordForm token={token} />
    </AuthTemplate>
  );
}
