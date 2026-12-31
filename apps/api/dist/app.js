import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { AppModule } from './app.module.js';
/**
 * Инициализирует NestJS-приложение на Fastify c версионированием API /api/v1.
 *
 * @returns Готовый экземпляр приложения NestFastifyApplication
 */
export const createApp = async () => {
    const app = await NestFactory.create(AppModule, new FastifyAdapter({
        logger: process.env.NODE_ENV !== 'test',
    }));
    // Глобальный префикс API в соответствии с Master Prompt (/api/v1)
    app.setGlobalPrefix('api/v1');
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
    return app;
};
//# sourceMappingURL=app.js.map