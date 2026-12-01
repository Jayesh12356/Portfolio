"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, Briefcase, ChevronDown, MapPin } from "lucide-react";
import { careerStages, impact, roles } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/effects/TextReveal";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { cn } from "@/lib/utils";

export function Experience() {
  const [activeRole, setActiveRole] = useState<number>(0);
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-clip border-t border-border/40 py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[60vh] -translate-y-1/2 bg-radial-glow opacity-50" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6">
          <SectionLabel>Experience</SectionLabel>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
            <TextReveal text="From backend" by="word" className="block" />
            <TextReveal
              text="to enterprise AI."
              by="word"
              delay={0.15}
              className="block text-text-mute"
            />
          </h2>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.25em] text-text-dim">
              / Progression
            </span>
            {careerStages.map((stage, idx) => (
              <motion.span
                key={stage}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.08 * idx, duration: 0.45 }}
                className="inline-flex items-center gap-2"
              >
                {idx > 0 && (
                  <ArrowRight size={11} className="text-accent" aria-hidden />
                )}
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]",
                    idx === 2
                      ? "border-accent/45 bg-accent/10 text-accent"
                      : "border-border bg-panel/60 text-text-mute",
                  )}
                >
                  {stage}
                </span>
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1.95fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-24">
            <SpotlightCard className="rounded-3xl">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-border bg-panel/70 p-6 backdrop-blur sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  <span className="flex items-center gap-2.5">
                    <Briefcase size={14} strokeWidth={1.6} />
                    <span>/ Jun 2022 – Present</span>
                  </span>
                  <span className="text-text-dim">4+ yrs</span>
                </div>

                <div className="mt-5 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[0.95] tracking-tight">
                  Jio Platforms
                  <br />
                  <span className="text-text-mute">Limited</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-text-mute">
                  <MapPin size={14} strokeWidth={1.5} />
                  <span>Navi Mumbai, Maharashtra · Full-time</span>
                </div>

                <ol className="mt-6 space-y-4 border-t border-border pt-6">
                  {roles.map((role, idx) => {
                    const isOpen = activeRole === idx;
                    return (
                      <li
                        key={role.title}
                        className={cn(
                          "border-l pl-4 transition-colors duration-300",
                          isOpen ? "border-accent" : "border-border",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveRole(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          data-cursor="hover"
                          className="flex w-full items-start justify-between gap-3 text-left"
                        >
                          <div>
                            <div className="font-mono text-[11px] text-accent">
                              {role.period}
                            </div>
                            <h3 className="mt-1 font-display text-xl leading-tight">
                              {role.title}
                            </h3>
                            <p className="mt-0.5 text-xs font-mono uppercase tracking-[0.16em] text-text-mute">
                              {role.domain}
                            </p>
                          </div>
                          <ChevronDown
                            size={16}
                            className={cn(
                              "mt-1 shrink-0 text-text-mute transition-transform duration-300",
                              isOpen && "rotate-180 text-accent",
                            )}
                          />
                        </button>

                        <p className="mt-2 text-sm leading-relaxed text-text-mute">
                          {role.summary}
                        </p>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={
                                reduce
                                  ? { opacity: 1 }
                                  : { opacity: 0, height: 0 }
                              }
                              animate={{ opacity: 1, height: "auto" }}
                              exit={
                                reduce
                                  ? { opacity: 0 }
                                  : { opacity: 0, height: 0 }
                              }
                              transition={{
                                duration: 0.35,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-3 space-y-2 border-t border-border/60 pt-3">
                                {role.highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex gap-2.5 text-xs leading-relaxed text-text-mute"
                                  >
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {role.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-md border border-border bg-bg/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-text-mute"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ol>
              </motion.div>
            </SpotlightCard>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-text-mute">
                / Selected enterprise outcomes
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">
                Reported tenure impact
              </span>
            </div>
            {impact.map((b, i) => (
              <BulletCard key={b.metricLabel} bullet={b} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Bullet = (typeof impact)[number];

function MetricCountUp({
  value,
  index,
}: {
  value: string;
  index: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      ref.current.textContent = value;
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const isInt = Number.isInteger(target);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      ref.current.textContent = value;
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: target,
      duration: 1.5,
      ease: "power3.out",
      delay: index * 0.05,
      onUpdate: () => {
        if (!ref.current) return;
        const cur = isInt ? Math.round(obj.v) : obj.v.toFixed(1);
        ref.current.textContent = `${cur}${suffix}`;
      },
      onComplete: () => {
        if (ref.current) ref.current.textContent = value;
      },
    });
    return () => {
      tween.kill();
      if (ref.current) ref.current.textContent = value;
    };
  }, [inView, value, index]);

  return (
    <span
      ref={ref}
      aria-label={value}
      className="font-display text-[clamp(3rem,8vw,5rem)] leading-none tracking-tight text-accent text-glow md:w-36"
    >
      {value}
    </span>
  );
}

function BulletCard({ bullet, index }: { bullet: Bullet; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="rounded-2xl"
    >
      <SpotlightCard className="rounded-2xl">
        <div
          className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-border bg-panel/45 p-6 backdrop-blur transition-colors duration-300 hover:border-accent/40 md:grid-cols-[auto_1fr] md:p-8"
          data-cursor="hover"
        >
          <div className="flex flex-col">
            {bullet.metric && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                <MetricCountUp value={bullet.metric} index={index} />
              </motion.div>
            )}
            {bullet.metricLabel && (
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-text-mute">
                / {bullet.metricLabel}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center gap-2 self-center pr-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent">
              {bullet.scope}
            </span>
            <p className="text-balance leading-relaxed text-text">
              {bullet.text}
            </p>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.25em] text-text-dim">
            /{String(index + 1).padStart(2, "0")}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
