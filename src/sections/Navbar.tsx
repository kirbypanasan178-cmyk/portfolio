// Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import "../css/Navbar.css";
import ConnectModal from "../components/modal/ConnectModal";

const CodeTagIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const SendIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

const SunIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
);

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [activeHref, setActiveHref] = useState("#about");
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);

    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    // navbar--intro plays once on initial mount (keyframe animation with
    // fill-mode "both") — it's a static class, not toggled by state, so it
    // never replays on re-render (theme change, scroll, etc).
    <header
      className={`navbar navbar--intro sticky top-0 z-40 border-b bg-white/90 backdrop-blur transition-colors dark:bg-gray-950/90 ${
        scrolled ? "border-gray-200 dark:border-gray-800" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#top" className="navbar-logo-intro flex items-center gap-2">
          <CodeTagIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-base font-bold text-gray-900 dark:text-gray-50">
            Kirby Panasan
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveHref(link.href)}
              className={`navbar-link navbar-link-intro relative text-sm font-medium transition-colors ${
                activeHref === link.href
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              }`}
            >
              {link.label}
              {activeHref === link.href && (
                <span className="navbar-underline absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-emerald-600 dark:bg-emerald-400" />
              )}
            </a>
          ))}
        </nav>

        <div className="navbar-controls-intro flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="navbar-theme-btn relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          >
            <SunIcon className={`navbar-icon-layer h-4 w-4 ${isDark ? "navbar-icon-hidden" : ""}`} />
            <MoonIcon className={`navbar-icon-layer navbar-icon-moon h-4 w-4 ${isDark ? "navbar-icon-visible" : ""}`} />
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="navbar-cta inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
          >
            <SendIcon className="h-3.5 w-3.5" />
            Let's Connect
          </button>
        </div>
      </div>

      <ConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
};