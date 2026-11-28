import app from './app.ts';
import './router.ts';
import {type Env} from './config/env.ts';
import './services/drizzle/pg.ts';

const config: Env = app.getEnvs<Env>();
app.listen({ 
    port: config.APP_PORT, 
    host: config.APP_HOST 
}, (err, address) => {
    if (err) {
        app.log.error(err)
        process.exit(1)
    }
    app.log.info(`Server listening at ${address}`)
})