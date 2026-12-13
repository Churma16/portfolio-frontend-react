import { useEffect, useState } from "react";
import useLiveMetrics, { percentile95, type MetricLevel } from "@/hooks/useLiveMetrics";
import useServiceStatus from "@/hooks/useServiceStatus";
import type { UptimeLevel } from "@/api/statusService";
import { cn } from "@/lib/utils";

const SPARK_WIDTH = 140;
const SPARK_HEIGHT = 24;

const TONE: Record<MetricLevel, { text: string; stroke: string; border: string; dot: string }> = {
    ok: {
        text: "text-emerald-400",
        stroke: "stroke-emerald-400",
        border: "border-emerald-500/30",
        dot: "bg-emerald-400",
    },
    warn: {
        text: "text-amber-400",
        stroke: "stroke-amber-400",
        border: "border-amber-500/30",
        dot: "bg-amber-400",
    },
    bad: {
        text: "text-red-400",
        stroke: "stroke-red-400",
        border: "border-red-500/30",
        dot: "bg-red-400",
    },
};

const BAR_TONE: Record<UptimeLevel, string> = {
    ok: "bg-emerald-500/80",
    warn: "bg-amber-500/80",
    bad: "bg-red-500/80",
    nodata: "bg-muted/40",
};

function sparkPoints(values: number[]): string {
    if (values.length < 2) return "";
    const max = Math.max(...values);
    const min = Math.min(...values);
    const span = max - min || 1;
    const step = SPARK_WIDTH / Math.max(values.length - 1, 1);
    return values
        .map((value, index) => {
            const x = (index * step).toFixed(1);
            const y = (SPARK_HEIGHT - ((value - min) / span) * 20).toFixed(1);
            return `${x},${y}`;
        })
        .join(" ");
}

function formatValue(value: number): string {
    return value < 10 ? value.toFixed(2) : Math.round(value).toString();
}

function MetricTile({
    label,
    value,
    unit,
    level,
    history,
    isLoading,
}: {
    label: string;
    value: number;
    unit: string;
    level: MetricLevel;
    history: number[];
    isLoading: boolean;
}) {
    const tone = TONE[level];
    const hasData = history.length > 0 && !isLoading;
    const p95 = percentile95(history);

    return (
        <article
            className={cn(
                "rounded-xl border bg-card/80 p-3 backdrop-blur-sm transition-colors",
                hasData ? tone.border : "border-border/60",
            )}
        >
            <header className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{label}</span>
            </header>
            <div
                className={cn(
                    "mt-1.5 text-2xl font-medium tabular-nums",
                    hasData ? tone.text : "text-muted-foreground",
                )}
            >
                <span>{hasData ? formatValue(value) : "—"}</span>
                <small className="ml-1 text-[13px] text-muted-foreground">{unit}</small>
            </div>
            <svg className="block h-7 w-full" viewBox={`0 0 ${SPARK_WIDTH} 28`} preserveAspectRatio="none" aria-hidden="true">
                {hasData && (
                    <polyline points={sparkPoints(history)} fill="none" strokeWidth={1.5} className={tone.stroke} />
                )}
            </svg>
            <footer className="mt-1 text-[11px] text-muted-foreground">
                p95 {hasData ? formatValue(p95) : "—"} {unit}
            </footer>
        </article>
    );
}

export default function LiveMetrics() {
    const {
        activeBackendLabel,
        ping,
        redisTime,
        netHistory,
        redisHistory,
        netLevel,
        redisLevel,
        isLoading: isTileLoading,
        isError: isTileError,
    } = useLiveMetrics();

    const {
        services,
        statusLevel,
        statusText,
        uptimeDays,
        uptimePct,
        hasUptimeData,
        checkedAt,
        isLoading: isStatusLoading,
        isError: isStatusError,
    } = useServiceStatus();

    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);

    const checkedMs = checkedAt ? Date.parse(checkedAt) : NaN;
    const checkedSeconds = Number.isFinite(checkedMs) ? Math.max(0, Math.floor((now - checkedMs) / 1000)) : 0;

    const resolvedStatus = isStatusError
        ? "Status unavailable"
        : isStatusLoading
          ? "Checking…"
          : statusText;
    const statusDot = isStatusError || statusLevel === null
        ? "bg-muted-foreground/50"
        : isStatusLoading
          ? "bg-muted-foreground/50"
          : TONE[statusLevel].dot;
    const pulseDot = !isStatusLoading && !isStatusError && statusLevel !== null;

    // Always render exactly 30 bars (oldest → today), padding/trimming defensively.
    const bars: UptimeLevel[] = Array.from({ length: 30 }, (_, index) => {
        const offset = index - (30 - uptimeDays.length);
        return offset >= 0 && uptimeDays[offset] ? uptimeDays[offset] : "nodata";
    });

    return (
        <section className="mt-16 font-mono" aria-label="Live system metrics">
            <div className="mx-auto grid max-w-md gap-2.5">
                <p className="text-[11px] uppercase tracking-widest text-muted-foreground/70">
                    Measured against <span className="text-foreground/80">{activeBackendLabel}</span>
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                    <MetricTile
                        label="Network"
                        value={ping}
                        unit="ms"
                        level={netLevel}
                        history={netHistory}
                        isLoading={isTileLoading || isTileError}
                    />
                    <MetricTile
                        label="Redis"
                        value={redisTime}
                        unit="ms"
                        level={redisLevel}
                        history={redisHistory}
                        isLoading={isTileLoading || isTileError}
                    />
                </div>

                <article className="rounded-xl border border-border/60 bg-card/80 p-3 backdrop-blur-sm">
                    <header className="flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-2 text-[13px] text-foreground" role="status" aria-live="polite">
                            <i
                                className={cn(
                                    "inline-block h-2 w-2 rounded-full",
                                    statusDot,
                                    pulseDot && "animate-pulse motion-reduce:animate-none",
                                )}
                            />
                            <span>{resolvedStatus}</span>
                        </span>
                        <span className="text-muted-foreground">
                            {hasUptimeData ? (
                                <>
                                    <span className="text-foreground/80">{uptimePct.toFixed(2)}%</span> / 30d
                                </>
                            ) : (
                                <>
                                    <span className="text-muted-foreground/70">no data</span> / 30d
                                </>
                            )}
                        </span>
                    </header>

                    <div className="mt-2.5 flex gap-0.5" aria-hidden="true">
                        {bars.map((level, index) => (
                            <span key={index} className={cn("h-[18px] flex-1 rounded-sm", BAR_TONE[level])} />
                        ))}
                    </div>
                    <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>30 days ago</span>
                        <span>today</span>
                    </div>

                    <ul className="mt-2.5 space-y-1 border-t border-border/60 pt-2 text-xs">
                        {services.map((service) => (
                            <li key={service.name} className="flex justify-between py-0.5">
                                <span className="text-muted-foreground">{service.name}</span>
                                <span
                                    className={
                                        isStatusLoading
                                            ? "text-muted-foreground/60"
                                            : service.up
                                              ? "text-emerald-400"
                                              : "text-red-400"
                                    }
                                >
                                    {isStatusLoading ? "…" : service.up ? "up" : "down"}
                                </span>
                            </li>
                        ))}
                        {services.length === 0 && !isStatusLoading && (
                            <li className="py-0.5 text-muted-foreground/70">No services reported</li>
                        )}
                    </ul>

                    <p className="mt-1.5 text-[11px] text-muted-foreground">
                        {checkedAt ? `Checked ${checkedSeconds}s ago` : "Awaiting first check"}
                    </p>
                </article>
            </div>
        </section>
    );
}
