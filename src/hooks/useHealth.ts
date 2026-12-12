import { useQuery } from "@tanstack/react-query";
import { healthService, HealthCheckResult } from "@/api/healthService";
import { useApi } from "@/contexts/useApi";

export type { HealthCheckResult };

export default function useHealth() {
    const { activeBackend } = useApi();
    const { data, isLoading, isError, dataUpdatedAt } = useQuery({
        // Keyed by backend so a switch never reuses the previous backend's
        // result: latency and Redis timings are backend-specific.
        queryKey: ["health-check", activeBackend],
        queryFn: () => healthService.checkHealth(),
        refetchInterval: 3000,
        refetchOnWindowFocus: false,
    });

    const ping = data?.ping ?? 0;
    const redisTime = data?.redisTime ?? 0;
    const isRedisAlive = data?.redis ?? false;

    return { ping, redisTime, isRedisAlive, isLoading, isError, dataUpdatedAt };
}
