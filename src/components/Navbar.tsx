"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { code: "01", href: "/", label: "Home", tag: "Overview & Hero" },
  { code: "02", href: "/projects/", label: "Projects", tag: "Web Dev & 3D Lab" },
  { code: "03", href: "/skills/", label: "Skills", tag: "AI, Three.js & Code" },
  { code: "04", href: "/about/", label: "My Story", tag: "Kanpur · Class 7" },
  { code: "05", href: "/contact/", label: "Contact", tag: "Get In Touch" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [istTime, setIstTime] = useState("IST");

  useEffect(() => {
    const saved = localStorage.getItem("sajal-editorial-theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent<{ theme?: "light" | "dark" }>).detail?.theme;
      if (next === "light" || next === "dark") {
        setTheme(next);
      }
    };
    window.addEventListener("sajal-theme-change", onThemeChange);
    return () => window.removeEventListener("sajal-theme-change", onThemeChange);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("Kanpur, IN");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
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
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sajal-editorial-theme", next);
    window.dispatchEvent(new CustomEvent("sajal-theme-change", { detail: { theme: next } }));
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
                width={30}
                height={30}
                className="brand-logo"
              />
              <span className="brand-name">Sajal Srivastava</span>
            </Link>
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
            <div className="live-location-readout" title="Kanpur, Uttar Pradesh, India">
              <small>Location</small>
              <span>Kanpur · {istTime}</span>
            </div>

            <button
              type="button"
              className="circle-action-btn"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
            <span>Class 7 Student · Kanpur, Uttar Pradesh, India</span>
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
