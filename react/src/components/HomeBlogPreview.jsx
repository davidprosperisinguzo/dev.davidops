import articles from "../../../articles.json";
import ArticleCard from "./ArticleCard.jsx";

export default function HomeBlogPreview({ data = articles }) {
  const previews = data.published.filter((article) => article.homePreview);

  if (previews.length === 0) {
    return (
      <p className="max-w-prose text-base text-text-muted">
        First posts are in progress — production incidents written up as
        runbooks. Check back shortly.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {previews.map((article) => (
        <ArticleCard
          key={article.href}
          article={article}
          tag={article.homeTag}
          href={article.href.startsWith("blog/") ? article.href : `blog/${article.href}`}
        />
      ))}
    </div>
  );
}
