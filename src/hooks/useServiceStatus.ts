import { useQuery } from "@tanstack/react-query";
import { statusService, type StatusServiceEntry, type UptimeLevel } from "@/api/statusService";
import type { MetricLevel } from "@/hooks/useLiveMetrics";

export interface ServiceStatusView {
    name: string;
    up: boolean;
}

export default function useServiceStatus() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["service-status"],
        queryFn: ({ signal }) => statusService.fetchStatus(signal),
        refetchInterval: 15000,
        refetchOnWindowFocus: false,
    });

    const services: ServiceStatusView[] = (data?.services ?? []).map((s: StatusServiceEntry) => ({
        name: s.name,
        up: s.up,
    }));

    const hasServices = services.length > 0;
    const downCount = services.filter((service) => !service.up).length;

    const statusLevel: MetricLevel | null = !hasServices
        ? null
        : downCount === 0
          ? "ok"
          : downCount === services.length
            ? "bad"
            : "warn";

    const statusText = !hasServices
        ? "Status unavailable"
        : downCount === 0
          ? "All systems operational"
          : downCount === services.length
            ? "Major outage"
            : "Partial outage";

    const uptimeDays: UptimeLevel[] = data?.uptime_days ?? [];
    const hasUptimeData = (data?.uptime_samples ?? 0) > 0;

    return {
        services,
        statusLevel,
        statusText,
        uptimeDays,
        uptimePct: data?.uptime_pct ?? 0,
        hasUptimeData,
        checkedAt: data?.checked_at ?? null,
        isLoading,
        isError,
    };
}
