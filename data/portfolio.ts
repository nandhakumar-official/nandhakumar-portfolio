export type PhilosophyStage = {
  id: string;
  number: string;
  label: string;
  headline: string;
  summary: string;
  focus: string;
};

export const PHILOSOPHY_STAGES: PhilosophyStage[] = [
  {
    id: "discover",
    number: "01",
    label: "DISCOVER",
    headline: "Start with the real constraint.",
    summary:
      "Before writing components or schemas, I map the actual user bottleneck, edge cases, and operational requirements so the software solves the right problem.",
    focus: "Requirements · User friction · Domain context",
  },
  {
    id: "design",
    number: "02",
    label: "DESIGN",
    headline: "Structure the flow and data model.",
    summary:
      "I shape clean UI states, REST contracts, and MongoDB schemas together so frontend interactions and backend boundaries stay predictable.",
    focus: "Information flow · API contracts · Data modeling",
  },
  {
    id: "develop",
    number: "03",
    label: "DEVELOP",
    headline: "Build modular, readable systems.",
    summary:
      "Using React, TypeScript, Node.js, and Express, I write maintainable modules with clear validation, error handling, and accessible UI semantics.",
    focus: "TypeScript · Component architecture · Secure APIs",
  },
  {
    id: "deploy",
    number: "04",
    label: "DEPLOY",
    headline: "Ship with repeatable automation.",
    summary:
      "I connect version control and CI/CD pipelines so builds, environment configuration, and releases reach production reliably.",
    focus: "GitHub Actions · CI/CD · Production readiness",
  },
  {
    id: "improve",
    number: "05",
    label: "IMPROVE",
    headline: "Refine through real-world usage.",
    summary:
      "Shipping is the feedback loop. I revisit edge cases, simplify clunky steps, and tighten performance based on how people actually use the product.",
    focus: "Iteration · Performance · Maintainability",
  },
];

export type CapabilityItem = {
  number: string;
  category: string;
  title: string;
  text: string;
  points: string[];
  tags: string;
  architectureNote: string;
  primaryRedirect: { label: string; anchor: string };
  relatedProjects: { title: string; anchor: string }[];
  schematicId: "frontend" | "backend" | "product";
};

export const HERO_MARQUEE_ITEMS = [
  "REACT.JS",
  "TYPESCRIPT",
  "NEXT.JS",
  "TAILWIND CSS",
  "SHADCN/UI",
  "I18N",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "POSTGRESQL",
  "STRIPE",
  "AWS",
  "FIGMA",
  "GIT",
  "GITHUB ACTIONS",
  "HIPAA COMPLIANCE",
  "CI/CD",
] as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    category: "FRONTEND ENGINEERING",
    title: "Interfaces that feel right.",
    text: "Building clean, responsive React and TypeScript experiences that feel natural to use. Thoughtful layouts, reusable components, multilingual support and attention to the smallest interaction details.",
    points: [
      "Strict TypeScript state & prop contracts",
      "Fluid grid systems across mobile & desktop",
      "Composable UI primitives & design tokens",
      "Keyboard navigation, ARIA & accessible semantics",
      "Render discipline & bundle performance tuning",
    ],
    tags: "React · TypeScript · UI Engineering",
    architectureNote:
      "Focused on predictable UI state, clean component boundaries, and smooth interactions across screen sizes.",
    primaryRedirect: {
      label: "View Frontend case study",
      anchor: "#project-patient-intake",
    },
    relatedProjects: [
      { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
      { title: "Nigazh Photography", anchor: "#project-nigazh" },
    ],
    schematicId: "frontend",
  },
  {
    number: "02",
    category: "BACKEND ENGINEERING",
    title: "Systems that work.",
    text: "Designing dependable backend systems with Node.js, Express and MongoDB. From REST APIs and authentication to structured data and secure application workflows.",
    points: [
      "Route–controller–service layer separation",
      "Request schema validation & error normalization",
      "Relational & document data modeling",
      "Role-based access & token verification guards",
      "Defensive failure handling & audit logging",
    ],
    tags: "Node.js · Express · MongoDB",
    architectureNote:
      "Built around explicit input validation, modular service boundaries, and reliable database access patterns.",
    primaryRedirect: {
      label: "View Backend case study",
      anchor: "#project-acting-driver",
    },
    relatedProjects: [
      { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
      { title: "Acting Driver", anchor: "#project-acting-driver" },
    ],
    schematicId: "backend",
  },
  {
    number: "03",
    category: "PRODUCT ENGINEERING",
    title: "Products that connect.",
    text: "Bringing different technologies together to make applications more useful. Payment integrations, OCR processing, PDF generation and automated deployment workflows.",
    points: [
      "Idempotent REST & webhook orchestration",
      "Stripe checkout & prepayment intents",
      "Document extraction & HTML-to-PDF pipelines",
      "GitHub Actions CI/CD release automation",
      "Python ML classification endpoints",
    ],
    tags: "Stripe · OCR · CI/CD",
    architectureNote:
      "Connecting external services safely with verified webhooks, clear fallback states, and practical automation that removes manual work.",
    primaryRedirect: {
      label: "View Product Engineering case study",
      anchor: "#project-url-shield",
    },
    relatedProjects: [
      { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
      { title: "URL Shield", anchor: "#project-url-shield" },
    ],
    schematicId: "product",
  },
];

export type ProjectArchNode = {
  id: string;
  label: string;
  layer: string;
  detail: string;
};

export type ProjectCaseStudy = {
  id: string;
  slug: string;
  number: string;
  status: "LIVE" | "PROTOTYPE" | "CONCEPT" | "IN DEVELOPMENT";
  type: string;
  title: string;
  summary: string;
  tags: string[];
  className: string;
  mockup: "healthcare" | "travel" | "security" | "photography";
  overview: string;
  problem: string;
  targetUsers: string;
  contribution: string;
  solution: string;
  features: string[];
  architectureSummary: string;
  architectureNodes: ProjectArchNode[];
  availabilityNote: string;
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "project-patient-intake",
    slug: "patient-intake",
    number: "01",
    status: "LIVE",
    type: "Healthcare SaaS / Frontend",
    title: "Patient Intake & Prepayment",
    summary:
      "Making the patient journey simpler. A connected healthcare workflow bringing patient intake, appointments and prepayments into one streamlined experience, with Stripe payments, OCR document capture and multilingual support.",
    tags: ["React", "TypeScript", "Node.js", "Stripe", "i18n"],
    className: "project-vault",
    mockup: "healthcare",
    overview:
      "A production healthcare SaaS platform that replaces fragmented clinic check-ins with a single guided digital session scoped strictly to each authorized clinic.",
    problem:
      "Patients often face paper forms on arrival, manual re-entry of ID details, and disconnected payment desks—while clinics need strict origin isolation so unauthorized links can never open intake forms.",
    targetUsers:
      "Patients checking in via clinic invite links and front-desk staff managing verification and prepayments.",
    contribution:
      "Engineered the React/TypeScript intake UI, i18n localization, clinic-origin verification, Stripe checkout, OCR capture, and Node.js endpoints.",
    solution:
      "Gated every session behind backend clinic-domain and signed-token checks before rendering the intake steps, then connected OCR auto-fill, PDF summary generation, and Stripe prepayment confirmation.",
    features: [
      "Signed-token & clinic-domain access control (403 rejection on mismatch)",
      "Multi-step registration with appointment slot selection",
      "In-flow Stripe prepayment & confirmation receipts",
      "OCR ID capture & clinic-ready PDF generation",
      "i18n multilingual UI switching",
    ],
    architectureSummary:
      "The React + TypeScript client validates the clinic origin and signed URL token through Node.js/Express middleware before unlocking intake steps, MongoDB persistence, OCR/PDF services, and Stripe.",
    architectureNodes: [
      {
        id: "gate",
        label: "Domain + Token Gate",
        layer: "Access Control",
        detail:
          "Verifies the clinic origin and signed URL token on the backend before opening a session; mismatched requests are rejected.",
      },
      {
        id: "ui",
        label: "React + TS Intake UI",
        layer: "Frontend",
        detail:
          "Multilingual step-by-step forms, inline validation, and Stripe Elements prepayment confirmation.",
      },
      {
        id: "api",
        label: "Node.js / Express API",
        layer: "Backend",
        detail:
          "Validates patient payloads, orchestrates OCR/PDF jobs, and synchronizes payment states.",
      },
      {
        id: "services",
        label: "Stripe + OCR + PDF",
        layer: "Integrations",
        detail:
          "Handles prepayment intents via Stripe, extracts ID fields with OCR, and builds summary PDFs.",
      },
      {
        id: "db",
        label: "MongoDB Records",
        layer: "Database",
        detail:
          "Persists structured intake submissions, appointment slots, and payment status references.",
      },
    ],
    availabilityNote:
      "Confidential client-based healthcare SaaS (domain & token protected). Live URL and production screenshots are restricted; illustrative simulation shown.",
  },
  {
    id: "project-acting-driver",
    slug: "acting-driver",
    number: "02",
    status: "CONCEPT",
    type: "Marketplace / Full-stack",
    title: "Acting Driver",
    summary:
      "A practical idea for a real-world problem. A marketplace concept connecting people who need their cars moved between cities with drivers, starting with the Erode to Kanyakumari route.",
    tags: ["React", "Node.js", "MongoDB"],
    className: "project-morrow",
    mockup: "travel",
    overview:
      "An intercity car-relocation concept built around vetted acting drivers and transparent point-to-point trip scheduling.",
    problem:
      "Car owners relocating or traveling between regional cities rarely have a reliable way to book verified drivers for one-way trips without informal word-of-mouth referrals.",
    targetUsers:
      "Vehicle owners scheduling intercity transfers and local acting drivers taking verified trip assignments.",
    contribution:
      "Designed the product concept, React booking flow, driver-matching screens, and MERN stack data schema.",
    solution:
      "Structured a focused booking interface where owners set pickup, destination, and schedule to match directly with verified driver profiles along the corridor.",
    features: [
      "Erode ↔ Kanyakumari corridor booking flow",
      "Pickup, destination & trip schedule selector",
      "Verified driver profile cards & trip status view",
      "MERN data model separating drivers, trips & routes",
    ],
    architectureSummary:
      "A React booking client communicates with an Express REST layer and MongoDB collections for driver records, route metadata, and trip requests.",
    architectureNodes: [
      {
        id: "ui",
        label: "React Booking UI",
        layer: "Frontend",
        detail:
          "Route visualization, pickup/destination inputs, and verified driver summary cards.",
      },
      {
        id: "api",
        label: "Express Booking API",
        layer: "Backend",
        detail:
          "Validates route requests, enforces owner/driver roles, and tracks booking status.",
      },
      {
        id: "db",
        label: "MongoDB Collections",
        layer: "Database",
        detail:
          "Stores driver profiles, trip bookings, and corridor metadata with indexed references.",
      },
    ],
    availabilityNote:
      "Concept project; architecture walkthrough and prototype details available on request.",
  },
  {
    id: "project-url-shield",
    slug: "url-shield",
    number: "03",
    status: "PROTOTYPE",
    type: "AI/ML / Security",
    title: "URL Shield",
    summary:
      "One suspicious link can make a difference. A machine-learning hackathon project that classifies URLs as safe or potentially phishing through a simple, instant-check web interface.",
    tags: ["Python", "ML", "React"],
    className: "project-orbit",
    mockup: "security",
    overview:
      "A hackathon security prototype built to give non-technical users a fast signal on unfamiliar links before opening them.",
    problem:
      "Shortened or lookalike links shared over chat and email make it hard for everyday users to spot phishing attempts at a glance.",
    targetUsers:
      "Everyday web users sanity-checking unfamiliar links before clicking.",
    contribution:
      "Built the React scanner UI, API integration, and presentation of Python ML verdicts.",
    solution:
      "Connected a distraction-free single-input web checker to a Python feature extractor and trained classifier that scores lexical URL signals in real time.",
    features: [
      "Single-input URL scan with instant verdict",
      "Lexical feature extraction & Python ML scoring",
      "Clear safe vs. suspicious visual indicators",
      "Lightweight, focused web interface",
    ],
    architectureSummary:
      "React submits scanned URLs to a Python inference service that extracts lexical features and returns a classification score.",
    architectureNodes: [
      {
        id: "ui",
        label: "React Scanner UI",
        layer: "Frontend",
        detail:
          "Validates URL syntax, dispatches scan requests, and renders clear status badges.",
      },
      {
        id: "ml",
        label: "Python Feature Extractor",
        layer: "Processing",
        detail:
          "Parses domain length, path tokens, and heuristic indicators into model features.",
      },
      {
        id: "model",
        label: "ML Classifier",
        layer: "Inference",
        detail:
          "Evaluates extracted URL signals and outputs the classification verdict.",
      },
    ],
    availabilityNote:
      "Hackathon prototype; code walkthrough and model pipeline notes available on request.",
  },
  {
    id: "project-nigazh",
    slug: "nigazh",
    number: "04",
    status: "LIVE",
    type: "Freelance / Brand website",
    title: "Nigazh Photography",
    summary:
      "Giving visual stories a digital home. A cinematic website for an Indian wedding and event photography studio, bringing together brand identity, custom logo direction and an immersive photography gallery.",
    tags: ["React", "Figma", "Responsive"],
    className: "project-nigazh",
    mockup: "photography",
    overview:
      "An editorial showcase crafted for Nigazh Photography to pair bespoke studio branding with distraction-free wedding storytelling.",
    problem:
      "Off-the-shelf portfolio templates flatten emotional pacing and fail to communicate a studio’s distinct visual voice.",
    targetUsers:
      "Couples and families browsing wedding coverage, films, and booking inquiries.",
    contribution:
      "Led Figma brand direction, wordmark styling, responsive React build, and gallery layout pacing.",
    solution:
      "Designed a dark, warm-toned visual system with story-first typography, curated gallery strips, and direct studio inquiry routing.",
    features: [
      "Bespoke wordmark & editorial palette",
      "Story-first hero & display typography",
      "Curated photography & film showcase",
      "Mobile-first navigation & inquiry flow",
    ],
    architectureSummary:
      "Prototyped in Figma and built with React, prioritizing crisp typography, visual rhythm, and responsive gallery layouts.",
    architectureNodes: [
      {
        id: "brand",
        label: "Figma Brand System",
        layer: "Design",
        detail:
          "Established the warm dark palette, type hierarchy, and custom studio wordmark.",
      },
      {
        id: "ui",
        label: "Responsive React UI",
        layer: "Frontend",
        detail:
          "Delivers fluid hero framing, curated gallery views, and direct contact routing.",
      },
    ],
    availabilityNote:
      "Freelance brand website; design and implementation walkthrough available on request.",
  },
];

export type LabNode = {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  role: string;
  explanation: string;
  connections: string[];
  io: string;
};

export type LabEdge = {
  id: string;
  from: string;
  to: string;
  label?: string;
};

export type LabDemo = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  disclaimer: string;
  nodes: LabNode[];
  edges: LabEdge[];
  flowSequence: string[];
};

export const LAB_DEMOS: LabDemo[] = [
  {
    id: "app-arch",
    number: "01",
    title: "Application Architecture",
    subtitle: "Frontend → API → Backend → Database → External Services",
    disclaimer: "Full-stack architecture flow",
    flowSequence: ["frontend", "api", "backend", "database", "external"],
    nodes: [
      {
        id: "frontend",
        label: "Frontend",
        sublabel: "React / Next.js",
        x: 90,
        y: 165,
        role: "Presentation & State",
        explanation:
          "Renders accessible interfaces, manages local UI state, validates user input immediately, and dispatches typed requests.",
        connections: ["api"],
        io: "User events → HTTPS JSON requests",
      },
      {
        id: "api",
        label: "API Layer",
        sublabel: "REST / Validation",
        x: 280,
        y: 165,
        role: "Boundary & Contract",
        explanation:
          "Enforces request schemas, checks authentication tokens, normalizes errors, and routes traffic to domain handlers.",
        connections: ["frontend", "backend"],
        io: "Validated payload → Controller dispatch",
      },
      {
        id: "backend",
        label: "Backend",
        sublabel: "Node.js / Express",
        x: 470,
        y: 165,
        role: "Business Logic",
        explanation:
          "Executes core application rules, authorization policies, workflow orchestration, and coordinates storage or third-party calls.",
        connections: ["api", "database", "external"],
        io: "Domain operations → Queries & webhooks",
      },
      {
        id: "database",
        label: "Database",
        sublabel: "MongoDB",
        x: 685,
        y: 90,
        role: "Persistent Storage",
        explanation:
          "Stores structured documents, indexed references, and transactional audit records with schema-level consistency.",
        connections: ["backend"],
        io: "Indexed queries → Persistent documents",
      },
      {
        id: "external",
        label: "External",
        sublabel: "Stripe / OCR / CI",
        x: 685,
        y: 240,
        role: "Specialized Services",
        explanation:
          "Handles specialized external capabilities like Stripe payments, OCR document extraction, or automated notifications.",
        connections: ["backend"],
        io: "Signed API calls → Verified webhook events",
      },
    ],
    edges: [
      { id: "e-fe-api", from: "frontend", to: "api", label: "HTTPS" },
      { id: "e-api-be", from: "api", to: "backend", label: "Dispatch" },
      { id: "e-be-db", from: "backend", to: "database", label: "Query" },
      { id: "e-be-ext", from: "backend", to: "external", label: "Webhook / SDK" },
    ],
  },
  {
    id: "auth-flow",
    number: "02",
    title: "Authentication Flow",
    subtitle: "Credentials → Verification → Session/Token → Protected Access",
    disclaimer: "Authentication sequence",
    flowSequence: ["client", "verify", "token", "guard", "resource"],
    nodes: [
      {
        id: "client",
        label: "Sign-In UI",
        sublabel: "HTTPS Form",
        x: 90,
        y: 165,
        role: "Credential Entry",
        explanation:
          "Collects credentials over TLS, prevents double-submission, and displays clear field-level validation feedback.",
        connections: ["verify"],
        io: "Credentials → POST /auth/login",
      },
      {
        id: "verify",
        label: "Auth Service",
        sublabel: "Hash & Policy Check",
        x: 270,
        y: 165,
        role: "Identity Verification",
        explanation:
          "Looks up the account, compares salted password hashes in constant time, and checks account status before issuing access.",
        connections: ["client", "token"],
        io: "Email + password → Verified identity",
      },
      {
        id: "token",
        label: "Session / JWT",
        sublabel: "HttpOnly Cookie",
        x: 450,
        y: 165,
        role: "Credential Issuance",
        explanation:
          "Issues a short-lived signed token or HttpOnly session cookie with minimal claims so subsequent requests stay stateless or revocable.",
        connections: ["verify", "guard"],
        io: "User ID + role → Signed session token",
      },
      {
        id: "guard",
        label: "Auth Middleware",
        sublabel: "Signature & Role",
        x: 630,
        y: 100,
        role: "Route Protection",
        explanation:
          "Intercepts incoming API calls, verifies token signature and expiry, and rejects unauthorized roles with 401/403.",
        connections: ["token", "resource"],
        io: "Bearer/Cookie → Attached req.user",
      },
      {
        id: "resource",
        label: "Protected API",
        sublabel: "Scoped Data",
        x: 630,
        y: 235,
        role: "Authorized Execution",
        explanation:
          "Executes only for verified owners or permitted roles, ensuring users only read or mutate records they are authorized to access.",
        connections: ["guard"],
        io: "Scoped user ID → Filtered records",
      },
    ],
    edges: [
      { id: "a-1", from: "client", to: "verify" },
      { id: "a-2", from: "verify", to: "token" },
      { id: "a-3", from: "token", to: "guard" },
      { id: "a-4", from: "guard", to: "resource" },
    ],
  },
  {
    id: "api-flow",
    number: "03",
    title: "API Workflow",
    subtitle: "Request → Validation → Controller → Data → Structured Response",
    disclaimer: "Request–response lifecycle",
    flowSequence: ["req", "validate", "controller", "store", "res"],
    nodes: [
      {
        id: "req",
        label: "HTTP Request",
        sublabel: "Client Call",
        x: 90,
        y: 165,
        role: "Incoming Payload",
        explanation:
          "Carries HTTP method, route parameters, headers, and JSON body from the client application.",
        connections: ["validate"],
        io: "JSON payload + headers",
      },
      {
        id: "validate",
        label: "Middleware",
        sublabel: "Schema & Auth",
        x: 265,
        y: 165,
        role: "Input Sanitization",
        explanation:
          "Rejects malformed fields early with deterministic 400 error shapes before touching business logic or the database.",
        connections: ["req", "controller"],
        io: "Sanitized input or 400 validation error",
      },
      {
        id: "controller",
        label: "Controller",
        sublabel: "Domain Rules",
        x: 450,
        y: 165,
        role: "Orchestration",
        explanation:
          "Applies business constraints, coordinates database writes or payment calls, and handles failure states cleanly.",
        connections: ["validate", "store", "res"],
        io: "Business command → Data mutation",
      },
      {
        id: "store",
        label: "MongoDB",
        sublabel: "Read / Write",
        x: 450,
        y: 55,
        role: "Persistence",
        explanation:
          "Executes indexed read or atomic write operations and returns normalized document records.",
        connections: ["controller"],
        io: "Query filter → Matched document",
      },
      {
        id: "res",
        label: "JSON Response",
        sublabel: "Status + Data",
        x: 660,
        y: 165,
        role: "Predictable Output",
        explanation:
          "Returns an explicit HTTP status code (200, 201, 400, 500) with a consistent response contract for the UI to render.",
        connections: ["controller"],
        io: "HTTP 200/201 + typed JSON body",
      },
    ],
    edges: [
      { id: "r-1", from: "req", to: "validate" },
      { id: "r-2", from: "validate", to: "controller" },
      { id: "r-3", from: "controller", to: "store" },
      { id: "r-4", from: "controller", to: "res" },
    ],
  },
  {
    id: "db-rel",
    number: "04",
    title: "Database Relationships",
    subtitle: "Patient/User ↔ Appointment ↔ Payment ↔ Document Record",
    disclaimer: "Document relationship model",
    flowSequence: ["patient", "appointment", "payment", "document"],
    nodes: [
      {
        id: "patient",
        label: "Patient",
        sublabel: "_id · Profile · Lang",
        x: 140,
        y: 165,
        role: "Core Entity",
        explanation:
          "Holds identity, preferred language, and contact details once—avoiding duplicate profile data across visits.",
        connections: ["appointment", "document"],
        io: "1-to-many → Appointments & Documents",
      },
      {
        id: "appointment",
        label: "Appointment",
        sublabel: "patientId · Slot",
        x: 390,
        y: 90,
        role: "Visit Record",
        explanation:
          "Links a patient reference to a scheduled time slot, clinic intake status, and payment reference.",
        connections: ["patient", "payment"],
        io: "References Patient · Tracks Visit Status",
      },
      {
        id: "payment",
        label: "Prepayment",
        sublabel: "appointmentId · Stripe",
        x: 645,
        y: 165,
        role: "Financial Record",
        explanation:
          "Records Stripe payment intent ID, amount, and confirmation timestamp separately so financial state stays auditable.",
        connections: ["appointment"],
        io: "1-to-1 with Appointment · Webhook verified",
      },
      {
        id: "document",
        label: "OCR Document",
        sublabel: "patientId · Extracted",
        x: 390,
        y: 245,
        role: "Verification Artifact",
        explanation:
          "Stores extracted OCR fields and generated intake PDF metadata linked back to the patient record.",
        connections: ["patient"],
        io: "References Patient · Feeds Intake Form",
      },
    ],
    edges: [
      { id: "d-1", from: "patient", to: "appointment", label: "1 : N" },
      { id: "d-2", from: "appointment", to: "payment", label: "1 : 1" },
      { id: "d-3", from: "patient", to: "document", label: "1 : N" },
    ],
  },
];

export type ProcessStage = {
  number: string;
  title: string;
  summary: string;
  whatHappens: string;
  clientExpectation: string;
  deliverables: string[];
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    summary:
      "Understand the problem, users and requirements before committing to implementation.",
    whatHappens:
      "We map edge cases, operational constraints, and success criteria upfront—separating essential scope from unnecessary complexity.",
    clientExpectation:
      "Focused questions, transparent trade-offs, and shared alignment on goals.",
    deliverables: [
      "Problem & user flow brief",
      "Core feature scope",
      "Technical constraint checklist",
    ],
  },
  {
    number: "02",
    title: "Shape",
    summary:
      "Turn ideas into clear user flows, thoughtful architecture and a direction worth building.",
    whatHappens:
      "I map out screen states, REST API boundaries, database schemas, and third-party integration points so frontend and backend fit together cleanly.",
    clientExpectation:
      "Clear visibility into how the product will look, behave, and handle data before full build begins.",
    deliverables: [
      "Screen & interaction flows",
      "API & MongoDB schema outline",
      "Integration plan",
    ],
  },
  {
    number: "03",
    title: "Build",
    summary:
      "Develop the interface, backend, integrations and essential functionality with care.",
    whatHappens:
      "I ship responsive React/TypeScript views, Node.js/Express endpoints, validation, auth checks, and Stripe or OCR services in clean increments.",
    clientExpectation:
      "Steady, reviewable progress with attention to accessibility, edge-case states, and responsive behavior.",
    deliverables: [
      "Frontend components & states",
      "Backend APIs & persistence",
      "Connected third-party flows",
    ],
  },
  {
    number: "04",
    title: "Ship & improve",
    summary:
      "Test, deploy, monitor and continuously improve the product in the real world.",
    whatHappens:
      "I verify critical user journeys, run CI checks, launch cleanly, and refine usability and performance as real feedback arrives.",
    clientExpectation:
      "A reliable release with clean handoff and clear next steps for iteration.",
    deliverables: [
      "Production deployment & CI/CD",
      "Cross-device QA verification",
      "Post-launch refinements",
    ],
  },
];

export type ToolItem = {
  name: string;
  accent?: boolean;
  useCase: string;
  projects: { title: string; anchor: string }[];
};

export type ToolboxGroup = {
  id: string;
  label: string;
  items: ToolItem[];
};

export const TOOLBOX_GROUPS: ToolboxGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      {
        name: "React",
        accent: true,
        useCase:
          "Component-driven UI engineering for multi-step healthcare intake, booking flows, and interactive brand sites.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
          { title: "URL Shield", anchor: "#project-url-shield" },
          { title: "Nigazh Photography", anchor: "#project-nigazh" },
        ],
      },
      {
        name: "TypeScript",
        useCase:
          "Strict payload contracts, safer UI state transitions, and maintainable frontend-backend alignment.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "Next.js",
        useCase:
          "App Router architecture, SSR/static optimization, and full-stack TypeScript web experiences.",
        projects: [{ title: "Portfolio Architecture", anchor: "#lab" }],
      },
      {
        name: "Tailwind CSS",
        accent: true,
        useCase:
          "Rapid, token-consistent styling alongside bespoke editorial layouts and responsive utility control.",
        projects: [{ title: "Portfolio Design System", anchor: "#top" }],
      },
      {
        name: "shadcn/ui",
        useCase:
          "Accessible Radix-based UI primitives customized with Tailwind CSS tokens for clean, composable interfaces.",
        projects: [{ title: "Portfolio Design System", anchor: "#top" }],
      },
      {
        name: "i18n",
        useCase:
          "Multilingual localization and language-switching workflows so diverse users can navigate products effortlessly.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      {
        name: "Node.js",
        useCase:
          "Runtime for RESTful APIs, authentication workflows, payment orchestration, and document processing.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
        ],
      },
      {
        name: "Express.js",
        accent: true,
        useCase:
          "Clean routing, validation middleware, role-based access checks, and predictable error handling.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
        ],
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    items: [
      {
        name: "MongoDB",
        useCase:
          "Flexible document modeling for patient intake records, driver profiles, and intercity trip workflows.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
        ],
      },
      {
        name: "PostgreSQL",
        accent: true,
        useCase:
          "Relational data modeling, structured queries, foreign-key integrity, and transactional persistence.",
        projects: [{ title: "Engineering Lab", anchor: "#lab" }],
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Integrations",
    items: [
      {
        name: "Git",
        useCase:
          "Disciplined branching, clean commit history, and collaborative code review workflows.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "GitHub Actions",
        accent: true,
        useCase:
          "Automated build checks, linting, and continuous deployment pipelines.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "Stripe",
        useCase:
          "Secure prepayment intents, checkout flows, and verified payment confirmation states.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "AWS",
        useCase:
          "Cloud hosting, asset storage, and production deployment infrastructure.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "Figma",
        useCase:
          "Design systems, brand direction, wireframing, and interactive product prototypes before engineering.",
        projects: [
          { title: "Nigazh Photography", anchor: "#project-nigazh" },
        ],
      },
    ],
  },
];

export type ExperienceEntry = {
  id: string;
  number: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  type: "Work Experience" | "Internship";
  summary: string;
  highlights: string[];
  stack: string[];
};

export const WORK_EXPERIENCE: ExperienceEntry[] = [
  {
    id: "siddha-ai",
    number: "01",
    role: "Frontend Engineer",
    company: "Siddha AI",
    period: "Dec 2023 – Aug 2026",
    duration: "2.8 Years · Production SaaS",
    type: "Work Experience",
    summary:
      "Developed 5 production healthcare SaaS applications covering client onboarding, patient intake, payments, and clinic administration.",
    highlights: [
      "Built multi-step patient intake interfaces with domain- and token-gated session validation and i18n multilingual support.",
      "Reduced manual data entry in patient intake with OCR-based ID capture that auto-fills patient forms.",
      "Integrated Stripe payments, digital signatures, and HTML-to-PDF generation from Jodit Editor content.",
      "Collaborated closely with the product manager and backend team on workflow diagrams and Figma-aligned screens.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Stripe",
      "OCR",
      "Jodit Editor",
      "HTML-to-PDF",
      "Digital Signatures",
      "i18n",
      "Figma",
    ],
  },
];

export const INTERNSHIP_EXPERIENCE: ExperienceEntry[] = [
  {
    id: "san-technovation",
    number: "02",
    role: "Full Stack Developer Intern",
    company: "SAN Technovation",
    period: "Aug 2023 – Nov 2023",
    duration: "4 Months",
    type: "Internship",
    summary:
      "Designed and engineered an end-to-end Employee Onboarding Form workflow across frontend and backend.",
    highlights: [
      "Crafted the onboarding UI layout and client-side field validation using structured React form state management.",
      "Implemented Node.js and Express REST endpoints backed by MongoDB schemas for employee record persistence.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "UI Design"],
  },
];

export const EDUCATION_DETAILS = {
  degree: "B.E. Computer Science & Engineering",
  institution: "Nandha College of Technology, Erode",
  university: "Anna University",
  period: "2016 – 2020",
  summary:
    "Completed undergraduate engineering studies focused on core computer science theory, problem-solving, and practical software development.",
  focusAreas: [
    "Web Application Engineering",
    "Database Management Systems",
    "Software Engineering Principles",
    // "Data Structures & Algorithms",
  ],
} as const;

export const SPOKEN_LANGUAGES = [
  { name: "English", level: "Professional proficiency" },
  { name: "Tamil", level: "Native" },
] as const;
