'use client';

import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

import { Label } from '@/components/atoms';
import { DecoratedInput, type DecoratedInputProps } from '@/components/wrapper';
import { cn } from '@/utils/classname';

export interface FormFieldProps extends DecoratedInputProps {
  id: string;
  label: string;
  error?: string;
  helperText?: string;
  rightLabelLink?: {
    href: string;
    text: string;
  };
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      id,
      label,
      type = 'text',
      error,
      helperText,
      rightLabelLink,
      iconLeft,
      iconRight,
      className,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const isPassword = type === 'password';
    const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const passwordToggle = isPassword ? (
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        className="text-slate-400 transition-colors hover:text-slate-600 focus:outline-none"
        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
        tabIndex={-1}
      >
        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    ) : (
      iconRight
    );

    return (
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor={id}>{label}</Label>
          {rightLabelLink && (
            <Link
              href={rightLabelLink.href}
              className="text-xs font-medium text-[#005EB8] hover:underline"
            >
              {rightLabelLink.text}
            </Link>
          )}
        </div>

        <DecoratedInput
          ref={ref}
          id={id}
          type={resolvedType}
          iconLeft={iconLeft}
          iconRight={passwordToggle}
          aria-invalid={Boolean(error)}
          className={cn(
            'h-10 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#005EB8] focus-visible:ring-[#005EB8]/20',
            error && 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20',
            className
          )}
          {...props}
        />

        {error ? (
          <p className="text-xs font-medium text-red-600" role="alert">
            {error}
          </p>
        ) : (
          helperText && <p className="text-xs text-slate-500">{helperText}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = 'FormField';
