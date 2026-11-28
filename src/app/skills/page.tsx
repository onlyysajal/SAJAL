import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Skills & Learning",
  description:
    "Technologies and skills Sajal Srivastava is learning in Class 7 — Next.js, Three.js, AI, programming fundamentals, and design.",
};

const SKILL_GROUPS = [
  {
    badge: "Actively Learning",
    badgeClass: "tag",
    title: "Web Development",
    description:
      "Creating responsive, multi-page websites that work smoothly across phones, tablets, and desktops.",
    items: [
      "HTML5 & Semantic Structure",
      "Modern CSS3 & Responsive Layouts",
      "JavaScript & TypeScript Basics",
      "Next.js App Router (Static Export)",
      "Three.js 3D WebGL Scenes",
    ],
  },
  {
    badge: "Exploring",
    badgeClass: "tag tag-green",
    title: "Artificial Intelligence",
    description:
      "Studying how AI works, using AI coding tools effectively, and preparing to build AI-assisted projects.",
    items: [
      "AI Concepts & Prompt Engineering",
      "Workflow Automation Ideas",
      "Python & Logic Foundations",
      "Problem Decomposition",
    ],
  },
  {
    badge: "Core Focus",
    badgeClass: "tag",
    title: "Software Engineering Basics",
    description:
      "Building real-world developer habits early while studying in Class 7.",
    items: [
      "Git Version Control & GitHub",
      "Hosting & Deployment (Netlify)",
      "SEO & Google Search Console",
      "Debugging & Clean Code Habits",
    ],
  },
  {
    badge: "Creative Edge",
    badgeClass: "tag tag-amber",
    title: "Design & Aesthetics",
    description:
      "Bringing my aesthetic social influencer (@wtf_sajal) and fashion design perspective into digital UI.",
    items: [
      "Clean Visual Hierarchy & Typography",
      "Dark & Light Theme Design",
      "Fashion Styling & Color Balance",
      "Social Storytelling (@wtf_sajal)",
    ],
  },
];

export default function SkillsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">02 / Skills &amp; Learning</p>
          <h1 className="page-title">
            What I&apos;m <span className="gradient-text">Learning &amp; Practicing</span>
          </h1>
          <p className="lead-copy">
            As a Class 7 student aiming for Software Engineering, I focus on learning by
            building real things on the web and experimenting with AI and 3D graphics.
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
