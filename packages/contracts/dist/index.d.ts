/**
 * @tcac/contracts
 * Единые контракты запросов, ответов и состояний платформы TCAC.
 */
export interface ApiErrorPayload {
    code: string;
    message: string;
    details?: Record<string, unknown>;
}
export interface ApiResponseError {
    error: ApiErrorPayload;
    requestId: string;
}
export type RunStatus = 'queued' | 'starting' | 'running' | 'completed' | 'failed' | 'cancelled' | 'timeout';
export type CaseExecutionStatus = 'pending' | 'running' | 'passed' | 'failed' | 'skipped' | 'blocked' | 'error' | 'cancelled';
export interface HealthStatusResponse {
    status: 'ok';
    service: string;
    timestamp: string;
}
//# sourceMappingURL=index.d.ts.map