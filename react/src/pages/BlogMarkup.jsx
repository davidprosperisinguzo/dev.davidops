import articles from "../../../articles.json";
import BlogContent from "../components/BlogContent.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteNav from "../components/SiteNav.jsx";

export default function BlogMarkup() {
  const counts = [
    articles.published.length && `${articles.published.length} published`,
    articles.comingSoon.length && `${articles.comingSoon.length} coming soon`,
  ].filter(Boolean);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteNav page="blog" />
      <main
        id="main"
        className="mx-auto w-full max-w-[var(--content-max)] flex-1 px-[var(--space-page-x)] pb-[var(--space-section)] pt-[calc(var(--nav-height)+var(--space-page-y))]"
      >
        <div className="mb-10 space-y-4">
          <p className="section-label">blog</p>
          <h1 className="text-3xl sm:text-5xl">Runbooks, not think pieces.</h1>
          <p className="max-w-prose text-base text-text-muted">
            Production problems I actually hit — symptom, diagnosis, root cause, fix, and what I changed afterwards so it would not happen twice.
          </p>
          {counts.length > 0 && <p className="text-xs text-text-muted">{counts.join(" · ")}</p>}
        </div>
        <BlogContent />
      </main>
      <SiteFooter />
    </div>
  );
}
