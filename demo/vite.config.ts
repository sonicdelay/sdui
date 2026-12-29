import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const demoRoot = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(demoRoot, "..");

export default defineConfig({
  root: demoRoot,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@sonicdelay/sdui/tailwind.css", replacement: resolve(packageRoot, "src/stylesheets/tailwind.css") },
      { find: "@sonicdelay/sdui/scss", replacement: resolve(packageRoot, "src/stylesheets/main.scss") },
      { find: "@sonicdelay/sdui", replacement: resolve(packageRoot, "src/index.ts") }
    ]
  },
  build: {
    outDir: resolve(packageRoot, "demo-dist"),
    emptyOutDir: true
  }
});
