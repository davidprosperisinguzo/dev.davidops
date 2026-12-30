import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { cvUrl } from "../assets.js";

const sections = ["about", "experience", "skills", "projects"];

function navLinks(page) {
  // Section anchors only exist on the homepage, so other pages link back to it.
  const home = page === "home" ? "" : "/";
  return [
    ...sections.map((id) => ({ label: id, href: `${home}#${id}` })),
    { label: "blog", href: "/blog/", current: page === "blog" },
    { label: "contact", href: `${home}#contact` },
    { label: "resume", href: cvUrl, download: "David-Prosper-Isinguzo-CV.pdf" },
  ];
}

function NavLink({ link, className, ...props }) {
  return (
    <a
      {...props}
      href={link.href}
      download={link.download}
      aria-current={link.current ? "page" : undefined}
      className={cn(
        "inline-flex min-h-[var(--touch-min)] items-center rounded-sm text-sm transition-colors hover:text-teal",
        link.current ? "text-teal" : "text-text-muted",
        className,
      )}
    >
      <span className="mr-[1ch] opacity-60" aria-hidden="true">#</span>
      {link.label}
    </a>
  );
}

export default function SiteNav({ page = "home" }) {
  const [theme, setTheme] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const links = navLinks(page);
  const solid = scrolled || page !== "home";

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") || "dark");
    const updateScrollState = () => setScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200",
          solid ? "border-panel-border bg-bg/90 backdrop-blur-md" : "border-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-[var(--nav-height)] max-w-[var(--content-max)] items-center justify-between gap-4 px-[var(--space-page-x)]"
        >
          <a
            href="/"
            className="inline-flex min-h-[var(--touch-min)] min-w-0 items-center font-display text-sm font-bold tracking-wide text-teal transition-opacity hover:opacity-80 sm:text-base"
          >
            <span className="mr-[1ch] font-mono font-normal text-text-muted" aria-hidden="true">$</span>
            davidprosperisinguzo.online
          </a>

          <div className="-mr-3 flex shrink-0 items-center gap-1 lg:gap-3">
            <ul className="hidden items-center gap-5 lg:flex">
              {links.map((link) => (
                <li key={link.label}>
                  <NavLink link={link} />
                </li>
              ))}
            </ul>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-72" aria-describedby={undefined}>
                <SheetTitle className="flex h-[var(--nav-height)] items-center border-b border-panel-border px-5">
                  Menu
                </SheetTitle>
                <ul className="px-5 py-3">
                  {links.map((link) => (
                    <li key={link.label} className="border-b border-hairline last:border-0">
                      <SheetClose asChild>
                        <NavLink link={link} className="w-full" />
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </>
  );
}
