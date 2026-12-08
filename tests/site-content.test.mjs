import { existsSync, readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BlogContent from "../react/src/components/BlogContent.jsx";
import HomeBlogPreview from "../react/src/components/HomeBlogPreview.jsx";
import HomeMarkup from "../react/src/pages/HomeMarkup.jsx";

const read = (path) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("static site content", () => {
  it("provides a semantic React homepage with the expected portfolio sections", () => {
    const home = renderToStaticMarkup(
      createElement(HomeMarkup, {
        cvUrl: "/files/David-Prosper-Isinguzo-CV.pdf",
        headshotUrl: "/images/headshot.jpg",
      }),
    );

    expect(home.match(/<h1\b/g)).toHaveLength(1);
    expect(home).toContain('<main id="main">');
    for (const section of [
      "about",
      "experience",
      "skills",
      "projects",
      "certifications",
      "blog",
      "contact",
    ]) {
      expect(home).toContain(`id="${section}"`);
    }
  });

  it("renders blog entries or the manifest-driven empty state", () => {
    const manifest = JSON.parse(read("articles.json"));
    const entries = [...manifest.published, ...manifest.comingSoon];
    const blog = renderToStaticMarkup(
      createElement(BlogContent, { data: manifest }),
    );

    expect(manifest.filters[0]).toBe("All");
    if (entries.length === 0) {
      expect(blog).toContain('class="articles-empty terminal"');
    } else {
      for (const entry of entries) expect(blog).toContain(entry.title);
    }
  });

  it("emits prerendered React routes and stable downloads", () => {
    const home = read("dist/index.html");
    const blog = read("dist/blog/index.html");
    const notFound = read("dist/404.html");

    expect(home).toContain("David Prosper");
    expect(home).toContain('id="experience"');
    expect(home).toContain('rel="canonical"');
    expect(home).toContain('src="/images/headshot.jpg"');
    expect(home).toContain('href="/files/David-Prosper-Isinguzo-CV.pdf"');
    expect(home).not.toContain("/@fs/");
    expect(blog).toContain("Runbooks, not think pieces.");
    expect(blog).toContain('class="articles-empty terminal"');
    expect(blog).toContain('href="/files/David-Prosper-Isinguzo-CV.pdf"');
    expect(blog).not.toContain("/@fs/");
    expect(notFound).toContain('name="robots" content="noindex"');
    expect(
      existsSync(
        new URL(
          "../dist/files/David-Prosper-Isinguzo-CV.pdf",
          import.meta.url,
        ),
      ),
    ).toBe(true);
    expect(existsSync(new URL("../dist/images/headshot.jpg", import.meta.url))).toBe(true);
  });

  it("renders published, upcoming, featured, and home-preview manifest entries", () => {
    const data = {
      filters: ["All", "AWS", "Incident"],
      featured: {
        href: "fixture.html",
        meta: "2026 · 1 min read · AWS",
        title: "Featured fixture",
        excerpt: "Featured excerpt",
        tags: ["AWS"],
        visual: [{ label: "S3", highlight: "available" }],
      },
      published: [
        {
          href: "fixture.html",
          tag: "AWS",
          title: "Published fixture",
          excerpt: "Published excerpt",
          year: "2026",
          readMinutes: "1 min",
          filters: ["AWS"],
          homePreview: true,
        },
      ],
      comingSoon: [
        {
          tag: "Incident",
          title: "Upcoming fixture",
          excerpt: "Upcoming excerpt",
          filters: ["Incident"],
        },
      ],
    };
    const blog = renderToStaticMarkup(
      createElement(BlogContent, { data }),
    );
    const home = renderToStaticMarkup(
      createElement(HomeBlogPreview, { data }),
    );

    expect(blog).toContain("Featured fixture");
    expect(blog).toContain("Published fixture");
    expect(blog).toContain("Upcoming fixture");
    expect(home).toContain("Published fixture");
    expect(home).toContain('href="blog/fixture.html"');
  });
});
