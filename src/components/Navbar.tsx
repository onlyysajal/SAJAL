"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { code: "01", href: "/", label: "Home", tag: "Overview & 3D Lab" },
  { code: "02", href: "/about/", label: "About", tag: "Story & Roadmap" },
  { code: "03", href: "/skills/", label: "Skills", tag: "AI, 3D & Code Stack" },
  { code: "04", href: "/projects/", label: "Projects", tag: "Builds & Source" },
  { code: "05", href: "/contact/", label: "Contact", tag: "Direct Channels" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("sajal-theme");
    const initial = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sajal-theme", next);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-cluster">
            <Link href="/" className="brand" aria-label="Sajal Srivastava Home">
              <img
                src="/images/sp-logo.png"
                alt="SP Logo"
                width={32}
                height={32}
                className="brand-logo"
              />
              <span className="brand-name">Sajal Srivastava</span>
            </Link>
            <span className="brand-pill">AI &amp; WEB LAB</span>
          </div>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="circle-action-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Dark Mode" : "Light Mode"}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2v6" />
                  <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className={`menu-pill-btn ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle full navigation menu"
              aria-expanded={menuOpen}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="menu-chevrons" aria-hidden="true">
                {menuOpen ? "×" : "››"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`menu-overlay ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="container menu-overlay-inner">
          <div className="menu-overlay-label">[/ NAVIGATION // SAJAL SRIVASTAVA /]</div>
          <nav className="overlay-links" aria-label="Fullscreen navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`overlay-link-row ${isActive(item.href) ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="overlay-code">[{item.code}]</span>
                <span className="overlay-title">{item.label}</span>
                <span className="overlay-tag">{item.tag}</span>
                <span className="overlay-arrow">↗</span>
              </Link>
            ))}
          </nav>

          <div className="menu-overlay-foot">
            <span>Kanpur, Uttar Pradesh, India · Class 7</span>
            <div className="overlay-socials">
              <a href="https://github.com/onlyysajal/SAJAL" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="https://instagram.com/wtf_sajal" target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
              <a href="mailto:onlyy.sajal@gmail.com">onlyy.sajal@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
