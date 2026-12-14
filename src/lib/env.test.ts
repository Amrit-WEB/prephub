import { describe, expect, it } from 'vitest';

import { envSchema } from './env';

describe('environment validation', () => {
  it('accepts a valid public application URL', () => {
    expect(envSchema.safeParse({ NEXT_PUBLIC_APP_URL: 'http://localhost:3000' }).success).toBe(true);
  });

  it('rejects a non-url public application URL', () => {
    expect(envSchema.safeParse({ NEXT_PUBLIC_APP_URL: 'localhost:3000' }).success).toBe(false);
  });

  it('accepts a PostgreSQL database URL', () => {
    expect(envSchema.safeParse({ DATABASE_URL: 'postgresql://user:pass@host:5432/db' }).success).toBe(
      true,
    );
  });
});
