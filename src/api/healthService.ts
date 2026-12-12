import apiClient from "./axios";

export interface HealthResponse {
    status: string;
    redis_alive: boolean;
    server_time: number;
    redis_processing_time: number;
}

export interface HealthCheckResult {
    ping: number;
    redis: boolean;
    redisTime: number;
}

const PROBE_TIMEOUT_MS = 4000;

/**
 * Lightweight reachability probe for a specific backend base URL.
 * Resolves to true only when the backend answers its /health endpoint with 2xx.
 */
export async function probeBackend(baseURL: string): Promise<boolean> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
    try {
        const response = await fetch(`${baseURL.replace(/\/$/, "")}/health`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
            cache: "no-store",
        });
        return response.ok;
    } catch {
        return false;
    } finally {
        clearTimeout(timer);
    }
}

export const healthService = {
    async checkHealth(): Promise<HealthCheckResult> {
        const start = Date.now();
        const response = await apiClient.get<HealthResponse>("/health");
        const end = Date.now();
        const latency = end - start;

        return {
            ping: latency,
            redis: response.data.redis_alive !== undefined ? Boolean(response.data.redis_alive) : response.data.status === "UP",
            redisTime: response.data.redis_processing_time ?? 0,
        };
    },
};
