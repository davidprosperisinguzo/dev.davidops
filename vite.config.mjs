import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const appRoot = resolve(projectRoot, "react");

export default defineConfig({
  root: appRoot,
  base: "/",
  plugins: [react()],
  publicDir: false,
  server: {
    fs: {
      allow: [projectRoot],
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
});
