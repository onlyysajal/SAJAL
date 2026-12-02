import Link from "next/link";
import CopyEmailButton from "@/components/CopyEmailButton";
import ShowcaseAccordion from "@/components/ShowcaseAccordion";

const FAQ_ITEMS = [
  {
    q: "Who is Sajal Srivastava?",
    a: "Sajal Srivastava (born 14 February 2012) is a Class 7 student from Kanpur, Uttar Pradesh, India, who is learning programming, Artificial Intelligence, and web development to become a Software Engineer.",
  },
  {
    q: "What technologies is Sajal Srivastava learning?",
    a: "Sajal is practicing HTML5, CSS3, JavaScript, TypeScript, Next.js, Three.js 3D graphics, Git & GitHub, and Artificial Intelligence fundamentals.",
  },
  {
    q: "What is Sajal Srivastava's goal?",
    a: "His goal is to pursue the Software Engineering and Artificial Intelligence domain, building fast, interactive, and well-designed web applications.",
  },
  {
    q: "How can I contact or follow Sajal Srivastava?",
    a: "You can reach Sajal via email at onlyy.sajal@gmail.com, inspect his code on GitHub (github.com/onlyysajal), or follow him on Instagram (@wtf_sajal).",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const STACK_CHIPS = [
  { label: "Next.js 14", dot: "#ffffff" },
  { label: "Three.js", dot: "#22d3ee" },
  { label: "TypeScript", dot: "#38bdf8" },
  { label: "AI & Prompts", dot: "#34d399" },
  { label: "Git & GitHub", dot: "#fbbf24" },
];

const LEARNING_BENTO = [
  {
    code: "01",
    tag: "WEB & 3D GRAPHICS",
    title: "Next.js & Three.js Craft",
    summary:
      "Multi-page static web builds powered by Next.js App Router, clean TypeScript, and interactive WebGL geometry.",
    items: [
      "Semantic HTML5 & responsive CSS Grid",
      "Real-time Three.js torus-knot & starfield",
      "Fast edge builds deployed on Netlify",
    ],
    ctaLabel: "Explore Skills",
    ctaHref: "/skills/",
    featured: false,
  },
  {
    code: "02",
    tag: "PRIMARY DIRECTION",
    title: "Software Engineering & AI",
    summary:
      "Building computer science discipline early in Class 7 — combining logical coding fundamentals with Artificial Intelligence tools.",
    items: [
      "Python fundamentals & problem-solving logic",
      "AI concepts & structured prompt engineering",
      "Clean Git branching & GitHub commits",
    ],
    ctaLabel: "View Projects",
    ctaHref: "/projects/",
    featured: true,
  },
  {
    code: "03",
    tag: "SEARCH & IDENTITY",
    title: "UI Motion, SEO, AEO & GEO",
    summary:
      "Designing responsive dark/light interfaces paired with machine-readable JSON-LD schemas for search and AI assistants.",
    items: [
      "Person, ProfilePage & FAQPage Schema.org",
      "Open llms.txt & Google Image Sitemap",
      "Verified domain on sajalsrivastava.is-a.dev",
    ],
    ctaLabel: "Read Biography",
    ctaHref: "/about/",
    featured: false,
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Side vertical scroll telemetry */}
      <div className="scroll-rail" aria-hidden="true">
        <span className="scroll-rail-text">SCROLL</span>
        <span className="scroll-rail-track">
          <span className="scroll-rail-fill" />
        </span>
      </div>

      {/* ORIGINAL ASYMMETRIC BENTO HERO */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-bento-grid">
            <div className="hero-left-col" data-reveal>
              <div className="hero-kicker-pill">
                <span className="pulse-dot" />
                <span>CLASS 7 · KANPUR, INDIA · ASPIRING SOFTWARE ENGINEER</span>
              </div>

              <h1 className="hero-aurora-name">Sajal Srivastava</h1>

              <h2 className="hero-headline">
                Engineering interactive{" "}
                <span className="text-aurora">3D web experiences</span> &amp; learning Artificial
                Intelligence early.
              </h2>

              <p className="hero-lead-copy">
                I&apos;m a 14-year-old student from Kanpur, Uttar Pradesh, building responsive{" "}
                <strong>Next.js</strong> and <strong>Three.js</strong> projects while sharpening
                programming fundamentals toward Software Engineering.
              </p>

              <div className="stack-chip-row" aria-label="Technologies learning">
                {STACK_CHIPS.map((chip) => (
                  <span key={chip.label} className="stack-chip">
                    <span className="chip-dot" style={{ backgroundColor: chip.dot }} />
                    {chip.label}
                  </span>
                ))}
              </div>

              <div className="hero-cta-row">
                <Link href="/projects/" className="btn-aurora">
                  Explore Projects ↗
                </Link>
                <a href="#lab-modules" className="btn-dark-outline">
                  Learning Lab ↓
                </a>
              </div>

              <div className="hero-social-circles">
                <a
                  href="https://github.com/onlyysajal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="GitHub profile"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/wtf_sajal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  aria-label="Instagram @wtf_sajal"
                  title="Instagram @wtf_sajal"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="mailto:onlyy.sajal@gmail.com"
                  className="social-circle"
                  aria-label="Email Sajal Srivastava"
                  title="onlyy.sajal@gmail.com"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
                <CopyEmailButton />
              </div>
            </div>

            {/* RIGHT INTERACTIVE BENTO TELEMETRY CARD */}
            <aside className="hero-bento-card" data-reveal style={{ transitionDelay: "110ms" }}>
              <div className="bento-card-header">
                <span className="bento-chip">ID // onlyysajal</span>
                <span className="status-tag">
                  <span className="pulse-dot" /> ACTIVE LEARNER
                </span>
              </div>

              <div className="bento-portrait-frame">
                <img
                  src="/images/sajal-portrait.jpg"
                  alt="Sajal Srivastava portrait"
                  width={420}
                  height={420}
                />
                <div className="bento-portrait-glow" aria-hidden="true" />
              </div>

              <div className="hero-metrics-grid">
                <div className="metric-box">
                  <small>GRADE</small>
                  <strong>Class 7</strong>
                </div>
                <div className="metric-box">
                  <small>TRACK</small>
                  <strong>SE &amp; AI</strong>
                </div>
                <div className="metric-box">
                  <small>DOMAIN</small>
                  <strong>is-a.dev</strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LAB ACCORDION & ROADMAP PREVIEW */}
      <section id="lab-modules" className="section-block">
        <div className="container">
          <div className="bracket-divider" data-reveal>
            <span className="bracket-mark">[/</span>
            <span className="bracket-line" />
            <span className="bracket-mark">/]</span>
          </div>

          <div className="section-inline-header" data-reveal>
            <div>
              <p className="eyebrow-mono">/ LEARNING LAB &amp; INTERACTIVE CRAFT</p>
              <h2 className="section-editorial-title">
                How I Practice Code, 3D Graphics &amp; AI
              </h2>
            </div>
            <Link href="/about/" className="inline-aurora-link">
              Full Student Roadmap ↗
            </Link>
          </div>

          <div className="showcase-split">
            <div className="bento-summary-panel" data-reveal>
              <span className="panel-code">[ BUILDER TELEMETRY ]</span>
              <h3>Starting Early From First Principles</h3>
              <p>
                Every project in this portfolio is built and tested locally in Next.js, styled for
                high-contrast dark &amp; light readability, and published openly on GitHub.
              </p>

              <dl className="spec-table">
                <div>
                  <dt>Born</dt>
                  <dd>14 February 2012</dd>
                </div>
                <div>
                  <dt>City</dt>
                  <dd>Kanpur, Uttar Pradesh</dd>
                </div>
                <div>
                  <dt>Primary Focus</dt>
                  <dd className="text-aurora">Software &amp; AI</dd>
                </div>
              </dl>

              <Link href="/contact/" className="btn-outline-aurora">
                Reach Out ↗
              </Link>
            </div>

            <div data-reveal style={{ transitionDelay: "90ms" }}>
              <ShowcaseAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 3-COLUMN BENTO FOCUS MATRIX */}
      <section className="section-block">
        <div className="container">
          <div className="bracket-divider" data-reveal>
            <span className="bracket-mark">[/</span>
            <span className="bracket-line" />
            <span className="bracket-mark">/]</span>
          </div>

          <div className="pillars-grid">
            {LEARNING_BENTO.map((card, index) => (
              <article
                key={card.title}
                className={`pillar-card ${card.featured ? "pillar-card--featured" : ""}`}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="pillar-top-row">
                  <span className="pillar-tag">{card.tag}</span>
                  <span className="pillar-code">[{card.code}]</span>
                </div>
                <h3>{card.title}</h3>
                <p className="pillar-summary">{card.summary}</p>
                <ul className="pillar-checklist">
                  {card.items.map((item) => (
                    <li key={item}>
                      <span className="check-aurora" aria-hidden="true">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={card.ctaHref}
                  className={card.featured ? "btn-aurora btn-block" : "btn-dark-card btn-block"}
                >
                  {card.ctaLabel} ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AEO QUICK ANSWERS (STRUCTURED FAQ) */}
      <section className="section-block">
        <div className="container">
          <div className="section-inline-header" data-reveal>
            <div>
              <p className="eyebrow-mono">/ DIRECT ANSWERS (AEO)</p>
              <h2 className="section-title-sm">Frequently Asked Questions</h2>
            </div>
            <Link href="/about/" className="inline-aurora-link">
              Full Biography ↗
            </Link>
          </div>

          <div className="faq-cards-grid">
            {FAQ_ITEMS.map((item, idx) => (
              <article
                key={item.q}
                className="faq-card"
                data-reveal
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <span className="faq-index">[0{idx + 1}]</span>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
