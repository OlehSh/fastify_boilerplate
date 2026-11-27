
export type Env = {
    APP_PORT: number;
    APP_HOST: string;
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_NAME: string;
    LOG_LEVEL: 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace'| 'silent';
};

export const schema = {
    type: 'object',
    required: ['APP_PORT', 'LOG_LEVEL'],
    properties: {
        APP_PORT: {
            type: 'number',
            default: 3000,
        },
        APP_HOST: {
            type: 'string',
            default: '0.0.0.0',
        },
        DB_HOST: {
            type: 'string',
            default: 'localhost',
        },
        DB_PORT: {
            type: 'number',
            default: 5432,
        },
        DB_USER: {
            type: 'string',
        },
        DB_PASSWORD: {
            type: 'string',
        },
        DB_NAME: {
            type: 'string',
        },
        LOG_LEVEL: {
            type: 'string',
            enum: ['fatal', 'error', 'warn', 'info', 'debug', 'trace'],
            default: 'debug',
        },
    },
};