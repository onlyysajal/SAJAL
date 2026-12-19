"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

interface NextRouteInfo {
  step: string;
  label: string;
  subtitle: string;
  href: string;
}

const NEXT_ROUTE_MAP: Record<string, NextRouteInfo> = {
  "/": {
    step: "01 / 05",
    label: "ABOUT",
    subtitle: "Student story, Kanpur roots & engineering roadmap",
    href: "/about/",
  },
  "/about": {
    step: "02 / 05",
    label: "SKILLS",
    subtitle: "Next.js, Three.js, Artificial Intelligence & UI craft",
    href: "/skills/",
  },
  "/skills": {
    step: "03 / 05",
    label: "PROJECTS",
    subtitle: "Interactive 3D builds & public GitHub repositories",
    href: "/projects/",
  },
  "/projects": {
    step: "04 / 05",
    label: "CONTACT",
    subtitle: "Direct email, GitHub & collaboration channels",
    href: "/contact/",
  },
  "/contact": {
    step: "05 / 05",
    label: "HOME",
    subtitle: "Return to the 3D Doors & editorial overview",
    href: "/",
  },
};

export default function Footer() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const nextRoute = NEXT_ROUTE_MAP[cleanPath] || NEXT_ROUTE_MAP["/"];

  const [portalProgress, setPortalProgress] = useState(0);
  const [atBottom, setAtBottom] = useState(false);

  const navLockedRef = useRef(false);
  const armedRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const touchYRef = useRef<number | null>(null);

  const triggerNextNavigation = useCallback(() => {
    if (navLockedRef.current) return;
    navLockedRef.current = true;
    setPortalProgress(100);

    window.dispatchEvent(
      new CustomEvent("sajal-route-loading", { detail: { label: nextRoute.label } })
    );

    window.setTimeout(() => {
      router.push(nextRoute.href);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 240);
  }, [nextRoute.href, nextRoute.label, router]);

  useEffect(() => {
    navLockedRef.current = false;
    armedRef.current = false;
    setPortalProgress(0);
    setAtBottom(false);

    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    const armTimer = window.setTimeout(() => {
      armedRef.current = true;
    }, 650);

    return () => window.clearTimeout(armTimer);
  }, [pathname]);

  useEffect(() => {
    const clearAutoFill = () => {
      if (holdTimerRef.current) {
        window.clearInterval(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };

    const startAutoFillIfBottom = () => {
      if (holdTimerRef.current || navLockedRef.current || !armedRef.current) return;
      holdTimerRef.current = window.setInterval(() => {
        setPortalProgress((prev) => {
          const next = Math.min(100, prev + 3.2);
          if (next >= 100) {
            clearAutoFill();
            triggerNextNavigation();
          }
          return next;
        });
      }, 40);
    };

    const onScroll = () => {
      if (!armedRef.current || navLockedRef.current) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const totalHeight = document.documentElement.scrollHeight;
      const remaining = totalHeight - scrollBottom;

      if (remaining <= 10) {
        setAtBottom(true);
        setPortalProgress((prev) => Math.max(prev, 28));
        startAutoFillIfBottom();
      } else if (remaining < 240) {
        setAtBottom(false);
        clearAutoFill();
        const proximity = Math.round(((240 - remaining) / 230) * 26);
        setPortalProgress(proximity);
      } else {
        setAtBottom(false);
        clearAutoFill();
        setPortalProgress(0);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!armedRef.current || navLockedRef.current) return;
      const remaining =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);

      if (remaining <= 12 && e.deltaY > 0) {
        setAtBottom(true);
        setPortalProgress((prev) => {
          const boosted = Math.min(100, prev + Math.max(8, Math.min(22, e.deltaY * 0.14)));
          if (boosted >= 100) {
            clearAutoFill();
            triggerNextNavigation();
          }
          return boosted;
        });
      } else if (e.deltaY < -8) {
        clearAutoFill();
        setAtBottom(false);
        setPortalProgress(0);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchYRef.current === null || !armedRef.current || navLockedRef.current) return;
      const currentY = e.touches[0]?.clientY ?? touchYRef.current;
      const dy = touchYRef.current - currentY;
      touchYRef.current = currentY;
      const remaining =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);

      if (remaining <= 16 && dy > 4) {
        setAtBottom(true);
        setPortalProgress((prev) => {
          const boosted = Math.min(100, prev + Math.min(20, dy * 0.6));
          if (boosted >= 100) {
            clearAutoFill();
            triggerNextNavigation();
          }
          return boosted;
        });
      } else if (dy < -8) {
        clearAutoFill();
        setAtBottom(false);
        setPortalProgress(0);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      clearAutoFill();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [triggerNextNavigation]);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (portalProgress / 100) * circumference;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta-band" data-reveal>
          <span className="footer-availability">
            <span className="pulse-dot" /> OPEN TO CODING &amp; COLLABORATIONS
          </span>
          <h2 className="footer-cta-heading">
            Have an idea? <span>Let&apos;s build &amp; learn together.</span>
          </h2>
          <p className="footer-cta-copy">
            I&apos;m a Class 7 student from Kanpur exploring web development, Three.js 3D graphics,
            and Artificial Intelligence — tell me what you&apos;re building or reach out anytime.
          </p>
          <div className="footer-cta-actions">
            <Link href="/contact/" className="btn-paper-pill">
              Get in touch ↗
            </Link>
            <Link href="/projects/" className="footer-inline-link">
              See my work
            </Link>
          </div>
        </div>

        {/* AUTO-SCROLL NEXT PAGE PORTAL */}
        <div
          className={`scroll-portal-card ${atBottom ? "is-charging" : ""}`}
          onClick={triggerNextNavigation}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerNextNavigation();
            }
          }}
          aria-label={`Scroll down or click to open ${nextRoute.label} page`}
        >
          <div className="scroll-portal-head">
            <div className="scroll-portal-info">
              <span className="scroll-portal-badge">
                <span className="pulse-dot" />
                {nextRoute.step} ·{" "}
                {atBottom
                  ? `OPENING ${nextRoute.label} (${Math.round(portalProgress)}%)`
                  : "SCROLL DOWN TO AUTO-ADVANCE"}
              </span>
              <h3 className="scroll-portal-title">
                Next Page: <span className="text-amber-ink">{nextRoute.label}</span>
              </h3>
              <p className="scroll-portal-sub">{nextRoute.subtitle}</p>
            </div>

            <div className="scroll-portal-dial" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle className="dial-track" cx="24" cy="24" r={radius} />
                <circle
                  className="dial-progress"
                  cx="24"
                  cy="24"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <span className="dial-arrow">→</span>
            </div>
          </div>

          <div className="scroll-portal-bar">
            <div
              className="scroll-portal-fill"
              style={{ width: `${portalProgress}%` }}
            />
          </div>
        </div>

        {/* CLEAN 3-COLUMN DIRECTORY */}
        <div className="footer-columns">
          <div className="footer-col">
            <span className="footer-col-title">EXPLORE</span>
            <Link href="/">HOME</Link>
            <Link href="/about/">MY STORY</Link>
            <Link href="/skills/">SKILLS</Link>
            <Link href="/projects/">PROJECTS</Link>
            <Link href="/contact/">CONTACT</Link>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">PORTFOLIO</span>
            <a href="https://github.com/onlyysajal/SAJAL" target="_blank" rel="noopener noreferrer">
              SOURCE REPO
            </a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer">
              LLMS.TXT
            </a>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
              SITEMAP.XML
            </a>
          </div>

          <div className="footer-col footer-col--right">
            <span className="footer-col-title">CONNECT</span>
            <a href="https://github.com/onlyysajal" target="_blank" rel="noopener noreferrer">
              GITHUB
            </a>
            <a href="https://instagram.com/wtf_sajal" target="_blank" rel="noopener noreferrer">
              INSTAGRAM
            </a>
            <a href="mailto:onlyy.sajal@gmail.com">onlyy.sajal@gmail.com</a>
          </div>
        </div>

        <div className="footer-email-row">
          <span className="footer-copy-note">
            Sajal Srivastava · Class 7 · Aspiring Software Engineer · Kanpur, Uttar Pradesh, India
          </span>
          <span className="footer-copy-note">sajalsrivastava.is-a.dev</span>
        </div>
      </div>
    </footer>
  );
}
