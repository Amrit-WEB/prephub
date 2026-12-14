import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '@/lib/env';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required');
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({
      connectionString: env.DATABASE_URL,
    }),
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}
