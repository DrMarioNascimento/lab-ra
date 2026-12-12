import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/sistemas-em-corrida/",
  resolve: { tsconfigPaths: true },
  plugins: [tailwindcss(), react()],
  build: { outDir: "dist-corrida" },
  server: { host: "127.0.0.1", port: 8080, strictPort: true },
  preview: { host: "127.0.0.1", port: 8080, strictPort: true },
});
