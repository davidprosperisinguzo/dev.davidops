# Phase 2 — Design System and Migration Plan

## Overview

This plan details the migration from the current dual styling system (legacy CSS + partial Tailwind) to a unified, maintainable design system using **Tailwind CSS v4 (CSS-first)**, **shadcn/ui** components, and **Motion for React** — while preserving the existing DavidOps brand identity and static prerendering architecture.

---

## 1. Tailwind CSS v4 Configuration Strategy

### Current State
- Tailwind v4 installed via `@tailwindcss/vite` + `@tailwindcss/postcss`
- `tailwind.config.ts` exists but v4 uses CSS-first `@theme` configuration
- `react/src/index.css` imports `tokens.css` and defines `@theme` mapping

### Target State: Single Source of Truth in CSS

**Action: Consolidate all tokens into `react/src/index.css` using `@theme`**

```css
/* react/src/index.css — becomes the complete design system */
@import "../../assets/tokens.css";
@import "tailwindcss";

@theme {
  /* Colors — mapped directly from CSS variables */
  --color-bg: var(--bg);
  --color-panel: var(--panel);
  --color-panel-border: var(--panel-border);
  --color-text: var(--text);
  --color-text-muted: var(--text-muted);
  --color-teal: var(--teal);
  --color-teal-dim: var(--teal-dim);
  --color-panel-raised: var(--panel-raised);
  --color-teal-wash: var(--teal-wash);
  --color-teal-line: var(--teal-line);
  --color-hairline: var(--hairline);
  --color-focus-ring: var(--focus-ring);
  --color-on-teal: var(--on-teal);

  /* Typography */
  --font-display: var(--font-display);
  --font-mono: var(--font-mono);
  --text-base: var(--text-base);
  --text-sm: var(--text-sm);
  --text-xs: var(--text-xs);
  --leading: var(--leading);
  --leading-tight: var(--leading-tight);
  --tracking-label: var(--tracking-label);

  /* Radius */
  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-lg: var(--radius-lg);

  /* Shadows */
  --shadow: var(--shadow);

  /* Motion */
  --ease-out: var(--ease-out);
  --duration-fast: var(--duration-fast);
  --duration-normal: var(--duration-normal);

  /* Layout */
  --max-w-content: var(--content-max);
  --max-w-prose: var(--prose-max);
  --height-nav: var(--nav-height);
  --min-h-touch: var(--touch-min);

  /* Spacing — using responsive CSS variables */
  --space-page-x: var(--space-page-x);
  --space-page-y: var(--space-page-y);
  --space-section: var(--space-section);
  --space-stack: var(--space-stack);

  /* Animations — defined in tokens.css */
  --animate-dot-pulse: dot-pulse 2.4s var(--ease-out) infinite;
  --animate-cursor-blink: cursor-blink 1.15s steps(2, start) infinite;
}

/* Base layer — global reset and utilities */
@layer base {
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-mono);
    font-size: var(--text-base);
    line-height: var(--leading);
    width: 100%; min-height: 100dvh; overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3 { font-family: var(--font-display); font-weight: 700; line-height: var(--leading-tight); letter-spacing: -0.02em; }
  :focus { outline: none; }
  :focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; border-radius: 2px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0ms !important; animation-iteration-count: 1 !important; transition-duration: 0ms !important; }
  }
}

/* Components layer — reusable patterns */
@layer components {
  /* Skip link */
  .skip-link { @apply absolute top-2 left-[var(--space-page-x)] z-[10000] px-3 py-2 text-xs font-mono uppercase tracking-label text-on-teal bg-teal rounded-sm -translate-y-full transition-transform duration-fast ease-out; }
  .skip-link:focus { @apply translate-y-0; }

  /* Screen reader only */
  .sr-only { @apply absolute w-px h-px -m-px overflow-hidden whitespace-nowrap border-0 p-0; clip: rect(0,0,0,0); clip-path: inset(50%); }

  /* Section label — shell comment style */
  .section-label { @apply font-mono text-xs tracking-label text-text-muted mb-3; }
  .section-label::before { content: "# "; color: var(--teal-dim); }

  /* Terminal signature component */
  .terminal { @apply rounded-lg border border-panel-border bg-panel overflow-hidden shadow; }
  .terminal-bar { @apply flex items-center gap-1.5 px-3 py-2 bg-panel-raised border-b border-panel-border; }
  .terminal-dot { @apply w-2 h-2 rounded-full bg-panel-border flex-shrink-0; }
  .terminal-dot-active { @apply bg-teal-dim; }
  .terminal-body { @apply m-0 p-4 font-mono text-sm overflow-x-auto tab-size-2 text-text; }
  .t-line { @apply block relative pl-8 whitespace-pre; }
  .t-prompt { @apply text-teal; }
  .t-cmd { @apply text-text; }
  .t-key { @apply text-text-muted; }
  .t-val { @apply text-teal; }
  .t-comment { @apply text-text-muted; }
  .t-dot { @apply absolute left-0 text-teal; }
  .t-dot::after { content: ""; @apply absolute left-1/2 top-1/2 w-1.5 h-1.5 -ml-0.75 -mt-0.75 rounded-full bg-teal animate-dot-pulse; }
  .t-cursor { @apply inline-block w-[0.55em] h-1em align-text-bottom bg-teal animate-cursor-blink; }

  /* Reveal animation */
  .reveal { @apply opacity-0 translate-y-4 transition-all duration-normal ease-out; }
  .reveal.visible { @apply opacity-100 translate-y-0; }
  @media (prefers-reduced-motion: reduce) { .reveal { @apply opacity-100 translate-y-0 transition-none; } }
}

/* Utilities layer — custom utilities */
@layer utilities {
  .text-balance { text-wrap: balance; }
  .animate-dot-pulse { animation: var(--animate-dot-pulse); }
  .animate-cursor-blink { animation: var(--animate-cursor-blink); }
}
```

**Action: Deprecate `tailwind.config.ts`** — Remove after verification. All configuration moves to CSS.

**Action: Update `postcss.config.mjs`** — Already correct, no changes needed.

**Action: Update `vite.config.mjs`** — Already uses `@tailwindcss/vite`, no changes needed.

---

## 2. Design Token Migration Mapping

### Complete Token → Tailwind Utility Mapping

| Token | Tailwind Utility | Usage Example |
|-------|------------------|---------------|
| `--bg` | `bg-bg` | `<div class="bg-bg">` |
| `--panel` | `bg-panel` | `<Card className="bg-panel">` |
| `--panel-border` | `border-panel-border` | `<div class="border border-panel-border">` |
| `--text` | `text-text` | `<p className="text-text">` |
| `--text-muted` | `text-text-muted` | `<span className="text-text-muted">` |
| `--teal` | `text-teal`, `bg-teal`, `border-teal` | `<button className="bg-teal text-on-teal">` |
| `--teal-dim` | `text-teal-dim`, `border-teal-dim` | `<span className="border-teal-dim">` |
| `--panel-raised` | `bg-panel-raised` | `<div className="bg-panel-raised">` |
| `--teal-wash` | `bg-teal-wash` | `<Badge className="bg-teal-wash text-teal">` |
| `--teal-line` | `border-teal-line` | `<div className="border-teal-line">` |
| `--hairline` | `border-hairline` | `<hr className="border-hairline">` |
| `--focus-ring` | `focus-visible:ring-focus-ring` | `<button className="focus-visible:ring-focus-ring">` |
| `--on-teal` | `text-on-teal` | `<span className="text-on-teal">` |
| `--shadow` | `shadow` | `<Card className="shadow">` |

| Token | Tailwind Utility | Usage Example |
|-------|------------------|---------------|
| `--font-display` | `font-display` | `<h1 className="font-display">` |
| `--font-mono` | `font-mono` | `<p className="font-mono">` |
| `--text-base` | `text-base` | `<p className="text-base">` |
| `--text-sm` | `text-sm` | `<span className="text-sm">` |
| `--text-xs` | `text-xs` | `<span className="text-xs">` |
| `--leading` | `leading-normal` (custom) | `<p className="leading-[var(--leading)]">` |
| `--leading-tight` | `leading-tight` (custom) | `<h1 className="leading-[var(--leading-tight)]">` |
| `--tracking-label` | `tracking-label` | `<span className="tracking-label">` |

| Token | Tailwind Utility | Usage Example |
|-------|------------------|---------------|
| `--radius-sm` | `rounded-sm` | `<div className="rounded-sm">` |
| `--radius-md` | `rounded-md` | `<div className="rounded-md">` |
| `--radius-lg` | `rounded-lg` | `<div className="rounded-lg">` |

| Token | Tailwind Utility | Usage Example |
|-------|------------------|---------------|
| `--space-page-x` | `px-[var(--space-page-x)]` | `<div className="px-[var(--space-page-x)]">` |
| `--space-page-y` | `py-[var(--space-page-y)]` | `<section className="py-[var(--space-page-y)]">` |
| `--space-section` | `py-[var(--space-section)]` | `<section className="py-[var(--space-section)]">` |
| `--space-stack` | `gap-[var(--space-stack)]` | `<div className="gap-[var(--space-stack)]">` |
| `--content-max` | `max-w-content` | `<div className="max-w-content mx-auto">` |
| `--prose-max` | `max-w-prose` | `<article className="max-w-prose">` |
| `--nav-height` | `h-nav` | `<nav className="h-nav">` |
| `--touch-min` | `min-h-touch` | `<button className="min-h-touch">` |

| Token | Tailwind Utility | Usage Example |
|-------|------------------|---------------|
| `--ease-out` | `ease-out` (custom) | `<div className="transition-[transform] ease-[var(--ease-out)]">` |
| `--duration-fast` | `duration-fast` | `<div className="duration-fast">` |
| `--duration-normal` | `duration-normal` | `<div className="duration-normal">` |

---

## 3. shadcn/ui Component Integration Plan

### Current Components (Already Customized)
| Component | File | Status | Required Changes |
|-----------|------|--------|------------------|
| Button | `ui/button.tsx` | ✅ Uses tokens | Verify all variants; add `teal` variant |
| Card | `ui/card.tsx` | ✅ Uses tokens | Add `hover:lift` variant |
| Badge | `ui/badge.tsx` | ✅ Uses tokens | Verify `teal` variant |
| Sheet | `ui/sheet.tsx` | ✅ Mobile nav | Refine backdrop blur, border |
| Avatar | `ui/avatar.tsx` | ✅ Uses tokens | No changes |
| Separator | `ui/separator.tsx` | ✅ Uses tokens | No changes |
| NavigationMenu | `ui/navigation-menu.tsx` | ✅ Available | **Use for desktop nav** |
| DropdownMenu | `ui/dropdown-menu.tsx` | ✅ Available | **Use for user menu** |
| Dialog | `ui/dialog.tsx` | ❌ Not created | Create for CV download, contact |
| ScrollArea | `ui/scroll-area.tsx` | ✅ Available | Use for long mobile menus |
| Terminal | `ui/terminal.tsx` | ✅ Custom | Enhance for reuse |

### New Components to Create

#### 1. Tooltip (`ui/tooltip.tsx`)
```tsx
// For tech tags, social links, truncated text
// Uses Radix Tooltip + design tokens
// Variants: default, teal
```

#### 2. Popover (`ui/popover.tsx`)
```tsx
// For mobile user menu, dropdown actions
// Uses Radix Popover + design tokens
```

#### 3. Dialog (`ui/dialog.tsx`)
```tsx
// For CV download confirmation, contact form
// Uses Radix Dialog + design tokens
// Variants: default, confirm
```

#### 4. HoverCard (`ui/hover-card.tsx`)
```tsx
// For project tech stack previews on hover
// Uses Radix HoverCard + design tokens
```

### Component Customization Standards

All components must:
- Use `cn()` from `@/lib/utils` for class composition
- Accept `className` prop for extension
- Use design tokens via Tailwind utilities (no arbitrary values)
- Support dark/light themes via CSS variables
- Include `focus-visible` styles with `--focus-ring`
- Respect `prefers-reduced-motion` for transitions
- Forward refs with `React.forwardRef`
- Export TypeScript interfaces for props

### Variant System (using class-variance-authority)

```ts
// Example: Button variants
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-teal text-on-teal hover:bg-teal/90 h-10 px-4 py-2",
        outline: "border border-panel-border bg-transparent hover:bg-teal-wash hover:border-teal-dim hover:text-teal h-10 px-4 py-2",
        ghost: "hover:bg-teal-wash hover:text-teal h-10 px-4 py-2",
        secondary: "border border-panel-border bg-transparent hover:bg-teal-wash hover:border-teal-dim hover:text-teal h-10 px-4 py-2",
        teal: "bg-teal/10 text-teal border border-teal-dim hover:bg-teal-wash h-10 px-4 py-2",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
```

---

## 4. Motion for React Integration Plan

### Custom Hooks to Create

#### `useReducedMotion()` — `/src/lib/useReducedMotion.ts`
```ts
import { useEffect, useState } from "react";
import { useMotionValue, useSpring } from "motion/react";

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(media.matches);
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);
  return reduce;
}

export function useSpringValue(initial: number, reduce: boolean) {
  const value = useMotionValue(initial);
  const spring = useSpring(value, { 
    stiffness: 300, 
    damping: 30,
    // Disable spring for reduced motion
    ...(reduce && { stiffness: 0, damping: 0, immediate: true })
  });
  return { value, spring };
}
```

#### `useScrollReveal()` — `/src/lib/useScrollReveal.ts`
```ts
import { useRef, useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useScrollReveal(threshold = 0.08, rootMargin = "0px 0px -5% 0px") {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (reduce || !ref.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold, rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reduce, threshold, rootMargin]);
  
  return ref;
}
```

### Animation Patterns

| Pattern | Implementation | Usage |
|---------|---------------|-------|
| Page entrance | `<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.4, ease:[0.22,1,0.36,1]}}>` | Page.jsx wrapper |
| Section stagger | `containerVariants` + `itemVariants` | HomeMarkup sections |
| Nav link underline | `whileHover={{width: "100%"}}` on `::after` pseudo | NavigationMenuTrigger |
| Button tap | `whileTap={{scale: 0.98}}` | All buttons |
| Card hover | `whileHover={{y: -4, boxShadow: "var(--shadow)"}}` | Project cards, blog cards |
| Theme toggle | `animate={{rotate: theme==="dark"?0:180}}` | SiteNav theme button |
| Terminal cursor | CSS `animate-cursor-blink` (keep) | Terminal component |
| Status dot pulse | CSS `animate-dot-pulse` (keep) | Terminal component |

### Motion Components to Replace

| Current | Replace With |
|---------|--------------|
| `motion.nav` entrance | Keep, refine |
| `motion.div` container/item variants | Keep, standardize |
| `AnimatePresence` theme toggle | Keep |
| `useReveal.js` IntersectionObserver | Replace with `useScrollReveal()` hook + Motion `whileInView` |

---

## 5. Legacy CSS Migration Strategy

### Phase 5A: Base Styles → `react/src/index.css` @layer base
**Files:** `assets/base.css` → `react/src/index.css`
- Skip link, focus styles, reset, typography base
- Navigation base (mobile-first)
- Terminal signature component
- Section labels, layout shells, footer
- Reveal animations
- Responsive breakpoints

**Result:** Delete `assets/base.css` after verification.

### Phase 5B: Home Styles → Tailwind + Motion in `HomeMarkup.jsx`
**Files:** `assets/home.css` → `react/src/pages/HomeMarkup.jsx`
- Hero section → Motion components + Tailwind
- About grid → Tailwind grid/flex
- Experience timeline → Tailwind + custom CSS for timeline line
- Skills grid → Tailwind grid + Badge components
- Projects grid → Card components + Badge
- Certifications → Card components + hover lift
- Blog previews → Card + Badge components
- Contact → Tailwind flex

**Result:** Delete `assets/home.css` after verification.

### Phase 5C: Blog Styles → Tailwind + Components in `BlogMarkup.jsx` + `BlogContent.jsx`
**Files:** `assets/blog.css` → Components
- Page header → Tailwind + section-label
- Filter bar → Button variants (ghost/outline) + active state
- Featured article → Card + Badge + Terminal
- Article grid → Card components
- Empty state → Terminal component (reuse)

**Result:** Delete `assets/blog.css` after verification.

### Phase 5D: Article Styles → Tailwind in Article Pages (Future)
**Files:** `assets/article.css` → Article page components (when implemented)
- Breadcrumb, hero, prose body
- Code blocks, callouts, tables
- Tags, post navigation

**Result:** Delete `assets/article.css` after article pages exist.

### Phase 5E: Tokens.css → Keep as Source of Truth
**File:** `assets/tokens.css` — **KEEP**
- This remains the authoritative token source
- Imported by `react/src/index.css`
- Used by any non-React consumers (if any)

---

## 6. Vite + Prerendering Compatibility

### Build Verification Checklist

After each migration phase, run:
```bash
npm run build
npm run preview:react
npm test
```

### Critical Compatibility Points

| Area | Risk | Verification |
|------|------|--------------|
| CSS variables in `@theme` | Tailwind v4 resolves at build time | Check `dist/assets/*.css` for resolved values |
| Motion components in SSR | `motion.div` must render to static HTML | Verify `dist/index.html` has initial states |
| `useReducedMotion` hook | Uses `window.matchMedia` — SSR unsafe | Guard with `useEffect` / `typeof window` |
| IntersectionObserver | Not available in SSR | `useScrollReveal` only runs in `useEffect` |
| Lucide icons | Tree-shaken, static SVG | Verify icons appear in `dist/index.html` |
| Radix UI portals | `Sheet`, `Dialog` use portals | Verify portal content in static HTML |
| Theme inline script | Must run before paint | Verify in `dist/*.html` head |

### Prerendering-Safe Patterns

```tsx
// ❌ UNSAFE - uses window in render
function BadComponent() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return <div className={reduce ? "no-anim" : "anim"} />;
}

// ✅ SAFE - uses hook with useEffect
function GoodComponent() {
  const reduce = useReducedMotion();
  return <div className={reduce ? "no-anim" : "anim"} />;
}

// ✅ SAFE - CSS handles reduced motion
<div className="reveal" /> // CSS @media (prefers-reduced-motion) handles it
```

### Vite Config — No Changes Needed
Current `vite.config.mjs` correctly:
- Uses `@tailwindcss/vite` plugin
- Sets `root: appRoot` (react/)
- Configures SSR entry (`entry-server.jsx`)
- Outputs to `dist/`
- Handles asset naming

---

## 7. Implementation Sequence

### Phase 3A: Design System Foundation (Week 1)
1. ✅ Enhance `react/src/index.css` with complete `@theme` + `@layer`
2. ✅ Deprecate `tailwind.config.ts`
3. ✅ Create `useReducedMotion` + `useScrollReveal` hooks
4. ✅ Verify `npm run build` works

### Phase 3B: shadcn/ui Component Completion (Week 1-2)
1. ✅ Create `Tooltip`, `Popover`, `Dialog`, `HoverCard`
2. ✅ Refine `Button`, `Card`, `Badge` variants
3. ✅ Implement `NavigationMenu` for desktop nav
4. ✅ Implement `DropdownMenu` for user menu
5. ✅ Export all from `ui/index.ts`

### Phase 3C: Navigation Rewrite (Week 2)
1. ✅ Rewrite `SiteNav.jsx` using `NavigationMenu` + `Sheet`
2. ✅ Add active page indicators
3. ✅ Refine mobile Sheet UX
4. ✅ Add keyboard navigation

### Phase 4A: Homepage Migration (Week 2-3)
1. ✅ Migrate Hero → Motion + Tailwind
2. ✅ Migrate About → Tailwind grid
3. ✅ Migrate Experience → Timeline with CSS variable line
4. ✅ Migrate Skills → Badge components
5. ✅ Migrate Projects → Card components
6. ✅ Migrate Certifications → Card + hover lift
7. ✅ Migrate Blog Preview → Card + Badge
8. ✅ Migrate Contact → Tailwind flex

### Phase 4B: Blog Migration (Week 3)
1. ✅ Migrate BlogMarkup → Tailwind + components
2. ✅ Migrate BlogContent → Filter bar (Button), Cards, Empty State (Terminal)
3. ✅ Delete `assets/base.css`, `home.css`, `blog.css`

### Phase 5: Testing & Verification (Week 3-4)
1. ✅ `npm run build` — all pages render
2. ✅ `npm run preview:react` — visual check
3. ✅ `npm test` — all tests pass
4. ✅ Responsive check (mobile, tablet, desktop)
5. ✅ Accessibility check (focus, skip link, reduced motion)
6. ✅ Performance check (bundle size, no layout shift)

---

## 8. Approval Request

**Ready to proceed to Phase 3 — UI System Implementation.**

The implementation will follow the sequence above, with verification at each step. All changes will:
- Preserve existing brand tokens exactly
- Maintain static prerendering compatibility
- Keep Terraform/infrastructure unchanged
- Not modify `articles.json` schema or blog manifest structure

**Please approve to begin Phase 3 implementation.**
