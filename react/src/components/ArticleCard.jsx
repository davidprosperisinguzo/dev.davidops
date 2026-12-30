import { cn } from "../lib/utils";

/* One article summary, shared by the blog index and the homepage preview.
   Without an href it renders as a "coming soon" placeholder. */
export default function ArticleCard({ article, href, tag, heading: Heading = "h3" }) {
  const Root = href ? "a" : "div";
  return (
    <Root
      href={href}
      className={cn(
        "flex h-full flex-col gap-3 rounded-lg border border-panel-border bg-panel p-6",
        href ? "transition-colors hover:border-teal-dim" : "border-dashed",
      )}
    >
      <p className="text-xs text-teal">{tag ?? article.tag}</p>
      <Heading className="text-lg">{article.title}</Heading>
      <p className="text-sm text-text-muted">{article.excerpt}</p>
      <p className="mt-auto pt-2 text-xs text-text-muted">
        {href ? `${article.year} · ${article.readMinutes} read` : "Coming soon"}
      </p>
    </Root>
  );
}
