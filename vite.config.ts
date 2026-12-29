import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // The licenses of the npm packages built into the tab. scripts/stage.sh adds those Vite does not list.
    license: { fileName: "licenses/npm.md" },
  },
});
