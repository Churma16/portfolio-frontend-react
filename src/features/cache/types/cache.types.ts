import { BackendType } from "@/lib/auth";

export interface CacheFlushRequest {
    backend: BackendType;
    prefix?: string;
}

export interface CacheFlushResult {
    backend: BackendType;
    success: boolean;
    message: string;
    responseTimeMs: number;
    timestamp: string;
}

export interface CacheLogItem extends CacheFlushResult {
    id: string;
}
