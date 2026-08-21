# Publishing a post

## 1. Write the page

Copy an existing post in `blog/` if there is one; otherwise start from the
skeleton below. Article pages load `article.css`, not `blog.css`.

```html
<link rel="stylesheet" href="../assets/tokens.css" />
<link rel="stylesheet" href="../assets/base.css" />
<link rel="stylesheet" href="../assets/article.css" />
```

Structure: `.article-hero` (breadcrumb, `.article-category`, `<h1>`,
`.article-subtitle`, `.article-meta-bar`) then `.article-body` for the prose.
Available inside the body: `.callout` with `.callout-label`, `.table-wrap`
around any `<table>`, `<pre><code>` for code, and `.article-tags` /
`.article-nav` at the end.

Set the canonical and Open Graph URLs to
`https://davidprosperisinguzo.online/blog/<slug>.html`.

## 2. Register it

Add an entry to `published` in `articles.json`. Field reference is in
[AGENTS.md](AGENTS.md). Values in a post's `filters` must already exist in the
top-level `filters` array, or the post won't be reachable from the filter bar.

Set `homePreview: true` for the two or three posts that should also appear on
the homepage.

## 3. Build and commit

```bash
npm run build:all
```

This rewrites the listing blocks in `blog/index.html` and `index.html`, and
re-stamps asset links with content hashes. **Commit the generated output** —
the deploy workflow runs `build:all` then `git diff --exit-code`, so a stale
commit fails the build rather than shipping a mismatched site.

```bash
git add articles.json blog/ index.html assets/
git commit -m "post: <slug>"
git push
```

## 4. Deploy

The deploy workflow is kept outside this repo (`.github/` is gitignored), so
**pushing to `main` does not release the site.** Run the release yourself:
build, upload the bundle to the artifact bucket, then apply it on the EC2
origin over SSM — staged to a temp dir and `rsync --delete`d into the web
root, so a partial download is never served. Finish by reloading Nginx and
checking `https://davidprosperisinguzo.online/` returns 200.
