import { profile } from "@/lib/data";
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
const description = "Jayesh Koli’s work at Jio Platforms spans Python agents, MCP, retrieval and AI governance. Explore enterprise projects, backend engineering and an M.Tech from BITS Pilani.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(portfolioUrl),
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/", images: [{ url: "/me.jpg", alt: profile.name }] },
  twitter: { card: "summary", title, description, images: ["/me.jpg"] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: portfolioUrl,
  sameAs: [profile.linkedin, profile.github],
  worksFor: { "@type": "Organization", name: "Jio Platforms Limited" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "BITS Pilani" },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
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
