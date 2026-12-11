import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Build dans build/ (comme Create React App) : aucun réglage à changer côté Netlify.
export default defineConfig({
    plugins: [react()],
    build: {
        outDir: "build",
        assetsDir: "static",
    },
    server: { port: 3000, open: true },
});
