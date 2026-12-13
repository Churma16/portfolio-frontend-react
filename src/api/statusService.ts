export type UptimeLevel = "ok" | "warn" | "bad" | "nodata";

export interface StatusServiceEntry {
    name: string;
    up: boolean;
    latency_ms: number;
    checked_at: string;
}

export interface StatusSummary {
    checked_at: string;
    uptime_pct: number;
    uptime_samples: number;
    uptime_days: UptimeLevel[];
    services: StatusServiceEntry[];
}

// Served same-origin by the edge proxy (portfolio-monitor). Kept as a relative
// path so it works on churma.codes and preview without CORS. Override with
// VITE_STATUS_URL when pointing at a monitor directly.
const STATUS_URL = import.meta.env.VITE_STATUS_URL || "/api/status";

export const statusService = {
    async fetchStatus(signal?: AbortSignal): Promise<StatusSummary> {
        const response = await fetch(STATUS_URL, {
            signal,
            headers: { Accept: "application/json" },
            cache: "no-store",
        });
        if (!response.ok) {
            throw new Error(`status request failed: ${response.status}`);
        }
        return (await response.json()) as StatusSummary;
    },
};
