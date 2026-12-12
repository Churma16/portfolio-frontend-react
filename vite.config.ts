import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    optimizeDeps: {
        include: ["react-icons/si"],
    },
    build: {
        commonjsOptions: {
            include: [/react-icons[\\/]si/, /node_modules/],
        },
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules") || id.includes(".vite")) {
                        if (id.includes("react-icons") || id.includes("react-icons_si")) {
                            return "si-icons-vendor";
                        }
                        if (id.includes("three") || id.includes("@react-three")) {
                            return "three-vendor";
                        }
                        if (id.includes("@tiptap") || id.includes("prosemirror")) {
                            return "editor-vendor";
                        }
                        if (id.includes("matter-js") || id.includes("tsparticles")) {
                            return "physics-particles-vendor";
                        }
                    }
                },
            },
        },
    },
});
