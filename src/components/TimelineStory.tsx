"use client";

import { useEffect, useRef, useState } from "react";

interface Milestone {
  yearNum: number;
  range: string;
  title: string;
  org: string;
  description: string;
  bullets: string[];
}

const MILESTONES: Milestone[] = [
  {
    yearNum: 2026,
    range: "MAY 2026 — PRESENT",
    title: "3D Portfolio & Custom Domain",
    org: "sajalsrivastava.is-a.dev · Vercel",
    description:
      "Built an interactive Next.js 14 developer portfolio featuring Three.js animations, 3D door navigation, and Google Search Console SEO/AEO/GEO.",
    bullets: [
      "Three.js dotted-line galloping horse & smooth parallax",
      "Schema.org Person, ProfilePage, FAQPage & llms.txt setup",
      "Maintained openly at github.com/onlyysajal/SAJAL",
    ],
  },
  {
    yearNum: 2025,
    range: "JAN 2025 — DEC 2025",
    title: "First Static Web Projects",
    org: "Personal Web Lab · Kanpur",
    description:
      "Created and launched my first Google-style personal profile site using pure HTML5, CSS3, and JavaScript, then transitioned into React & TypeScript.",
    bullets: [
      "Practiced responsive layouts, CSS Grid & theme switching",
      "Learned Git commits, GitHub workflows & cloud deploys",
    ],
  },
  {
    yearNum: 2024,
    range: "JAN 2024 — DEC 2024",
    title: "Spark For Software & AI",
    org: "Self-Taught Explorer · Class 6–7",
    description:
      "Started diving into how websites, Python fundamentals, and Artificial Intelligence tools work behind the scenes.",
    bullets: [
      "Explored VS Code, terminal workflows & logical problem solving",
      "Set a focused goal to pursue Software Engineering",
    ],
  },
  {
    yearNum: 2012,
    range: "14 FEB 2012 — ONWARD",
    title: "Born in Kanpur, Uttar Pradesh",
    org: "Class 7 Student · Age 14",
    description:
      "Balancing school studies in Kanpur with daily curiosity for programming, motion design, and clean technology.",
    bullets: [
      "14-year-old student building step by step",
      "Focused on simplicity, speed & original craft",
    ],
  },
];

export default function TimelineStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayYear, setDisplayYear] = useState(2026);
  const displayYearRef = useRef(2026);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth rolling numeric year animation when active milestone changes
  useEffect(() => {
    const target = MILESTONES[activeIndex].yearNum;
    const startVal = displayYearRef.current;
    if (startVal === target) return;

    const startTime = performance.now();
    const duration = 360;
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (target - startVal) * eased);
      displayYearRef.current = val;
      setDisplayYear(val);
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [activeIndex]);

  const current = MILESTONES[activeIndex];
  const progressPct = ((activeIndex + 1) / MILESTONES.length) * 100;

  return (
    <section className="timeline-section">
      <div className="container">
        <div className="timeline-grid">
          <div className="timeline-sticky-col">
            <span className="timeline-eyebrow">/ My story</span>
            <h2 className="timeline-heading">Let&apos;s go back in time.</h2>
            <div className="timeline-year">{displayYear}</div>
            <span className="timeline-range">{current.range}</span>
            <div className="timeline-scrubber">
              <span className="timeline-step-count">
                0{activeIndex + 1} / 0{MILESTONES.length}
              </span>
              <div className="timeline-track">
                <div className="timeline-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>

          <div className="timeline-cards-col">
            {MILESTONES.map((item, idx) => (
              <article
                key={item.yearNum}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`timeline-entry ${idx === activeIndex ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <span className="timeline-entry-code">
                  <span className="timeline-entry-dot" /> {item.range}
                </span>
                <h3>{item.title}</h3>
                <p className="timeline-entry-org">{item.org}</p>
                <p className="timeline-entry-desc">{item.description}</p>
                <ul className="timeline-entry-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
