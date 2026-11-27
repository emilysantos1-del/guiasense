import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({ plugins: [react(), VitePWA({ registerType: "autoUpdate", manifest: { name: "GuiaSense — Mapa Acessível", short_name: "GuiaSense", description: "Navegação acessível e offline no PCT Guamá.", theme_color: "#004aad", background_color: "#f8fafc", display: "standalone", lang: "pt-BR", icons: [{ src: "icon.svg", sizes: "any", type: "image/svg+xml" }] }, workbox: { globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"] } })] });