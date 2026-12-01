import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sajal Srivastava — Class 7 student & aspiring Software Engineer from Kanpur, India. Email onlyy.sajal@gmail.com, GitHub @onlyysajal, or Instagram @wtf_sajal.",
  alternates: {
    canonical: "https://sajalsrivastava.netlify.app/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Form 04 // Contact</p>
          <h1 className="page-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h1>
          <p className="lead-copy">
            Want to talk about coding, AI, web development, anime UI, or creative
            collaborations? Reach out through any channel below.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: "1rem" }}>
        <div className="container contact-grid">
          <div className="glass-card card-pad">
            <h2>Direct Channels</h2>
            <p className="muted-text">
              Based in Kanpur, Uttar Pradesh, India — active online across GitHub,
              Instagram, and email.
            </p>

            <div className="channel-stack">
              <div className="channel-card">
                <div>
                  <strong>Email</strong>
                  <span>
                    <a href="mailto:onlyy.sajal@gmail.com">onlyy.sajal@gmail.com</a>
                  </span>
                </div>
                <CopyEmailButton className="btn btn-outline btn-sm" label="Copy" />
              </div>

              <a
                className="channel-card"
                href="https://github.com/onlyysajal/SAJAL"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>GitHub</strong>
                  <span>github.com/onlyysajal/SAJAL</span>
                </div>
                <span>&rarr;</span>
              </a>

              <a
                className="channel-card"
                href="https://instagram.com/wtf_sajal"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>Instagram</strong>
                  <span>instagram.com/wtf_sajal</span>
                </div>
                <span>&rarr;</span>
              </a>

              <div className="channel-card">
                <div>
                  <strong>Location</strong>
                  <span>Kanpur, Uttar Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
