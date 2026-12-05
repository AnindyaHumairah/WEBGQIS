'use client';

import { useEffect } from 'react';

import { Button } from '@/components/atoms';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/atoms';
import { usePWAUpdate } from '@/hooks/usePWAUpdate';

export function PWAUpdatePrompt() {
  const { updateAvailable, updateApp, skipUpdate } = usePWAUpdate();

  const showToastInstead = false;

  useEffect(() => {
    if (updateAvailable && showToastInstead) {
    }
  }, [showToastInstead, updateAvailable]);

  return (
    <AlertDialog open={updateAvailable && !showToastInstead}>
      <AlertDialogContent className="max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <span className="text-lg">✨</span> Versi Baru Tersedia
          </AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            Aplikasi telah diperbarui dengan fitur dan perbaikan terbaru. Silakan perbarui sekarang
            untuk mendapatkan pengalaman terbaik.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2 rounded-lg bg-info p-3 text-info-foreground">
          <p className="text-sm font-medium">Apa yang berubah:</p>
          <ul className="list-inside space-y-1 text-xs">
            <li>• Peningkatan performa aplikasi</li>
            <li>• Perbaikan bug dan keamanan</li>
            <li>• Fitur dan UI improvements</li>
          </ul>
        </div>

        <AlertDialogFooter className="gap-2 sm:gap-0">
          <AlertDialogCancel asChild>
            <Button variant="outline" onClick={skipUpdate} className="sm:w-auto">
              Nanti
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={updateApp} className="sm:w-auto">
              Perbarui Sekarang
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function PWAUpdateToast() {
  const { updateAvailable, updateApp } = usePWAUpdate();

  if (!updateAvailable) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm space-y-2 rounded-lg border border-success/25 bg-success p-4 text-success-foreground shadow-lg">
      <div className="space-y-1">
        <h3 className="font-semibold">✨ Versi baru tersedia</h3>
        <p className="text-sm">
          Aplikasi telah diperbarui. Perbarui sekarang untuk mendapatkan fitur dan perbaikan
          terbaru.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={updateApp}
          className="rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Update
        </button>
      </div>
    </div>
  );
}
