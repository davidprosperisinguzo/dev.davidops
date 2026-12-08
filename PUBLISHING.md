# Publishing a post

## 1. Create the React article route

Blog articles are React content, not hand-authored legacy HTML. Add the
article page/component and register its route before linking to it.

Set the canonical URL to:

```text
https://davidprosperisinguzo.online/blog/<slug>.html
```

## 2. Register the article

Add an entry to `published` in `articles.json`.

```json
{
  "href": "slug.html",
  "tag": "AWS · Incident",
  "title": "Article title",
  "excerpt": "Short verified summary",
  "year": "2026",
  "readMinutes": "8 min",
  "filters": ["AWS", "Incident"],
  "homePreview": true,
  "homeTag": "AWS · Incident"
}
```

Filter values must exist in the manifest's top-level `filters` array.

## 3. Build and test

```bash
npm run build
npm test
```

The build regenerates `dist/`; this directory is generated and ignored.

## 4. Deploy

```bash
npm run deploy
```

The deploy script syncs only `dist/` to S3 and invalidates CloudFront.
