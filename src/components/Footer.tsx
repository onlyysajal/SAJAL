import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>Sajal Srivastava</strong>
          <p>
            Class 7 Student · Aspiring Software Engineer · Learning AI &amp; Web Dev · Kanpur, Uttar Pradesh, India
          </p>
        </div>

        <div className="footer-nav" aria-label="Footer navigation">
          <Link href="/">Home</Link>
          <Link href="/about/">About</Link>
          <Link href="/skills/">Skills</Link>
          <Link href="/projects/">Projects</Link>
          <Link href="/contact/">Contact</Link>
        </div>

        <div className="footer-links">
          <a href="https://github.com/onlyysajal/SAJAL" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://instagram.com/wtf_sajal" target="_blank" rel="noopener noreferrer">
            @wtf_sajal
          </a>
          <a href="mailto:onlyy.sajal@gmail.com">onlyy.sajal@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
