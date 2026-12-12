import axios from "axios";
import { BackendType, getToken } from "@/lib/auth";
import { CacheFlushResult } from "../types/cache.types";

const BACKEND_CONFIG: Record<BackendType, { baseURL: string; label: string }> = {
    laravel: {
        baseURL: import.meta.env.VITE_LARAVEL_URL || "http://localhost:8000/api",
        label: "Laravel (PHP)",
    },
    go: {
        baseURL: import.meta.env.VITE_GO_URL || "http://localhost:8080/api",
        label: "Go (Golang)",
    },
    express: {
        baseURL: import.meta.env.VITE_EXPRESS_URL || "http://localhost:4000/api",
        label: "Express (Node.js)",
    },
    spring: {
        baseURL: import.meta.env.VITE_SPRING_URL || "https://api-java.churma.codes/api",
        label: "Spring Boot (Java)",
    },
};

export const cacheService = {
    getBackendConfig() {
        return BACKEND_CONFIG;
    },

    async flushBackendCache(
        backend: BackendType,
        prefix: string = "all"
    ): Promise<CacheFlushResult> {
        const startTime = performance.now();
        const targetBaseURL = BACKEND_CONFIG[backend].baseURL;
        const authToken = getToken(backend);

        const requestHeaders: Record<string, string> = {
            Accept: "application/json",
            "Content-Type": "application/json",
        };

        if (authToken) {
            requestHeaders.Authorization = `Bearer ${authToken}`;
        }

        try {
            const formattedUrl = `${targetBaseURL}/cache/flush`.replace(/([^:])\/\/+/g, "$1/");
            const response = await axios.post(
                formattedUrl,
                { prefix },
                {
                    headers: requestHeaders,
                    timeout: 10000,
                }
            );
            const endTime = performance.now();

            return {
                backend,
                success: true,
                message: response.data?.meta?.message || "Cache flushed successfully",
                responseTimeMs: Math.round(endTime - startTime),
                timestamp: new Date().toISOString(),
            };
        } catch (error: unknown) {
            const endTime = performance.now();
            let errorMessage = "Failed to flush cache";

            if (axios.isAxiosError(error)) {
                errorMessage =
                    error.response?.data?.meta?.message ||
                    error.response?.data?.message ||
                    error.message;
            } else if (error instanceof Error) {
                errorMessage = error.message;
            }

            return {
                backend,
                success: false,
                message: errorMessage,
                responseTimeMs: Math.round(endTime - startTime),
                timestamp: new Date().toISOString(),
            };
        }
    },

    async flushAllBackendsCache(prefix: string = "all"): Promise<CacheFlushResult[]> {
        const allBackends: BackendType[] = ["laravel", "go", "express", "spring"];
        const executionPromises = allBackends.map((backend) =>
            cacheService.flushBackendCache(backend, prefix)
        );

        return await Promise.all(executionPromises);
    },
};
