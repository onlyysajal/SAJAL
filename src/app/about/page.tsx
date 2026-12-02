import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sajal Srivastava — Class 7 student from Kanpur, India aspiring to become a Software Engineer while learning Artificial Intelligence, Next.js, Three.js, and programming.",
  alternates: {
    canonical: "https://sajalsrivastava.is-a.dev/about/",
  },
};

const MILESTONES = [
  {
    code: "01",
    tag: "Present · Class 7",
    title: "Strong Foundations",
    description:
      "Practicing HTML5, CSS3, TypeScript, Next.js, and interactive Three.js graphics with clean responsive layouts.",
  },
  {
    code: "02",
    tag: "Core Focus",
    title: "UI & Engineering Craft",
    description:
      "Designing dark emerald telemetry interfaces, kinetic transitions, and clean component architecture that stay fast.",
  },
  {
    code: "03",
    tag: "Next Step",
    title: "AI & Backend Logic",
    description:
      "Diving deeper into Python, data structures, Artificial Intelligence systems, and building helpful practical apps.",
  },
  {
    code: "04",
    tag: "Long-Term Goal",
    title: "Software Engineer",
    description:
      "Pursuing the Software Engineering and Artificial Intelligence domain to engineer scalable technology from first principles.",
  },
];

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero" data-reveal>
          <p className="eyebrow-mono">[/ ABOUT // KANPUR, UTTAR PRADESH, INDIA /]</p>
          <h1 className="page-display-title">Student, Builder &amp; Future Software Engineer.</h1>
          <p className="page-lead">
            I&apos;m Sajal Srivastava (born 14 February 2012) from Kanpur, India. Right now I&apos;m
            in Class 7, sharpening my engineering discipline early — learning how websites, 3D WebGL
            graphics, and Artificial Intelligence systems work.
          </p>
        </div>

        <div className="about-grid">
          <figure className="visual-showcase-card" data-reveal>
            <div className="showcase-image-wrap">
              <img
                src="/images/sajal-portrait.jpg"
                alt="Sajal Srivastava"
                width={420}
                height={420}
              />
              <div className="showcase-scanline" aria-hidden="true" />
            </div>
            <figcaption className="showcase-caption">
              <div>
                <strong>Sajal Srivastava</strong>
                <span>Kanpur · Born 14 Feb 2012</span>
              </div>
              <span className="status-tag">CLASS 7</span>
            </figcaption>
          </figure>

          <div className="about-details-stack" data-reveal style={{ transitionDelay: "90ms" }}>
            <article className="emerald-panel">
              <span className="panel-code">[ PROFILE SUMMARY ]</span>
              <h2>Curiosity Meets Discipline</h2>
              <p>
                Most developers start building seriously much later — I love starting now in Class 7
                by reading code, experimenting with Three.js geometry, deploying Next.js static sites,
                and documenting everything clearly on GitHub under <code>onlyysajal</code>.
              </p>

              <dl className="spec-table">
                <div>
                  <dt>Full Name</dt>
                  <dd>Sajal Srivastava</dd>
                </div>
                <div>
                  <dt>Monogram / Aliases</dt>
                  <dd>SP · onlyysajal · @wtf_sajal</dd>
                </div>
                <div>
                  <dt>Date of Birth</dt>
                  <dd>14 February 2012 (Age 14)</dd>
                </div>
                <div>
                  <dt>Home City</dt>
                  <dd>Kanpur, Uttar Pradesh, India</dd>
                </div>
                <div>
                  <dt>Primary Goal</dt>
                  <dd className="text-mint-glow">Software Engineering &amp; AI</dd>
                </div>
              </dl>

              <div className="hero-cta-row">
                <Link href="/skills/" className="btn-aurora">
                  Explore Tech Stack ↗
                </Link>
                <Link href="/contact/" className="btn-dark-outline">
                  Contact Sajal ↗
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="bracket-divider" data-reveal>
          <span className="bracket-mark">[/</span>
          <span className="bracket-line" />
          <span className="bracket-mark">/]</span>
        </div>

        <div className="roadmap-grid">
          {MILESTONES.map((step, i) => (
            <article
              key={step.code}
              className="pillar-card"
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="pillar-tag">
                [{step.code}] {step.tag}
              </span>
              <h3>{step.title}</h3>
              <p className="pillar-summary">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
