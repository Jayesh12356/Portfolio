import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export const profile = {
  name: "Jayesh Koli",
  title: "Enterprise AI & GenAI Engineer",
  location: "Navi Mumbai, Maharashtra, India",
  email: "jkoli6704@gmail.com",
  linkedin: "https://www.linkedin.com/in/jayesh-koli-042357227/",
  github: "https://github.com/Jayesh12356",
  intro: "At Jio Platforms Limited, I build agents that work with enterprise tools and document assistants that answer from material an employee is allowed to see.",
  about: [
    "I joined Jio in June 2022 building backend services for finance and procurement. Working with approval rules, permissions and asynchronous events shaped how I design AI systems today.",
    "My work now spans agent orchestration, retrieval and AI-assisted development. I pay particular attention to what a model can access, how to validate its actions and when a person should review a result.",
    "I completed my M.Tech in Software Systems at BITS Pilani alongside this work. I’m now exploring how vision-language models can describe events across video frames.",
  ],
};

export const socials = [
  { label: "GitHub", value: "Jayesh12356", href: profile.github, icon: Github },
  { label: "LinkedIn", value: profile.name, href: profile.linkedin, icon: Linkedin },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
];

export const contactPills = [
  ...socials,
  { label: "Location", value: profile.location, icon: MapPin, href: undefined },
];

export const expertise = [
  {
    title: "LLMs & retrieval",
    focus: "Grounding",
    blurb: "Embeddings · Vector search · RAG",
    detail: "Select evidence within a reader’s access scope and carry useful context into follow-up questions.",
  },
  {
    title: "Agentic AI & MCP",
    focus: "Tool use",
    blurb: "Python · OpenAI SDK · MCP",
    detail: "Use a Python orchestrator to choose tools, maintain conversation state and validate actions against an employee’s permissions.",
  },
  {
    title: "Developer automation",
    focus: "Validation",
    blurb: "Claude Code · n8n · Playwright",
    detail: "Carry requirements and repository context into a code change. Use automated test feedback to guide the next revision.",
  },
  {
    title: "Backend & cloud",
    focus: "Systems",
    blurb: "FastAPI · RabbitMQ · Docker",
    detail: "Design APIs, event-driven services and cloud-native applications with clear boundaries for data and access.",
  },
  {
    title: "AI governance",
    focus: "Review",
    blurb: "Evaluation · RBAC · Audit trails",
    detail: "Check answers against test cases and business rules. Route uncertain decisions to a person for review.",
  },
  {
    title: "Vision & multimodal AI",
    focus: "Perception",
    blurb: "Personal exploration · Video analytics",
    detail: "Exploring how a vision-language model can describe activity over a sequence of frames, especially when the scene changes or objects overlap.",
  },
];

export const skillTape = [
  "Agentic AI", "Python", "RAG", "MCP", "Claude Code", "OpenAI SDK", "n8n",
  "FastAPI", "RabbitMQ", "PostgreSQL", "Docker", "LLM Evaluation",
];

export const skillTapeSecondary = [
  "Tool Calling", "Context Management", "Vector Search", "Metadata Filtering",
  "Role-Based Access", "Human Review", "Playwright", "Azure DevOps", "Redis",
  "Event-Driven Services", "Node.js", "SAP Integration", "Cloud Architecture",
];

export const roles = [
  {
    title: "Software Developer Engineer II",
    domain: "Enterprise AI & GenAI",
    period: "Jul 2023 – Present",
    summary: "Building Python agents, role-aware retrieval and developer automation, with evaluation and access controls across workflows.",
  },
  {
    title: "Software Developer Engineer I",
    domain: "Backend Engineering",
    period: "Jun 2022 – Jun 2023",
    summary: "Built Node.js, Express and Frappe/Python services for internal applications, including asynchronous notifications and secure REST APIs.",
  },
];

// These outcomes relate to enterprise platforms across the Jio tenure.
export const impact = [
  {
    metric: "30%",
    metricLabel: "Response times",
    text: "Improved system response times through backend architecture and performance optimizations.",
  },
  {
    metric: "25%",
    metricLabel: "Workflow efficiency",
    text: "Improved efficiency for non-purchase-order finance requests by combining ML-assisted classification, deterministic rules, SAP approvals and human oversight.",
  },
  {
    metric: "20%",
    metricLabel: "Procurement cycles",
    text: "Reduced procurement cycle times through work on an enterprise financial management platform.",
  },
  {
    metric: "35%",
    metricLabel: "Delivery latency",
    text: "Improved information delivery latency with RabbitMQ and Node.js services for dashboards and notifications.",
  },
];

export type Project = {
  id: "sdk" | "teams" | "rag" | "vision" | "governance";
  index: string;
  title: string;
  tagline: string;
  status: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "sdk",
    index: "01",
    title: "AI Development SDK",
    tagline: "Agentic software engineering",
    status: "Enterprise project",
    summary: "Turns a functional requirement into a planned code change that can be tested and reviewed in Git.",
    bullets: [
      "Repository context and engineering standards guide planning and generation in Cursor and Claude Code.",
      "MCP tools, n8n and Azure DevOps connect the development stages. Playwright test failures feed back into refinement before changes reach review.",
    ],
    stack: ["Python", "Claude Code", "MCP", "n8n", "Playwright", "Azure DevOps"],
  },
  {
    id: "teams",
    index: "02",
    title: "TeamsMind",
    tagline: "Enterprise agents & MCP",
    status: "Enterprise project",
    summary: "Gives employees one conversational interface to request information and take action across connected business applications.",
    bullets: [
      "A custom orchestrator in plain Python uses the OpenAI SDK to interpret intent, track state, select a tool and return its result in context.",
      "MCP exposes APIs and database operations as tools. Authentication, authorization and input validation constrain each action as applications are onboarded.",
    ],
    stack: ["Python", "OpenAI SDK", "MCP", "REST APIs", "RBAC"],
  },
  {
    id: "rag",
    index: "03",
    title: "Contract & Financial Document Intelligence",
    tagline: "GenAI & RAG",
    status: "Enterprise project",
    summary: "Helps employees find and understand contract terms and financial guidance in documents they have permission to read.",
    bullets: [
      "Chunks and embeddings index the documents. Summaries, metadata and role or personal sharing permissions narrow the search before the model sees any evidence.",
      "Query rephrasing and cached conversational context let follow-up questions reuse relevant material, limiting repeated retrieval and token use.",
    ],
    stack: ["Python", "RAG", "Embeddings", "Vector search", "RBAC"],
  },
  {
    id: "vision",
    index: "04",
    title: "Vision Intelligence",
    tagline: "Multimodal AI & video analytics",
    status: "Personal exploration",
    summary: "I’m exploring how to turn a sequence of video frames into a searchable description of an event.",
    bullets: [
      "The proposed pipeline pairs detection and tracking with vision-language models that describe a scene in its temporal context.",
      "Planned experiments examine what happens to descriptions under occlusion and poor lighting, and how much latency a real-time pipeline can tolerate.",
    ],
    stack: ["Computer vision", "VLMs", "Video analytics"],
  },
  {
    id: "governance",
    index: "05",
    title: "LLM Evaluation, Monitoring & AI Governance",
    tagline: "AI reliability",
    status: "Cross-platform initiative",
    summary: "Makes AI-assisted decisions easier to test, trace and review across enterprise workflows.",
    bullets: [
      "Curated test cases, structured evaluation criteria and feedback help identify missing evidence and unreliable responses.",
      "Confidence-based routing and deterministic rules direct sensitive decisions to human reviewers. Access checks, audit trails and token monitoring support controlled execution.",
    ],
    stack: ["LLM evaluation", "Human review", "Observability", "Access control"],
  },
];

export const education = [
  {
    degree: "M.Tech in Software Systems",
    institute: "BITS Pilani · Work Integrated Learning Programme",
    period: "Jun 2022 – Jun 2026",
    score: "CGPA 8.1",
    detail: "Software architecture, distributed systems, middleware and stream processing.",
  },
  {
    degree: "Bachelor of Computer Science",
    institute: "Pillai College of Arts, Commerce & Science",
    period: "2019 – 2022",
    score: "CGPA 9.0",
    detail: "Algorithms, databases, operating systems and computer networks.",
  },
];

export const certifications = [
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
  { label: "Contact", href: "#contact" },
];
