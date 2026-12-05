'use client';
import NavLayout from '@/core/layouts/nav.layout';

export default function ContainerHome() {
  return (
    <NavLayout>
      <main className="container mx-auto bg-background">
        <div className="flex flex-col items-center justify-center h-screen">
          <h1 className="text-4xl font-bold">Home</h1>
        </div>
      </main>
    </NavLayout>
  );
}
