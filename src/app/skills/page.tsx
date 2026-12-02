import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Skills & Learning",
  description:
    "Technologies and skills Sajal Srivastava is learning in Class 7 — Next.js, Three.js, TypeScript, Artificial Intelligence, Git, and modern Web UI engineering.",
  alternates: {
    canonical: "https://sajalsrivastava.is-a.dev/skills/",
  },
};

const SKILL_GROUPS = [
  {
    code: "01",
    badge: "ACTIVELY LEARNING",
    title: "Web Development & 3D Graphics",
    description: "Building interactive web pages and responsive layouts with real WebGL depth.",
    skills: [
      "Next.js (App Router)",
      "React & TypeScript",
      "Three.js 3D Scenes",
      "HTML5 & Modern CSS3",
      "Responsive Mobile Design",
    ],
  },
  {
    code: "02",
    badge: "FUTURE DOMAIN",
    title: "Artificial Intelligence & Coding",
    description: "Exploring how AI systems reason, automate developer tasks, and scale.",
    skills: [
      "AI Concepts & Prompting",
      "Python Basics",
      "Problem Solving Logic",
      "Automation Workflows",
    ],
    featured: true,
  },
  {
    code: "03",
    badge: "CREATIVE EYE",
    title: "UI/UX, Search & Visual Craft",
    description: "Combining crisp typography, dark mode aesthetics, and search-engine visibility.",
    skills: [
      "UI Layout & Dark Mode Systems",
      "Motion & Transition Choreography",
      "SEO, AEO & GEO Optimization",
      "Schema.org & Google Search Console",
    ],
  },
  {
    code: "04",
    badge: "TOOLING",
    title: "Developer Environment & Shipping",
    description: "Shipping real sites locally and deploying continuously via Git workflows.",
    skills: [
      "Git & GitHub",
      "VS Code & CLI Workflows",
      "Netlify Static Builds",
      "Custom Domain DNS (is-a.dev)",
    ],
  },
];

export default function SkillsPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero" data-reveal>
          <p className="eyebrow-mono">[/ SKILLS // STACK &amp; DISCIPLINE /]</p>
          <h1 className="page-display-title">Growing Step By Step In Code &amp; AI.</h1>
          <p className="page-lead">
            Every skill below represents hands-on practice — writing components, debugging builds,
            customizing Three.js shaders/particles, and learning how real production web apps ship.
          </p>
        </div>

        <div className="skills-grid-two">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.code}
              className={`pillar-card ${group.featured ? "pillar-card--featured" : ""}`}
              data-reveal
              style={{ transitionDelay: `${idx * 75}ms` }}
            >
              {group.featured && <span className="floating-top-badge">CORE FOCUS</span>}
              <span className="pillar-tag">
                [{group.code}] {group.badge}
              </span>
              <h2>{group.title}</h2>
              <p className="pillar-summary">{group.description}</p>
              <ul className="pillar-checklist">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <span className="check-mint" aria-hidden="true">✓</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="section-center-cta" data-reveal>
          <Link href="/projects/" className="btn-aurora">
            See These Skills In Projects ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
