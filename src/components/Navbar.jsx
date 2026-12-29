import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile.js";
import ThemeToggle from "./ThemeToggle.jsx";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header fixed top-0 inset-x-0 z-50 border-b border-border backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-5xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="text-base font-bold tracking-tight text-fg whitespace-nowrap"
        >
          {profile.name}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-fg transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-accent-on text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-fg"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="lg:hidden border-t border-border bg-bg px-4 py-4"
        >
          <div className="flex flex-col gap-1 max-w-5xl mx-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-muted hover:text-fg hover:bg-bg-alt transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-3 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-on text-sm font-semibold text-center transition-colors sm:hidden"
            >
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
