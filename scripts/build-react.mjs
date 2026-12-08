import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build, createServer } from "vite";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const configFile = path.join(projectRoot, "vite.config.mjs");
const outputRoot = path.join(projectRoot, "dist");

await build({ configFile });

const vite = await createServer({
  configFile,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { renderPage } = await vite.ssrLoadModule("/src/entry-server.jsx");
  const pages = [
    ["home", "index.html"],
    ["blog", "blog/index.html"],
    ["not-found", "404.html"],
  ];

  for (const [name, relativePath] of pages) {
    const file = path.join(outputRoot, relativePath);
    const html = await readFile(file, "utf8");
    const marker = '<div id="root"></div>';
    if (!html.includes(marker)) {
      throw new Error(`Missing React root in generated ${relativePath}`);
    }

    const markup = [
      [
        `/@fs${path.join(projectRoot, "images/headshot.jpg").replaceAll("\\", "/")}`,
        "/images/headshot.jpg",
      ],
      [
        `/@fs${path.join(projectRoot, "files/David-Prosper-Isinguzo-CV.pdf").replaceAll("\\", "/")}`,
        "/files/David-Prosper-Isinguzo-CV.pdf",
      ],
    ].reduce(
      (html, [source, target]) =>
        html.replaceAll(source, target),
      renderToString(renderPage(name)),
    );
    await writeFile(file, html.replace(marker, `<div id="root">${markup}</div>`));
  }
} finally {
  await vite.close();
}

const builtAssets = path.join(outputRoot, "assets");
await mkdir(builtAssets, { recursive: true });
await cp(path.join(projectRoot, "assets"), builtAssets, { recursive: true });

console.log("build:react — emitted static React pages to dist/");
