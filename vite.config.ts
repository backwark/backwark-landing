import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  publicDir: "public",
  // Expose PUBLIC_* (and default VITE_*) to the client bundle.
  envPrefix: ["VITE_", "PUBLIC_"],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
