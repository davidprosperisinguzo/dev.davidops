export default function PageMarkup() {
  return (
    <>
 
<main id="main" className="notfound">
  <p className="hero-eyebrow">Error 404</p>
  <h1 className="hero-name">Page not<br />found</h1>
  <div className="terminal">
    <div className="terminal-bar" aria-hidden="true"> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-path">~/davidops</span> </div>
    <pre className="terminal-body"><code><span className="t-line"><span className="t-prompt">$</span> <span className="t-cmd">terraform state show page</span></span>
<span className="t-line"><span className="t-key">error</span>   = <span className="t-val">"no resource found at that address"</span></span>
<span className="t-line"><span className="t-prompt">$</span> <span className="t-cursor"></span></span></code></pre>
  </div>
  <p className="hero-desc"> That path doesn't exist on this site. It may have moved, or the link that brought you here may be out of date. </p>
  <div className="hero-ctas"> <a href="/" className="btn-primary">Back to the homepage</a> <a href="/blog/" className="btn-secondary">Read the blog</a> </div>
</main>
 
    </>
  );
}
