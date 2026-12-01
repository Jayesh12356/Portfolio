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
    "With 4+ years of enterprise engineering at Jio Platforms Limited, I architect Generative AI and Agentic AI systems — uniting LLMs, custom Python orchestration, MCP, and role-aware RAG with scalable backend and distributed architecture.",
  about: [
    "Starting in June 2022 with enterprise backend and distributed systems at Jio Platforms Limited, I built finance and procurement services grounded in deterministic rules, access controls, and event-driven reliability.",
    "Today, my work focuses on Generative AI and LLM engineering, custom plain-Python Agentic AI and MCP integrations, permission-aware RAG, and AI-powered software engineering automation — alongside active personal exploration in Computer Vision and multimodal AI.",
    "With an M.Tech in Software Systems from BITS Pilani, I engineer AI solutions end-to-end with security, governance, human oversight, and cost-efficient execution built in.",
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
    focus: "Grounded Retrieval & Generation",
    status: "Production Engineering",
    detail:
      "Designing role-scoped RAG pipelines with document chunking, vector indexing, metadata pre-filtering, query rephrasing, and conversational context caching for grounded outputs.",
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
    focus: "Custom Python Orchestration",
    status: "Production Engineering",
    detail:
      "Implementing plain-Python agent orchestrators using the OpenAI Python SDK for direct control over tool selection, execution flow, state, context, and MCP authorization.",
    stack: [
      "Python",
      "OpenAI Python SDK",
      "MCP",
      "Tool Calling",
      "Context & State",
      "RBAC",
    ],
  },
  {
    id: "vision-multimodal",
    title: "Computer Vision & Multimodal AI",
    focus: "Proposed Pipeline Exploration",
    status: "Personal Exploration",
    detail:
      "Exploring detection, segmentation, multi-object tracking, and Vision Language Models to transform video streams into searchable event context under low-light and latency constraints.",
    stack: [
      "YOLO",
      "SAM 3",
      "Deep OC-SORT",
      "VLMs",
      "InsightFace / ArcFace",
      "Milvus",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation & Software Engineering",
    focus: "Agentic SDLC Workflows",
    status: "Production Engineering",
    detail:
      "Connecting functional requirements, repository standards, planning, code generation, and Playwright validation feedback loops to produce controlled, testable Git changes.",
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
    focus: "Event-Driven Enterprise Core",
    status: "4+ Yrs Foundation",
    detail:
      "Building resilient REST APIs, asynchronous messaging, and SAP-integrated finance and procurement platforms backed by deterministic business rules and strict access boundaries.",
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
    focus: "Data & Container Runtimes",
    status: "Supporting Infrastructure",
    detail:
      "Structuring containerized services alongside relational, document, and vector data stores for reliable cloud-native enterprise deployments.",
    stack: [
      "Docker",
      "Kubernetes",
      "Azure",
      "AWS",
      "MongoDB",
      "MariaDB",
      "Oracle",
    ],
  },
  {
    id: "governance-reliability",
    title: "AI Governance & Reliability",
    focus: "Evaluation & Responsible Control",
    status: "Cross-Platform Initiative",
    detail:
      "Integrating curated evaluation test cases, confidence-based routing, human-in-the-loop reviews, RBAC enforcement, audit trails, and token-aware cost monitoring across AI workflows.",
    stack: [
      "LLM Evaluation",
      "Human-in-the-Loop",
      "Confidence Routing",
      "Auditability",
      "Observability",
      "Token Monitoring",
    ],
  },
];

export const supportingCapabilities = {
  frontend: ["JavaScript", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  frameworks: ["LangGraph (familiarity)", "CrewAI (familiarity)"],
  learning: [
    "Multimodal RAG",
    "Persistent Agent Memory",
    "Model Serving & Quantization",
    "Fine-Tuning (LoRA / QLoRA / PEFT)",
  ],
};

export const skillTape = [
  "Generative AI",
  "Agentic AI",
  "Custom Python Agents",
  "OpenAI Python SDK",
  "MCP",
  "RAG",
  "AI Governance",
  "Claude Code",
  "Cursor",
  "n8n",
  "Playwright",
  "VLMs",
  "Computer Vision",
];

export const skillTapeSecondary = [
  "FastAPI",
  "Node.js",
  "Express.js",
  "Kafka",
  "RabbitMQ",
  "PostgreSQL",
  "Redis",
  "pgvector",
  "Milvus",
  "FAISS",
  "Azure DevOps",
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
      "Architecting enterprise AI systems at Jio Platforms Limited across finance, procurement, and corporate services with custom Python orchestration and scalable, secure backend architecture.",
    highlights: [
      "Built custom plain-Python agent orchestrators with the OpenAI Python SDK, MCP-enabled enterprise tool integrations, state management, and RBAC validation.",
      "Developed an agentic software engineering SDK linking Claude Code, Cursor, MCP, n8n, Azure DevOps, and Playwright validation loops.",
      "Engineered role-aware document intelligence and RAG pipelines with metadata pre-filtering, query rephrasing, and conversational context caching.",
      "Implemented LLM evaluation test cases, confidence-based routing, human-in-the-loop reviews, auditability, and cost-aware token controls.",
    ],
    skills: ["Generative AI", "Agentic AI", "OpenAI SDK", "Python", "RAG", "MCP"],
  },
  {
    title: "Software Developer Engineer I",
    domain: "Backend Engineering",
    period: "Jun 2022 – Jun 2023",
    summary:
      "Built scalable backend services, enterprise REST APIs, and distributed workflows supporting finance, procurement, and internal corporate applications.",
    highlights: [
      "Developed enterprise finance and procurement backend services and REST APIs using Node.js, Express.js, and Frappe/Python.",
      "Integrated SAP approval workflows, deterministic business validation rules, and role-based access controls across corporate applications.",
      "Contributed to RabbitMQ and Node.js asynchronous event-driven services powering real-time dashboards, notifications, and backend performance optimizations.",
    ],
    skills: ["Backend Engineering", "Node.js", "Python", "REST APIs", "SAP", "RabbitMQ"],
  },
];

// Reported tenure-wide enterprise outcomes from resume and professional context.
export const impact = [
  {
    metric: "30%",
    metricLabel: "Response times",
    scope: "Backend Optimization",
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
    text: "Reduced procurement cycle times through work on a scalable enterprise financial management platform.",
  },
  {
    metric: "35%",
    metricLabel: "Delivery latency",
    scope: "Event-Driven Systems",
    text: "Improved information delivery latency using RabbitMQ and Node.js services for real-time dashboards and notifications.",
  },
  {
    metric: "10k+",
    metricLabel: "Enterprise users",
    scope: "Platform Adoption",
    text: "Enterprise platforms across finance, procurement, and corporate services supported company-wide with strict RBAC data boundaries.",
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
  objectiveProblem: string;
  solutionDecisions: string;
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
      "End-to-end agentic development platform turning functional business requirements into planned, validated, and testable Git code changes.",
    flow: [
      "Requirements",
      "Repository Context",
      "Plan",
      "Generate",
      "Validate & Test",
      "Refine",
      "Controlled Git Operations",
    ],
    objectiveProblem:
      "Translating functional specifications into codebase-compliant implementations manually introduces review bottlenecks and drift from repository standards.",
    solutionDecisions:
      "Engineered a multi-stage workflow integrating Claude Code, Cursor, MCP tools, n8n orchestration, and Azure DevOps so repository context and project constraints guide planning and code generation.",
    reliability:
      "Automated Playwright validation executes against generated implementations; test failures feed directly back into iterative refinement prior to controlled Git operations.",
    outcome:
      "Enterprise engineering platform delivering structured, repeatable, and reviewable AI-assisted software delivery without fabricated productivity claims.",
    stack: [
      "Python",
      "Claude Code",
      "Cursor",
      "MCP",
      "n8n",
      "Azure DevOps",
      "Playwright",
      "Git",
    ],
  },
  {
    id: "teams",
    index: "02",
    title: "TeamsMind",
    subtitle: "Enterprise Agentic AI & MCP Platform",
    tagline: "Custom Python agents · MCP · Enterprise integration",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Enterprise conversational AI platform connecting natural-language requests to onboarded business applications through a custom plain-Python orchestrator and MCP.",
    flow: [
      "User Request",
      "Python Agent Orchestrator",
      "Authorized MCP Tools",
      "Enterprise Applications",
      "Response",
    ],
    objectiveProblem:
      "Employees navigate fragmented internal portals to look up enterprise data or execute operational actions, creating friction across business applications.",
    solutionDecisions:
      "Built a custom orchestrator directly in plain Python with the OpenAI Python SDK — retaining explicit control over intent interpretation, tool selection, conversation context, and state without relying on LangChain, LangGraph, or CrewAI — paired with MCP API and database integrations.",
    reliability:
      "Enforces authentication, RBAC authorization, and strict input validation before every MCP tool invocation as enterprise applications are onboarded.",
    outcome:
      "Unified, permission-controlled conversational access and action execution across connected enterprise systems.",
    stack: [
      "Python",
      "OpenAI Python SDK",
      "MCP",
      "Tool Calling",
      "REST APIs",
      "RBAC",
    ],
  },
  {
    id: "rag",
    index: "03",
    title: "Contract & Financial Document Intelligence",
    subtitle: "Enterprise Document AI & Permission-Aware RAG",
    tagline: "GenAI · Role-aware RAG",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Permission-aware document intelligence assistant helping employees interpret contracts and financial guidance strictly within authorized enterprise access scopes.",
    flow: [
      "Documents",
      "Ingestion & Metadata",
      "Chunk & Embed",
      "Permission Filter",
      "Context Cache",
      "Grounded Answer",
    ],
    objectiveProblem:
      "Manual review of dense financial and contractual repositories is slow, while naive RAG pipelines risk exposing unauthorized records or incurring excess token overhead.",
    solutionDecisions:
      "Combines document ingestion, metadata extraction and enrichment, chunking, embeddings, and vector indexing with query rephrasing and conversational context caching across retrieved chunks, vectors, and Q&A.",
    reliability:
      "Enforces role-level and personal-level sharing permissions and summary/metadata scoping before restricted context reaches the LLM, using grounded prompts for hallucination mitigation.",
    outcome:
      "Streamlined access to relevant contractual and financial insights with strict privacy boundaries and reduced redundant retrieval.",
    stack: [
      "Python",
      "RAG",
      "Embeddings",
      "Vector Search",
      "Metadata Filtering",
      "Query Rephrasing",
      "RBAC",
    ],
  },
  {
    id: "vision",
    index: "04",
    title: "Vision Intelligence",
    subtitle: "Multimodal AI & Real-Time Video Analytics",
    tagline: "Personal exploration · Proposed VLM pipeline",
    status: "Personal Exploration",
    statusTone: "exploration",
    summary:
      "Ongoing exploration into transforming raw video streams into structured, searchable event intelligence using computer vision and Vision Language Models.",
    flow: [
      "Video Input",
      "Detection",
      "Segmentation & Tracking",
      "Temporal Context",
      "VLM Reasoning",
      "Structured Events",
      "Searchable Intelligence",
    ],
    objectiveProblem:
      "Raw video feeds lack structured temporal semantics for real-time querying, while real-world streams suffer from low light, occlusion, and tight latency budgets.",
    solutionDecisions:
      "Exploring conceptual and prototype architectures pairing YOLO detection, SAM 3 segmentation, Deep OC-SORT multi-object tracking, VLM temporal reasoning, Kafka event streaming, and Milvus vector retrieval (with InsightFace/ArcFace studied purely as privacy-conscious reference concepts).",
    reliability:
      "Focuses on tracking consistency under occlusion, low-light robustness, real-time inference latency, temporal understanding, and searchable event indexing.",
    outcome:
      "Clearly scoped personal exploration and proposed portfolio architecture — not a completed enterprise production deployment.",
    stack: [
      "Python",
      "YOLO",
      "SAM 3",
      "Deep OC-SORT",
      "VLMs",
      "Multimodal AI",
      "Kafka",
      "Milvus",
      "InsightFace / ArcFace",
    ],
  },
  {
    id: "governance",
    index: "05",
    title: "LLM Evaluation, Monitoring & AI Governance",
    subtitle: "Cross-Platform AI Reliability Initiative",
    tagline: "LLMOps · Responsible AI · Control plane",
    status: "Cross-Platform Initiative",
    statusTone: "initiative",
    summary:
      "Cross-platform reliability, evaluation, and governance mechanisms keeping enterprise AI workflows auditable, cost-aware, and grounded under human oversight.",
    flow: [
      "Curated Evals",
      "Grounding Checks",
      "Confidence Routing",
      "Human-in-the-Loop",
      "RBAC & Audit",
      "Cost Control",
    ],
    objectiveProblem:
      "Compliance-sensitive enterprise workflows cannot depend on unverified LLM outputs, opaque tool calls, or unbounded token costs.",
    solutionDecisions:
      "Established cross-platform governance patterns combining curated evaluation datasets, structured quality and grounding assessment, confidence-based routing, and deterministic business rules.",
    reliability:
      "Enforces RBAC and controlled tool access, human-in-the-loop review gates, auditability, observability traces, token usage monitoring, and cost-aware execution.",
    outcome:
      "Supports trustworthy, auditable enterprise AI execution without fabricating benchmark scores or external compliance certifications.",
    stack: [
      "LLM Evaluation",
      "AI Governance",
      "Human-in-the-Loop",
      "Confidence Routing",
      "RBAC",
      "Observability",
      "Token Monitoring",
    ],
  },
];

export const education = [
  {
    degree: "M.Tech – Software Systems",
    institute: "BITS Pilani · Work Integrated Learning Programme (WILP)",
    period: "Jun 2022 – Jun 2026",
    score: "CGPA 8.1",
    detail:
      "Specialization in Software Systems covering software architecture, distributed systems, middleware, stream processing, software-defined networking, and scalable enterprise systems.",
  },
  {
    degree: "Bachelor of Computer Science",
    institute: "Pillai College of Arts, Commerce & Science",
    period: "2019 – 2022",
    score: "CGPA 9.0",
    detail:
      "Foundation in computer science, software engineering, data structures, algorithms, database management, operating systems, and computer networks.",
  },
  {
    degree: "Higher Secondary (CBSE — Science)",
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
