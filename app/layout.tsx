import { profile } from "@/lib/data";
import { getActiveTheme, getThemeCssVariables } from "@/lib/theme";
import type { Metadata } from "next";
import { anton, geist, jetbrainsMono } from "./fonts";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const portfolioUrl = "https://portfoliovercel-ebon.vercel.app";
const title = `${profile.name} — ${profile.title}`;
const description =
  "Jayesh Koli — Enterprise AI & GenAI Engineer with 4+ years at Jio Platforms Limited and an M.Tech in Software Systems from BITS Pilani. Building custom Python agents, MCP integrations, role-aware RAG, AI automation, and governed enterprise systems.";

const activeTheme = getActiveTheme();

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(portfolioUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: [{ url: activeTheme.portrait, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [activeTheme.portrait],
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: portfolioUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
  worksFor: { "@type": "Organization", name: "Jio Platforms Limited" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "BITS Pilani" },
    { "@type": "CollegeOrUniversity", name: "Pillai College of Arts, Commerce & Science" },
  ],
  knowsAbout: [
    "Generative AI",
    "Agentic AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Model Context Protocol",
    "OpenAI Python SDK",
    "AI Governance",
    "Python",
    "Distributed Systems",
    "Computer Vision",
  ],
};

export const viewport = {
  themeColor: activeTheme.colors.bg,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme={activeTheme.id}
      style={getThemeCssVariables(activeTheme)}
      className={`${anton.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <SmoothScroll>
          <Preloader />
          <ScrollProgress />
          <CustomCursor />
          <GrainOverlay />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
