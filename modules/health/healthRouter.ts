import type { FastifyPluginAsync } from 'fastify'

const healthRouter: FastifyPluginAsync = async (app) => {
    app.get('/health', async (request, reply) => {
        request.log.info('Health check endpoint called');
        reply.code(201)
        return { status: 'ok' }
    })
}

export default healthRouter;