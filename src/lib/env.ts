import { z } from 'zod';

const publicUrlSchema = z
  .string()
  .regex(/^https?:\/\/.+/, 'Must be an http or https URL')
  .pipe(z.url());

const postgresUrlSchema = z
  .string()
  .regex(/^postgres(?:ql)?:\/\/.+/, 'Must be a PostgreSQL URL')
  .pipe(z.url());

export const envSchema = z.object({
  DATABASE_URL: postgresUrlSchema.optional(),
  DIRECT_URL: postgresUrlSchema.optional(),
  AUTH_SECRET: z.string().min(32).optional(),
  AUTH_GOOGLE_ID: z.string().optional(),
  AUTH_GOOGLE_SECRET: z.string().optional(),
  ENCRYPTION_KEY: z.string().optional(),
  SUPABASE_URL: publicUrlSchema.optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  NEXT_PUBLIC_APP_URL: publicUrlSchema.optional(),
});

export const env = envSchema.parse(process.env);
