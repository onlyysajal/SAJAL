import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sajal Srivastava — Class 7 student & aspiring Software Engineer from Kanpur, India. Email onlyy.sajal@gmail.com, GitHub @onlyysajal, or Instagram @wtf_sajal.",
  alternates: {
    canonical: "https://sajalsrivastava.is-a.dev/contact/",
  },
};

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-hero" data-reveal>
          <p className="eyebrow-mono">[/ CONTACT // KANPUR, INDIA /]</p>
          <h1 className="page-display-title">Let&apos;s Connect &amp; Share Ideas.</h1>
          <p className="page-lead">
            Reach out about coding, Three.js experiments, Artificial Intelligence learning, or
            web projects directly via email or GitHub.
          </p>
        </div>

        <div className="contact-split">
          <div className="contact-channels-stack" data-reveal>
            <article className="pillar-card pillar-card--featured">
              <span className="pillar-tag">[01] DIRECT CHANNELS</span>
              <h2>Where To Find Me</h2>

              <div className="channel-list">
                <a href="mailto:onlyy.sajal@gmail.com" className="channel-row">
                  <div>
                    <small>PRIMARY EMAIL</small>
                    <strong>onlyy.sajal@gmail.com</strong>
                  </div>
                  <span className="inline-emerald-link">Email ↗</span>
                </a>

                <a
                  href="https://github.com/onlyysajal/SAJAL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div>
                    <small>GITHUB</small>
                    <strong>github.com/onlyysajal</strong>
                  </div>
                  <span className="inline-emerald-link">Inspect ↗</span>
                </a>

                <a
                  href="https://instagram.com/wtf_sajal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div>
                    <small>INSTAGRAM</small>
                    <strong>@wtf_sajal</strong>
                  </div>
                  <span className="inline-emerald-link">Profile ↗</span>
                </a>
              </div>

              <div style={{ marginTop: "1.2rem" }}>
                <CopyEmailButton />
              </div>
            </article>
          </div>

          <div data-reveal style={{ transitionDelay: "90ms" }}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
