export type BackendType = 'laravel' | 'go' | 'express' | 'spring';

export const API_CONFIG = {
    laravel: {
        baseURL: import.meta.env.VITE_LARAVEL_API_URL || "http://localhost:8000/api",
        tokenKey: "laravel_token",
        label: "Laravel (PHP)",
    },
    go: {
        baseURL: import.meta.env.VITE_GO_API_URL || "http://localhost:8080/api",
        tokenKey: "go_token",
        label: "Go (Golang)",
    },
    express: {
        baseURL: import.meta.env.VITE_EXPRESS_API_URL || "http://localhost:4000/api",
        tokenKey: "express_token",
        label: "Express (Node.js)",
    },
    spring: {
        baseURL: import.meta.env.VITE_SPRING_API_URL || "http://localhost:8081/api",
        tokenKey: "spring_token",
        label: "Spring Boot (Java)",
    }
};