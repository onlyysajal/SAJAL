import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects and learning experiments by Sajal Srivastava — Next.js & Three.js portfolio, GitHub repo, and upcoming AI coding lab.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">03 / Projects &amp; Lab</p>
          <h1 className="page-title">
            My Builds &amp; <span className="gradient-text">Learning Lab</span>
          </h1>
          <p className="lead-copy">
            Every project I publish helps me get one step closer to becoming a skilled
            Software Engineer.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container grid-2">
          <article className="glass-card card-interactive card-pad">
            <span className="tag tag-green">Live · v2.0</span>
            <h2 style={{ marginTop: "0.85rem" }}>3D Next.js &amp; Three.js Portfolio</h2>
            <p className="muted-text">
              This multipage portfolio website built with Next.js App Router, interactive
              Three.js 3D WebGL geometry, custom mouse cursor motion animations, and
              multi-device responsive layouts.
            </p>
            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Three.js</span>
              <span className="tag">TypeScript</span>
              <span className="tag">Cursor Motion</span>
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
              inspired layout, deployed live on Netlify, and verified with Google Search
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
              My personal GitHub repository where I practice real Git commits, branching,
              and maintaining my live portfolio codebase.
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
