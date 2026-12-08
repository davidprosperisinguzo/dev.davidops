import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const appRoot = resolve(projectRoot, "react");

export default defineConfig({
  root: appRoot,
  base: "/",
  plugins: [react(), tailwindcss()],
  publicDir: false,
  server: {
    fs: {
      allow: [projectRoot],
    },
  },
  resolve: {
    alias: {
      "@": resolve(appRoot, "src"),
    },
  },
  build: {
    outDir: resolve(projectRoot, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(appRoot, "index.html"),
        blog: resolve(appRoot, "blog/index.html"),
        notFound: resolve(appRoot, "404.html"),
      },
      output: {
        assetFileNames(asset) {
          if (asset.names?.includes("headshot.jpg")) return "images/headshot.jpg";
          if (
            asset.names?.includes("David-Prosper-Isinguzo-CV.pdf")
          ) {
            return "files/[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  css: {
    postcss: resolve(projectRoot, "postcss.config.mjs"),
  },
});
