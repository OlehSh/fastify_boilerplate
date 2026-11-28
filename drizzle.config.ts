import { defineConfig } from 'drizzle-kit';
import type { Env } from './config/env.ts';

const config: Env = process.env as unknown as Env;
const dbUrl: string = `postgres://${config.DB_USER}:${config.DB_PASSWORD}@${config.DB_HOST}:${config.DB_PORT}/${config.DB_NAME}`;
console.log(`Database URL: ${dbUrl}`);

export default defineConfig({
  out: './services/drizzle/migrations',
  schema: './services/drizzle/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
    },
});