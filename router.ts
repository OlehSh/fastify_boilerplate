import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import healthRouter from './modules/health/healthRouter.ts';


const router: FastifyPluginAsync = async (app: FastifyInstance) => {
     app.register(healthRouter);
};
export default router;