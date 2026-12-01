import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export const profile = {
  name: "Jayesh Koli",
  title: "Enterprise AI & GenAI Engineer",
  headline: "Agentic AI · LLMs · RAG · MCP · Backend & Cloud",
  location: "Navi Mumbai, Maharashtra, India",
  email: "jkoli6704@gmail.com",
  phone: "+91 93724 68778",
  linkedin: "https://www.linkedin.com/in/jayesh-koli-042357227/",
  github: "https://github.com/Jayesh12356",
  intro:
    "At Jio Platforms Limited, I engineer enterprise AI systems connecting LLM reasoning, Python agent orchestration, MCP tool integrations, and role-aware RAG with reliable backend architecture.",
  about: [
    "I joined Jio Platforms Limited in June 2022 building scalable backend services for finance, procurement, and corporate operations. Working with deterministic approval rules, access boundaries, and asynchronous events shaped how I architect AI systems today.",
    "My work spans Generative AI, Agentic AI, LLMs, RAG, MCP, and AI-powered developer automation — complemented by hands-on exploration of Computer Vision, Vision Language Models (VLMs), and multimodal AI.",
    "Alongside industry work, I completed my M.Tech in Software Systems at BITS Pilani. I approach AI as an end-to-end systems engineering discipline grounded in Python, distributed systems, cloud-native architecture, security, governance, and cost-efficient execution.",
  ],
};

export const socials = [
  { label: "GitHub", value: "Jayesh12356", href: profile.github, icon: Github },
  { label: "LinkedIn", value: profile.name, href: profile.linkedin, icon: Linkedin },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
];

export const contactPills = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: Phone,
  },
  { label: "GitHub", value: "Jayesh12356", href: profile.github, icon: Github },
  { label: "LinkedIn", value: profile.name, href: profile.linkedin, icon: Linkedin },
  { label: "Location", value: profile.location, icon: MapPin, href: undefined },
];

export type ExpertiseDomain = {
  id: string;
  title: string;
  focus: string;
  status: string;
  detail: string;
  stack: string[];
};

export const expertise: ExpertiseDomain[] = [
  {
    id: "genai-llm",
    title: "Generative AI & LLM Engineering",
    focus: "Grounded LLMs",
    status: "Enterprise Core",
    detail:
      "Designing role-scoped RAG pipelines, document chunking, vector indexing, query rephrasing, and conversational context caching for reliable enterprise grounding.",
    stack: [
      "LLMs",
      "RAG",
      "Embeddings",
      "pgvector",
      "FAISS",
      "Metadata Filtering",
      "Prompt Orchestration",
    ],
  },
  {
    id: "agentic-mcp",
    title: "Agentic AI & MCP",
    focus: "Tool Orchestration",
    status: "Enterprise Core",
    detail:
      "Building custom plain-Python orchestrators with the OpenAI SDK and Model Context Protocol (MCP) to expose enterprise APIs and databases as authorized tools.",
    stack: [
      "OpenAI SDK",
      "MCP",
      "Tool Calling",
      "Context Management",
      "Python Agents",
      "LangGraph",
      "CrewAI",
    ],
  },
  {
    id: "vision-multimodal",
    title: "Computer Vision & Multimodal AI",
    focus: "Visual Perception",
    status: "Active Exploration",
    detail:
      "Exploring how detection, tracking, and vision-language models convert sequential video frames into searchable event context under latency and occlusion constraints.",
    stack: [
      "Computer Vision",
      "VLMs",
      "Multimodal AI",
      "Object Detection",
      "Video Analytics",
      "Milvus",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation & Software Engineering",
    focus: "Agentic DevOps",
    status: "Enterprise Core",
    detail:
      "Wiring repository context, planning, code generation, and Playwright test feedback loops so business requirements become validated, Git-reviewed code changes.",
    stack: [
      "Claude Code",
      "Cursor",
      "n8n",
      "Azure DevOps",
      "Playwright",
      "Git",
      "Transformers",
    ],
  },
  {
    id: "backend-distributed",
    title: "Backend & Distributed Systems",
    focus: "Core Architecture",
    status: "4+ Yrs Foundation",
    detail:
      "Engineering resilient REST APIs, event-driven messaging, and compliance-sensitive finance and procurement workflows backed by deterministic rules and SAP.",
    stack: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Kafka",
      "RabbitMQ",
      "PostgreSQL",
      "Redis",
      "SAP",
      "Frappe",
    ],
  },
  {
    id: "cloud-infra",
    title: "Cloud & AI Infrastructure",
    focus: "Scalable Runtimes",
    status: "Infrastructure",
    detail:
      "Containerizing AI and backend services across relational, document, and vector data stores with clean deployment boundaries for cloud-native enterprise workloads.",
    stack: [
      "Docker",
      "Kubernetes",
      "Azure",
      "AWS",
      "MongoDB",
      "MariaDB",
      "Oracle",
      "REST APIs",
    ],
  },
  {
    id: "governance-reliability",
    title: "AI Governance & Reliability",
    focus: "Trustworthy Systems",
    status: "Cross-Platform",
    detail:
      "Embedding curated test-case evaluation, confidence-based routing, human-in-the-loop approvals, RBAC boundaries, auditability, and token-aware cost control across workflows.",
    stack: [
      "LLM Evaluation",
      "Human-in-the-Loop",
      "Confidence Routing",
      "RBAC",
      "Auditability",
      "Observability",
      "Token Optimization",
    ],
  },
];

export const supportingCapabilities = {
  frontend: ["JavaScript", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  learning: [
    "Multimodal RAG",
    "Persistent Agent Memory",
    "Model Serving & Quantization",
    "Fine-Tuning (LoRA / PEFT)",
  ],
};

export const skillTape = [
  "Generative AI",
  "Agentic AI",
  "LLMs",
  "RAG",
  "MCP",
  "Python",
  "OpenAI SDK",
  "Claude Code",
  "Tool Calling",
  "Embeddings",
  "AI Governance",
  "Computer Vision",
  "VLMs",
];

export const skillTapeSecondary = [
  "FastAPI",
  "Node.js",
  "n8n",
  "Cursor",
  "Playwright",
  "Azure DevOps",
  "pgvector",
  "Milvus",
  "FAISS",
  "Kafka",
  "RabbitMQ",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kubernetes",
  "SAP Integration",
  "RBAC",
  "Human-in-the-Loop",
];

export const careerStages = [
  "Backend Engineering",
  "Distributed Systems",
  "Applied GenAI & Agents",
  "Vision & Multimodal",
];

export const roles = [
  {
    title: "Software Developer Engineer II",
    domain: "Enterprise AI & GenAI",
    period: "Jul 2023 – Present",
    summary:
      "Designing and engineering enterprise AI systems combining Generative AI, agent orchestration, intelligent automation, and scalable backend architecture across finance, procurement, and corporate services.",
    highlights: [
      "Built plain-Python agent workflows with LLM SDKs, MCP tool calling, state management, and controlled execution.",
      "Developed an agentic software engineering SDK integrating Claude Code, Cursor, MCP, n8n, Azure DevOps, and Playwright validation.",
      "Engineered role-aware document intelligence with embeddings, metadata pre-filtering, and conversational context caching.",
      "Implemented LLM evaluation, confidence-based routing, human-in-the-loop oversight, RBAC, and cost-aware execution controls.",
    ],
    skills: ["Generative AI", "Agentic AI", "LLMs", "Python", "RAG", "MCP"],
  },
  {
    title: "Software Developer Engineer I",
    domain: "Backend Engineering",
    period: "Jun 2022 – Jun 2023",
    summary:
      "Developed scalable enterprise backend services and distributed workflows for finance, procurement, and internal corporate platforms.",
    highlights: [
      "Built Node.js, Express.js, and Frappe/Python REST APIs with role-based access controls and enterprise validation rules.",
      "Contributed to RabbitMQ and Node.js event-driven services powering real-time dashboards and asynchronous notifications.",
    ],
    skills: ["Backend Development", "Node.js", "Python", "REST APIs", "RabbitMQ"],
  },
];

// Reported enterprise platform outcomes across the Jio Platforms tenure.
export const impact = [
  {
    metric: "30%",
    metricLabel: "Response times",
    scope: "Backend & Architecture",
    text: "Improved system response times through backend architectural and performance optimizations.",
  },
  {
    metric: "25%",
    metricLabel: "Workflow efficiency",
    scope: "Applied ML + SAP",
    text: "Improved efficiency in non-purchase-order financial workflows by combining ML-assisted classification, deterministic rules, SAP approvals, and human oversight.",
  },
  {
    metric: "20%",
    metricLabel: "Procurement cycles",
    scope: "Financial Platform",
    text: "Reduced procurement cycle times through engineering work on a scalable enterprise financial management platform.",
  },
  {
    metric: "35%",
    metricLabel: "Delivery latency",
    scope: "Event-Driven Services",
    text: "Improved information delivery latency using RabbitMQ and Node.js event-driven services for real-time dashboards and notifications.",
  },
  {
    metric: "10k+",
    metricLabel: "Enterprise users",
    scope: "Platform Scale",
    text: "Enterprise platforms across finance, procurement, and corporate services supported across Jio with strict RBAC data boundaries.",
  },
];

export type Project = {
  id: "sdk" | "teams" | "rag" | "vision" | "governance";
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  status: string;
  statusTone: "enterprise" | "initiative" | "exploration";
  summary: string;
  flow: string[];
  problemSolution: string;
  architecture: string;
  reliability: string;
  outcome: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "sdk",
    index: "01",
    title: "AI Development SDK",
    subtitle: "Agentic Software Engineering Platform",
    tagline: "Agentic AI · Developer automation · MCP",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Converts functional business requirements into planned, validated, and testable code changes aligned with repository standards.",
    flow: ["Requirements", "Plan", "Generate", "Validate / Test", "Refine", "Controlled Git"],
    problemSolution:
      "Manual handoffs between business specs, coding standards, and verification slow delivery. Built a multi-stage agentic workflow linking requirement analysis, planning, code generation, and refinement.",
    architecture:
      "Integrates Cursor, Claude, Claude Code, MCP tools, n8n workflows, and Azure DevOps to supply repository-aware context, architectural constraints, and tool execution across stages.",
    reliability:
      "Automated Playwright validation runs execute against generated changes; test failures feed directly back into iterative refinement before controlled Git commits reach human review.",
    outcome:
      "Establishes structured, repeatable, and reviewable AI-assisted software delivery within enterprise engineering standards.",
    stack: ["Python", "Claude Code", "Cursor", "MCP", "n8n", "Azure DevOps", "Playwright", "Git"],
  },
  {
    id: "teams",
    index: "02",
    title: "TeamsMind",
    subtitle: "Enterprise Agentic AI & MCP Platform",
    tagline: "AI agents · Enterprise integration",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Unified conversational interface allowing employees to query information and execute actions across multiple onboarded enterprise applications.",
    flow: ["User Request", "Python Orchestrator", "Authorized MCP Tools", "Enterprise Services", "Response"],
    problemSolution:
      "Employees navigate fragmented internal portals to look up records or trigger workflows. Built a single conversational platform connecting natural-language intent to real enterprise operations.",
    architecture:
      "Custom agent orchestrator implemented in plain Python using the OpenAI Python SDK for explicit control over tool selection, conversation state, and execution flow, backed by MCP integrations exposing APIs and databases.",
    reliability:
      "Every MCP tool invocation is gated by authentication, RBAC authorization, and strict input validation as new business applications are onboarded.",
    outcome:
      "Delivers unified, permission-scoped conversational and action-oriented access across connected enterprise systems.",
    stack: ["Python", "OpenAI SDK", "MCP", "Tool Calling", "REST APIs", "RBAC"],
  },
  {
    id: "rag",
    index: "03",
    title: "Contract & Financial Document Intelligence",
    subtitle: "Enterprise Document AI & RAG",
    tagline: "GenAI · Role-aware RAG",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Role-aware document assistant helping employees locate and interpret contract terms and financial guidance strictly within their access permissions.",
    flow: ["Documents", "Ingestion & Index", "Authorized Retrieval", "Context Cache", "Grounded Answer"],
    problemSolution:
      "Searching dense contractual and financial repositories manually is slow, while naive RAG risks exposing restricted files or wasting tokens on irrelevant documents.",
    architecture:
      "Combines document ingestion, chunking, embeddings, and vector search with summary- and metadata-driven categorization plus conversational caching for retrieved chunks, vectors, and Q&A.",
    reliability:
      "Enforces role-level and personal-level sharing controls before evidence reaches the LLM, using query rephrasing and structured grounded prompts to curb redundant retrieval and hallucinations.",
    outcome:
      "Accelerates access to relevant contract and policy details while preserving strict privacy boundaries and reducing unnecessary token consumption.",
    stack: ["Python", "RAG", "Embeddings", "Vector Search", "Metadata Filtering", "RBAC"],
  },
  {
    id: "vision",
    index: "04",
    title: "Vision Intelligence",
    subtitle: "Multimodal AI & Real-Time Video Analytics",
    tagline: "Computer vision · VLMs · Proposed pipeline",
    status: "Personal Exploration",
    statusTone: "exploration",
    summary:
      "Exploring how computer vision and vision-language models transform sequential video frames into structured, searchable event descriptions.",
    flow: ["Video Stream", "Detect & Track", "Temporal Reasoning (VLM)", "Searchable Events"],
    problemSolution:
      "Raw video feeds lack semantic structure for fast search or event review. Exploring modular pipelines combining spatial perception with temporal multimodal reasoning.",
    architecture:
      "Proposed architecture pairs object detection, segmentation, and multi-object tracking concepts with VLM scene interpretation and vector similarity indexing for event retrieval.",
    reliability:
      "Focus areas investigate resilience under occlusion, low resolution, varying lighting, inference latency, and edge/compute trade-offs in real-time video streams.",
    outcome:
      "Active personal exploration and proposed portfolio architecture; no production deployment or benchmark metrics are claimed.",
    stack: ["Computer Vision", "Multimodal AI", "VLMs", "Object Detection", "Video Analytics"],
  },
  {
    id: "governance",
    index: "05",
    title: "LLM Evaluation, Monitoring & AI Governance",
    subtitle: "Cross-Platform Reliability Initiative",
    tagline: "LLMOps · Responsible AI · Control plane",
    status: "Cross-Platform Initiative",
    statusTone: "initiative",
    summary:
      "Reliability and governance mechanisms ensuring enterprise AI workflows stay testable, auditable, cost-aware, and safe under human oversight.",
    flow: ["Curated Evals", "Guardrails & RBAC", "Confidence Routing", "Human Review", "Audit Trail"],
    problemSolution:
      "Enterprise finance and compliance workflows cannot rely on unverified LLM outputs or unconstrained tool calls. Designed cross-cutting evaluation and control patterns across AI applications.",
    architecture:
      "Combines curated evaluation test sets, structured grading criteria, production feedback loops, confidence-based routing, and deterministic business-rule checkpoints.",
    reliability:
      "Enforces authentication, authorization, input validation, controlled tool execution, data boundaries, traceability, hallucination mitigation, and token-budget visibility.",
    outcome:
      "Supports trustworthy, auditable, and cost-conscious AI execution across compliance-sensitive enterprise environments.",
    stack: ["LLM Evaluation", "AI Governance", "Human-in-the-Loop", "RBAC", "Observability"],
  },
];

export const education = [
  {
    degree: "M.Tech in Software Systems",
    institute: "BITS Pilani · Work Integrated Learning Programme",
    period: "Jun 2022 – Jun 2026",
    score: "CGPA 8.1",
    detail:
      "Specialization covering software architecture, distributed systems, middleware, stream processing, software-defined networking, and scalable enterprise systems.",
  },
  {
    degree: "Bachelor of Computer Science",
    institute: "Pillai College of Arts, Commerce & Science",
    period: "2019 – 2022",
    score: "CGPA 9.0",
    detail:
      "Core foundation in computer science, software engineering, data structures, algorithms, database management, operating systems, and computer networks.",
  },
  {
    degree: "Higher Secondary — Science (CBSE)",
    institute: "Kendriya Vidyalaya Jr. College",
    period: "Jun 2017 – Mar 2019",
    score: "90%",
    detail:
      "Senior secondary education in Science, Mathematics, and Computer Science fundamentals.",
  },
  {
    degree: "Secondary School (CBSE)",
    institute: "Datta Meghe World Academy School",
    period: "Jun 2016 – Mar 2017",
    score: "92.8%",
    detail:
      "Secondary school education under Central Board of Secondary Education (CBSE).",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
  badge: string;
};

export const certifications: Certification[] = [
  {
    title: "IBM Generative AI Engineering",
    issuer: "Coursera · IBM",
    badge: "GenAI",
  },
  {
    title: "Server Side Development with Node.js, Express and MongoDB",
    issuer: "Coursera",
    date: "Jul 2022",
    badge: "Backend",
  },
  {
    title: "Node.js Essential Training",
    issuer: "LinkedIn",
    date: "Jun 2022",
    badge: "Node.js",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
