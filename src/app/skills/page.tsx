import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Skills & Learning",
  description:
    "Technologies and skills Sajal Srivastava is learning in Class 7 — Next.js, Three.js, TypeScript, Artificial Intelligence, Git, and anime-cyber UI design.",
  alternates: {
    canonical: "https://sajalsrivastava.netlify.app/skills/",
  },
};

const SKILL_GROUPS = [
  {
    badge: "Actively Learning",
    badgeClass: "tag",
    title: "Web & 3D Development",
    description:
      "Creating responsive, multi-page websites and interactive Three.js 3D scenes across phones, tablets, and desktops.",
    items: [
      "HTML5 & Semantic Structure",
      "Modern CSS3, Glassmorphism & Cyber Animations",
      "JavaScript & TypeScript Fundamentals",
      "Next.js App Router (Static Export)",
      "Three.js 3D WebGL & Falling Sakura Physics",
    ],
  },
  {
    badge: "Exploring",
    badgeClass: "tag tag-green",
    title: "Artificial Intelligence",
    description:
      "Studying how AI works, experimenting with AI coding workflows, and preparing to build intelligent web tools.",
    items: [
      "AI Concepts & Prompt Engineering",
      "Workflow & Learning Automation",
      "Python & Logic Foundations",
      "Creative Problem Solving",
    ],
  },
  {
    badge: "Core Discipline",
    badgeClass: "tag tag-crimson",
    title: "Software Engineering Basics",
    description:
      "Building real-world engineering habits early while studying in Class 7.",
    items: [
      "Git Version Control & GitHub",
      "Cloud Deployment (Netlify)",
      "SEO, AEO, GEO & Google Search Console",
      "Debugging & Responsive Testing",
    ],
  },
  {
    badge: "Creative Edge",
    badgeClass: "tag tag-amber",
    title: "UI/UX & Visual Aesthetics",
    description:
      "Designing clean, expressive anime-cyber digital interfaces with balanced typography, sound, and motion.",
    items: [
      "Anime-Cyber Visual Direction",
      "Day & Night Atmospheric Theming",
      "Color Systems & Typography Hierarchy",
      "Interactive Motion & Web Audio UX",
    ],
  },
];

export default function SkillsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Form 02 // Skills &amp; Learning</p>
          <h1 className="page-title">
            What I&apos;m <span className="gradient-text">Learning &amp; Practicing</span>
          </h1>
          <p className="lead-copy">
            As a Class 7 student aiming for Software Engineering, I learn by building real
            interactive web apps, AI experiments, and 3D graphics.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container grid-2">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="glass-card card-interactive card-pad">
              <span className={group.badgeClass}>{group.badge}</span>
              <h2 style={{ marginTop: "0.85rem" }}>{group.title}</h2>
              <p className="muted-text">{group.description}</p>
              <ul className="clean-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="container" style={{ marginTop: "2rem" }}>
          <div className="hero-actions">
            <Link href="/projects/" className="btn btn-primary">
              See My Projects &rarr;
            </Link>
            <Link href="/about/" className="btn btn-outline">
              Back to About
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
