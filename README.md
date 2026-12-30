# davidops

React 19 portfolio and blog for David Prosper Isinguzo.

The application is built with Vite, prerendered to static HTML, and deployed to
private S3 storage behind CloudFront. There is no server-side application or
legacy HTML implementation.

## Structure

```text
react/                 React routes and components
assets/tokens.css      Design tokens (styles live in react/src/index.css)
articles.json          Blog manifest
scripts/build-react.mjs
                       Vite build and static React prerender
scripts/deploy.sh      S3 sync and CloudFront invalidation
infra/                 Terraform infrastructure
tests/                 Vitest content tests
```

## Development

```bash
npm install
npm run dev:react
```

The development server runs at `http://127.0.0.1:5173`.

## Build and test

```bash
npm run build
npm test
npm run preview:react
```

The build emits prerendered React routes to `dist/`.

## Deploy

```bash
npm run deploy
```

For local deployment, Terraform outputs provide the bucket and distribution
targets. GitHub Actions supplies those targets as `DEPLOY_BUCKET` and
`DEPLOY_DISTRIBUTION_ID` environment variables.

## Publishing

See [PUBLISHING.md](PUBLISHING.md). Blog listings are generated from
`articles.json`; linked React article routes must be implemented before a
published entry points to one.
