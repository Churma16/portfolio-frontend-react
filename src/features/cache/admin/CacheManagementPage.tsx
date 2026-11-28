import { useState } from "react";
import AdminHeader from "@/components/common/AdminHeader";
import { Button } from "@/components/ui/button";
import TechIcon from "@/components/common/TechIcon";
import { BackendType, hasToken } from "@/lib/auth";
import { useFlushSingleCache, useFlushAllCache } from "../hooks/useCacheManagement";
import { CacheLogItem, CacheFlushResult } from "../types/cache.types";
import {
    HiOutlineArrowPath,
    HiOutlineCheckCircle,
    HiOutlineExclamationCircle,
    HiOutlineKey,
    HiOutlineServerStack,
    HiOutlineTrash,
} from "react-icons/hi2";
import { Link } from "react-router-dom";

interface BackendDisplayMeta {
    id: BackendType;
    name: string;
    description: string;
    icon: string;
    badgeColor: string;
    url: string;
}

const BACKEND_LIST: BackendDisplayMeta[] = [
    {
        id: "laravel",
        name: "Laravel",
        description: "PHP 8.2+ API (Redis DB 3)",
        icon: "SiLaravel",
        badgeColor: "border-blue-500/30 text-blue-400 bg-blue-500/10",
        url: import.meta.env.VITE_LARAVEL_URL || "http://localhost:8000/api",
    },
    {
        id: "go",
        name: "Go (Golang)",
        description: "Gin Gonic API (Redis DB 0)",
        icon: "SiGo",
        badgeColor: "border-cyan-500/30 text-cyan-400 bg-cyan-500/10",
        url: import.meta.env.VITE_GO_URL || "http://localhost:8080/api",
    },
    {
        id: "express",
        name: "Express.js",
        description: "Node.js API (Redis DB 1)",
        icon: "SiExpress",
        badgeColor: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
        url: import.meta.env.VITE_EXPRESS_URL || "http://localhost:4000/api",
    },
    {
        id: "spring",
        name: "Spring Boot",
        description: "Java 21 API (Redis DB 4)",
        icon: "SiSpringboot",
        badgeColor: "border-red-500/30 text-red-400 bg-red-500/10",
        url: import.meta.env.VITE_SPRING_URL || "https://api-java.churma.codes/api",
    },
];

const CACHE_TARGET_OPTIONS = [
    { value: "all", label: "All Cache (Recommended)" },
    { value: "projects:", label: "Projects Cache" },
    { value: "categories:", label: "Categories Cache" },
    { value: "tech_stacks:", label: "Tech Stacks Cache" },
    { value: "tags:", label: "Tags Cache" },
    { value: "workExperiences:", label: "Work Experiences Cache" },
    { value: "site_profile", label: "Profile Cache" },
];

export default function CacheManagementPage() {
    const [selectedPrefix, setSelectedPrefix] = useState<string>("all");
    const [executionLogs, setExecutionLogs] = useState<CacheLogItem[]>([]);
    const [backendStatusMap, setBackendStatusMap] = useState<
        Partial<Record<BackendType, CacheFlushResult>>
    >({});

    const singleFlushMutation = useFlushSingleCache();
    const allFlushMutation = useFlushAllCache();

    const appendLogs = (results: CacheFlushResult[]) => {
        const newLogEntries: CacheLogItem[] = results.map((result) => ({
            ...result,
            id: `${result.backend}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        }));

        setExecutionLogs((previousLogs) => [...newLogEntries, ...previousLogs].slice(0, 30));

        setBackendStatusMap((previousMap) => {
            const updatedMap = { ...previousMap };
            results.forEach((res) => {
                updatedMap[res.backend] = res;
            });
            return updatedMap;
        });
    };

    const handleFlushSingle = (backend: BackendType) => {
        singleFlushMutation.mutate(
            { backend, prefix: selectedPrefix },
            {
                onSuccess: (result) => {
                    appendLogs([result]);
                },
            }
        );
    };

    const handleFlushAll = () => {
        allFlushMutation.mutate(selectedPrefix, {
            onSuccess: (results) => {
                appendLogs(results);
            },
        });
    };

    const handleClearLogs = () => {
        setExecutionLogs([]);
    };

    const isFlushingAll = allFlushMutation.isPending;

    return (
        <div className="space-y-8">
            <AdminHeader
                title="Cache Management"
                subtitle="Flush Redis cache across all portfolio backend services or target individual APIs"
            />

            {/* Master Flush All Card */}
            <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-xl">
                        <div className="flex items-center gap-2 text-primary font-heading font-semibold text-lg">
                            <HiOutlineServerStack className="w-6 h-6" />
                            <span>Global Cache Invalidation</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Purge cached responses across all 4 microservices simultaneously.
                            Ensures new changes to projects, experiences, and tech stacks are
                            served immediately without waiting for TTL expiry.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <label
                                htmlFor="cache-prefix-select"
                                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                            >
                                Cache Scope:
                            </label>
                            <select
                                id="cache-prefix-select"
                                value={selectedPrefix}
                                onChange={(e) => setSelectedPrefix(e.target.value)}
                                className="bg-background border border-border/60 text-foreground text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary"
                            >
                                {CACHE_TARGET_OPTIONS.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <Button
                            onClick={handleFlushAll}
                            disabled={isFlushingAll}
                            className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-6 py-3 shadow-lg shadow-primary/20 transition-all duration-200"
                        >
                            <HiOutlineArrowPath
                                className={`w-5 h-5 mr-2 ${isFlushingAll ? "animate-spin" : ""}`}
                            />
                            {isFlushingAll ? "Flushing All Backends..." : "Flush All Cache"}
                        </Button>
                    </div>
                </div>
            </div>

            {/* 4 Individual Backend Cards */}
            <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">
                    Individual Backend Invalidation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {BACKEND_LIST.map((backend) => {
                        const tokenConfigured = hasToken(backend.id);
                        const latestResult = backendStatusMap[backend.id];
                        const isThisBackendPending =
                            singleFlushMutation.isPending &&
                            singleFlushMutation.variables?.backend === backend.id;

                        return (
                            <div
                                key={backend.id}
                                className="bg-card border border-border/50 rounded-xl p-5 flex flex-col justify-between hover:border-primary/40 transition-all duration-200 shadow-md group"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="p-2 rounded-lg bg-background/80 border border-border/40">
                                                <TechIcon
                                                    name={backend.id}
                                                    icon={backend.icon}
                                                    className="w-6 h-6"
                                                />
                                            </div>
                                            <div>
                                                <h3 className="font-heading font-bold text-foreground text-base">
                                                    {backend.name}
                                                </h3>
                                                <span
                                                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${backend.badgeColor}`}
                                                >
                                                    {backend.id.toUpperCase()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-xs text-muted-foreground">
                                        {backend.description}
                                    </p>

                                    <div className="text-[11px] text-muted-foreground font-mono bg-background/60 p-2 rounded border border-border/30 truncate">
                                        {backend.url}
                                    </div>

                                    {/* Token status */}
                                    <div className="flex items-center justify-between text-xs pt-1">
                                        <span className="text-muted-foreground">Auth Token:</span>
                                        {tokenConfigured ? (
                                            <span className="flex items-center gap-1 text-emerald-400 text-[11px] font-medium">
                                                <HiOutlineCheckCircle className="w-3.5 h-3.5" />
                                                Ready
                                            </span>
                                        ) : (
                                            <Link
                                                to="/set-token"
                                                className="flex items-center gap-1 text-amber-400 hover:underline text-[11px]"
                                            >
                                                <HiOutlineKey className="w-3.5 h-3.5" />
                                                Set Token
                                            </Link>
                                        )}
                                    </div>

                                    {/* Latest Flush Result Badge */}
                                    {latestResult && (
                                        <div
                                            className={`text-[11px] p-2 rounded border flex items-center gap-1.5 ${
                                                latestResult.success
                                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                                    : "bg-destructive/10 border-destructive/30 text-destructive"
                                            }`}
                                        >
                                            {latestResult.success ? (
                                                <HiOutlineCheckCircle className="w-4 h-4 shrink-0" />
                                            ) : (
                                                <HiOutlineExclamationCircle className="w-4 h-4 shrink-0" />
                                            )}
                                            <span className="truncate">
                                                {latestResult.success
                                                    ? `Flushed in ${latestResult.responseTimeMs}ms`
                                                    : latestResult.message}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="pt-4 mt-2 border-t border-border/30">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleFlushSingle(backend.id)}
                                        disabled={isThisBackendPending || isFlushingAll}
                                        className="w-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground border-border/60 transition-colors"
                                    >
                                        <HiOutlineArrowPath
                                            className={`w-3.5 h-3.5 mr-1.5 ${
                                                isThisBackendPending ? "animate-spin" : ""
                                            }`}
                                        />
                                        {isThisBackendPending
                                            ? "Flushing..."
                                            : `Flush ${backend.name}`}
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Activity History Log Table */}
            <div className="bg-card border border-border/50 rounded-xl p-6 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-heading font-bold text-foreground text-lg">
                            Activity History Log
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            Real-time session records of cache invalidation requests
                        </p>
                    </div>
                    {executionLogs.length > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleClearLogs}
                            className="text-xs text-muted-foreground hover:text-destructive"
                        >
                            <HiOutlineTrash className="w-4 h-4 mr-1" />
                            Clear Logs
                        </Button>
                    )}
                </div>

                {executionLogs.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground text-xs">
                        No cache operations recorded in this session yet. Click any button above to flush cache.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border/40">
                                <tr>
                                    <th className="py-2.5 px-3">Status</th>
                                    <th className="py-2.5 px-3">Backend</th>
                                    <th className="py-2.5 px-3">Duration</th>
                                    <th className="py-2.5 px-3">Message</th>
                                    <th className="py-2.5 px-3 text-right">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/20">
                                {executionLogs.map((logItem) => (
                                    <tr key={logItem.id} className="hover:bg-background/40">
                                        <td className="py-2.5 px-3">
                                            {logItem.success ? (
                                                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                                                    <HiOutlineCheckCircle className="w-3.5 h-3.5" />
                                                    Success
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-destructive font-medium">
                                                    <HiOutlineExclamationCircle className="w-3.5 h-3.5" />
                                                    Failed
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-2.5 px-3 font-semibold text-foreground uppercase">
                                            {logItem.backend}
                                        </td>
                                        <td className="py-2.5 px-3 font-mono text-muted-foreground">
                                            {logItem.responseTimeMs}ms
                                        </td>
                                        <td className="py-2.5 px-3 text-muted-foreground max-w-xs truncate">
                                            {logItem.message}
                                        </td>
                                        <td className="py-2.5 px-3 text-right text-muted-foreground font-mono text-[11px]">
                                            {new Date(logItem.timestamp).toLocaleTimeString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
