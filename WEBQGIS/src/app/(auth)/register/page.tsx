import type { Metadata } from 'next';

import { RegisterForm } from '@/components/organisms';
import { AuthTemplate } from '@/components/templates';

export const metadata: Metadata = {
  title: 'Daftar Akun',
};

export default function RegisterPage() {
  return (
    <AuthTemplate>
      <RegisterForm />
    </AuthTemplate>
  );
}
