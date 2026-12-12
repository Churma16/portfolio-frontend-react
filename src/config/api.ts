import type { BackendType } from "@/lib/auth";

export const API_CONFIG: Record<BackendType, { baseURL: string; storageURL: string; label: string }> = {
    laravel: {
        baseURL: import.meta.env.VITE_LARAVEL_URL || "http://localhost:8000/api",
        storageURL: import.meta.env.VITE_LARAVEL_FILE_URL || "http://localhost:8000/files/",
        label: "Laravel",
    },
    go: {
        baseURL: import.meta.env.VITE_GO_URL || "http://localhost:8080/api",
        storageURL: import.meta.env.VITE_GO_FILE_URL || "http://localhost:8080/files/",
        label: "Go",
    },
    express: {
        baseURL: import.meta.env.VITE_EXPRESS_URL || "http://localhost:4000/api",
        storageURL: import.meta.env.VITE_EXPRESS_FILE_URL || "http://localhost:4000/files/",
        label: "Express",
    },
    spring: {
        baseURL: import.meta.env.VITE_SPRING_URL || "https://api-java.churma.codes/api",
        storageURL: import.meta.env.VITE_SPRING_FILE_URL || "https://api-java.churma.codes/storage/",
        label: "Spring Boot",
    },
};
