import articles from "../../../articles.json";
import BlogContent from "../components/BlogContent.jsx";
import SiteNav from "../components/SiteNav.jsx";

export default function BlogMarkup() {
  return (
    <>
      <SiteNav page="blog" />
<main id="main">
  <div className="blog-wrap">
    <header className="page-header">
      <p className="page-header-label">blog</p>
      <h1>Runbooks, not think pieces.</h1>
      <p className="page-header-lead"> Production problems I actually hit — symptom, diagnosis, root cause, fix, and what I changed afterwards so it would not happen twice. </p>
      <p className="page-header-sub">
        {articles.published.length} published
        {articles.comingSoon.length
          ? ` · ${articles.comingSoon.length} coming soon`
          : ""}
      </p>
    </header>
    <BlogContent />
  </div>
</main>
 
<footer>
  <p className="footer-copy">© 2026 David Prosper Isinguzo</p>
  <p className="footer-tagline"> provisioned with <span>terraform</span> · served by <span>s3</span> and <span>cloudfront</span> </p>
</footer>
 
 
    </>
  );
}
