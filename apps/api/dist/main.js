import { createApp } from './app.js';
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';
/**
 * Запускает HTTP-сервер QA Platform API.
 */
const start = async () => {
    try {
        const app = await createApp();
        await app.listen({
            host,
            port,
        });
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
};
await start();
//# sourceMappingURL=main.js.map