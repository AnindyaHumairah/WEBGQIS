import 'dotenv/config';

import { defineConfig } from 'prisma/config';

const databaseUrl =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    'Database URL is missing. Set DATABASE_URL, or set DIRECT_URL / DATABASE_URL_UNPOOLED for migrations.',
  );
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // Migrations prefer a direct connection; use DATABASE_URL when no direct URL is set.
    url: databaseUrl,
  },
});
