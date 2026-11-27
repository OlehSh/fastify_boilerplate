import server from './app.ts';
server.get('/health', async (request, reply) => {
    request.log.info('Health check endpoint called');
    reply.code(201)
    return { status: 'ok' }
})