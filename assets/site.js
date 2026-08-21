/* davidops — theme toggle, mobile nav, scroll reveal, blog filters.
 *
 * Note: the reference pattern's cursor-follow effect was deliberately
 * dropped. It competes with the terminal signature and hides the native
 * pointer, which is a usability regression for no brand gain. */
(function () {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ── Theme ── */
  function getStoredTheme() {
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function syncThemeToggle(theme) {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    const nextTheme = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    if (icon) icon.textContent = nextTheme === "dark" ? "☾" : "☀";
    if (label) label.textContent = nextTheme;
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    syncThemeToggle(theme);
  }

  applyTheme(getStoredTheme());

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ── Navigation ── */
  const nav = document.getElementById("nav") || document.querySelector("nav");
  if (nav) {
    if (nav.classList.contains("nav-scroll")) {
      const onScroll = () =>
        nav.classList.toggle("scrolled", window.scrollY > 48);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const menuBtn = document.getElementById("navMenuBtn");
    const menuPanel = document.getElementById("navMenu");
    if (menuBtn && menuPanel) {
      const closeMenu = () => {
        nav.classList.remove("nav-open");
        document.body.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
      };

      menuBtn.addEventListener("click", () => {
        const open = !nav.classList.contains("nav-open");
        nav.classList.toggle("nav-open", open);
        document.body.classList.toggle("nav-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });

      menuPanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("nav-open")) {
          closeMenu();
          menuBtn.focus();
        }
      });

      window.addEventListener(
        "resize",
        () => {
          if (window.matchMedia("(min-width: 56.25rem)").matches) closeMenu();
        },
        { passive: true },
      );
    }
  }

  /* ── Scroll reveal ── */
  const revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );
    revealables.forEach((el) => obs.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("visible"));
  }

  /* ── Blog filters ── */
  const filterBar = document.querySelector(".filter-bar");
  if (filterBar) {
    const cards = document.querySelectorAll(
      ".articles-grid .article-card[data-filter]",
    );
    const emptyState = document.querySelector(".articles-empty");
    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "All";
        filterBar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        let shown = 0;
        cards.forEach((card) => {
          const tags = (card.dataset.filter || "").split(/\s+/);
          const show = filter === "All" || tags.includes(filter);
          card.hidden = !show;
          if (show) shown += 1;
        });
        if (emptyState) emptyState.hidden = shown > 0;
      });
    });
  }
})();
