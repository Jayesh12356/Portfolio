"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Layers,
  ListChecks,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Waypoints,
  Workflow,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/effects/TextReveal";
import { MagneticButton } from "@/components/effects/MagneticButton";
import { SpotlightCard } from "@/components/effects/SpotlightCard";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-clip border-t border-border/40 py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
              <TextReveal text="Selected AI" by="word" className="block" />
              <TextReveal
                text="Engineering Projects."
                by="word"
                delay={0.1}
                className="block text-accent text-glow"
              />
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-text-mute">
            Enterprise GenAI, agentic orchestration, and AI governance systems
            engineered at Jio Platforms Limited alongside ongoing exploration in
            multimodal vision intelligence.
          </p>
        </div>

        <nav
          aria-label="Project quick navigation"
          className="no-scrollbar mt-8 flex flex-nowrap gap-2 overflow-x-auto pb-1 md:mt-10 md:flex-wrap md:overflow-visible"
        >
          {projects.map((p) => (
            <a
              key={p.id}
              href={`#project-${p.id}`}
              data-cursor="hover"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-panel/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-mute backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <span className="text-accent">{p.index}</span>
              <span>{p.title}</span>
            </a>
          ))}
        </nav>

        <div className="project-list mt-8 flex flex-col gap-6 md:mt-12 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const visualScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 0.95]);

  const reverse = index % 2 === 1;

  const statusPillClass =
    project.statusTone === "enterprise"
      ? "border-accent/40 bg-accent/10 text-accent"
      : project.statusTone === "initiative"
        ? "border-border bg-panel-2 text-text"
        : "border-dashed border-border bg-bg/60 text-text-mute";

  return (
    <motion.div
      id={`project-${project.id}`}
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="project-card scroll-mt-24"
      style={{ top: "5.25rem" }}
    >
      <SpotlightCard className="rounded-3xl" radius={460} intensity={0.1}>
        <div
          className={`group relative grid grid-cols-1 gap-0 overflow-hidden rounded-3xl border border-border bg-panel backdrop-blur md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] ${
            reverse ? "md:[direction:rtl]" : ""
          }`}
          data-cursor="hover"
        >
        <ProjectVisual
          project={project}
          y={reduce ? 0 : y}
          scale={reduce ? 1 : visualScale}
          reverse={reverse}
          reduce={Boolean(reduce)}
        />

        <div className="relative flex flex-col justify-between gap-4 p-5 sm:p-8 lg:p-10 [direction:ltr]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-text-mute">
            <span>/ Project · {project.index}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px]",
                statusPillClass,
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  project.statusTone === "exploration"
                    ? "bg-text-mute"
                    : "bg-accent",
                )}
              />
              {project.status}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {project.subtitle}
            </div>
            <h3 className="font-display text-[clamp(1.75rem,3.6vw,3.15rem)] leading-[0.96] tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-mute">
              {project.summary}
            </p>
          </div>

          <div className="hidden rounded-xl border border-border/80 bg-bg/45 px-3.5 py-2.5 md:block">
            <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-text-dim">
              / Architecture Flow
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-text">
              {project.flow.map((step, idx) => (
                <span key={step} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ArrowRight
                      size={10}
                      className="shrink-0 text-accent"
                      aria-hidden
                    />
                  )}
                  <span className="rounded bg-panel-2/80 px-2 py-0.5 text-text-mute">
                    {step}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-bg/40 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-text-mute"
                >
                  {s}
                </span>
              ))}
            </div>

            <MagneticButton>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`details-${project.id}`}
                aria-label={`${expanded ? "Hide architecture details" : "Inspect architecture details"} for ${project.title}`}
                onClick={() => setExpanded(!expanded)}
                data-cursor="hover"
                className="group/btn flex items-center gap-3 rounded-full border border-border bg-bg/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-text transition-colors hover:border-accent hover:text-accent"
              >
                <span>{expanded ? "Read Less" : "Read More"}</span>
                <span
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300",
                    expanded ? "rotate-90" : "group-hover/btn:rotate-45",
                  )}
                >
                  <ArrowUpRight size={12} strokeWidth={2.4} />
                </span>
              </button>
            </MagneticButton>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={`details-${project.id}`}
                key="details"
                initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mb-3 rounded-xl border border-border/80 bg-bg/45 px-3 py-2.5 md:hidden">
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-text-dim">
                    / Architecture Flow
                  </div>
                  <div className="flex flex-wrap items-center gap-1 font-mono text-[9.5px] text-text">
                    {project.flow.map((step, idx) => (
                      <span key={step} className="inline-flex items-center gap-1">
                        {idx > 0 && (
                          <ArrowRight
                            size={9}
                            className="shrink-0 text-accent"
                            aria-hidden
                          />
                        )}
                        <span className="rounded bg-panel-2/80 px-1.5 py-0.5 text-text-mute">
                          {step}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-4 sm:grid-cols-2">
                  <DetailTile
                    label="Objective & Problem"
                    body={project.objectiveProblem}
                  />
                  <DetailTile
                    label="Solution & Engineering Decisions"
                    body={project.solutionDecisions}
                  />
                  <DetailTile
                    label="Reliability & Security"
                    body={project.reliability}
                  />
                  <DetailTile
                    label="Outcome & Status"
                    body={project.outcome}
                    accent
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-inset ring-accent/40 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function DetailTile({
  label,
  body,
  accent = false,
}: {
  label: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-3.5",
        accent
          ? "border-accent/35 bg-accent/5"
          : "border-border/70 bg-bg/50",
      )}
    >
      <div
        className={cn(
          "font-mono text-[9px] uppercase tracking-[0.24em]",
          accent ? "text-accent" : "text-text-dim",
        )}
      >
        / {label}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-text-mute">{body}</p>
    </div>
  );
}

function ProjectVisual({
  project,
  y,
  scale,
  reverse,
  reduce,
}: {
  project: Project;
  y: import("framer-motion").MotionValue<number> | number;
  scale: import("framer-motion").MotionValue<number> | number;
  reverse: boolean;
  reduce: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex min-h-[280px] w-full min-w-0 flex-col justify-center overflow-hidden border-b border-border bg-bg md:min-h-[440px] [direction:ltr]",
        reverse ? "md:border-b-0 md:border-l" : "md:border-b-0 md:border-r",
      )}
    >
      {/* Ambient parallax background only — diagram remains in clean flow */}
      <motion.div
        style={{ y, scale }}
        className="pointer-events-none absolute inset-0 origin-center"
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent" />
        <div className="absolute -right-1/4 top-1/2 h-[120%] w-[120%] -translate-y-1/2 bg-radial-glow opacity-70" />
      </motion.div>

      <div className="absolute left-4 right-4 top-3.5 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-text-mute sm:left-6 sm:right-6 sm:top-5">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
          {project.index}
        </span>
        <span className="truncate">/ {project.tagline}</span>
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col justify-center px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
        {project.id === "rag" && <RagVisual reduce={reduce} />}
        {project.id === "governance" && <LlmOpsVisual reduce={reduce} />}
        {project.id === "sdk" && <DevelopmentVisual reduce={reduce} />}
        {project.id === "teams" && <AgentVisual reduce={reduce} />}
        {project.id === "vision" && <VisionVisual reduce={reduce} />}
      </div>
    </div>
  );
}

function StreamDivider({
  label,
  reduce,
}: {
  label: string;
  reduce: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 w-1/3 bg-accent"
          />
        )}
      </span>
      <span className="inline-flex max-w-[88%] items-center gap-1.5 rounded-full border border-accent/40 bg-bg/95 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.15em] text-accent sm:px-3 sm:text-[9px] sm:tracking-[0.18em]">
        {!reduce && (
          <motion.span
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          />
        )}
        <span className="truncate">{label}</span>
      </span>
      <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-100%", "220%"] }}
            transition={{
              duration: 2.1,
              delay: 1.05,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-y-0 w-1/3 bg-accent"
          />
        )}
      </span>
    </div>
  );
}

function RagVisual({ reduce }: { reduce: boolean }) {
  const ingestion = [
    { step: "01", label: "Documents" },
    { step: "02", label: "Metadata & ACL" },
    { step: "03", label: "Chunk & Embed" },
    { step: "04", label: "Vector Index" },
  ];
  const queryStages = [
    "User Query",
    "Rephrasing",
    "Permission Filter",
    "Authorized Retrieval",
  ];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3.5">
      {/* Ingestion Rail — clean 4-node grid without outer card nesting */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.22em]">
          <span className="text-text-mute">/ Document Ingestion</span>
          <span className="text-accent">Indexed + ACL</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ingestion.map((item, i) => {
            const isIndex = i === ingestion.length - 1;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.06 }}
                className={cn(
                  "rounded-xl border px-2.5 py-2 transition-colors",
                  isIndex
                    ? "border-accent/55 bg-accent/15 text-accent"
                    : "border-border bg-panel/80 text-text",
                )}
              >
                <div className="font-mono text-[8.5px] text-accent">{item.step}</div>
                <div className="mt-0.5 font-mono text-[10px] leading-snug">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <StreamDivider label="Vector Index → Authorized Retrieval" reduce={reduce} />

      {/* Query-Time Hero Panel */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/45 bg-panel/85 p-4 shadow-[0_0_28px_rgba(var(--accent-rgb),0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
          <span className="flex items-center gap-1.5">
            <Sparkles size={12} />
            <span>Query-Time Pipeline</span>
          </span>
          <span className="text-text-dim">Context Cache</span>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {queryStages.map((stage, i) => (
            <div
              key={stage}
              className={cn(
                "rounded-lg border px-2 py-1.5 text-center font-mono text-[9.5px] leading-tight",
                i === queryStages.length - 1
                  ? "border-accent/45 bg-accent/10 text-accent"
                  : "border-border/80 bg-bg/70 text-text-mute",
              )}
            >
              {stage}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-2 pt-1">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-dim">
              Context Assembly · LLM
            </div>
            <div className="mt-0.5 font-display text-2xl leading-none tracking-tight text-text">
              Grounded Response
            </div>
          </div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-accent">
            Pre-LLM RBAC
          </span>
        </div>

        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        )}
      </div>
    </div>
  );
}

function LlmOpsVisual({ reduce }: { reduce: boolean }) {
  const bars = [38, 64, 52, 78, 45, 70, 58, 86, 49, 72, 60, 80];
  const lifecycle = [
    "User Request",
    "Authorized Exec",
    "Eval",
    "Confidence Gate",
  ];
  const controls = [
    "RBAC & Auth",
    "Eval & Quality",
    "Audit Logging",
    "Observability",
    "Token & Cost",
    "Responsible AI",
  ];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3.5">
      {/* Equalizer Wave */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-text-mute">
          <span className="flex items-center gap-1.5 text-accent">
            <Layers size={12} />
            Governance Signals
          </span>
          <span className="text-text-dim">Illustration</span>
        </div>
        <div className="grid h-12 grid-cols-12 items-end gap-1.5">
          {bars.map((h, i) => {
            const isPeak = i === 7 || i === 3 || i === 11;
            return (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  reduce || !isPeak ? undefined : { scaleY: [1, 0.65, 1] }
                }
                transition={
                  !reduce && isPeak
                    ? {
                        duration: 2.0,
                        delay: i * 0.22,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : { delay: i * 0.03, duration: 0.5, ease: "circOut" }
                }
                style={{ height: `${h}%`, transformOrigin: "bottom" }}
                className={cn(
                  "rounded-sm",
                  isPeak
                    ? "bg-accent shadow-[0_0_12px_rgba(var(--accent-rgb),0.55)]"
                    : "bg-panel-3",
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Primary Execution Lifecycle Focal Card */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/45 bg-panel/85 p-3.5 shadow-[0_0_24px_rgba(var(--accent-rgb),0.14)]">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
          <span>/ Execution Lifecycle</span>
          <span className="text-text-dim">Output or Human Review</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {lifecycle.map((stage, i) => (
            <div
              key={stage}
              className={cn(
                "rounded-lg border px-2 py-1.5 text-center font-mono text-[9.5px] leading-tight",
                i === lifecycle.length - 1
                  ? "border-accent/45 bg-accent/10 text-accent"
                  : "border-border/80 bg-bg/70 text-text-mute",
              )}
            >
              {stage}
            </div>
          ))}
        </div>
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        )}
      </div>

      {/* Cross-Cutting Controls Across All Stages */}
      <div>
        <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-text-dim">
          / Cross-Cutting Controls Across Every Stage
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {controls.map((ctrl, i) => (
            <motion.div
              key={ctrl}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-lg border border-border bg-panel/75 px-2.5 py-1.5 text-center font-mono text-[9.5px] text-text-mute"
            >
              {ctrl}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DevelopmentVisual({ reduce }: { reduce: boolean }) {
  const prep = ["Requirements", "Repo Context", "Structured Plan"];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3.5">
      {/* Top Tier: Input & Context */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-text-mute">
            <Workflow size={12} className="text-accent" />
            <span>Spec &amp; Context</span>
          </span>
          <span className="text-accent">Cursor · Claude Code</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {prep.map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-border bg-panel/80 px-2 py-2 sm:px-3"
            >
              <span className="font-mono text-[8.5px] text-accent">0{i + 1}</span>
              <div className="mt-0.5 font-mono text-[9.5px] leading-tight text-text sm:text-[10px]">
                {label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Center Focal Card: Generation & Playwright Validation */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/45 bg-panel/85 p-3.5 shadow-[0_0_28px_rgba(var(--accent-rgb),0.14)] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
          <span className="flex items-center gap-1.5">
            <ListChecks size={12} />
            <span>MCP · n8n · Azure DevOps</span>
          </span>
          <span className="text-text-dim">Automated SDLC</span>
        </div>
        <div className="mt-1.5 font-display text-xl leading-none tracking-tight text-text sm:mt-2 sm:text-2xl">
          Generate → Playwright Test
        </div>
        <div className="mt-1 text-xs text-text-mute">
          Standards-aligned code changes validated before review
        </div>
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        )}
      </div>

      {/* Bottom Tier: Feedback Loop vs Controlled Git */}
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-accent/35 bg-accent/10 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
          <RefreshCw
            size={13}
            className={cn("shrink-0 text-accent", !reduce && "animate-spin")}
            style={{ animationDuration: "6s" }}
          />
          <div className="font-mono text-[9.5px] leading-tight text-text sm:text-[10px]">
            Failure Feedback → Refine
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-panel/80 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
          <div className="font-mono text-[9.5px] leading-tight text-text sm:text-[10px]">
            Controlled Git Ops
          </div>
          <GitBranch size={14} className="shrink-0 text-accent" />
        </div>
      </div>
    </div>
  );
}

function AgentVisual({ reduce }: { reduce: boolean }) {
  const services = ["Business APIs", "Database Ops", "Onboarded Apps"];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3.5">
      {/* Top Focal Hub */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/45 bg-panel/85 p-4 text-center shadow-[0_0_28px_rgba(var(--accent-rgb),0.15)]">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-accent">
            <Waypoints size={13} />
            <span>Plain Python · OpenAI Python SDK</span>
          </span>
          <span className="text-text-dim">Direct Control</span>
        </div>
        <div className="mt-2.5 font-display text-2xl leading-none tracking-tight text-text sm:text-3xl">
          Custom Agent Orchestrator
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] text-text-mute">
          <span>User Intent</span>
          <span className="text-accent">·</span>
          <span>Context &amp; State</span>
          <span className="text-accent">·</span>
          <span>Tool Selection</span>
        </div>
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        )}
      </div>

      <StreamDivider label="Auth · RBAC · Authorized MCP Tools" reduce={reduce} />

      {/* Bottom Connected Enterprise Apps */}
      <div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {services.map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-panel/80 px-2 py-2 text-center font-mono text-[9px] text-text sm:px-3 sm:py-2.5 sm:text-[10px]"
            >
              {!reduce && (
                <motion.span
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{
                    duration: 1.8,
                    delay: i * 0.45,
                    repeat: Infinity,
                  }}
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
              )}
              <span className="truncate">{label}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] text-text-mute sm:text-[9.5px]">
          <span>Controlled Action Execution → Contextual Response</span>
          <span className="text-accent">RBAC Validated</span>
        </div>
      </div>
    </div>
  );
}

function VisionVisual({ reduce }: { reduce: boolean }) {
  const frames = [
    { label: "YOLO", sub: "Detection", boxX: ["14%", "26%", "14%"] },
    { label: "SAM 3", sub: "Segmentation", boxX: ["34%", "44%", "34%"] },
    { label: "Deep OC-SORT", sub: "Tracking", boxX: ["50%", "64%", "50%"] },
  ];

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-3.5">
      {/* Shared CV Perception Viewport */}
      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-accent">
            <ScanLine size={12} />
            <span>Video Perception HUD</span>
          </span>
          <span className="text-text-dim">Personal Exploration</span>
        </div>

        <div className="relative grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
          {frames.map((step, i) => (
            <div key={step.label} className="bg-panel/85">
              <div aria-hidden className="relative h-16 border-b border-border bg-grid">
                <motion.span
                  animate={
                    reduce
                      ? undefined
                      : { left: step.boxX, opacity: [0.7, 1, 0.7] }
                  }
                  transition={{
                    duration: 3.2,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ left: step.boxX[0] }}
                  className="absolute top-4 h-7 w-7 border border-accent bg-accent/15 shadow-[0_0_10px_rgba(var(--accent-rgb),0.25)]"
                />
              </div>
              <div className="px-1.5 py-2 text-center">
                <div className="truncate font-mono text-[9.5px] text-text">
                  {step.label}
                </div>
                <div className="truncate font-mono text-[8px] text-text-dim">
                  {step.sub}
                </div>
              </div>
            </div>
          ))}
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ y: [0, 62, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-accent/70"
            />
          )}
        </div>
      </div>

      {/* Challenge & Study Strip */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-text-mute">
        {[
          "Temporal Context",
          "Low Light",
          "Occlusion",
          "Latency",
          "InsightFace · ArcFace",
        ].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-panel/75 px-2.5 py-0.5"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Proposed VLM Reasoning & Event Index */}
      <div className="rounded-2xl border border-dashed border-accent/45 bg-panel/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
              VLM Reasoning → Structured Events
            </div>
            <div className="mt-1 font-display text-2xl leading-none tracking-tight text-text">
              Searchable Intelligence
            </div>
          </div>
          <span className="rounded-full border border-dashed border-border bg-bg/80 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-text-mute">
            Proposed · Not Deployed
          </span>
        </div>
        <div className="mt-2 font-mono text-[9.5px] text-text-dim">
          Kafka (Proposed Event Stream) · Milvus (Proposed Vector Index)
        </div>
      </div>
    </div>
  );
}
