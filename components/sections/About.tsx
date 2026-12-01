"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/effects/TextReveal";
import { TiltCard } from "@/components/effects/TiltCard";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { GlowButton } from "@/components/ui/GlowButton";

const cardContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const SPECIALIZATIONS = ["GenAI", "Agents", "RAG", "MCP", "Governance", "Cloud"];

const CRED_STATS: Array<{ value: string; label: string }> = [
  { value: "4+ Years", label: "Enterprise Engineering Experience" },
  { value: "10K+", label: "Enterprise Platform Users" },
  { value: "SDE II", label: "Current Role" },
  { value: "M.Tech", label: "BITS Pilani" },
];

export function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-border/40 py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={cardContainer}
          className="relative self-start"
          style={{ perspective: 1200 }}
        >
          <TiltCard intensity={3.5}>
            <SpotlightCard className="rounded-3xl">
              <div className="relative w-full overflow-hidden rounded-3xl border border-border bg-panel shadow-[0_0_60px_rgba(var(--accent-rgb),0.12)] lg:aspect-[4/5]">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
                <div className="pointer-events-none absolute -inset-px rounded-3xl ring-1 ring-inset ring-accent/15" />
                {!reduce && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-accent/10 to-transparent animate-scan-sheen"
                  />
                )}

                <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-accent/50" />
                <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-accent/50" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-accent/50" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-accent/50" />

                <div className="relative z-10 flex h-full flex-col p-6 sm:p-8">
                  <motion.div
                    variants={cardItem}
                    className="flex items-center justify-between"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-mute">
                      / ID 001 &nbsp;—&nbsp; OPERATOR
                    </span>
                    <div className="relative grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10">
                      <span className="font-display text-sm leading-none text-accent">
                        JK
                      </span>
                      <span className="absolute right-0.5 top-0.5 flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                      </span>
                    </div>
                  </motion.div>

                  <motion.div variants={cardItem} className="mt-7 sm:mt-8">
                    <div className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.92] tracking-tight">
                      JAYESH
                    </div>
                    <div className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.92] tracking-tight text-accent text-glow">
                      KOLI
                    </div>
                  </motion.div>

                  <motion.div
                    variants={cardItem}
                    className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-mute"
                  >
                    {SPECIALIZATIONS.map((tag, i) => (
                      <span key={tag} className="flex items-center gap-2">
                        {i > 0 && (
                          <span className="h-1 w-1 rounded-full bg-accent/50" />
                        )}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={cardItem}
                    className="mt-6 grid grid-cols-2 gap-3 pt-6 md:mt-auto"
                  >
                    {CRED_STATS.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl border border-border/60 bg-panel-2/40 px-3 py-2.5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40"
                      >
                        <div className="font-display text-xl leading-none sm:text-2xl">
                          {s.value}
                        </div>
                        <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-text-mute">
                          / {s.label}
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={cardItem}
                    className="mt-4 flex items-center gap-2.5 rounded-xl border border-border/60 bg-panel-2/40 px-3 py-2 backdrop-blur-sm"
                  >
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="text-[11px] leading-tight text-text-mute">
                      Engineering{" "}
                      <span className="text-text">Enterprise AI &amp; GenAI</span> at Jio
                      Platforms Limited
                    </span>
                  </motion.div>

                  <motion.div
                    variants={cardItem}
                    className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-text-dim"
                  >
                    <span>Maharashtra</span>
                    <span>Navi Mumbai</span>
                  </motion.div>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>

          <div className="pointer-events-none absolute -right-3 -top-3 -z-10 hidden h-24 w-24 rotate-12 border border-accent/40 bg-accent/5 md:block" />
          <div className="pointer-events-none absolute -bottom-5 -left-4 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-text-dim md:block">
            / 2022 — present
          </div>
        </motion.div>

        <div className="flex flex-col gap-8">
          <SectionLabel>About Me</SectionLabel>

          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
            <TextReveal text="Who I Am," by="word" className="block" />
            <TextReveal
              text="& What I Build."
              by="word"
              delay={0.15}
              className="block text-text-mute"
            />
          </h2>

          {profile.about.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
              className="max-w-2xl leading-relaxed text-text-mute"
            >
              {para}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-[1.25fr_.75fr_1fr] gap-3 border-y border-border/60 py-6 sm:gap-4"
          >
            {[
              { label: "Discipline", value: "Software Systems" },
              { label: "Degree", value: "M.Tech" },
              { label: "Institute", value: "BITS Pilani" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-xl leading-none sm:text-3xl md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-text-mute sm:text-[10px] sm:tracking-[0.25em]">
                  / {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <GlowButton
              href="/Jayesh-Koli-CV.pdf"
              download="Jayesh-Koli-CV.pdf"
              wrapperClassName="block w-full sm:inline-block sm:w-auto"
              className="w-full sm:w-auto"
            >
              <Download size={14} strokeWidth={2} />
              Download CV
            </GlowButton>
            <GlowButton
              href="/Jayesh-Koli-CV.pdf"
              target="_blank"
              variant="outline"
              wrapperClassName="block w-full sm:inline-block sm:w-auto"
              className="w-full sm:w-auto"
            >
              Preview CV
            </GlowButton>
            <GlowButton
              href="#experience"
              variant="outline"
              wrapperClassName="block w-full sm:inline-block sm:w-auto"
              className="w-full sm:w-auto"
            >
              <FileText size={14} strokeWidth={1.6} />
              View Experience
            </GlowButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
