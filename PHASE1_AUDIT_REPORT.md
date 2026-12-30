# Phase 1 — Repository Audit Report

## Executive Summary

The repository is a **React 19 + Vite** static site with **Tailwind CSS v4**, **shadcn/ui** (via Radix UI primitives), **Motion for React**, and **Lucide React** already installed and partially configured. The project uses a custom design token system in `assets/tokens.css` that has been partially migrated to Tailwind's theme configuration in `tailwind.config.ts`.

The existing architecture uses **static prerendering** via `scripts/build-react.mjs` and deploys to **S3 + CloudFront** via Terraform. All requested UI technologies are already present but need proper integration and modernization.

---

## 1. Existing Architecture

### Tech Stack
| Layer | Technology | Version |
|-------|------------|---------|
| UI Framework | React | 19.3.1 |
| Build Tool | Vite | 8.4.1 |
| Styling | Tailwind CSS | 4.3.5 (via @tailwindcss/vite + @tailwindcss/postcss) |
| Components | shadcn/ui (Radix UI) | Various @radix-ui/* packages |
| Animation | Motion for React | 15.0.2 |
| Icons | Lucide React | 1.89.0 |
| Utilities | class-variance-authority, clsx, tailwind-merge | Latest |
| Testing | Vitest | 4.1.12 |

### Project Structure
```
/home/guzdavo/projects/dev.davidops/
├── react/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/           # shadcn/ui components (button, card, badge, sheet, etc.)
│   │   │   ├── SiteNav.jsx   # Navigation (desktop + mobile Sheet)
│   │   │   ├── HomeBlogPreview.jsx
│   │   │   ├── BlogContent.jsx
│   │   │   └── useReveal.js  # IntersectionObserver scroll reveal
│   │   ├── pages/
│   │   │   ├── HomeMarkup.jsx
│   │   │   ├── BlogMarkup.jsx
│   │   │   └── NotFoundMarkup.jsx
│   │   ├── lib/utils.ts      # cn() utility
│   │   ├── index.css         # Main CSS entry (imports tokens.css + tailwind)
│   │   ├── main.jsx          # Client entry
│   │   ├── entry-server.jsx  # SSR entry for prerendering
│   │   ├── Page.jsx          # Route switcher
│   │   └── assets.js         # Asset imports
│   ├── index.html            # Home page entry
│   ├── blog/index.html       # Blog page entry
│   └── 404.html              # Not found entry
├── assets/
│   ├── tokens.css            # Design tokens (source of truth)
│   ├── base.css              # Legacy base styles
│   ├── home.css              # Legacy home styles
│   ├── blog.css              # Legacy blog styles
│   └── article.css           # Legacy article styles
├── articles.json             # Blog manifest
├── scripts/
│   ├── build-react.mjs       # Vite build + static prerendering
│   └── deploy.sh             # S3 sync + CloudFront invalidation
├── infra/                    # Terraform (S3, CloudFront, ACM)
├── tests/
│   └── site-content.test.mjs
├── tailwind.config.ts        # Tailwind theme mapping tokens
├── postcss.config.mjs        # PostCSS with Tailwind + autoprefixer
├── vite.config.mjs           # Vite config with Tailwind plugin
└── package.json
```

### Routes
- `/` — Homepage (portfolio)
- `/blog/` — Blog index
- `/blog/<slug>.html` — Article pages (React routes, not yet implemented)
- `/404.html` — Not found page

### Build & Prerendering
- `npm run build` → `scripts/build-react.mjs`
- Uses Vite's SSR (`entry-server.jsx`) to render pages to static HTML
- Three entry points: home, blog, not-found
- Outputs to `dist/` with asset hashing
- Copies `assets/`, `images/`, `files/` to `dist/`

### Deployment
- `npm run deploy` → `scripts/deploy.sh`
- Three partitioned `aws s3 sync --delete` passes
- CloudFront invalidation with wait

---

## 2. Existing Brand Tokens (Authoritative Source: `assets/tokens.css`)

### Colors (Dark Theme - Canonical)
```css
--bg: #0a0e13
--panel: #10161d
--panel-border: #1e2830
--text: #e6edf3
--text-muted: #7c8b99
--teal: #14b8a6
--teal-dim: #0d8f81

/* Derived (never new hues) */
--panel-raised: #141c25
--teal-wash: rgba(20, 184, 166, 0.09)
--teal-line: rgba(20, 184, 166, 0.28)
--hairline: rgba(230, 237, 243, 0.06)
--focus-ring: rgba(20, 184, 166, 0.65)
--on-teal: #04120f
--shadow: 0 1px 2px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.28)
```

### Light Theme (Derived)
```css
--bg: #f5f8f9
--panel: #ffffff
--panel-border: #dce4e8
--text: #0a0e13
--text-muted: #55646f
--teal: #0d8f81 (steps down to teal-dim for contrast)
--teal-dim: #0a7368
```

### Typography
```css
--font-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;  /* Headings only */
--font-mono: "Space Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;  /* Everything else */

--text-base: 0.95rem (1rem @ 640px)
--text-sm: 0.85rem
--text-xs: 0.72rem
--leading: 1.75
--leading-tight: 1.15
--tracking-label: 0.14em
```

### Spacing (Responsive)
```css
--space-page-x: max(1.15rem, env(safe-area-inset-left) + 1.15rem)  /* 1.75rem @ 640px, 3rem @ 900px */
--space-page-y: 2.5rem (4rem @ 640px, 5.5rem @ 900px)
--space-section: 3rem (4.5rem @ 640px, 6rem @ 900px)
--space-stack: 1rem (1.25rem @ 640px)
```

### Radius & Motion
```css
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--ease-out: cubic-bezier(0.22, 1, 0.36, 1)
--duration-fast: 150ms
--duration-normal: 260ms
```

### Layout
```css
--content-max: 68rem
--prose-max: 42rem
--nav-height: 3.5rem (4rem @ 900px)
--touch-min: 2.75rem
```

---

## 3. Current UI Weaknesses

### A. Dual Styling Systems
- **Legacy CSS**: `assets/base.css`, `home.css`, `blog.css`, `article.css` (3,600+ lines)
- **Tailwind CSS**: Configured but only partially used in React components
- Components use mixed approaches: some use Tailwind utilities, others use legacy classes (`.terminal`, `.blog-card`, `.filter-btn`, etc.)

### B. Incomplete Tailwind Integration
- `tailwind.config.ts` maps tokens but doesn't use them consistently
- Many components still use arbitrary values or legacy class names
- CSS variables are imported but not fully leveraged in Tailwind

### C. Navigation Issues
- Mobile uses `Sheet` (Radix Dialog) — works but could be more refined
- Desktop nav links use inline styles and custom hover effects
- No active page indicator styling
- Theme toggle animation is present but could be smoother

### D. Homepage Composition
- Hero uses inline styles and motion variants that could be more polished
- Sections lack consistent visual hierarchy
- Skills grid uses legacy CSS classes
- Project cards use mixed styling approaches

### E. Blog Experience
- Filter bar uses legacy `.filter-btn` classes
- Article cards use legacy `.article-card` classes
- Empty state uses legacy terminal styling (not the reusable Terminal component)
- No article detail pages implemented yet

### F. Component Inconsistencies
- Buttons: `Button` component exists but some links styled manually
- Cards: `Card` component exists but project/blog cards use legacy classes
- Badges: `Badge` component exists but tag styling is manual
- Terminal: Reusable component exists but empty state reimplements it

### G. Accessibility Gaps
- Skip link present but could be more visible
- Focus styles exist but inconsistent between legacy and Tailwind
- Reduced motion handled in CSS but not fully in Motion components

---

## 4. Recommended Tailwind Integration Strategy

### Approach: Gradual Migration with Tailwind v4 CSS-First Configuration

Since Tailwind v4 uses CSS-first configuration (via `@theme` in CSS), the migration path:

1. **Keep `assets/tokens.css` as source of truth** — it already has responsive breakpoints, light theme, reduced motion
2. **Extend `react/src/index.css`** — Already imports tokens.css and defines `@theme` mapping
3. **Deprecate legacy CSS files** — Migrate `base.css`, `home.css`, `blog.css`, `article.css` to Tailwind utilities
4. **Use `@utility` for custom patterns** — Terminal signature, section labels, etc.

### Migration Priority
| Priority | File | Action |
|----------|------|--------|
| 1 | `react/src/index.css` | Already the main entry — enhance `@theme` |
| 2 | `react/src/components/ui/*.tsx` | Already use Tailwind — ensure consistency |
| 3 | `react/src/components/SiteNav.jsx` | Migrate to full Tailwind + Motion |
| 4 | `react/src/pages/HomeMarkup.jsx` | Migrate section by section |
| 5 | `react/src/pages/BlogMarkup.jsx` | Migrate filter bar, cards |
| 6 | `react/src/components/BlogContent.jsx` | Migrate to Tailwind |
| 7 | Legacy `assets/*.css` | Deprecate after migration |

---

## 5. Proposed shadcn/ui Component Strategy

### Already Installed (via Radix UI)
| Component | Status | Notes |
|-----------|--------|-------|
| Button | ✅ Customized | Uses design tokens |
| Card | ✅ Customized | Uses design tokens |
| Badge | ✅ Customized | Uses design tokens |
| Sheet | ✅ Customized | Mobile nav |
| Separator | ✅ Customized | |
| Avatar | ✅ Customized | |
| NavigationMenu | ✅ Available | Not used yet |
| DropdownMenu | ✅ Available | Not used yet |
| Dialog | ✅ Available | Not used yet |
| Tooltip | ❌ Not installed | Need `@radix-ui/react-tooltip` |
| Popover | ❌ Not installed | Need `@radix-ui/react-popover` |
| ScrollArea | ✅ Available | Not used yet |

### Recommended New Components to Add
1. **Tooltip** — For tech tags, social links
2. **Popover** — For mobile user menu, dropdowns
3. **Dialog** — For CV download confirmation, contact form
4. **NavigationMenu** — For desktop nav (replace current implementation)
5. **HoverCard** — For project tech stack previews

### Customization Requirements
- All components must use design tokens (colors, radius, fonts)
- Variants: `default`, `outline`, `ghost`, `teal` (for accent)
- Sizes: `default`, `sm`, `lg`, `icon`
- Dark/light theme support via CSS variables

---

## 6. Proposed Motion Integration

### Current Usage
- `SiteNav.jsx`: Entrance animation, theme toggle rotation
- `HomeMarkup.jsx`: Staggered container/item variants
- `useReveal.js`: IntersectionObserver for `.reveal` class

### Recommended Enhancements
| Area | Animation | Implementation |
|------|-----------|----------------|
| Page transitions | Fade + slide | AnimatePresence in Page.jsx |
| Section reveals | Staggered fade-up | Motion components wrapping sections |
| Nav links | Underline slide | Motion `whileHover` on desktop links |
| Buttons | Scale + color | `whileTap`, `whileHover` |
| Cards | Lift + border | `whileHover` with spring |
| Terminal cursor | Blink | Already in CSS (keep) |
| Status dot | Pulse | Already in CSS (keep) |
| Theme toggle | Rotate + scale | Already implemented (refine) |

### Performance & Accessibility
- Use `layoutId` for shared element transitions (if needed)
- Respect `prefers-reduced-motion` via `useReducedMotion` hook
- Keep animations under 300ms for UI, 500ms for page transitions
- Use `transform` and `opacity` only (GPU-accelerated)

---

## 7. Files Likely to Be Affected

### Phase 3 — UI System Implementation
| File | Change Type |
|------|-------------|
| `react/src/index.css` | Enhance `@theme` with all tokens |
| `tailwind.config.ts` | Simplify (v4 uses CSS-first) |
| `react/src/lib/utils.ts` | Ensure `cn()` exports |
| `react/src/components/ui/button.tsx` | Verify variants |
| `react/src/components/ui/card.tsx` | Verify variants |
| `react/src/components/ui/badge.tsx` | Verify variants |
| `react/src/components/ui/sheet.tsx` | Refine mobile nav |
| `react/src/components/ui/navigation-menu.tsx` | Implement for desktop nav |
| `react/src/components/ui/dropdown-menu.tsx` | Add for user menu |
| `react/src/components/ui/tooltip.tsx` | Create new |
| `react/src/components/ui/index.ts` | Export all components |

### Phase 4 — Page Modernization
| File | Change Type |
|------|-------------|
| `react/src/components/SiteNav.jsx` | Full rewrite with NavigationMenu + Sheet |
| `react/src/pages/HomeMarkup.jsx` | Migrate sections to Tailwind + Motion |
| `react/src/pages/BlogMarkup.jsx` | Migrate filter bar, cards |
| `react/src/components/BlogContent.jsx` | Migrate to Tailwind components |
| `react/src/components/HomeBlogPreview.jsx` | Use Card + Badge components |
| `react/src/pages/NotFoundMarkup.jsx` | Use Terminal component |
| `react/src/components/ui/terminal.tsx` | Enhance for reuse |

### Phase 5 — Testing
| File | Change Type |
|------|-------------|
| `tests/site-content.test.mjs` | Update selectors for new markup |

---

## 8. Potential Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Tailwind v4 CSS-first vs config conflict | Medium | High | Use `@theme` in CSS only; deprecate `tailwind.config.ts` |
| Legacy CSS specificity conflicts | High | Medium | Use `@layer` in CSS; migrate fully before removing |
| Prerendering breaks with Motion | Low | High | Test `npm run build` after each component change |
| Reduced motion not respected in Motion | Medium | Medium | Add `useReducedMotion` hook to all animated components |
| Theme flash on load | Low | Low | Inline script in HTML already handles this |
| Mobile nav Sheet accessibility | Medium | Medium | Test with screen readers; ensure focus trap |
| Build performance with many Motion components | Low | Low | Use `motion.div` sparingly; prefer CSS transitions |

---

## 9. Approval Request

**Ready to proceed to Phase 2 — Design System and Migration Plan.**

The plan will detail:
1. Exact Tailwind v4 configuration approach (CSS-first `@theme`)
2. Complete token migration mapping
3. shadcn/ui component customization specifications
4. Motion integration patterns and hooks
5. Legacy CSS deprecation timeline
6. Compatibility verification with Vite + prerendering

Please approve before implementation begins.
