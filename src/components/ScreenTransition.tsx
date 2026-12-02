"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const PAGE_LABELS: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT",
  "/skills": "SKILLS",
  "/projects": "PROJECTS",
  "/contact": "CONTACT",
};

function getRouteLabel(path: string): string {
  const clean = path === "/" ? "/" : path.replace(/\/$/, "");
  return PAGE_LABELS[clean] || "PAGE";
}

function getTelemetryStage(pct: number): string {
  if (pct < 28) return "BOOTING CORE [ 01 ]";
  if (pct < 62) return "INIT 3D FIELD [ 02 ]";
  if (pct < 92) return "SYNCING ROUTES [ 03 ]";
  return "SYSTEM READY [ 04 ]";
}

export default function ScreenTransition() {
  const pathname = usePathname() || "/";
  const prevPathRef = useRef<string | null>(null);

  const [bootVisible, setBootVisible] = useState(true);
  const [bootFading, setBootFading] = useState(false);
  const [progress, setProgress] = useState(1);

  const [routeLabel, setRouteLabel] = useState<string | null>(null);

  // Smooth 01 -> 100 boot loader animation before revealing the portfolio
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setBootVisible(false);
      return;
    }

    setProgress(1);
    let frame = 0;
    const start = performance.now();
    const duration = 1850;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth sine-in-out progression so 01..100 visibly counts every phase cleanly
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nextValue = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(nextValue);

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setBootFading(true);
          window.setTimeout(() => setBootVisible(false), 420);
        }, 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Listen for explicit route-loading triggers (used by scroll-to-next portal)
  useEffect(() => {
    let hideTimer: number | undefined;
    const onManualTrigger = (e: Event) => {
      const label = (e as CustomEvent<{ label?: string }>).detail?.label || "NEXT";
      setRouteLabel(label);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setRouteLabel(null), 650);
    };

    window.addEventListener("sajal-route-loading", onManualTrigger);
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener("sajal-route-loading", onManualTrigger);
    };
  }, []);

  // Route transition overlay ("LOADING ABOUT..") whenever route changes
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;

    prevPathRef.current = pathname;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    setRouteLabel(getRouteLabel(pathname));
    const timer = window.setTimeout(() => setRouteLabel(null), 480);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Global scroll-reveal IntersectionObserver
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!elements.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Vertical scroll progress bar readout
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      document.documentElement.style.setProperty("--scroll-progress", pct.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const dismissBoot = () => {
    setBootFading(true);
    window.setTimeout(() => setBootVisible(false), 260);
  };

  return (
    <>
      {bootVisible && (
        <div
          className={`preloader-screen ${bootFading ? "is-leaving" : ""}`}
          onClick={dismissBoot}
          role="status"
          aria-label={`Loading portfolio ${progress} percent`}
        >
          <div className="preloader-center-stack">
            <span className="preloader-brand-tag">SAJAL SRIVASTAVA // 3D LAB</span>
            <div className="preloader-track">
              <div
                className="preloader-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="preloader-hint">INITIALIZING INTERACTIVE EXPERIENCE</span>
          </div>

          <div className="preloader-telemetry">
            <div className="telemetry-tag">
              <span className="pulse-dot" />
              <span>{getTelemetryStage(progress)}</span>
            </div>
            <div className="telemetry-counter">
              {String(progress).padStart(2, "0")}
              <span className="telemetry-percent">%</span>
            </div>
          </div>

          <button
            type="button"
            className="preloader-skip"
            onClick={(e) => {
              e.stopPropagation();
              dismissBoot();
            }}
          >
            Skip →
          </button>
        </div>
      )}

      {routeLabel && (
        <div className="route-loader" aria-live="polite">
          <div className="route-loader-card">
            <span className="pulse-dot pulse-dot--lg" />
            <div className="route-loader-text">
              <span>LOADING</span>{" "}
              <span className="route-loader-accent">{routeLabel}</span>
              <span className="route-loader-dots">
                <span>.</span>
                <span>.</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
