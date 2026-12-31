import type { HealthStatusResponse } from '@tcac/contracts';
/**
 * Контроллер проверки жизнеспособности (liveness probe).
 */
export declare class HealthController {
    /**
     * Возвращает статус готовности API.
     *
     * @returns HealthStatusResponse контракт
     */
    getHealth(): HealthStatusResponse;
}
//# sourceMappingURL=health.controller.d.ts.map