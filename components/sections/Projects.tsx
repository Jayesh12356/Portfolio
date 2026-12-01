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
        "relative aspect-[4/3] min-h-80 w-full min-w-0 overflow-hidden border-b border-border bg-bg md:aspect-auto [direction:ltr]",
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
  return (
    <div className="absolute inset-0 grid place-items-center px-4 pt-9 sm:px-8">
      <div className="relative w-full max-w-md">
        <div className="grid grid-cols-3 gap-2">
          {[
            "Contracts",
            "Financials",
            "Summaries",
            "Metadata",
            "Role ACL",
            "Personal ACL",
          ].map((d, i) => (
            <motion.div
              key={d}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="rounded-md border border-border bg-panel/85 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-text-mute"
            >
              {d}
            </motion.div>
          ))}
        </div>

        <div className="my-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
          <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
            {!reduce && (
              <motion.span
                aria-hidden
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 w-1/3 bg-accent"
              />
            )}
          </span>
          <span>Permission filter · Context cache</span>
          <span className="relative h-px flex-1 overflow-hidden bg-accent/35">
            {!reduce && (
              <motion.span
                aria-hidden
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 2.4,
                  delay: 1.2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 w-1/3 bg-accent"
              />
            )}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="rounded-xl border border-accent/40 bg-bg/85 p-4 shadow-[0_0_24px_rgba(var(--accent-rgb),0.22)]"
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            <span className="flex items-center gap-2">
              <Sparkles size={12} />
              <span>Grounded generation</span>
            </span>
            <span className="text-[9px] text-text-dim">Query rephraser</span>
          </div>
          <div className="mt-2 font-display text-2xl tracking-tight">
            Answer with context
          </div>
          <div className="mt-1 text-xs text-text-mute">
            Scoped strictly to authorized enterprise documents
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function LlmOpsVisual({ reduce }: { reduce: boolean }) {
  const bars = [38, 64, 52, 78, 45, 70, 58, 82, 49, 66];
  return (
    <div className="absolute inset-0 grid place-items-center px-4 pt-9 sm:px-8">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-text-mute">
          <span className="flex items-center gap-2 text-accent">
            <Layers size={12} />
            Governance signals
          </span>
          <span>Control plane · Illustration</span>
        </div>

        <div className="mt-4 grid h-16 grid-cols-10 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.04, duration: 0.5, ease: "circOut" }}
              style={{ height: `${h}%`, transformOrigin: "bottom" }}
              className={cn(
                "rounded-sm",
                i === 7 || i === 3
                  ? "bg-accent shadow-[0_0_12px_rgba(var(--accent-rgb),0.55)]"
                  : "bg-panel-3",
                !reduce && i === 7 && "animate-pulse",
              )}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
          {[
            { label: "Eval", value: "Test Cases" },
            { label: "Routing", value: "Human Loop" },
            { label: "Control", value: "RBAC + Cost" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
              className="min-w-0 rounded-md border border-border bg-panel/85 p-2.5"
            >
              <div className="text-[9px] text-text-mute">{s.label}</div>
              <div className="mt-1 font-display text-lg leading-tight text-text">
                {s.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DevelopmentVisual({ reduce }: { reduce: boolean }) {
  const stages = [
    { label: "Requirement analysis & planning", meta: "Cursor · Claude Code", icon: Workflow },
    { label: "Code generation via MCP & n8n", meta: "Repo standards · Azure DevOps", icon: GitBranch },
    { label: "Playwright test & refinement", meta: "Automated feedback loop", icon: ListChecks },
  ];
  return (
    <div className="absolute inset-0 mx-auto flex max-w-md flex-col justify-center px-5 pt-10 sm:px-8">
      <div className="space-y-2.5">
        {stages.map(({ label, meta, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="relative"
          >
            {i < stages.length - 1 && (
              <span className="absolute -bottom-2.5 left-5 z-0 h-2.5 w-px bg-accent/60" />
            )}
            <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-border bg-panel/90 px-3.5 py-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Icon size={14} />
                </span>
                <div className="min-w-0">
                  <div className="truncate font-mono text-[11px] text-text">
                    {label}
                  </div>
                  <div className="truncate font-mono text-[9px] text-text-dim">
                    {meta}
                  </div>
                </div>
              </div>
              <span className="font-mono text-[9px] text-accent">
                0{i + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-3 flex items-center justify-between rounded-lg border border-accent/35 bg-accent/10 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-accent"
      >
        <span className="flex items-center gap-2">
          <RefreshCw
            size={11}
            className={reduce ? undefined : "animate-spin"}
            style={{ animationDuration: "6s" }}
          />
          <span>Failure feedback → Refine → Controlled Git</span>
        </span>
      </motion.div>
    </div>
  );
}

function AgentVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 mx-auto flex max-w-md flex-col items-center justify-center px-5 pt-9 sm:px-8">
      <div className="w-full rounded-2xl border border-accent/45 bg-panel/90 px-4 py-3 text-center shadow-[0_0_24px_rgba(var(--accent-rgb),0.15)]">
        <div className="flex items-center justify-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
          <Waypoints size={13} />
          <span>Plain Python · OpenAI SDK</span>
        </div>
        <div className="mt-1 font-display text-2xl tracking-tight">
          Custom Agent Orchestrator
        </div>
        <div className="mt-0.5 font-mono text-[10px] text-text-mute">
          Intent · State · Tool selection
        </div>
      </div>

      <div className="relative flex h-6 w-px items-center justify-center bg-accent/50">
        {!reduce && (
          <motion.span
            aria-hidden
            animate={{ y: [-10, 10] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]"
          />
        )}
      </div>

      <div className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-bg/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
        <ShieldCheck size={11} />
        <span>Auth · RBAC · Authorized MCP Tools</span>
      </div>

      <div className="mt-3 grid w-full grid-cols-3 gap-2">
        {["Business APIs", "Database Ops", "Onboarded Apps"].map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="rounded-lg border border-border bg-panel/85 px-2 py-2.5 text-center font-mono text-[10px] text-text-mute"
          >
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function VisionVisual({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 mx-auto flex max-w-md flex-col justify-center px-5 pt-9 sm:px-8">
      <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
        <span className="flex items-center gap-1.5">
          <ScanLine size={13} />
          Proposed video pipeline
        </span>
        <span className="text-[9px] text-text-dim">Exploration</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "YOLO · SAM 3", sub: "Detect & Segment", boxLeft: "18%" },
          { label: "Deep OC-SORT", sub: "Track Objects", boxLeft: "42%" },
          { label: "VLM · Milvus", sub: "Events & Search", boxLeft: "56%" },
        ].map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.14 }}
            className="overflow-hidden rounded-lg border border-border bg-panel/85"
          >
            <div aria-hidden className="relative h-14 border-b border-border bg-grid">
              <motion.span
                animate={
                  reduce
                    ? undefined
                    : { opacity: [0.65, 1, 0.65], scale: [0.96, 1.04, 0.96] }
                }
                transition={{
                  duration: 2.4,
                  delay: i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-3.5 h-6 w-6 border border-accent bg-accent/15"
                style={{ left: step.boxLeft }}
              />
              {!reduce && (
                <motion.span
                  animate={{ y: [0, 50, 0] }}
                  transition={{
                    duration: 3.2,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-x-0 top-0 h-px bg-accent/60"
                />
              )}
            </div>
            <div className="px-1.5 py-2 text-center">
              <div className="truncate font-mono text-[9px] text-text">
                {step.label}
              </div>
              <div className="truncate font-mono text-[8px] text-text-dim">
                {step.sub}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-text-dim">
        {["Low Light", "Occlusion", "Latency", "Kafka · Searchable Events"].map((tag) => (
          <span
            key={tag}
            className="rounded border border-border/80 bg-panel/70 px-2 py-0.5"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
