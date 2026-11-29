"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/contact/", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [sfxOn, setSfxOn] = useState(true);
  const [bgmOn, setBgmOn] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("sajal-theme");
    const initial = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const savedSfx = localStorage.getItem("sajal-sfx");
    setSfxOn(savedSfx !== "off");

    const savedBgm = localStorage.getItem("sajal-bgm");
    setBgmOn(savedBgm !== "off");

    const onBgmState = (e: Event) => {
      const detail = (e as CustomEvent<{ enabled?: boolean; playing?: boolean }>).detail;
      if (typeof detail?.playing === "boolean") {
        setBgmOn(detail.playing);
      } else if (typeof detail?.enabled === "boolean") {
        setBgmOn(detail.enabled);
      }
    };

    window.addEventListener("sajal-bgm-state", onBgmState);
    return () => window.removeEventListener("sajal-bgm-state", onBgmState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sajal-theme", next);
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    localStorage.setItem("sajal-sfx", next ? "on" : "off");
  };

  const toggleBgm = () => {
    window.dispatchEvent(new CustomEvent("sajal-bgm-toggle"));
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="topbar">
      <div className="haori-accent-bar" aria-hidden="true" />
      <div className="container topbar-inner">
        <Link href="/" className="brand" aria-label="Sajal Srivastava Home">
          <img
            src="/images/sp-logo.jpg"
            alt="SP Logo"
            width={40}
            height={40}
            className="brand-logo"
          />
          <span className="brand-copy">
            <strong>Sajal Srivastava</strong>
            <small>Class 7 · Cyber Code &amp; AI</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn"
            data-bgm-toggle="true"
            onClick={toggleBgm}
            aria-label={bgmOn ? "Pause background music" : "Play background music"}
            title={bgmOn ? "Background Music: ON" : "Background Music: OFF"}
          >
            {bgmOn ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            data-sfx-toggle="true"
            onClick={toggleSfx}
            aria-label={sfxOn ? "Mute katana slash sound" : "Enable katana slash sound"}
            title={sfxOn ? "Katana Sound: ON" : "Katana Sound: OFF"}
          >
            {sfxOn ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="theme-pill"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "day" : "night"} anime mode`}
            title={`Switch to ${theme === "dark" ? "Day" : "Night"} Anime Mode`}
          >
            {theme === "dark" ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Night</span>
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                <span>Day</span>
              </>
            )}
          </button>

          <a
            className="btn btn-primary btn-sm hide-mobile"
            href="https://github.com/onlyysajal/SAJAL"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="6" y1="18" x2="18" y2="6" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
