import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

const requiredString = z.string().trim().min(1, 'This field is required');

export const env = createEnv({
  // Server Environment Variables Configuration
  server: {
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    AUTH_SECRET_KEY: requiredString,
    NEXT_INTERNAL_API_SECRET: requiredString,
    DATABASE_URL: requiredString.url(),
    DIRECT_URL: requiredString.url().optional(),
    DATABASE_URL_UNPOOLED: requiredString.url().optional(),
    RESEND_API_KEY: requiredString,
    RESEND_FROM_EMAIL: requiredString,
  },

  // Client Environment Variables Configuration
  client: {
    NEXT_PUBLIC_APP_URL: requiredString.url(),
    NEXT_PUBLIC_BACKEND_URL: requiredString.url().optional(),
    NEXT_PUBLIC_BASEPATH: requiredString,
  },

  // Runtime Environment Variables Configuration
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    AUTH_SECRET_KEY: process.env.AUTH_SECRET_KEY,
    NEXT_INTERNAL_API_SECRET: process.env.NEXT_INTERNAL_API_SECRET,
    DATABASE_URL: process.env.DATABASE_URL,
    DIRECT_URL: process.env.DIRECT_URL,
    DATABASE_URL_UNPOOLED: process.env.DATABASE_URL_UNPOOLED,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL,
    NEXT_PUBLIC_BASEPATH: process.env.NEXT_PUBLIC_BASEPATH,
  },

  // Skip Validation for the following Environment Variables
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  // Make empty strings from Environment Variables as undefined
  emptyStringAsUndefined: true,
});
