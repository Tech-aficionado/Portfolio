import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import {
  KNOWS_ABOUT,
  PROFILE,
  PROJECTS,
  SITE_URL,
  SOCIAL_LINKS,
} from "./portfolio-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

// Used for the 0x section markers and other machine-ish labels. Loaded as the
// variable font: Google serves one file for every weight, and listing weights
// 400 and 500 made both resolve to the same URL, which Turbopack rejects.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://0xshiv.dev"),
  title: "Shivansh Goel — Full Stack Developer & AI Product Engineer",
  description:
    "Full Stack Developer shipping AI-enabled products on the web and Android with Next.js, Flutter, and Python. Seven products in production, three on Google Play.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Shivansh Goel",
    "Full Stack Developer",
    "AI Product Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Python Developer",
    "Portfolio",
  ],
  authors: [{ name: "Shivansh Goel" }],
  creator: "Shivansh Goel",
  publisher: "Shivansh Goel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://0xshiv.dev",
    title: "Shivansh Goel — Full Stack Developer & AI Product Engineer",
    description:
      "Full-stack engineering with LLM features that ship. Seven products in production, three on Google Play.",
    siteName: "Shivansh Goel Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Goel — Full Stack Developer & AI Product Engineer",
    description:
      "Full-stack engineering with LLM features that ship. Seven products in production, three on Google Play.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f4f1e9",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.headline,
      description: PROFILE.summary,
      email: `mailto:${PROFILE.email}`,
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressCountry: PROFILE.location.country,
      },
      knowsAbout: KNOWS_ABOUT,
      sameAs: SOCIAL_LINKS.map((link) => link.url),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} Portfolio`,
      description: PROFILE.summary,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    ...PROJECTS.map((project) => ({
      "@type": "SoftwareApplication",
      name: project.title,
      applicationCategory: project.tag,
      description: project.outcome,
      url: project.link ?? project.playStoreLink ?? SITE_URL,
      ...(project.sourceLink ? { codeRepository: project.sourceLink } : {}),
      ...(project.playStoreLink ? { installUrl: project.playStoreLink } : {}),
      operatingSystem: project.platforms.join(", "),
      author: { "@id": `${SITE_URL}/#person` },
    })),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
