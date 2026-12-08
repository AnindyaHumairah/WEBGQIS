import { Wrench } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/atoms';
import { AuthTemplate } from '@/components/templates';

export default function MaintenancePage() {
  return (
    <AuthTemplate>
      <div className="space-y-5 py-6 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-warning/20 text-warning-foreground"><Wrench className="size-6" /></span>
        <div><h1 className="text-xl font-bold text-card-foreground">Sistem sedang dalam pemeliharaan</h1><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Akses petugas sementara dihentikan. Silakan coba kembali nanti atau hubungi administrator.</p></div>
        <Button asChild variant="outline"><Link href="/login">Kembali ke halaman login</Link></Button>
      </div>
    </AuthTemplate>
  );
}
