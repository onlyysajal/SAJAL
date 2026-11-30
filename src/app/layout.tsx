import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import AnimeClickFX from "@/components/AnimeClickFX";
import BackgroundMusic from "@/components/BackgroundMusic";
import CursorMotion from "@/components/CursorMotion";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ThreeCanvas from "@/components/ThreeCanvas";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sajalsrivastava.netlify.app"),
  title: {
    default: "Sajal Srivastava — Class 7 Student & Aspiring Software Engineer",
    template: "%s | Sajal Srivastava",
  },
  description:
    "Demon Slayer inspired anime-cyber 3D portfolio of Sajal Srivastava — Class 7 student from Kanpur, India pursuing Software Engineering, AI, Web Development & Programming (@wtf_sajal).",
  keywords: [
    "Sajal Srivastava",
    "Class 7 Student",
    "Aspiring Software Engineer",
    "AI Learner",
    "Three.js Portfolio",
    "Next.js Portfolio",
    "Demon Slayer Theme Portfolio",
    "wtf_sajal",
    "Kanpur",
  ],
  authors: [{ name: "Sajal Srivastava" }],
  icons: {
    icon: "/images/sp-logo.jpg",
    shortcut: "/images/sp-logo.jpg",
    apple: "/images/sp-logo.jpg",
  },
  verification: {
    google: "uadNFgDe5l0yajfGIDcyHLbmrFAdAzU9G7mhcJnMZ4Y",
  },
  openGraph: {
    type: "website",
    url: "https://sajalsrivastava.netlify.app/",
    siteName: "Sajal Srivastava",
    title: "Sajal Srivastava — Class 7 Student & Aspiring Software Engineer",
    description:
      "Anime-cyber 3D Three.js & Next.js portfolio with falling sakura petals, Day/Night anime skies, and interactive cursor effects.",
    images: ["/images/sajal-portrait.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sajal Srivastava — Aspiring Software Engineer & Creator",
    description:
      "Class 7 student learning AI, websites, and programming (@wtf_sajal).",
    images: ["/images/sajal-portrait.jpg"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sajal Srivastava",
  alternateName: "wtf_sajal",
  url: "https://sajalsrivastava.netlify.app/",
  image: "https://sajalsrivastava.netlify.app/images/sajal-portrait.jpg",
  email: "mailto:onlyy.sajal@gmail.com",
  birthDate: "2012-02-14",
  description:
    "Class 7 student from Kanpur, Uttar Pradesh, India pursuing Software Engineering, learning AI, web development, and programming.",
  knowsAbout: [
    "Software Engineering",
    "Artificial Intelligence",
    "Web Development",
    "Next.js",
    "Three.js",
    "Fashion Design",
    "Social Media Aesthetics",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kanpur",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [
    "https://instagram.com/wtf_sajal",
    "https://github.com/onlyysajal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThreeCanvas />
        <CursorMotion />
        <AnimeClickFX />
        <BackgroundMusic />
        <div className="app-shell">
          <Navbar />
          <main className="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
