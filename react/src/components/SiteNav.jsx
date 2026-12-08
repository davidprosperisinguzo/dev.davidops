"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X, Download, FileText } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { cvUrl } from "../assets.js";

const links = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
];

const bottomLinks = [
  { label: "blog", href: "/blog/" },
  { label: "contact", href: "#contact" },
  { label: "resume", href: cvUrl, download: "David-Prosper-Isinguzo-CV.pdf", external: false },
];

export default function SiteNav({ page = "home" }) {
  const [theme, setTheme] = useState(null);
  const [scrolled, setScrolled] = useState(false);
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
    if (isBlog) return;
    const updateScrollState = () => {
      setScrolled(window.scrollY > 48);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [isBlog]);

  const toggleTheme = () => {
    setTheme((current) => {
      const active = current || document.documentElement.getAttribute("data-theme") || "dark";
      return active === "dark" ? "light" : "dark";
    });
  };

  const handleLinkClick = (href) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        const navHeight = 56; // var(--nav-height) ≈ 3.5rem = 56px
        const offset = element.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top: offset, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Mobile Navigation - Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden p-2"
            aria-label="Open menu"
            aria-expanded="false"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 p-0 bg-panel border-l border-panel-border">
          <div className="flex items-center justify-between p-4 border-b border-panel-border">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/images/headshot.jpg" alt="David Prosper Isinguzo" />
            </Avatar>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {}}
              className="sheet-close"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          <nav className="p-4 space-y-1">
            <ul className="space-y-1" role="list">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start text-left px-3 py-2 text-sm font-mono",
                      "hover:bg-teal-wash hover:text-teal",
                      "focus:bg-teal-wash focus:text-teal"
                    )}
                    onClick={() => handleLinkClick(href)}
                  >
                    <span className="text-text-muted mr-2">#</span>
                    {label}
                  </Button>
                </li>
              ))}
              <Separator className="my-4" />
              {bottomLinks.map(({ label, href, download, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    download={download}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (href.startsWith("#")) {
                        e.preventDefault();
                        handleLinkClick(href);
                      }
                    }}
                    className={cn(
                      "flex items-center gap-3 w-full px-3 py-2 text-sm font-mono text-text-muted",
                      "hover:text-teal transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    )}
                  >
                    {label === "resume" && <Download className="h-4 w-4 flex-shrink-0" aria-hidden="true" />}
                    {label === "blog" && <FileText className="h-4 w-4 flex-shrink-0" aria-hidden="true" />}
                    <span className="text-text-muted mr-2">#</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>

      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-normal ease-out",
          scrolled && "bg-bg/90 backdrop-blur-md border-b border-panel-border",
          "lg:py-3"
        )}
        style={{ height: "var(--nav-height)" }}
      >
        <div className="mx-auto max-w-[68rem] px-[var(--space-page-x)] flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className={cn(
              "font-display font-bold text-teal",
              "tracking-wide transition-colors",
              "hover:opacity-80",
              "lg:text-base"
            )}
            aria-label="DavidOps Home"
          >
            <span className="font-mono text-text-muted mr-1">$</span>
            davidprosperisinguzo.online
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex lg:items-center lg:gap-6 lg:mx-auto">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(href);
                }}
                className={cn(
                  "font-mono text-sm text-text-muted",
                  "hover:text-teal transition-colors",
                  "relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-teal after:transition-all hover:after:w-full"
                )}
              >
                # {label}
              </a>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={theme === "dark"}
              className="relative"
            >
              <AnimatePresence mode="wait">
                {theme === "dark" ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Sun className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Moon className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>

            {/* Mobile menu button is handled by SheetTrigger above */}
          </div>
        </div>
      </motion.nav>
    </>
  );
}