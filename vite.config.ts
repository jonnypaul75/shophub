import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ mode }) => {
  const base = mode === "github-pages" ? "/shophub/" : "/";

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: "autoUpdate",
        includeAssets: [],
        manifest: {
          name: "ShopHub",
          short_name: "ShopHub",
          description: "Discover quality products from selected independent shops.",
          theme_color: "#c52d3a",
          background_color: "#ffffff",
          display: "standalone",
          start_url: base,
          scope: base,
          icons: [
            {
              src: `${base}icons/shophub-icon-192.png`,
              sizes: "192x192",
              type: "image/png"
            },
            {
              src: `${base}icons/shophub-icon-512.png`,
              sizes: "512x512",
              type: "image/png"
            }
          ]
        }
      })
    ],
    server: {
      host: "0.0.0.0",
      port: 5173
    }
  };
});