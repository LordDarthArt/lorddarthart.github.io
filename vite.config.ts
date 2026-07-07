import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base keeps asset URLs working on GitHub Pages both for a
// user site (lorddarthart.github.io) and any project subpath.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
