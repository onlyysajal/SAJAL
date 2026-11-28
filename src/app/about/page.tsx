import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sajal Srivastava — Class 7 student from Kanpur, India aspiring to become a Software Engineer while learning AI, web development, and design.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">01 / About Me</p>
          <h1 className="page-title">
            Class 7 Today, <span className="gradient-text">Software Engineer</span> Tomorrow
          </h1>
          <p className="lead-copy">
            I&apos;m Sajal Srivastava (born 14 February 2012) from Kanpur, Uttar Pradesh, India.
            Right now I&apos;m a Class 7 student spending my time learning how software,
            websites, and Artificial Intelligence work behind the scenes.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container grid-2">
          <article className="glass-card card-pad">
            <h2>My Tech Dream</h2>
            <p className="muted-text">
              I want to pursue the Software Engineering domain in the future. Starting early
              in Class 7 helps me build strong fundamentals step by step — from how HTML
              and CSS shape a screen to how Next.js, Three.js, and AI power modern apps.
            </p>
            <ul className="clean-list">
              <li>Learning how modern interactive websites &amp; 3D UIs are built</li>
              <li>Exploring Artificial Intelligence tools and coding logic</li>
              <li>Using Git &amp; GitHub to save and publish real projects online</li>
            </ul>
          </article>

          <article className="glass-card card-pad">
            <h2>My Creative Side</h2>
            <p className="muted-text">
              Outside of programming, I also enjoy aesthetic visual storytelling as a
              social influencer (<strong>@wtf_sajal</strong>) and exploring fashion design
              concepts. That eye for color, spacing, and presentation helps me design
              cleaner websites too.
            </p>
            <ul className="clean-list">
              <li>Aesthetic content creation &amp; visual mood curation</li>
              <li>Fashion styling &amp; creative layout sense</li>
              <li>Combining visual taste with front-end engineering</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Roadmap</p>
            <h2>My Learning Path</h2>
          </div>

          <div className="grid-3">
            <article className="glass-card card-pad">
              <span className="tag tag-green">Now · Class 7</span>
              <h3 style={{ marginTop: "0.85rem" }}>Foundations</h3>
              <p className="muted-text">
                Building web pages, experimenting with Next.js &amp; Three.js, learning
                programming logic, and publishing on GitHub &amp; Netlify.
              </p>
            </article>

            <article className="glass-card card-pad">
              <span className="tag">Next</span>
              <h3 style={{ marginTop: "0.85rem" }}>Deeper Code &amp; AI</h3>
              <p className="muted-text">
                Practicing JavaScript, TypeScript, Python basics, data structures, and
                building small AI-powered web tools.
              </p>
            </article>

            <article className="glass-card card-pad">
              <span className="tag tag-amber">Future Goal</span>
              <h3 style={{ marginTop: "0.85rem" }}>Software Engineer</h3>
              <p className="muted-text">
                Pursuing Computer Science &amp; Software Engineering to build fast,
                intelligent, and beautifully designed products.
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
