#!/usr/bin/env node
/**
 * Manifest-driven blog generator.
 *
 * Reads articles.json and injects the rendered listings into the
 * <!-- build:* --> marker blocks in blog/index.html and index.html.
 * Article bodies themselves are hand-authored HTML in blog/; this
 * script only owns the listings, so it is safe to re-run any time.
 *
 * Run: npm run build
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(root, "articles.json");
const data = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

const published = data.published ?? [];
const comingSoon = data.comingSoon ?? [];
const filters = data.filters ?? ["All"];

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Renderers ── */

function renderFilters(list) {
  return list
    .map((f, i) => {
      const active = i === 0;
      return `        <button type="button" class="filter-btn${
        active ? " active" : ""
      }" data-filter="${esc(f)}" aria-pressed="${active}">${esc(f)}</button>`;
    })
    .join("\n");
}

function renderFeatured(f) {
  if (!f) return "";
  const visual = (f.visual ?? [])
    .map(
      (line) =>
        `            <div class="t-line"><span class="t-key">${esc(
          line.label,
        )}</span> <span class="t-val">${esc(line.highlight)}</span></div>`,
    )
    .join("\n");
  const tags = (f.tags ?? [])
    .map((t) => `            <span class="featured-tag">${esc(t)}</span>`)
    .join("\n");

  return `      <a href="${esc(f.href)}" class="featured-article reveal">
        <span class="featured-label">Featured</span>
        <div class="featured-content">
          <div class="featured-meta">${esc(f.meta)}</div>
          <h3 class="featured-title">${esc(f.title)}</h3>
          <p class="featured-excerpt">${esc(f.excerpt)}</p>
          <div class="featured-tags">
${tags}
          </div>
          <span class="featured-read">Read article →</span>
        </div>
        <div class="featured-visual terminal">
          <div class="terminal-bar" aria-hidden="true">
            <span class="terminal-dot"></span>
            <span class="terminal-dot"></span>
            <span class="terminal-dot"></span>
          </div>
          <div class="terminal-body">
${visual}
          </div>
        </div>
      </a>`;
}

function renderArticleCard(a, { comingSoon = false } = {}) {
  const filterAttr = esc((a.filters ?? []).join(" "));
  if (comingSoon) {
    return `        <div class="article-card coming-soon" data-filter="${filterAttr}">
          <div class="article-tag">${esc(a.tag)}</div>
          <h3 class="article-title">${esc(a.title)}</h3>
          <p class="article-excerpt">${esc(a.excerpt)}</p>
          <div class="article-meta"><span>Coming soon</span></div>
        </div>`;
  }
  return `        <a href="${esc(a.href)}" class="article-card" data-filter="${filterAttr}">
          <div class="article-tag">${esc(a.tag)}</div>
          <h3 class="article-title">${esc(a.title)}</h3>
          <p class="article-excerpt">${esc(a.excerpt)}</p>
          <div class="article-meta">
            <span>${esc(a.year)}</span><span>·</span><span>${esc(a.readMinutes)}</span>
          </div>
          <span class="article-read">Read →</span>
        </a>`;
}

function renderHomePreview(a) {
  const href = a.href.startsWith("blog/") ? a.href : `blog/${a.href}`;
  return `          <a href="${esc(href)}" class="blog-preview-card">
            <div class="blog-card-tag">${esc(a.homeTag || a.tag)}</div>
            <h3 class="blog-card-title">${esc(a.title)}</h3>
            <p class="blog-card-excerpt">${esc(a.excerpt)}</p>
            <div class="blog-card-meta">
              <span>${esc(a.year)}</span><span>·</span><span>${esc(a.readMinutes)} read</span>
            </div>
            <span class="blog-card-read">Read article →</span>
          </a>`;
}

/* Empty states — the site ships with no posts, so these are the
   default render, not an edge case. */
function renderBlogEmptyState() {
  return `        <div class="articles-empty terminal">
          <div class="terminal-bar" aria-hidden="true">
            <span class="terminal-dot"></span>
            <span class="terminal-dot"></span>
            <span class="terminal-dot"></span>
          </div>
          <pre class="terminal-body"><code><span class="t-line"><span class="t-prompt">$</span> <span class="t-cmd">ls -1 posts/</span></span>
<span class="t-line"><span class="t-comment"># no posts yet — first runbook in progress</span></span>
<span class="t-line"><span class="t-prompt">$</span> <span class="t-cursor"></span></span></code></pre>
        </div>`;
}

function renderHomeEmptyState() {
  return `          <p class="blog-empty-note">
            First posts are in progress — production incidents written up as
            runbooks. Check back shortly.
          </p>`;
}

/* ── Marker replacement ── */

function replaceBlock(html, name, replacement, file) {
  const startMarker = `<!-- build:${name} -->`;
  const endMarker = `<!-- /build:${name} -->`;
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker);
  if (start === -1 || end === -1) {
    throw new Error(`Missing build markers "${name}" in ${file}`);
  }
  if (end < start) {
    throw new Error(`Build markers "${name}" are out of order in ${file}`);
  }
  return (
    html.slice(0, start + startMarker.length) +
    "\n" +
    replacement +
    "\n      " +
    html.slice(end)
  );
}

/* ── blog/index.html ── */

const homePreviews = published.filter((a) => a.homePreview);
const gridEntries = [
  ...published.map((a) => renderArticleCard(a)),
  ...comingSoon.map((a) => renderArticleCard(a, { comingSoon: true })),
];

const blogIndexPath = path.join(root, "blog", "index.html");
let blogHtml = fs.readFileSync(blogIndexPath, "utf8");
blogHtml = replaceBlock(blogHtml, "filters", renderFilters(filters), blogIndexPath);
blogHtml = replaceBlock(
  blogHtml,
  "featured",
  data.featured ? renderFeatured(data.featured) : "",
  blogIndexPath,
);
blogHtml = replaceBlock(
  blogHtml,
  "articles-grid",
  gridEntries.length ? gridEntries.join("\n") : renderBlogEmptyState(),
  blogIndexPath,
);
blogHtml = replaceBlock(
  blogHtml,
  "count",
  `        <p class="page-header-sub">${published.length} published${
    comingSoon.length ? ` · ${comingSoon.length} coming soon` : ""
  }</p>`,
  blogIndexPath,
);
fs.writeFileSync(blogIndexPath, blogHtml);

/* ── index.html ── */

const indexPath = path.join(root, "index.html");
let indexHtml = fs.readFileSync(indexPath, "utf8");
indexHtml = replaceBlock(
  indexHtml,
  "home-blog-previews",
  homePreviews.length
    ? homePreviews.map(renderHomePreview).join("\n")
    : renderHomeEmptyState(),
  indexPath,
);
fs.writeFileSync(indexPath, indexHtml);

console.log(
  `build: ${published.length} published, ${comingSoon.length} coming soon, ${homePreviews.length} home previews`,
);
