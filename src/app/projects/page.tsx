import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software engineering and AI learning projects by Sajal Srivastava — Three.js & Next.js 3D portfolio, GitHub repository (onlyysajal/SAJAL), and upcoming AI experiments.",
  alternates: {
    canonical: "https://sajalsrivastava.netlify.app/projects/",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Form 03 // Projects &amp; Lab</p>
          <h1 className="page-title">
            My Builds &amp; <span className="gradient-text">Learning Lab</span>
          </h1>
          <p className="lead-copy">
            Every project I ship helps me sharpen my craft on the road to Software Engineering.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container grid-2">
          <article className="glass-card card-interactive card-pad">
            <span className="tag tag-green">Live · v3.0 Anime Cyber</span>
            <h2 style={{ marginTop: "0.85rem" }}>3D Demon Slayer Theme Portfolio</h2>
            <p className="muted-text">
              Multipage Next.js &amp; Three.js portfolio featuring 3D falling sakura petals,
              Day &amp; Night anime skies, katana-slash click animations, and custom
              cursor motion across all devices.
            </p>
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Three.js</span>
              <span className="tag tag-crimson">Anime Cyber FX</span>
              <span className="tag">Responsive</span>
            </div>
            <div className="hero-actions" style={{ marginTop: "1.25rem" }}>
              <a
                className="btn btn-primary btn-sm"
                href="https://github.com/onlyysajal/SAJAL"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Source on GitHub
              </a>
            </div>
          </article>

          <article className="glass-card card-interactive card-pad">
            <span className="tag">Completed · v1.0</span>
            <h2 style={{ marginTop: "0.85rem" }}>Google-Style Personal Website</h2>
            <p className="muted-text">
              My first launched personal website designed with a clean Google Material
              inspired layout, deployed on Netlify, and verified with Google Search
              Console &amp; JSON-LD structured data.
            </p>
            <div className="tag-row">
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">SEO &amp; Sitemap</span>
              <span className="tag">Netlify</span>
            </div>
          </article>

          <article className="glass-card card-interactive card-pad">
            <span className="tag">Open Source</span>
            <h2 style={{ marginTop: "0.85rem" }}>onlyysajal/SAJAL Repository</h2>
            <p className="muted-text">
              My personal GitHub repository where I practice real Git commits, version
              history, and maintaining my live portfolio codebase.
            </p>
            <div className="hero-actions" style={{ marginTop: "1.25rem" }}>
              <a
                className="btn btn-tonal btn-sm"
                href="https://github.com/onlyysajal/SAJAL"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Repository &rarr;
              </a>
            </div>
          </article>

          <article className="glass-card card-interactive card-pad">
            <span className="tag tag-amber">Learning Lab · Upcoming</span>
            <h2 style={{ marginTop: "0.85rem" }}>AI &amp; Interactive JS Experiments</h2>
            <p className="muted-text">
              Next up in my Class 7 coding practice: mini JavaScript logic games,
              interactive Three.js scenes, and beginner AI study/prompt tools.
            </p>
            <div className="hero-actions" style={{ marginTop: "1.25rem" }}>
              <Link href="/contact/" className="btn btn-outline btn-sm">
                Suggest a Project Idea
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
