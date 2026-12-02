import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  base: "/week2-assignment/employee-management/",

  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
  },

  preview: {
    host: "localhost",
    port: 4173,
    strictPort: true,
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
  },
});