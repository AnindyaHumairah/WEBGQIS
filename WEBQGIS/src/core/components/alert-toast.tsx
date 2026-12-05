import { useRef } from 'react';
import toast from 'react-hot-toast';

import { ToastProps } from '@/types/ui';

const iconMap: Record<string, { emoji: string; color: string }> = {
  success: {
    emoji: '✅',
    color: 'border-success/30 text-success-foreground bg-success',
  },
  error: { emoji: '❌', color: 'border-destructive/30 text-destructive-foreground bg-destructive' },
  warning: {
    emoji: '⚠️',
    color: 'border-warning/30 text-warning-foreground bg-warning',
  },
  info: { emoji: 'ℹ️', color: 'border-info/30 text-info-foreground bg-info' },
  question: {
    emoji: '❓',
    color: 'border-primary/30 text-primary bg-card',
  },
};

export const ToastEffect = ({ t, title, message, icon, onVoid }: ToastProps & { t: any }) => {
  const Run = useRef(false);

  if (t.visible && !Run.current) {
    Run.current = true;
    setTimeout(() => {
      onVoid?.();
      toast.dismiss(t.id);
    }, 2000);
  }

  const iconData = iconMap[icon || 'info'];

  return (
    <div
      className={`w-[90%] max-w-sm p-4 rounded-2xl border shadow-lg transition-all duration-300 transform ${
        t.visible ? 'animate-enter scale-100 opacity-100' : 'animate-leave scale-90 opacity-0'
      } ${iconData?.color || 'border-background bg-background text-foreground'}`}
    >
      <div className="flex flex-col items-center text-center space-y-1">
        <div className="text-4xl animate-pulse">{iconData?.emoji}</div>
        <p className="text-base font-semibold tracking-wide">{title}</p>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};
