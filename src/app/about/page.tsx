import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sajal Srivastava — Class 7 student from Kanpur, India aspiring to become a Software Engineer while learning Artificial Intelligence, Next.js, Three.js, and programming.",
  alternates: {
    canonical: "https://sajalsrivastava.netlify.app/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container about-hero-grid">
          <div>
            <p className="eyebrow">Form 01 // About Me</p>
            <h1 className="page-title">
              Class 7 Today, <span className="gradient-text">Software Engineer</span> Tomorrow
            </h1>
            <p className="lead-copy" style={{ marginBottom: 0 }}>
              I&apos;m Sajal Srivastava (born 14 February 2012) from Kanpur, Uttar Pradesh, India.
              Right now I&apos;m a Class 7 student sharpening my coding discipline — learning
              how software, websites, 3D graphics, and Artificial Intelligence work.
            </p>
          </div>

          <figure className="glass-card card-interactive portrait-showcase" style={{ margin: 0 }}>
            <div className="portrait-frame">
              <img
                src="/images/sajal-portrait.jpg"
                alt="Sajal Srivastava"
                width={300}
                height={300}
              />
            </div>
            <figcaption className="portrait-caption">
              <span>Sajal Srivastava</span>
              <span>Kanpur · Class 7</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container grid-2">
          <article className="glass-card card-interactive card-pad">
            <span className="tag">Software Engineering Goal</span>
            <h2 style={{ marginTop: "0.8rem" }}>My Tech Dream</h2>
            <p className="muted-text">
              I want to pursue the Software Engineering domain in the future. Starting early
              in Class 7 gives me time to master fundamentals step by step — from HTML
              and CSS to Next.js, Three.js 3D worlds, and Artificial Intelligence.
            </p>
            <ul className="clean-list">
              <li>Building interactive 3D websites &amp; cyber-anime UI experiences</li>
              <li>Exploring Artificial Intelligence tools and programming logic</li>
              <li>Practicing real Git &amp; GitHub workflows in public</li>
            </ul>
          </article>

          <article className="glass-card card-interactive card-pad">
            <span className="tag tag-crimson">UI &amp; Creative Craft</span>
            <h2 style={{ marginTop: "0.8rem" }}>Interactive Design Eye</h2>
            <p className="muted-text">
              Alongside programming, I love crafting clean visual interfaces inspired by
              modern web design and anime atmospheres. Color harmony, responsive layout,
              and sound/motion polish make software feel alive.
            </p>
            <ul className="clean-list">
              <li>Responsive multi-device UI &amp; Day/Night theme design</li>
              <li>3D WebGL visual scenes &amp; interactive motion effects</li>
              <li>Blending anime-inspired atmosphere with clean UX</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Training Arc // Roadmap</p>
            <h2>My Learning Path</h2>
          </div>

          <div className="grid-3">
            <article className="glass-card card-interactive card-pad">
              <span className="tag tag-green">Arc 01 · Class 7</span>
              <h3 style={{ marginTop: "0.85rem" }}>Foundations</h3>
              <p className="muted-text">
                Building web pages, experimenting with Next.js &amp; Three.js, learning
                programming logic, and shipping on GitHub &amp; Netlify.
              </p>
            </article>

            <article className="glass-card card-interactive card-pad">
              <span className="tag">Arc 02 · Next</span>
              <h3 style={{ marginTop: "0.85rem" }}>Deeper Code &amp; AI</h3>
              <p className="muted-text">
                Practicing JavaScript, TypeScript, Python basics, algorithms, and
                building mini AI-assisted web tools.
              </p>
            </article>

            <article className="glass-card card-interactive card-pad">
              <span className="tag tag-amber">Arc 03 · Future Goal</span>
              <h3 style={{ marginTop: "0.85rem" }}>Software Engineer</h3>
              <p className="muted-text">
                Pursuing Computer Science &amp; Software Engineering to craft intelligent,
                fast, and memorable software products.
              </p>
            </article>
          </div>

          <div className="hero-actions" style={{ marginTop: "2rem" }}>
            <Link href="/skills/" className="btn btn-primary">
              Explore My Skills &rarr;
            </Link>
            <Link href="/contact/" className="btn btn-outline">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
