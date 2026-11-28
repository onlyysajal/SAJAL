import Link from "next/link";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="status-chip">
              <span className="status-dot" aria-hidden="true" />
              <span>Class 7 Student · Kanpur, India</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">Sajal Srivastava</span>
            </h1>

            <p className="hero-subtitle">
              Aspiring Software Engineer · Learning AI, Web Dev &amp; Programming
            </p>

            <p className="lead-copy">
              I&apos;m a 14-year-old Class 7 student building my path toward Software
              Engineering — exploring Artificial Intelligence, interactive websites
              with Next.js &amp; Three.js, and modern programming alongside my creative
              aesthetic work as <strong>@wtf_sajal</strong>.
            </p>

            <div className="hero-actions">
              <Link href="/projects/" className="btn btn-primary">
                Explore Projects
              </Link>
              <Link href="/about/" className="btn btn-tonal">
                About My Journey
              </Link>
              <CopyEmailButton className="btn btn-outline" />
            </div>

            <p className="hint-banner">
              Tip: Move your mouse around to interact with the 3D Three.js scene &amp; cursor motion.
            </p>
          </div>

          <aside className="glass-card profile-card" aria-label="Developer and creator profile">
            <div className="profile-head">
              <div className="avatar-monogram" aria-hidden="true">
                SS
              </div>
              <div>
                <h2>Sajal Srivastava</h2>
                <p className="profile-handle">@wtf_sajal · onlyysajal</p>
              </div>
            </div>

            <dl className="meta-list">
              <div className="meta-row">
                <dt>Class</dt>
                <dd>Class 7 Student</dd>
              </div>
              <div className="meta-row">
                <dt>Future Goal</dt>
                <dd>Software Engineering &amp; AI</dd>
              </div>
              <div className="meta-row">
                <dt>Age &amp; DOB</dt>
                <dd>14 Years (14 Feb 2012)</dd>
              </div>
              <div className="meta-row">
                <dt>Location</dt>
                <dd>Kanpur, Uttar Pradesh, India</dd>
              </div>
              <div className="meta-row">
                <dt>GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/onlyysajal/SAJAL"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/onlyysajal
                  </a>
                </dd>
              </div>
              <div className="meta-row">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:onlyy.sajal@gmail.com">onlyy.sajal@gmail.com</a>
                </dd>
              </div>
            </dl>

            <div className="tag-row">
              <span className="tag">Next.js</span>
              <span className="tag">Three.js</span>
              <span className="tag tag-green">AI Learner</span>
              <span className="tag tag-amber">Fashion &amp; Aesthetics</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore Pages</p>
            <h2>Built to Grow With My Coding Journey</h2>
            <p className="muted-text">
              Jump into each page to see what I&apos;m learning, building, and dreaming to create next.
            </p>
          </div>

          <div className="grid-4">
            <Link href="/about/" className="glass-card card-interactive card-pad">
              <span className="tag">01 / About</span>
              <h3 style={{ marginTop: "0.85rem" }}>Student &amp; Story</h3>
              <p className="muted-text">
                Class 7 student from Kanpur blending software curiosity with creative design.
              </p>
              <span className="card-link-arrow">Read About Me &rarr;</span>
            </Link>

            <Link href="/skills/" className="glass-card card-interactive card-pad">
              <span className="tag tag-green">02 / Skills</span>
              <h3 style={{ marginTop: "0.85rem" }}>Tech &amp; AI Stack</h3>
              <p className="muted-text">
                Learning websites, Next.js, Three.js, Artificial Intelligence, and coding logic.
              </p>
              <span className="card-link-arrow">See My Skills &rarr;</span>
            </Link>

            <Link href="/projects/" className="glass-card card-interactive card-pad">
              <span className="tag">03 / Projects</span>
              <h3 style={{ marginTop: "0.85rem" }}>Builds &amp; Lab</h3>
              <p className="muted-text">
                Live websites, GitHub repositories, SEO setup, and upcoming AI experiments.
              </p>
              <span className="card-link-arrow">View Projects &rarr;</span>
            </Link>

            <Link href="/contact/" className="glass-card card-interactive card-pad">
              <span className="tag tag-amber">04 / Contact</span>
              <h3 style={{ marginTop: "0.85rem" }}>Connect</h3>
              <p className="muted-text">
                Reach out via email, Instagram (@wtf_sajal), or GitHub for tech &amp; creative chats.
              </p>
              <span className="card-link-arrow">Get in Touch &rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
