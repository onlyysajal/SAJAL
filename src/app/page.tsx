import Link from "next/link";
import CopyEmailButton from "@/components/CopyEmailButton";

const FAQ_ITEMS = [
  {
    q: "Who is Sajal Srivastava?",
    a: "Sajal Srivastava (born 14 February 2012) is a Class 7 student from Kanpur, Uttar Pradesh, India, who is learning programming, Artificial Intelligence, and web development to become a Software Engineer.",
  },
  {
    q: "What technologies is Sajal Srivastava learning?",
    a: "Sajal is practicing HTML5, CSS3, JavaScript, TypeScript, Next.js, Three.js 3D graphics, Git & GitHub, and Artificial Intelligence fundamentals.",
  },
  {
    q: "What is Sajal Srivastava's goal?",
    a: "His goal is to pursue the Software Engineering and Artificial Intelligence domain, building fast, interactive, and well-designed web applications.",
  },
  {
    q: "How can I contact or follow Sajal Srivastava?",
    a: "You can reach Sajal via email at onlyy.sajal@gmail.com, inspect his code on GitHub (github.com/onlyysajal), or follow him on Instagram (@wtf_sajal).",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="status-chip">
              <span className="status-dot" aria-hidden="true" />
              <span>Code Breathing · Class 7 · Kanpur, India</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">Sajal Srivastava</span>
            </h1>

            <p className="hero-subtitle">
              Class 7 Student · Aspiring Software Engineer · Learning AI &amp; Web Dev
            </p>

            <p className="lead-copy">
              I&apos;m <strong>Sajal Srivastava</strong>, a 14-year-old Class 7 student from
              Kanpur, Uttar Pradesh, India, building my foundation in Software
              Engineering — learning Artificial Intelligence, Next.js, Three.js 3D web
              graphics, and modern programming.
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
              Click anywhere for anime katana slash FX · Toggle Night / Day mode in the top bar.
            </p>
          </div>

          <aside className="glass-card card-interactive profile-card" aria-label="Developer profile summary">
            <div className="profile-head">
              <div className="avatar-portrait">
                <img
                  src="/images/sajal-portrait.jpg"
                  alt="Sajal Srivastava portrait"
                  width={78}
                  height={78}
                />
              </div>
              <div>
                <h2>Sajal Srivastava</h2>
                <p className="profile-handle">onlyysajal · @wtf_sajal</p>
              </div>
            </div>

            <dl className="meta-list">
              <div className="meta-row">
                <dt>Class</dt>
                <dd>Class 7 Student</dd>
              </div>
              <div className="meta-row">
                <dt>Future Domain</dt>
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
              <span className="tag tag-crimson">Three.js</span>
              <span className="tag tag-green">AI Learner</span>
              <span className="tag tag-amber">Software Engineering</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Breathing Forms // Explore Pages</p>
            <h2>Built to Grow With My Coding Journey</h2>
            <p className="muted-text">
              Click any card below to trigger the anime energy burst and explore each chapter.
            </p>
          </div>

          <div className="grid-4">
            <Link href="/about/" className="glass-card card-interactive card-pad">
              <span className="tag">Form 01 · About</span>
              <h3 style={{ marginTop: "0.85rem" }}>Student &amp; Story</h3>
              <p className="muted-text">
                Class 7 student from Kanpur focused on Software Engineering, AI, and creative web design.
              </p>
              <span className="card-link-arrow">Read About Me &rarr;</span>
            </Link>

            <Link href="/skills/" className="glass-card card-interactive card-pad">
              <span className="tag tag-green">Form 02 · Skills</span>
              <h3 style={{ marginTop: "0.85rem" }}>Tech &amp; AI Stack</h3>
              <p className="muted-text">
                Learning websites, Next.js, Three.js, Artificial Intelligence, and coding logic.
              </p>
              <span className="card-link-arrow">See My Skills &rarr;</span>
            </Link>

            <Link href="/projects/" className="glass-card card-interactive card-pad">
              <span className="tag tag-crimson">Form 03 · Projects</span>
              <h3 style={{ marginTop: "0.85rem" }}>Builds &amp; Lab</h3>
              <p className="muted-text">
                3D Three.js portfolio, GitHub repo, SEO setup, and upcoming AI experiments.
              </p>
              <span className="card-link-arrow">View Projects &rarr;</span>
            </Link>

            <Link href="/contact/" className="glass-card card-interactive card-pad">
              <span className="tag tag-amber">Form 04 · Contact</span>
              <h3 style={{ marginTop: "0.85rem" }}>Connect</h3>
              <p className="muted-text">
                Reach out via email, GitHub, or Instagram (@wtf_sajal) for tech &amp; project chats.
              </p>
              <span className="card-link-arrow">Get in Touch &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Quick Facts // About Sajal Srivastava</p>
            <h2>Frequently Asked Questions</h2>
            <p className="muted-text">
              Clear summary of who I am, what I am learning, and how to connect with me.
            </p>
          </div>

          <div className="grid-2">
            {FAQ_ITEMS.map((item) => (
              <article key={item.q} className="glass-card card-pad">
                <h3>{item.q}</h3>
                <p className="muted-text">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
