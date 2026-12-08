import { useState } from "react";
import articles from "../../../articles.json";

function EmptyState() {
  return (
    <div className="articles-empty terminal">
      <div className="terminal-bar" aria-hidden="true">
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
      </div>
      <pre className="terminal-body">
        <code>
          <span className="t-line">
            <span className="t-prompt">$</span>{" "}
            <span className="t-cmd">ls -1 posts/</span>
          </span>
          {"\n"}
          <span className="t-line">
            <span className="t-comment">
              # no posts yet — first runbook in progress
            </span>
          </span>
          {"\n"}
          <span className="t-line">
            <span className="t-prompt">$</span>{" "}
            <span className="t-cursor" />
          </span>
        </code>
      </pre>
    </div>
  );
}

function FeaturedArticle({ article }) {
  return (
    <a className="featured-article reveal" href={article.href}>
      <span className="featured-label">Featured</span>
      <div className="featured-content">
        <div className="featured-meta">{article.meta}</div>
        <h3 className="featured-title">{article.title}</h3>
        <p className="featured-excerpt">{article.excerpt}</p>
        <div className="featured-tags">
          {(article.tags ?? []).map((tag) => (
            <span className="featured-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <span className="featured-read">Read article →</span>
      </div>
      <div className="featured-visual terminal">
        <div className="terminal-bar" aria-hidden="true">
          <span className="terminal-dot" />
          <span className="terminal-dot" />
          <span className="terminal-dot" />
        </div>
        <div className="terminal-body">
          {(article.visual ?? []).map((line) => (
            <div className="t-line" key={line.label}>
              <span className="t-key">{line.label}</span>{" "}
              <span className="t-val">{line.highlight}</span>
            </div>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function BlogContent({ data = articles }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const entries = [
    ...data.published.map((article) => ({ ...article, comingSoon: false })),
    ...data.comingSoon.map((article) => ({ ...article, comingSoon: true })),
  ];
  const visibleEntries =
    activeFilter === "All"
      ? entries
      : entries.filter((entry) => entry.filters?.includes(activeFilter));

  return (
    <>
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter articles by topic"
      >
        {data.filters.map((filter) => (
          <button
            type="button"
            className={`filter-btn${activeFilter === filter ? " active" : ""}`}
            data-filter={filter}
            aria-pressed={activeFilter === filter}
            key={filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      {data.featured && <FeaturedArticle article={data.featured} />}
      <div className="articles-grid">
        {visibleEntries.length === 0 ? (
          <EmptyState />
        ) : (
          visibleEntries.map((article) =>
            article.comingSoon ? (
              <div
                className="article-card coming-soon"
                data-filter={(article.filters ?? []).join(" ")}
                key={article.title}
              >
                <div className="article-tag">{article.tag}</div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-excerpt">{article.excerpt}</p>
                <div className="article-meta">
                  <span>Coming soon</span>
                </div>
              </div>
            ) : (
              <a
                href={article.href}
                className="article-card"
                data-filter={(article.filters ?? []).join(" ")}
                key={article.href}
              >
                <div className="article-tag">{article.tag}</div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-excerpt">{article.excerpt}</p>
                <div className="article-meta">
                  <span>{article.year}</span>
                  <span>·</span>
                  <span>{article.readMinutes}</span>
                </div>
                <span className="article-read">Read →</span>
              </a>
            ),
          )
        )}
      </div>
    </>
  );
}
