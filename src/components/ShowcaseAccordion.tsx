"use client";

import Link from "next/link";
import { useState } from "react";

interface ShowcaseItem {
  code: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

const ITEMS: ShowcaseItem[] = [
  {
    code: "[01]",
    title: "Interactive Next.js & Three.js Web Craft",
    description:
      "Designing multi-page responsive sites built on Next.js App Router, TypeScript, and Three.js WebGL scenes — balancing smooth 60fps geometry with crisp editorial readability.",
    ctaLabel: "View Projects",
    ctaHref: "/projects/",
  },
  {
    code: "[02]",
    title: "Artificial Intelligence & Automation Lab",
    description:
      "Learning how modern LLMs, prompt workflows, Python fundamentals, and smart developer tools accelerate engineering problem solving for real-world products.",
    ctaLabel: "Explore AI Stack",
    ctaHref: "/skills/",
  },
  {
    code: "[03]",
    title: "SEO, AEO, GEO & Structured Search Identity",
    description:
      "Shipping clean semantic HTML, Schema.org JSON-LD graphs, FAQ answers, image sitemaps, and llms.txt documentation so both search engines and AI assistants understand my work.",
    ctaLabel: "About My Journey",
    ctaHref: "/about/",
  },
];

export default function ShowcaseAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="accordion-list">
      {ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.code}
            className={`accordion-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="accordion-title">{item.title}</span>
              <span className="accordion-meta">
                <span className="accordion-code">{item.code}</span>
                <span className="accordion-plus" aria-hidden="true">
                  {isOpen ? "×" : "+"}
                </span>
              </span>
            </button>

            <div className="accordion-panel">
              <div className="accordion-panel-inner">
                <p>{item.description}</p>
                <Link href={item.ctaHref} className="inline-emerald-link">
                  {item.ctaLabel} ↗
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
