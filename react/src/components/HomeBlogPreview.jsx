import articles from "../../../articles.json";

export default function HomeBlogPreview({ data = articles }) {
  const previews = data.published.filter((article) => article.homePreview);

  if (previews.length === 0) {
    return (
      <p className="blog-empty-note">
        First posts are in progress — production incidents written up as
        runbooks. Check back shortly.
      </p>
    );
  }

  return previews.map((article) => {
    const href = article.href.startsWith("blog/")
      ? article.href
      : `blog/${article.href}`;
    return (
      <a className="blog-preview-card" href={href} key={article.href}>
        <div className="blog-card-tag">{article.homeTag || article.tag}</div>
        <h3 className="blog-card-title">{article.title}</h3>
        <p className="blog-card-excerpt">{article.excerpt}</p>
        <div className="blog-card-meta">
          <span>{article.year}</span>
          <span>·</span>
          <span>{article.readMinutes} read</span>
        </div>
        <span className="blog-card-read">Read article →</span>
      </a>
    );
  });
}
