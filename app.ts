import fastify from 'fastify'
import fastifyEnv from '@fastify/env'
import {type Env, schema } from './config/env.ts'
import router from './router.ts';

const app = fastify({
    logger: true,
});

await app.register( fastifyEnv, {
    schema,
    dotenv: true,
});
app.log.level = app.getEnvs<Env>().LOG_LEVEL;
await app.register(router);

export default app;