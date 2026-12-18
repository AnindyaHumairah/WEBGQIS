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
        className="text-muted-foreground transition-colors hover:text-foreground focus:outline-none"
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
          <Label htmlFor={id} className="text-sm font-semibold text-foreground">
            {label}
          </Label>
          {rightLabelLink && (
            <Link
              href={rightLabelLink.href}
              className="text-sm font-semibold text-primary hover:underline"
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
            'h-10 rounded-xl border-input bg-background px-3 text-sm shadow-none text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/20',
            Boolean(iconLeft) && 'pl-12',
            isPassword && 'pr-12',
            error &&
              'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20',
            className
          )}
          {...props}
        />

        {error ? (
          <p
            className="text-destructive dark:text-destructive-foreground text-xs font-medium"
            role="alert"
          >
            {error}
          </p>
        ) : (
          helperText && <p className="text-muted-foreground text-xs">{helperText}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = 'FormField';
