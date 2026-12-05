'use client';

import { Icon } from '@iconify/react/dist/iconify.js';

import { Button } from '@/components/atoms';
import { useTheme } from '@/core/providers/theme.provider';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="size-9 rounded-xl border border-border bg-card text-foreground hover:bg-secondary"
      aria-label={theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
    >
      {theme === 'dark' ? (
        // <Sun className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Icon icon="iconamoon:mode-dark" className="absolute size-5" />
      ) : (
        <Icon icon="iconamoon:mode-light" className="size-5" />
      )}
    </Button>
  );
}
