import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software engineering and AI learning projects by Sajal Srivastava — Three.js & Next.js 3D portfolio, GitHub repository (onlyysajal/SAJAL), and upcoming AI experiments.",
  alternates: {
    canonical: "https://sajalsrivastava.is-a.dev/projects/",
  },
};

const PROJECTS = [
  {
    code: "01",
    tag: "LIVE · NEXT.JS + THREE.JS",
    title: "3D Telemetry Developer Portfolio",
    description:
      "Multi-page static Next.js 14 portfolio powered by a real-time Three.js emerald geodesic lattice & particle field, kinetic boot preloader, route transition overlays, and full SEO/AEO/GEO metadata.",
    tags: ["Next.js 14", "Three.js", "TypeScript", "SEO / AEO / GEO"],
    ctaLabel: "Inspect Source on GitHub ↗",
    ctaHref: "https://github.com/onlyysajal/SAJAL",
    external: true,
    featured: true,
  },
  {
    code: "02",
    tag: "FOUNDATION · V1.0",
    title: "Google-Style Search Profile Site",
    description:
      "My first personal static website built with pure HTML, CSS, and vanilla JavaScript — shipped on Netlify and verified directly in Google Search Console.",
    tags: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    ctaLabel: "Read Story ↗",
    ctaHref: "/about/",
    external: false,
  },
  {
    code: "03",
    tag: "OPEN SOURCE · GIT",
    title: "Public Code Repository (onlyysajal/SAJAL)",
    description:
      "Maintained on GitHub to build disciplined commits, structured SEO documentation (`llms.txt`, `sitemap.xml`), and clean automated builds.",
    tags: ["Git", "GitHub", "CI/CD", "is-a.dev DNS"],
    ctaLabel: "Open GitHub Repo ↗",
    ctaHref: "https://github.com/onlyysajal/SAJAL",
    external: true,
  },
  {
    code: "04",
    tag: "IN PROGRESS · AI LAB",
    title: "Student AI Utilities & Python Experiments",
    description:
      "Upcoming small interactive utilities combining modern frontend UI with Artificial Intelligence workflows, study helpers, and clean automation.",
    tags: ["AI Concepts", "Python", "UI Craft"],
    ctaLabel: "View Learning Roadmap ↗",
    ctaHref: "/skills/",
    external: false,
  },
];

export default function ProjectsPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero" data-reveal>
          <p className="eyebrow-mono">[/ PROJECTS // PORTFOLIO &amp; BUILDS /]</p>
          <h1 className="page-display-title">Shipping Authentic Builds Early.</h1>
          <p className="page-lead">
            No inflated agency numbers — just real student builds, source repositories, and ongoing
            experiments in Three.js, Next.js, and Artificial Intelligence.
          </p>
        </div>

        <div className="skills-grid-two">
          {PROJECTS.map((project, i) => (
            <article
              key={project.code}
              className={`pillar-card ${project.featured ? "pillar-card--featured" : ""}`}
              data-reveal
              style={{ transitionDelay: `${i * 75}ms` }}
            >
              {project.featured && <span className="floating-top-badge">FEATURED BUILD</span>}
              <span className="pillar-tag">
                [{project.code}] {project.tag}
              </span>
              <h2>{project.title}</h2>
              <p className="pillar-summary">{project.description}</p>

              <div className="stack-chip-row">
                {project.tags.map((t) => (
                  <span key={t} className="stack-chip">
                    {t}
                  </span>
                ))}
              </div>

              {project.external ? (
                <a
                  href={project.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.featured ? "btn-aurora btn-block" : "btn-dark-card btn-block"}
                >
                  {project.ctaLabel}
                </a>
              ) : (
                <Link href={project.ctaHref} className="btn-dark-card btn-block">
                  {project.ctaLabel}
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
