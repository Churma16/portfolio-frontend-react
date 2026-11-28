import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { BackendType } from "@/lib/auth";
import { cacheService } from "../api/cacheService";
import { CacheFlushResult } from "../types/cache.types";

interface SingleFlushParams {
    backend: BackendType;
    prefix?: string;
}

export const useFlushSingleCache = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ backend, prefix = "all" }: SingleFlushParams) =>
            cacheService.flushBackendCache(backend, prefix),
        onSuccess: (result: CacheFlushResult) => {
            if (result.success) {
                toast.success(`${result.message} (${result.responseTimeMs}ms)`);
            } else {
                toast.error(`${result.backend.toUpperCase()}: ${result.message}`);
            }
            queryClient.invalidateQueries();
        },
        onError: (error: Error) => {
            toast.error(`Cache flush failed: ${error.message}`);
        },
    });
};

export const useFlushAllCache = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (prefix: string = "all") => cacheService.flushAllBackendsCache(prefix),
        onSuccess: (results: CacheFlushResult[]) => {
            const successCount = results.filter((res) => res.success).length;
            const totalCount = results.length;

            if (successCount === totalCount) {
                toast.success(`All ${totalCount} backends cache flushed successfully`);
            } else {
                toast.warning(`Flushed ${successCount}/${totalCount} backends`);
            }
            queryClient.invalidateQueries();
        },
        onError: (error: Error) => {
            toast.error(`Flush all cache failed: ${error.message}`);
        },
    });
};
