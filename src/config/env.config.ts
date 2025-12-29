import { z } from 'zod';

const envSchema = z.object({
  JWT_SECRET: z.string(),
  JWT_EXPIRATION: z.string(),
  PORT: z.string().default('3000')
});

export const env = envSchema.parse(process.env);
