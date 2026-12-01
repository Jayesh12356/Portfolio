"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Eye,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  expertise,
  supportingCapabilities,
  type ExpertiseDomain,
} from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/effects/TextReveal";
import { TiltCard } from "@/components/effects/TiltCard";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { cn } from "@/lib/utils";

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  "genai-llm": Sparkles,
  "agentic-mcp": Network,
  "vision-multimodal": Eye,
  "ai-automation": Workflow,
  "backend-distributed": Server,
  "cloud-infra": Cloud,
  "governance-reliability": ShieldCheck,
};

export function Expertise() {
  return (
    <section id="expertise" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <SectionLabel>Expertise</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
              <TextReveal text="Engineering" by="word" className="block" />
              <TextReveal
                text="capabilities."
                by="word"
                delay={0.1}
                className="block text-text-mute"
              />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-text-mute">
            Organized across seven production and exploration domains — pairing
            LLM engineering, agent orchestration, and governance with a
            distributed systems foundation.
          </p>
        </div>

        <div
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 1200 }}
        >
          {expertise.map((item, i) => {
            const isFullSpan = i === expertise.length - 1;
            return (
              <div
                key={item.id}
                className={cn(
                  "h-full",
                  isFullSpan && "md:col-span-2 lg:col-span-3",
                )}
              >
                <ExpertiseCard
                  item={item}
                  index={i}
                  isFullSpan={isFullSpan}
                />
              </div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <CapabilityStrip
            label="Supporting Frontend Stack"
            badge="Secondary capability"
            items={supportingCapabilities.frontend}
          />
          <CapabilityStrip
            label="Framework Familiarity"
            badge="Supporting knowledge"
            items={supportingCapabilities.frameworks}
          />
          <CapabilityStrip
            label="Active Learning Roadmap"
            badge="Ongoing learning"
            items={supportingCapabilities.learning}
          />
        </motion.div>
      </div>
    </section>
  );
}

function ExpertiseCard({
  item,
  index,
  isFullSpan,
}: {
  item: ExpertiseDomain;
  index: number;
  isFullSpan: boolean;
}) {
  const isAccent = index === 0;
  const Icon = DOMAIN_ICONS[item.id] ?? Sparkles;
  const isExploration = item.status === "Personal Exploration";

  return (
    <TiltCard intensity={isFullSpan ? 2 : 4} className="h-full">
      <SpotlightCard className="h-full" radius={340} intensity={0.12}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: index * 0.06 }}
          className={cn(
            "group relative flex h-full flex-col justify-between gap-6 bg-panel p-6 transition-all duration-500 md:p-7",
            "hover:bg-panel-2 hover:shadow-[inset_0_0_0_1px_rgba(var(--accent-rgb),0.18),0_0_42px_rgba(var(--accent-rgb),0.18)]",
            isFullSpan &&
              "lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10 lg:p-8",
          )}
          data-cursor="hover"
        >
        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-text-mute">
            <span className="flex items-center gap-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border bg-bg/60 text-accent transition-colors duration-300 group-hover:border-accent/50">
                <Icon size={14} strokeWidth={1.7} />
              </span>
              <span>{item.focus}</span>
            </span>
            <span className="shrink-0 text-accent">
              /{String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.05] transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em]",
                  isExploration
                    ? "border-border bg-bg/60 text-text-mute"
                    : "border-accent/35 bg-accent/10 text-accent",
                )}
              >
                {item.status}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-text-mute">
              {item.detail}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border/80 bg-bg/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-text-mute transition-colors duration-300 group-hover:border-accent/30 group-hover:text-text"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="relative h-1 w-full overflow-hidden rounded-full bg-border">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 1.2,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "absolute inset-y-0 left-0 rounded-full transition-all duration-500",
                isAccent
                  ? "bg-accent shadow-[0_0_18px_rgba(var(--accent-rgb),0.6)] group-hover:shadow-[0_0_28px_rgba(var(--accent-rgb),0.85)]"
                  : "bg-text/75 group-hover:bg-accent group-hover:shadow-[0_0_18px_rgba(var(--accent-rgb),0.55)]",
              )}
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 ring-1 ring-inset ring-accent/60 transition-opacity duration-500 group-hover:opacity-100" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(80% 60% at 50% 0%, rgba(var(--accent-rgb), 0.10), transparent 60%)",
          }}
        />
        </motion.div>
      </SpotlightCard>
    </TiltCard>
  );
}

function CapabilityStrip({
  label,
  badge,
  items,
}: {
  label: string;
  badge: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-panel/50 p-5 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em]">
        <span className="text-text-mute">/ {label}</span>
        <span className="text-accent">{badge}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-border bg-bg/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-text-mute"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
