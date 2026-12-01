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
          className="mt-10 flex flex-wrap gap-2"
        >
          {projects.map((p) => (
            <a
              key={p.id}
              href={`#project-${p.id}`}
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-panel/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-mute backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <span className="text-accent">{p.index}</span>
              <span>{p.title}</span>
            </a>
          ))}
        </nav>

        <div className="project-list mt-12 flex flex-col gap-8">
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

        <div className="relative flex flex-col justify-between gap-5 p-6 sm:p-8 lg:p-10 [direction:ltr]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-text-mute">
            <span>/ Project · {project.index}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9px]",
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

          <div className="flex flex-col gap-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {project.subtitle}
            </div>
            <h3 className="font-display text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[0.96] tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-mute md:text-base">
              {project.summary}
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-bg/45 px-3.5 py-2.5">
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

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-bg/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-text-mute"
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
        "relative aspect-[4/3] min-h-[440px] w-full min-w-0 overflow-hidden border-b border-border bg-bg md:aspect-auto md:min-h-[470px] [direction:ltr]",
        reverse ? "md:border-b-0 md:border-l" : "md:border-b-0 md:border-r",
      )}
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 origin-center"
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent" />
        <div className="absolute -right-1/4 top-1/2 h-[120%] w-[120%] -translate-y-1/2 bg-radial-glow opacity-70" />

        {project.id === "rag" && <RagVisual reduce={reduce} />}
        {project.id === "governance" && <LlmOpsVisual reduce={reduce} />}
        {project.id === "sdk" && <DevelopmentVisual reduce={reduce} />}
        {project.id === "teams" && <AgentVisual reduce={reduce} />}
        {project.id === "vision" && <VisionVisual reduce={reduce} />}
      </motion.div>

      <div className="absolute left-4 right-4 top-4 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-text-mute">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
          {project.index}
        </span>
        <span className="truncate">/ {project.tagline}</span>
      </div>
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
    "Query Rephrasing",
    "Permission Constraints",
    "Authorized Retrieval",
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
      {/* Top Band: Document Ingestion Pipeline */}
      <div className="relative rounded-2xl border border-border bg-panel/80 p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="text-text-mute">/ Document Ingestion Pipeline</span>
          <span className="text-accent">Indexed + ACL</span>
        </div>

        <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ingestion.map((item, i) => {
            const isIndex = i === ingestion.length - 1;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className={cn(
                  "relative rounded-lg border px-2.5 py-2",
                  isIndex
                    ? "border-accent/55 bg-accent/15 text-accent"
                    : "border-border bg-bg/75 text-text-mute",
                )}
              >
                <div className="font-mono text-[9px] text-accent/80">
                  {item.step}
                </div>
                <div className="mt-0.5 font-mono text-[10px] leading-snug text-text">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Moving ingestion stream rail */}
        <div className="relative mt-3 h-1 w-full overflow-hidden rounded-full bg-border/80">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-40%", "140%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
            />
          )}
        </div>
      </div>

      {/* Middle Bridge: Vector Index -> Authorized Vector Retrieval */}
      <div className="relative my-1 flex items-center gap-3 px-2">
        <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-100%", "220%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/3 bg-accent"
            />
          )}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-bg/95 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent shadow-[0_0_16px_rgba(var(--accent-rgb),0.2)]">
          {!reduce && (
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
          )}
          Vector Index → Authorized Retrieval
        </span>
        <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-100%", "220%"] }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-y-0 w-1/3 bg-accent"
            />
          )}
        </span>
      </div>

      {/* Bottom Band: Query-Time Pipeline & Grounded Response */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="rounded-2xl border border-accent/45 bg-bg/90 p-3.5 shadow-[0_0_28px_rgba(var(--accent-rgb),0.18)] sm:p-4"
      >
        <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span className="flex items-center gap-1.5">
            <Sparkles size={12} />
            <span>Query-Time Pipeline</span>
          </span>
          <span className="text-[9px] text-text-dim">Context Cache</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {queryStages.map((stage, i) => {
            const isAuth = i === queryStages.length - 1;
            return (
              <div
                key={stage}
                className={cn(
                  "rounded-lg border px-2.5 py-2 font-mono text-[10px] leading-snug",
                  isAuth
                    ? "border-accent/50 bg-accent/15 text-accent"
                    : "border-border bg-panel/80 text-text-mute",
                )}
              >
                {stage}
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent/35 bg-panel/90 px-3.5 py-2.5">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
              Context Assembly · LLM Generation
            </div>
            <div className="mt-0.5 font-display text-xl leading-none tracking-tight text-text sm:text-2xl">
              Grounded Response
            </div>
          </div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
            RBAC Enforced Pre-LLM
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function LlmOpsVisual({ reduce }: { reduce: boolean }) {
  const bars = [38, 64, 52, 78, 45, 70, 58, 86, 49, 72, 60, 80, 54, 68];
  const lifecycle = [
    "User Request",
    "Authorized Exec",
    "Response Eval",
    "Confidence Gate",
  ];
  const crossCutting = [
    "RBAC & Authorization",
    "Eval & Quality",
    "Audit Logging",
    "Observability",
    "Token & Cost Monitor",
    "Responsible AI",
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
      {/* Top Band: Governance Signal Telemetry */}
      <div className="rounded-2xl border border-border bg-panel/80 p-3.5 sm:p-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-text-mute">
          <span className="flex items-center gap-1.5 text-accent">
            <Layers size={12} />
            Governance Signals
          </span>
          <span className="text-[9px] text-text-dim">Illustration</span>
        </div>

        <div className="mt-3 grid h-14 grid-cols-14 items-end gap-1.5">
          {bars.map((h, i) => {
            const isPeak = i === 7 || i === 3 || i === 11;
            return (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  reduce || !isPeak
                    ? undefined
                    : { scaleY: [1, 0.72, 1] }
                }
                transition={
                  !reduce && isPeak
                    ? {
                        duration: 2.2,
                        delay: i * 0.2,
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

      {/* Middle Band: Primary Execution Lifecycle */}
      <div className="rounded-2xl border border-accent/45 bg-bg/90 p-3.5 shadow-[0_0_26px_rgba(var(--accent-rgb),0.15)] sm:p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span>/ Execution Lifecycle</span>
          <span className="text-[9px] text-text-dim">Response or Human Review</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {lifecycle.map((stage, idx) => (
            <div
              key={stage}
              className={cn(
                "rounded-lg border px-2.5 py-2 font-mono text-[10px] leading-snug",
                idx === lifecycle.length - 1
                  ? "border-accent/50 bg-accent/15 text-accent"
                  : "border-border bg-panel/80 text-text-mute",
              )}
            >
              {stage}
            </div>
          ))}
        </div>
        <div className="relative mt-2.5 h-1 w-full overflow-hidden rounded-full bg-border/80">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-40%", "140%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
            />
          )}
        </div>
      </div>

      {/* Bottom Band: Cross-Cutting Controls Across All Stages */}
      <div className="rounded-2xl border border-border bg-panel/80 p-3.5 sm:p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-text-dim">
          <span>/ Cross-Cutting Controls</span>
          <span className="text-accent">All Stages</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {crossCutting.map((ctrl, i) => (
            <motion.div
              key={ctrl}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              className="rounded-lg border border-border/80 bg-bg/75 px-2.5 py-1.5 text-center font-mono text-[9.5px] text-text-mute"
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
  const prepStages = [
    { step: "01", label: "Requirements" },
    { step: "02", label: "Repo Context" },
    { step: "03", label: "Structured Plan" },
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
      {/* Top Band: Context & Planning */}
      <div className="rounded-2xl border border-border bg-panel/80 p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-text-mute">
            <Workflow size={12} className="text-accent" />
            <span>Spec &amp; Context Engine</span>
          </span>
          <span className="text-accent">Cursor · Claude Code</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {prepStages.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-lg border border-border bg-bg/75 px-2.5 py-2"
            >
              <div className="font-mono text-[9px] text-accent">{s.step}</div>
              <div className="mt-0.5 font-mono text-[10px] leading-snug text-text">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Middle Band: AI Generation & Playwright Validation */}
      <div className="rounded-2xl border border-accent/45 bg-bg/90 p-3.5 shadow-[0_0_28px_rgba(var(--accent-rgb),0.16)] sm:p-4">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          <span className="flex items-center gap-1.5">
            <ListChecks size={12} />
            <span>Generate &amp; Validate</span>
          </span>
          <span className="text-[9px] text-text-dim">MCP · n8n · Azure DevOps</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-border bg-panel/85 p-2.5">
            <div className="font-mono text-[9px] text-accent">04 · Generate</div>
            <div className="mt-1 font-mono text-[10.5px] text-text">
              Standards-Aligned Code
            </div>
          </div>
          <div className="rounded-xl border border-accent/45 bg-accent/10 p-2.5">
            <div className="font-mono text-[9px] text-accent">05 · Playwright</div>
            <div className="mt-1 font-mono text-[10.5px] text-text">
              Automated Validation
            </div>
          </div>
        </div>
        <div className="relative mt-3 h-1 w-full overflow-hidden rounded-full bg-border/80">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-40%", "140%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
            />
          )}
        </div>
      </div>

      {/* Bottom Band: Feedback Loop & Controlled Git */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-2xl border border-accent/35 bg-accent/10 px-3.5 py-3">
          <RefreshCw
            size={15}
            className={cn("shrink-0 text-accent", !reduce && "animate-spin")}
            style={{ animationDuration: "6s" }}
          />
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              06 · Failure Feedback
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-text">
              Iterative Refine Loop
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-border bg-panel/85 px-3.5 py-3">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-text-dim">
              07 · Controlled Git
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-text">
              Reviewable Changes
            </div>
          </div>
          <GitBranch size={16} className="shrink-0 text-accent" />
        </div>
      </div>
    </div>
  );
}

function AgentVisual({ reduce }: { reduce: boolean }) {
  const apps = [
    { label: "Business APIs", sub: "Enterprise Workflows" },
    { label: "Database Ops", sub: "Controlled Queries" },
    { label: "Onboarded Apps", sub: "Unified Interface" },
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
      {/* Top Band: User Request + Custom Python Orchestrator */}
      <div className="rounded-2xl border border-accent/45 bg-panel/90 p-4 text-center shadow-[0_0_28px_rgba(var(--accent-rgb),0.16)]">
        <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-accent">
            <Waypoints size={13} />
            <span>Plain Python · OpenAI Python SDK</span>
          </span>
          <span className="rounded-full border border-accent/35 bg-accent/10 px-2 py-0.5 text-[8.5px] text-accent">
            Direct Control
          </span>
        </div>
        <div className="mt-2.5 font-display text-2xl leading-none tracking-tight sm:text-3xl">
          Custom Python Orchestrator
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[9.5px] text-text-mute">
          {["User Intent", "Context & State", "Tool Selection"].map((cap) => (
            <div
              key={cap}
              className="rounded-lg border border-border/80 bg-bg/75 px-2 py-1.5"
            >
              {cap}
            </div>
          ))}
        </div>
      </div>

      {/* Middle Bridge: Pre-Execution Authorization Gate */}
      <div className="relative flex items-center gap-3 px-2">
        <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-100%", "220%"] }}
              transition={{ duration: 2.0, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-1/3 bg-accent"
            />
          )}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-bg/95 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-accent">
          <ShieldCheck size={12} />
          <span>Auth · RBAC · Authorized MCP Tools</span>
        </span>
        <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
          {!reduce && (
            <motion.span
              aria-hidden
              animate={{ x: ["-100%", "220%"] }}
              transition={{
                duration: 2.0,
                delay: 1.0,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-y-0 w-1/3 bg-accent"
            />
          )}
        </span>
      </div>

      {/* Bottom Band: Enterprise Applications & Response */}
      <div className="rounded-2xl border border-border bg-bg/85 p-3.5 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          {apps.map((app, i) => (
            <motion.div
              key={app.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="rounded-xl border border-border bg-panel/85 p-2.5 text-center"
            >
              <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-text">
                {!reduce && (
                  <motion.span
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{
                      duration: 2.0,
                      delay: i * 0.45,
                      repeat: Infinity,
                    }}
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                )}
                <span className="truncate">{app.label}</span>
              </div>
              <div className="mt-1 truncate font-mono text-[8.5px] text-text-dim">
                {app.sub}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-accent/35 bg-panel/90 px-3.5 py-2.5">
          <span className="font-mono text-[10px] text-text-mute">
            Controlled Action Execution → Contextual Response
          </span>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
            MCP Bus
          </span>
        </div>
      </div>
    </div>
  );
}

function VisionVisual({ reduce }: { reduce: boolean }) {
  const frames = [
    { label: "YOLO", sub: "Object Detection", boxX: ["14%", "24%", "14%"], id: "OBJ" },
    { label: "SAM 3", sub: "Segmentation", boxX: ["36%", "44%", "36%"], id: "SEG" },
    { label: "Deep OC-SORT", sub: "Multi-Object Track", boxX: ["52%", "64%", "52%"], id: "TRK" },
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between px-4 pb-5 pt-14 sm:px-7 sm:pb-7 sm:pt-16">
      {/* Top Band: Real-Time Frame Perception HUD */}
      <div className="rounded-2xl border border-border bg-panel/80 p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-1.5 text-accent">
            <ScanLine size={12} />
            <span>Video Perception Pipeline</span>
          </span>
          <span className="text-[9px] text-text-dim">Personal Exploration</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {frames.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1 }}
              className="overflow-hidden rounded-xl border border-border bg-bg/85"
            >
              <div aria-hidden className="relative h-20 border-b border-border bg-grid">
                <span className="absolute left-1.5 top-1.5 font-mono text-[7.5px] text-accent/80">
                  {step.id}
                </span>
                <motion.span
                  animate={
                    reduce
                      ? undefined
                      : {
                          left: step.boxX,
                          opacity: [0.7, 1, 0.7],
                        }
                  }
                  transition={{
                    duration: 3.2,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ left: step.boxX[0] }}
                  className="absolute top-6 h-8 w-8 border border-accent bg-accent/15 shadow-[0_0_12px_rgba(var(--accent-rgb),0.25)]"
                />
                {!reduce && (
                  <motion.span
                    animate={{ y: [0, 74, 0] }}
                    transition={{
                      duration: 3.0,
                      delay: i * 0.4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-x-0 top-0 h-px bg-accent/70"
                  />
                )}
              </div>
              <div className="px-2 py-2 text-center">
                <div className="truncate font-mono text-[10px] text-text">
                  {step.label}
                </div>
                <div className="truncate font-mono text-[8.5px] text-text-dim">
                  {step.sub}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Middle Bridge: Temporal Context & Real-World Challenges */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 px-1">
        {[
          "Temporal Context",
          "Low Light",
          "Occlusion",
          "Latency",
          "InsightFace / ArcFace (Study)",
        ].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-panel/85 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-text-mute"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom Band: VLM Reasoning & Proposed Event Indexing */}
      <div className="rounded-2xl border border-accent/40 bg-bg/90 p-3.5 shadow-[0_0_24px_rgba(var(--accent-rgb),0.15)] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
              VLM Reasoning → Structured Events
            </div>
            <div className="mt-1 font-display text-xl leading-none tracking-tight sm:text-2xl">
              Searchable Intelligence
            </div>
          </div>
          <span className="rounded-full border border-dashed border-border bg-panel px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-text-mute">
            Proposed · Not Deployed
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono text-[9.5px] text-text-mute">
          <div className="rounded-lg border border-border/80 bg-panel/80 px-2.5 py-1.5">
            Kafka · Proposed Event Stream
          </div>
          <div className="rounded-lg border border-border/80 bg-panel/80 px-2.5 py-1.5">
            Milvus · Proposed Vector Index
          </div>
        </div>
      </div>
    </div>
  );
}
