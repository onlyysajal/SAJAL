import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import CursorMotion from "@/components/CursorMotion";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PullCordTheme from "@/components/PullCordTheme";
import ScreenTransition from "@/components/ScreenTransition";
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
  themeColor: "#f5f4ef",
};

const SITE_URL = "https://sajalsrivastava.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sajal Srivastava",
    template: "%s | Sajal Srivastava",
  },
  description:
    "Official portfolio of Sajal Srivastava — Class 7 student from Kanpur, India pursuing Software Engineering, Artificial Intelligence (AI), Next.js, Three.js, and Web Development.",
  keywords: [
    "Sajal Srivastava",
    "Sajal Srivastava Kanpur",
    "Sajal Srivastava Portfolio",
    "Sajal Srivastava Software Engineer",
    "onlyysajal",
    "Class 7 Student Developer",
    "Aspiring Software Engineer India",
    "AI Learner India",
    "Next.js Three.js Portfolio",
    "Web Developer Kanpur",
  ],
  authors: [{ name: "Sajal Srivastava", url: SITE_URL }],
  creator: "Sajal Srivastava",
  publisher: "Sajal Srivastava",
  category: "Technology",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/sp-logo.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-192.png",
    apple: "/icon-192.png",
  },
  verification: {
    google: "uadNFgDe5l0yajfGIDcyHLbmrFAdAzU9G7mhcJnMZ4Y",
  },
  openGraph: {
    type: "profile",
    firstName: "Sajal",
    lastName: "Srivastava",
    username: "onlyysajal",
    url: `${SITE_URL}/`,
    siteName: "Sajal Srivastava",
    locale: "en_IN",
    title: "Sajal Srivastava",
    description:
      "Class 7 student from Kanpur, India learning Artificial Intelligence, Next.js, Three.js, and Software Engineering.",
    images: [
      {
        url: "/images/sajal-portrait.jpg",
        width: 1024,
        height: 1024,
        alt: "Sajal Srivastava portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sajal Srivastava",
    description:
      "Class 7 student from Kanpur, India pursuing Software Engineering, AI, and Web Development.",
    images: ["/images/sajal-portrait.jpg"],
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sajal Srivastava",
      givenName: "Sajal",
      familyName: "Srivastava",
      alternateName: ["onlyysajal", "SP", "@wtf_sajal"],
      url: `${SITE_URL}/`,
      mainEntityOfPage: `${SITE_URL}/`,
      image: `${SITE_URL}/images/sajal-portrait.jpg`,
      email: "mailto:onlyy.sajal@gmail.com",
      birthDate: "2012-02-14",
      nationality: {
        "@type": "Country",
        name: "India",
      },
      jobTitle: "Student & Aspiring Software Engineer",
      hasOccupation: {
        "@type": "Occupation",
        name: "Student & Aspiring Software Engineer",
        occupationalCategory: "Software Development",
        skills:
          "HTML5, CSS3, JavaScript, TypeScript, Next.js, Three.js, Artificial Intelligence, Git, GitHub",
      },
      description:
        "Sajal Srivastava is a 14-year-old Class 7 student from Kanpur, Uttar Pradesh, India, who is learning Artificial Intelligence, web development, Next.js, Three.js, and programming to pursue Software Engineering.",
      knowsAbout: [
        "Software Engineering",
        "Artificial Intelligence",
        "Web Development",
        "Next.js",
        "Three.js",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "UI/UX Design",
        "Git and GitHub",
      ],
      homeLocation: {
        "@type": "Place",
        name: "Kanpur, Uttar Pradesh, India",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kanpur",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/onlyysajal",
        "https://github.com/onlyysajal/SAJAL",
        "https://instagram.com/wtf_sajal",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Sajal Srivastava",
      description:
        "Personal software engineering & AI learning portfolio of Sajal Srivastava from Kanpur, India.",
      inLanguage: "en-IN",
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: "Sajal Srivastava — Official Portfolio",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      dateCreated: "2026-11-27",
      dateModified: "2026-12-01",
    },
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
      data-theme="light"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        <ThreeCanvas />
        <CursorMotion />
        <ScreenTransition />
        <div className="app-shell">
          <Navbar />
          <PullCordTheme />
          <main className="main-content">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
