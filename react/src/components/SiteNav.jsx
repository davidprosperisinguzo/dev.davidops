import { useEffect, useRef, useState } from "react";
import { cvUrl } from "../assets.js";

const links = [
  ["about", "#about"],
  ["experience", "#experience"],
  ["skills", "#skills"],
  ["projects", "#projects"],
];

export default function SiteNav({ page = "home" }) {
  const [theme, setTheme] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const isBlog = page === "blog";

  useEffect(() => {
    const root = document.documentElement;
    setTheme(root.getAttribute("data-theme") || "dark");
  }, []);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (isBlog) return undefined;
    const nav = navRef.current;
    if (!nav) return undefined;

    const updateScrollState = () => {
      nav.classList.toggle("scrolled", window.scrollY > 48);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, [isBlog]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 56.25rem)").matches) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop, { passive: true });
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  const homeHref = "/";
  const sectionHref = (href) => (isBlog ? `/${href}` : href);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav
        ref={navRef}
        id="nav"
        className={`${isBlog ? "nav-scroll nav-solid" : "nav-scroll"}${menuOpen ? " nav-open" : ""}`}
      >
        <a href={homeHref} className="nav-logo">
          davidprosperisinguzo.online
        </a>
        <div className="nav-controls">
          <button
            ref={menuButtonRef}
            type="button"
            className="nav-menu-btn"
            id="navMenuBtn"
            aria-expanded={menuOpen}
            aria-controls="navMenu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
            <span className="nav-menu-bar" />
          </button>
          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            aria-label={
              theme ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Toggle color theme"
            }
            aria-pressed={theme === "dark"}
            onClick={() =>
              setTheme((current) => {
                const active =
                  current || document.documentElement.getAttribute("data-theme") || "dark";
                return active === "dark" ? "light" : "dark";
              })
            }
          >
            <span className="theme-icon" id="themeIcon" aria-hidden="true">
              {theme === "light" ? "☾" : "☀"}
            </span>
            <span id="themeLabel">
              {theme === "light" ? "dark" : "light"}
            </span>
          </button>
        </div>
        <div className="nav-panel" id="navMenu">
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={sectionHref(href)} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/blog/"
                aria-current={isBlog ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                blog
              </a>
            </li>
            <li>
              <a href={sectionHref("#contact")} onClick={() => setMenuOpen(false)}>
                contact
              </a>
            </li>
            <li>
              <a
                href={cvUrl}
                download="David-Prosper-Isinguzo-CV.pdf"
                onClick={() => setMenuOpen(false)}
              >
                resume
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
