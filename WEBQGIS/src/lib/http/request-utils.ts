import type { NextRequest } from 'next/server';
import type { ZodError } from 'zod';

import type { FieldErrorItem } from '@/lib/api-response';

export function formatZodErrors(error: ZodError): FieldErrorItem[] {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || 'root',
    message: issue.message,
  }));
}

export function getClientIp(req: NextRequest): string | null {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || null;
  }
  return req.headers.get('x-real-ip');
}
