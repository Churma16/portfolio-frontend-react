import { useEffect, useRef, useState } from "react";
import useHealth from "@/hooks/useHealth";
import { API_CONFIG } from "@/config/api";
import { useApi } from "@/contexts/useApi";
import type { BackendType } from "@/lib/auth";

const HISTORY_SIZE = 24;

export type MetricLevel = "ok" | "warn" | "bad";

interface Sample {
    stamp: number;
    backend: BackendType;
    ping: number;
    redis: number;
    error: boolean;
}

interface SeriesState {
    backend: BackendType | null;
    net: number[];
    redis: number[];
}

const THRESHOLDS = {
    net: { warn: 150, bad: 400 },
    redis: { warn: 5, bad: 20 },
} as const;

function levelFor(key: keyof typeof THRESHOLDS, value: number): MetricLevel {
    const threshold = THRESHOLDS[key];
    if (value >= threshold.bad) return "bad";
    if (value >= threshold.warn) return "warn";
    return "ok";
}

export function percentile95(values: number[]): number {
    if (values.length === 0) return 0;
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.max(0, Math.ceil(sorted.length * 0.95) - 1)];
}

/**
 * Client-side latency/Redis tiles. These are measured from the visitor's
 * browser against the active backend, so they cannot be served by the monitor.
 * Service up/down and uptime history come from useServiceStatus instead.
 */
export default function useLiveMetrics() {
    const { activeBackend } = useApi();
    const { ping, redisTime, isLoading: isHealthLoading, isError, dataUpdatedAt } = useHealth();

    // Latest polled snapshot, forwarded to the sampler via a ref so the
    // interval callback never reads stale values from its closure.
    const latestRef = useRef<Sample>({ stamp: 0, backend: activeBackend, ping: 0, redis: 0, error: false });
    const lastStampRef = useRef(0);

    useEffect(() => {
        latestRef.current = { stamp: dataUpdatedAt, backend: activeBackend, ping, redis: redisTime, error: isError };
    }, [dataUpdatedAt, activeBackend, ping, redisTime, isError]);

    // Rolling window of recent samples, advanced from the interval callback
    // (never synchronously during render/effect) and reset whenever the active
    // backend changes, since latency and Redis timings are backend-specific.
    const [series, setSeries] = useState<SeriesState>({ backend: null, net: [], redis: [] });

    useEffect(() => {
        const id = setInterval(() => {
            const sample = latestRef.current;
            if (!sample.stamp || sample.error || sample.stamp === lastStampRef.current) return;
            lastStampRef.current = sample.stamp;

            setSeries((prev) => {
                if (prev.backend !== sample.backend) {
                    return { backend: sample.backend, net: [sample.ping], redis: [sample.redis] };
                }
                return {
                    backend: sample.backend,
                    net: [...prev.net, sample.ping].slice(-HISTORY_SIZE),
                    redis: [...prev.redis, sample.redis].slice(-HISTORY_SIZE),
                };
            });
        }, 1000);
        return () => clearInterval(id);
    }, []);

    // Only expose samples recorded for the currently active backend, so the
    // sparkline/p95 reset synchronously on switch (the stored series may still
    // belong to the previous backend for one tick).
    const isCurrentSeries = series.backend === activeBackend;

    return {
        activeBackendLabel: `${API_CONFIG[activeBackend].label} API`,
        ping,
        redisTime,
        netHistory: isCurrentSeries ? series.net : [],
        redisHistory: isCurrentSeries ? series.redis : [],
        netLevel: levelFor("net", ping),
        redisLevel: levelFor("redis", redisTime),
        isLoading: isHealthLoading,
        isError,
    };
}
