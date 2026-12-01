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
    "At Jio Platforms Limited, I engineer enterprise AI systems connecting LLM reasoning, custom Python agent orchestration, MCP tool integrations, and role-aware RAG with reliable backend architecture.",
  about: [
    "Starting in June 2022 with enterprise backend engineering and distributed systems at Jio Platforms Limited, I built finance and procurement platforms grounded in deterministic rules, access boundaries, and event-driven reliability.",
    "Today, my work spans Generative AI and LLM engineering, custom plain-Python Agentic AI and MCP integrations, permission-aware RAG, and AI-powered software engineering automation — alongside active personal exploration in Computer Vision and multimodal AI.",
    "With an M.Tech in Software Systems from BITS Pilani, I engineer complete AI systems end-to-end with evaluation, security, governance, and cost-efficient execution built in.",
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
      "Designing role-scoped RAG and document intelligence pipelines using embeddings, semantic search, metadata filtering, query rephrasing, and conversational context management.",
    stack: [
      "Large Language Models (LLMs)",
      "RAG",
      "Prompt & Context Engineering",
      "Embeddings & Semantic Search",
      "pgvector / FAISS",
      "Document Intelligence",
    ],
  },
  {
    id: "agentic-mcp",
    title: "Agentic AI & MCP",
    focus: "Custom Python Orchestration",
    status: "Production Engineering",
    detail:
      "Building custom plain-Python agent orchestrators with the OpenAI Python SDK — retaining direct control over intent, tool selection, execution flow, conversation state, and RBAC.",
    stack: [
      "Custom Python Orchestration",
      "OpenAI Python SDK",
      "Model Context Protocol (MCP)",
      "Tool Calling & Discovery",
      "Conversation State",
      "Authorized Execution",
    ],
  },
  {
    id: "vision-multimodal",
    title: "Computer Vision & Multimodal AI",
    focus: "Exploratory Video Intelligence",
    status: "Personal Exploration",
    detail:
      "Exploring detection, segmentation, multi-object tracking, and Vision Language Models (VLMs) for temporal video reasoning and searchable event intelligence under latency and low-light constraints.",
    stack: [
      "Computer Vision",
      "Vision Language Models (VLMs)",
      "YOLO",
      "SAM 3",
      "Deep OC-SORT",
      "InsightFace & ArcFace",
      "Milvus",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation & Software Engineering",
    focus: "Agentic SDLC Workflows",
    status: "Production Engineering",
    detail:
      "Converting functional requirements into validated code changes using repository context, planning, automated Playwright testing, failure feedback refinement, and controlled Git operations.",
    stack: [
      "Agentic Software Engineering",
      "Claude Code",
      "Cursor",
      "MCP",
      "n8n",
      "Azure DevOps",
      "Playwright",
      "Controlled Git",
    ],
  },
  {
    id: "backend-distributed",
    title: "Backend & Distributed Systems",
    focus: "Event-Driven Enterprise Core",
    status: "4+ Yrs Foundation",
    detail:
      "Engineering resilient REST APIs, distributed event-driven services, and SAP-integrated finance and procurement platforms backed by RBAC and deterministic business rules.",
    stack: [
      "Python",
      "Node.js",
      "FastAPI",
      "Express.js",
      "REST APIs",
      "Apache Kafka",
      "RabbitMQ",
      "Redis",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SAP Integration",
      "RBAC",
    ],
  },
  {
    id: "cloud-infra",
    title: "Cloud & AI Infrastructure",
    focus: "Data & Container Runtimes",
    status: "Supporting Infrastructure",
    detail:
      "Containerizing and deploying enterprise backend and AI applications across cloud-native runtimes, relational and vector stores, and CI/CD pipelines.",
    stack: [
      "Docker",
      "Kubernetes",
      "Azure",
      "AWS",
      "CI/CD",
      "Git",
      "Linux",
      "AI Infrastructure",
    ],
  },
  {
    id: "governance-reliability",
    title: "AI Governance & Reliability",
    focus: "Evaluation & Cross-Cutting Controls",
    status: "Cross-Platform Initiative",
    detail:
      "Enforcing curated evaluation datasets, grounding checks, confidence-based routing, human-in-the-loop review, RBAC boundaries, auditability, observability, and token-aware cost monitoring.",
    stack: [
      "LLM Evaluation",
      "Grounding Assessment",
      "Confidence-Based Routing",
      "Human-in-the-Loop",
      "RBAC & Auditability",
      "Observability",
      "Token & Cost Monitoring",
    ],
  },
];

export const supportingCapabilities = {
  frontend: ["JavaScript", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  frameworks: ["LangGraph (familiarity)", "CrewAI (familiarity)", "Transformers"],
  learning: [
    "LLM Fine-Tuning",
    "LoRA / QLoRA / PEFT",
    "Model Quantization & Serving",
    "Advanced Agent Memory",
    "Multi-Agent Systems",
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
      "Built and enhanced enterprise backend systems supporting finance, procurement, and corporate service workflows, with a focus on reliable APIs, business process automation, and distributed application integration.",
    highlights: [
      "Developed enterprise REST APIs and backend services using Node.js, Express.js, and Frappe/Python supporting business-critical finance and procurement workflows.",
      "Integrated enterprise applications with SAP approval workflows and deterministic validation rules for compliance-sensitive processing.",
      "Implemented secure business approval workflows, role-based access controls (RBAC), and permission boundaries across internal platforms.",
      "Contributed to RabbitMQ and Node.js event-driven applications, asynchronous processing, real-time dashboards, and backend performance optimization.",
    ],
    skills: ["Backend Engineering", "Node.js", "Python", "REST APIs", "SAP", "RabbitMQ", "RBAC"],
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
      "Custom Python Agent Orchestrator",
      "Authorized MCP Tools",
      "Enterprise Applications",
      "Response",
    ],
    objectiveProblem:
      "Employees navigate fragmented internal portals to look up enterprise data or execute operational actions, creating friction across business applications.",
    solutionDecisions:
      "Built a custom orchestrator directly in plain Python with the OpenAI Python SDK — retaining explicit control over intent interpretation, tool discovery/selection, conversation context, and state without relying on LangChain, LangGraph, or CrewAI — paired with MCP-enabled API and database integrations.",
    reliability:
      "Enforces authentication, RBAC authorization, and strict input validation before any restricted enterprise tool or action is executed as applications are onboarded.",
    outcome:
      "Unified, permission-controlled conversational access and action execution across connected enterprise systems.",
    stack: [
      "Python",
      "OpenAI Python SDK",
      "Model Context Protocol (MCP)",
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
    tagline: "GenAI · Ingestion & authorized RAG",
    status: "Enterprise Engineering",
    statusTone: "enterprise",
    summary:
      "Permission-aware document intelligence assistant helping employees interpret contracts and financial guidance strictly within authorized enterprise access scopes.",
    flow: [
      "Documents",
      "Metadata & Access Permissions",
      "Chunking & Embeddings",
      "Vector Index",
      "Query Rephrasing",
      "Authorized Retrieval",
      "Grounded Response",
    ],
    objectiveProblem:
      "Manual review of dense financial and contractual repositories is slow, while naive RAG risks passing restricted records into LLM prompts or triggering redundant retrieval.",
    solutionDecisions:
      "Separates document ingestion (metadata extraction/enrichment, role/personal sharing permissions, chunking, embeddings, and vector indexing) from query-time execution (query rephrasing, permission-constrained vector retrieval, conversational context caching, and grounded generation).",
    reliability:
      "Enforces role-level and personal-level access constraints during retrieval before restricted context ever reaches the LLM, mitigating hallucinations through grounded prompting.",
    outcome:
      "Controlled enterprise document access with reduced redundant processing and strict privacy boundaries.",
    stack: [
      "Python",
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings",
      "Vector Indexing",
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
      "Personal technical exploration into transforming raw video streams into structured, searchable event intelligence using Computer Vision and Vision Language Models.",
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
      "Raw video feeds lack structured temporal semantics for event querying, while real-world environments introduce low light, occlusion, tracking drift, and tight latency limits.",
    solutionDecisions:
      "Evaluating and prototyping YOLO detection, SAM 3 segmentation, Deep OC-SORT object tracking, and VLM temporal reasoning, alongside proposed Kafka event streaming and Milvus vector indexing (with InsightFace/ArcFace studied as facial embedding concepts).",
    reliability:
      "Addresses real-world vision challenges — low-light conditions, occlusion, tracking consistency, real-time processing latency, and searchable event indexing — with privacy-conscious boundaries.",
    outcome:
      "Personal R&D exploration and proposed architecture; not an enterprise production deployment or integrated production platform.",
    stack: [
      "Python",
      "YOLO",
      "SAM 3",
      "Deep OC-SORT",
      "Vision Language Models (VLMs)",
      "Multimodal AI",
      "Kafka",
      "Milvus",
      "InsightFace",
      "ArcFace",
    ],
  },
  {
    id: "governance",
    index: "05",
    title: "LLM Evaluation, Monitoring & AI Governance",
    subtitle: "Cross-Platform AI Reliability Initiative",
    tagline: "LLMOps · Cross-cutting controls",
    status: "Cross-Platform Initiative",
    statusTone: "initiative",
    summary:
      "Cross-platform reliability, evaluation, and governance controls ensuring enterprise AI execution remains auditable, cost-aware, and grounded under human oversight.",
    flow: [
      "User Request",
      "Authorized AI Execution",
      "Response Evaluation",
      "Confidence-Based Decision",
      "Response or Human Review",
    ],
    objectiveProblem:
      "Compliance-sensitive enterprise workflows cannot depend on unverified model outputs, unconstrained tool access, or unmonitored token consumption.",
    solutionDecisions:
      "Applies cross-cutting governance controls around the execution lifecycle: curated evaluation datasets, response quality and grounding checks, confidence-based routing, and human-in-the-loop checkpoints.",
    reliability:
      "Enforces authentication, authorization, RBAC boundaries, audit logging, observability, token usage monitoring, cost-aware execution, and responsible AI guardrails across workflows.",
    outcome:
      "Provides trustworthy, auditable enterprise AI execution without fabricating benchmark scores or external certifications.",
    stack: [
      "LLM Evaluation",
      "AI Governance",
      "Confidence Routing",
      "Human-in-the-Loop",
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
