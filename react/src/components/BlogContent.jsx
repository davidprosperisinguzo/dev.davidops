import { useState } from "react";
import articles from "../../../articles.json";
import { cn } from "../lib/utils";
import ArticleCard from "./ArticleCard.jsx";
import { Badge } from "./ui/badge";
import { Terminal, TerminalCommand, TerminalComment, TerminalCursor, TerminalKey, TerminalLine, TerminalPrompt, TerminalValue } from "./ui/terminal";

function EmptyState({ children }) {
  return (
    <div className="articles-empty terminal">
      <Terminal className="max-w-xl">
        <TerminalLine>
          <TerminalPrompt>$ </TerminalPrompt>
          <TerminalCommand>ls -1 posts/</TerminalCommand>
        </TerminalLine>
        <TerminalLine>
          <TerminalComment># {children}</TerminalComment>
        </TerminalLine>
        <TerminalLine>
          <TerminalPrompt>$ </TerminalPrompt>
          <TerminalCursor />
        </TerminalLine>
      </Terminal>
    </div>
  );
}

function FeaturedArticle({ article }) {
  return (
    <a
      href={article.href}
      className="mb-8 grid items-center gap-8 rounded-lg border border-teal-line bg-panel p-6 transition-colors hover:border-teal lg:grid-cols-[1.25fr_0.75fr] lg:p-8"
    >
      <div className="space-y-4">
        <p className="text-xs text-text-muted">
          <span className="text-teal">Featured</span> · {article.meta}
        </p>
        <h2 className="text-2xl">{article.title}</h2>
        <p className="max-w-prose text-sm text-text-muted">{article.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {(article.tags ?? []).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>
      {article.visual?.length > 0 && (
        <Terminal>
          {article.visual.map((line) => (
            <TerminalLine key={line.label}>
              <TerminalKey>{line.label}</TerminalKey> <TerminalValue>{line.highlight}</TerminalValue>
            </TerminalLine>
          ))}
        </Terminal>
      )}
    </a>
  );
}

export default function BlogContent({ data = articles }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const entries = [
    ...data.published,
    ...data.comingSoon.map((article) => ({ ...article, comingSoon: true })),
  ];

  // Nothing to filter yet: show only the empty state.
  if (entries.length === 0 && !data.featured) {
    return <EmptyState>no posts yet — first runbook in progress</EmptyState>;
  }

  const visibleEntries =
    activeFilter === "All"
      ? entries
      : entries.filter((entry) => entry.filters?.includes(activeFilter));

  return (
    <>
      {data.featured && <FeaturedArticle article={data.featured} />}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
        {data.filters.map((filter) => (
          <button
            type="button"
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "min-h-[var(--touch-min)] cursor-pointer rounded-full border px-4 text-xs transition-colors",
              activeFilter === filter
                ? "border-teal bg-teal text-on-teal"
                : "border-panel-border bg-panel text-text-muted hover:border-teal-dim hover:text-teal",
            )}
          >
            {filter}
          </button>
        ))}
      </div>
      {visibleEntries.length === 0 ? (
        <EmptyState>nothing filed under {activeFilter} yet</EmptyState>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleEntries.map((article) => (
            <ArticleCard
              key={article.href ?? article.title}
              article={article}
              href={article.comingSoon ? undefined : article.href}
              heading="h2"
            />
          ))}
        </div>
      )}
    </>
  );
}
