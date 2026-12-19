import Link from "next/link";
import DoorsShowcase from "@/components/DoorsShowcase";
import RoleRotator from "@/components/RoleRotator";
import TimelineStory from "@/components/TimelineStory";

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

      {/* CLEAN EDITORIAL HERO (VIDEO 00:00 - 00:02) */}
      <section className="editorial-hero">
        <div className="container">
          <div className="editorial-hero-grid">
            <div className="editorial-hero-left" data-reveal>
              <span className="editorial-badge-kicker">
                · Class 7 Student · Kanpur, India
              </span>

              <h1 className="editorial-hero-title">
                Hi, I&apos;m Sajal.
                <span className="editorial-hero-subline">I am a</span>
              </h1>

              <RoleRotator />

              <div className="editorial-hero-actions">
                <a href="#doors" className="btn-ink-pill">
                  Explore my work
                </a>
                <Link href="/projects/" className="editorial-text-link">
                  See my work
                </Link>
              </div>
            </div>

            <figure className="editorial-portrait-card" data-reveal style={{ transitionDelay: "90ms" }}>
              <div className="editorial-portrait-frame">
                <img
                  src="/images/sajal-portrait.jpg"
                  alt="Sajal Srivastava portrait"
                  width={480}
                  height={540}
                />
                <figcaption className="portrait-world-chip">
                  <span>My little world</span>
                </figcaption>
              </div>
            </figure>
          </div>

          <div className="editorial-hero-strip" data-reveal>
            <span>ASPIRING SOFTWARE ENGINEER</span>
            <span>NEXT.JS · THREE.JS · AI</span>
            <span>SCROLL DOWN TO EXPLORE</span>
          </div>
        </div>
      </section>

      {/* DARK INTERACTIVE 3D DOORS SECTION (VIDEO 00:03 - 00:07 & 00:13 - 00:18) */}
      <DoorsShowcase />

      {/* DARK HAIRLINE SCROLL-SYNCED TIMELINE (VIDEO 00:07 - 00:11) */}
      <TimelineStory />

      {/* MINIMAL HAIRLINE AEO QUESTIONS */}
      <section className="faq-editorial-section">
        <div className="container">
          <div className="section-inline-header" data-reveal>
            <div>
              <p className="eyebrow-mono">/ Quick facts</p>
              <h2 className="section-title-sm">Questions &amp; Answers</h2>
            </div>
            <Link href="/about/" className="inline-aurora-link">
              Full biography ↗
            </Link>
          </div>

          <div className="faq-minimal-list">
            {FAQ_ITEMS.map((item, idx) => (
              <article
                key={item.q}
                className="faq-minimal-row"
                data-reveal
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
