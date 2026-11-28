import { drizzle } from 'drizzle-orm/node-postgres';
import app from '../../app.ts';
import type { Env } from '../../config/env.ts';

const config: Env = app.getEnvs();

const dbUrl: string = `postgres://${config.DB_USER}:${config.DB_PASSWORD}@${config.DB_HOST}:${config.DB_PORT}/${config.DB_NAME}`;

const db = drizzle(dbUrl);
const result = await db.execute('select 1');
app.log.info(`Database connection test result: ${JSON.stringify(result)}`);