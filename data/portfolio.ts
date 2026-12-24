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
      "I plan screen states, API rules, and database structure together so what users click and how data gets saved stay in sync.",
    focus: "User flow · API contracts · Data modeling",
  },
  {
    id: "develop",
    number: "03",
    label: "DEVELOP",
    headline: "Build modular, readable systems.",
    summary:
      "Using React, TypeScript, Node.js, and Express, I write clean modules with instant form validation, safe error handling, and accessible screens.",
    focus: "TypeScript · Reusable UI · Secure APIs",
  },
  {
    id: "deploy",
    number: "04",
    label: "DEPLOY",
    headline: "Ship with repeatable automation.",
    summary:
      "I connect version control and automated release checks (CI/CD) so updates go live reliably without manual guesswork.",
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
      "Bug-resistant, interactive screens built with React & TypeScript",
      "Responsive layouts that work cleanly on phones, tablets & desktops",
      "Reusable design system components for faster future updates",
      "Accessible keyboard navigation & screen-reader friendly structure",
      "Fast page loads and smooth, distraction-free transitions",
    ],
    tags: "React · TypeScript · UI Engineering",
    architectureNote:
      "Built for everyday clarity and speed—keeping UI state predictable and maintainable as your product grows.",
    primaryRedirect: {
      label: "View Frontend case study",
      anchor: "#project-patient-intake",
    },
    relatedProjects: [
      { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
      { title: "Road Sense India", anchor: "#project-road-sense-india" },
    ],
    schematicId: "frontend",
  },
  {
    number: "02",
    category: "BACKEND ENGINEERING",
    title: "Systems that work.",
    text: "Designing dependable backend systems with Node.js, Express and MongoDB. From REST APIs and authentication to structured data and secure application workflows.",
    points: [
      "Well-organized server architecture with Node.js & Express",
      "Automatic data checks so incomplete or invalid entries are blocked early",
      "Clean MongoDB & PostgreSQL data models built for long-term scale",
      "Secure login, permissions & role checks protecting private records",
      "Reliable error handling & logging so issues are caught quickly",
    ],
    tags: "Node.js · Express · MongoDB",
    architectureNote:
      "Built around clear input checks, modular server logic, and safe database access so business rules stay protected.",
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
      "Reliable API & webhook connections with safe retry handling",
      "Seamless Stripe checkout & verified prepayment confirmation",
      "Automated ID scanning (OCR) & one-click PDF document generation",
      "Automated build and launch pipelines via GitHub Actions (CI/CD)",
      "AI document search & question-answering workflows (RAG)",
    ],
    tags: "Stripe · OCR · CI/CD",
    architectureNote:
      "Connects payments, document tools, and automation safely—replacing manual follow-ups with reliable workflows.",
    primaryRedirect: {
      label: "View Product Engineering case study",
      anchor: "#project-knowledgebase-ai",
    },
    relatedProjects: [
      { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
      { title: "KnowledgeBase AI", anchor: "#project-knowledgebase-ai" },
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
  status: "LIVE" | "SOON" | "PROTOTYPE" | "CONCEPT" | "IN DEVELOPMENT";
  type: string;
  scope: string;
  title: string;
  summary: string;
  tags: string[];
  className: string;
  mockup: "healthcare" | "travel" | "knowledge" | "roadsense";
  overview: string;
  impact: string;
  problem: string;
  targetUsers: string;
  contribution: string;
  solution: string;
  features: string[];
  architectureSummary: string;
  architectureNodes: ProjectArchNode[];
  availabilityNote: string;
  liveUrl?: string;
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "project-patient-intake",
    slug: "patient-intake",
    number: "01",
    status: "LIVE",
    type: "Healthcare SaaS / Frontend",
    scope: "Production Team · Healthcare SaaS",
    title: "Patient Intake & Prepayment",
    summary:
      "Making the patient journey simpler. A connected healthcare workflow bringing patient intake, appointments and prepayments into one streamlined experience, with Stripe payments, OCR document capture and multilingual support.",
    tags: ["React", "TypeScript", "Node.js", "Stripe", "i18n"],
    className: "project-vault",
    mockup: "healthcare",
    overview:
      "A production healthcare SaaS platform that replaces fragmented clinic check-ins with a single guided digital session scoped strictly to each authorized clinic.",
    impact:
      "Replaces paper clipboards and manual ID re-entry with one secure self-service check-in—saving front-desk staff time and confirming prepayments before arrival.",
    problem:
      "Patients often face paper forms on arrival, manual re-entry of ID details, and disconnected payment desks—while clinics need strict access protection so unauthorized links can never open intake forms.",
    targetUsers:
      "Patients checking in via clinic invite links and front-desk staff managing verification and prepayments.",
    contribution:
      "Built the React/TypeScript intake screens, multi-language switching, clinic access verification, Stripe prepayment flow, OCR ID auto-fill, and Node.js endpoints.",
    solution:
      "Every session checks the clinic link and security token on the server before opening the form, then guides patients through OCR ID scan, PDF summary generation, and Stripe prepayment.",
    features: [
      "Clinic-verified & token-protected access (blocks unauthorized links)",
      "Multi-step registration with appointment slot selection",
      "In-flow Stripe prepayment & instant confirmation receipts",
      "ID card scanning (OCR) that auto-fills details & creates clinic PDFs",
      "Multi-language UI switching (i18n) for diverse patients",
    ],
    architectureSummary:
      "Every visit starts with a security check on the clinic link and token (Node.js/Express) before unlocking the React + TypeScript forms, MongoDB storage, ID scanning/PDF tools, and Stripe payments.",
    architectureNodes: [
      {
        id: "gate",
        label: "Domain + Token Gate",
        layer: "Security Check",
        detail:
          "Verifies the clinic origin and signed invite link before opening a session—blocking mismatched or unauthorized requests immediately.",
      },
      {
        id: "ui",
        label: "React + TS Intake UI",
        layer: "User Screen",
        detail:
          "Guides patients step-by-step in their preferred language with instant field validation and Stripe payment checkout.",
      },
      {
        id: "api",
        label: "Node.js / Express API",
        layer: "Backend Logic",
        detail:
          "Validates patient entries, coordinates ID scanning and PDF creation, and updates payment status safely.",
      },
      {
        id: "services",
        label: "Stripe + OCR + PDF",
        layer: "Partner Tools",
        detail:
          "Processes card prepayments via Stripe, extracts ID details automatically with OCR, and prepares summary PDFs for the clinic.",
      },
      {
        id: "db",
        label: "MongoDB Records",
        layer: "Database",
        detail:
          "Saves structured patient submissions, appointment slots, and payment confirmation references reliably.",
      },
    ],
    availabilityNote:
      "Confidential client healthcare SaaS (access protected by clinic domain & token). Live URL and production screenshots are restricted; interactive simulation shown.",
  },
  {
    id: "project-acting-driver",
    slug: "acting-driver",
    number: "02",
    status: "CONCEPT",
    type: "Marketplace / Full-stack",
    scope: "Product Concept · Full-Stack Build",
    title: "Acting Driver",
    summary:
      "A practical idea for a real-world problem. A marketplace concept connecting people who need their cars moved between cities with drivers, starting with the Erode to Kanyakumari route.",
    tags: ["React", "Node.js", "MongoDB"],
    className: "project-morrow",
    mockup: "travel",
    overview:
      "An intercity car-relocation concept built around vetted acting drivers and transparent point-to-point trip scheduling.",
    impact:
      "Turns informal word-of-mouth phone calls into one clear booking workflow where owners can schedule a trip and match with verified drivers.",
    problem:
      "Car owners relocating or traveling between regional cities rarely have a reliable way to book verified drivers for one-way trips without informal word-of-mouth referrals.",
    targetUsers:
      "Vehicle owners scheduling intercity transfers and local acting drivers taking verified trip assignments.",
    contribution:
      "Designed the product concept, React booking flow, driver-matching screens, and full-stack MERN database structure.",
    solution:
      "Structured a focused booking interface where owners set pickup, destination, and schedule to match directly with verified driver profiles along the corridor.",
    features: [
      "Erode ↔ Kanyakumari intercity route booking flow",
      "Simple pickup, destination & trip schedule selector",
      "Verified driver profile cards & live trip status view",
      "Organized database structure separating drivers, trips & routes",
    ],
    architectureSummary:
      "A clean React booking screen connects to an Express server API and MongoDB database storing driver profiles, route details, and trip bookings.",
    architectureNodes: [
      {
        id: "ui",
        label: "React Booking UI",
        layer: "User Screen",
        detail:
          "Lets car owners pick pickup/drop cities, view the route, and review verified driver summary cards.",
      },
      {
        id: "api",
        label: "Express Booking API",
        layer: "Backend Logic",
        detail:
          "Validates trip details, separates car-owner and driver permissions, and updates trip booking status.",
      },
      {
        id: "db",
        label: "MongoDB Collections",
        layer: "Database",
        detail:
          "Stores driver profiles, scheduled bookings, and corridor route records cleanly without duplication.",
      },
    ],
    availabilityNote:
      "Concept project; architecture walkthrough and prototype details available on request.",
  },
  {
    id: "project-knowledgebase-ai",
    slug: "knowledgebase-ai",
    number: "03",
    status: "SOON",
    type: "AI / Document Workspace",
    scope: "In Development · AI Workspace",
    title: "KnowledgeBase AI",
    summary:
      "Turning scattered docs into instant answers. An AI knowledge workspace in progress that organizes PDFs, notes, and internal guides so teams can ask questions in plain language and get source-backed answers.",
    tags: ["Next.js", "TypeScript", "Node.js", "AI / RAG"],
    className: "project-knowledgebase",
    mockup: "knowledge",
    overview:
      "A workspace built to turn static company documents, guides, and team notes into a searchable AI assistant with clear source citations.",
    impact:
      "Eliminates time spent searching through scattered folders and PDFs by delivering plain-language answers linked back to the exact source file.",
    problem:
      "Teams waste valuable time digging through scattered PDFs, folders, and docs just to find one policy, process step, or technical detail.",
    targetUsers:
      "Founders, product teams, and operations staff who need reliable answers straight from their own documents.",
    contribution:
      "Designing and building the upload workspace, document indexing pipeline, smart search flow, and source-cited Q&A interface.",
    solution:
      "Uploaded files are broken into searchable sections so each natural-language question pulls matching passages first and replies with linked citations.",
    features: [
      "Document upload & automatic searchable indexing",
      "Plain-language Q&A grounded strictly in your uploaded files",
      "Source citations pointing to the exact document & section",
      "Clean workspace to organize knowledge spaces by topic",
    ],
    architectureSummary:
      "Next.js and TypeScript power the Q&A workspace, backed by a Node.js document processing pipeline, semantic search, and source-grounded AI responses.",
    architectureNodes: [
      {
        id: "ui",
        label: "Workspace UI",
        layer: "User Screen",
        detail:
          "Upload documents, pick a topic collection, and ask questions with instant answers and clickable source tags.",
      },
      {
        id: "ingest",
        label: "Document Indexing",
        layer: "Processing",
        detail:
          "Reads uploaded PDFs and notes, breaks text into clean sections, and prepares them for fast meaning-based search.",
      },
      {
        id: "retrieval",
        label: "RAG Retrieval & AI",
        layer: "AI Search",
        detail:
          "Finds the closest matching document passages for a question and writes a grounded answer citing the original file.",
      },
    ],
    availabilityNote:
      "Upcoming project (launching soon); interactive preview and architecture walkthrough available on request.",
  },
  {
    id: "project-road-sense-india",
    slug: "road-sense-india",
    number: "04",
    status: "LIVE",
    type: "EdTech / Civic Web App",
    scope: "Solo Build · Interactive Web App",
    title: "Road Sense India",
    summary:
      "Making Indian traffic rules easy to picture. An interactive road-safety learning app with 40 animated driving scenarios across 9 modules—featuring top-down & driver front-view comparisons, Right Way vs. Wrong Way demos, quizzes, and 6 Indian languages.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "i18n"],
    className: "project-roadsense",
    mockup: "roadsense",
    overview:
      "Built around a clear mission—'Everybody needs to know road sense in an easy way'—Road Sense India turns dense Indian traffic rules into visual, interactive driving lessons across 6 languages.",
    impact:
      "Helps learners, riders, and drivers visually compare right vs. wrong road habits in real Indian scenarios—covering construction merges, ghat curves, emergency yielding, road signs, and state-wise civic road reporting.",
    problem:
      "Written traffic rulebooks are tough to picture in real life—especially for Indian left-hand driving rules, un-signaled intersections, hill hairpins, and multi-language drivers.",
    targetUsers:
      "Students, two-wheeler riders, new car drivers, and families across India learning in English, Tamil, Hindi, Malayalam, Kannada, or Telugu.",
    contribution:
      "Designed and built the complete React + TypeScript app: 40 JSON-driven animated scenarios, synchronized top-down and driver front-view SVG canvases, 3-question quizzes, Road Signs guide, and Citizen Road Report directory.",
    solution:
      "Paired dual-perspective animated road scenes with a Right Way vs. Wrong Way switcher, live turn-signal & braking cues, progress tracking, and native-script translations across 6 Indian languages.",
    features: [
      "40 animated scenarios across 9 modules (Lane Discipline, Junctions, Hill/Ghat, Highways & more)",
      "Synchronized top-down road map + driver front-view windshield with Right vs. Wrong Way mode",
      "6-language support: English, Tamil, Hindi, Malayalam, Kannada, and Telugu",
      "3-question scenario quizzes, Road Signs guide, Pre-Trip Checklist & Emergency Helplines",
      "State-wise Citizen Road Report directory with official grievance portal links",
    ],
    architectureSummary:
      "A client-side React + TypeScript platform powered by declarative scenario JSON specs, frame-interpolation utilities for synchronized 2D and front-view SVG playback, and a centralized 6-language i18n dictionary.",
    architectureNodes: [
      {
        id: "ui",
        label: "Scenario Player UI",
        layer: "User Screen",
        detail:
          "Plays interactive Right Way vs. Wrong Way timelines with play/pause scrubbing, turn-indicator callouts, and 3-question quizzes.",
      },
      {
        id: "renderers",
        label: "Top-Down & Front View",
        layer: "SVG Animation Engine",
        detail:
          "Renders synchronized bird's-eye road lanes and perspective driver windshield views driven by shared frame-interpolation math.",
      },
      {
        id: "data",
        label: "40 Scenarios + 6-Lang i18n",
        layer: "Data & Localization",
        detail:
          "Structured scenario definitions paired with localized guidance across English, Tamil, Hindi, Malayalam, Kannada, and Telugu.",
      },
    ],
    availabilityNote:
      "Live web application deployed on Vercel; explore it directly via the live site link or inspect the architecture breakdown.",
    liveUrl: "https://roadsenseindia.vercel.app/",
  },
];

export type LabNode = {
  id: string;
  label: string;
  sublabel: string;
  clientLabel: string;
  clientSublabel: string;
  x: number;
  y: number;
  role: string;
  clientRole: string;
  explanation: string;
  clientExplanation: string;
  clientBenefit: string;
  connections: string[];
  io: string;
  clientIo: string;
};

export type LabEdge = {
  id: string;
  from: string;
  to: string;
  label?: string;
  clientLabel?: string;
};

export type LabDemo = {
  id: string;
  number: string;
  title: string;
  clientTitle: string;
  subtitle: string;
  clientSubtitle: string;
  disclaimer: string;
  realWorldExample: string;
  nodes: LabNode[];
  edges: LabEdge[];
  flowSequence: string[];
};

export const LAB_DEMOS: LabDemo[] = [
  {
    id: "app-arch",
    number: "01",
    title: "Application Architecture",
    clientTitle: "How an App Works",
    subtitle: "Frontend → API → Backend → Database → External Services",
    clientSubtitle:
      "What Users See → Safety Gate → App Brain → Memory Vault → Partner Tools",
    disclaimer: "Full-stack system walkthrough",
    realWorldExample:
      "Everyday example: A patient opens a clinic link on their phone, fills out an intake form, and pays a deposit before arriving.",
    flowSequence: ["frontend", "api", "backend", "database", "external"],
    nodes: [
      {
        id: "frontend",
        label: "Frontend",
        sublabel: "React / Next.js",
        clientLabel: "User Screen",
        clientSublabel: "What people see",
        x: 90,
        y: 165,
        role: "Presentation & State",
        clientRole: "Front Door",
        explanation:
          "Renders accessible interfaces, manages local UI state, validates user input immediately, and dispatches typed requests.",
        clientExplanation:
          "Everything your customer sees and taps—buttons, forms, and live guidance. It catches obvious typos right away so nobody gets stuck.",
        clientBenefit:
          "Makes the product feel fast and effortless on any phone or desktop, with instant visual feedback.",
        connections: ["api"],
        io: "User events → HTTPS JSON requests",
        clientIo: "Clicks & typing → Sent safely to server",
      },
      {
        id: "api",
        label: "API Layer",
        sublabel: "REST / Validation",
        clientLabel: "Safety Gate",
        clientSublabel: "Checks requests",
        x: 280,
        y: 165,
        role: "Boundary & Contract",
        clientRole: "Receptionist",
        explanation:
          "Enforces request schemas, checks authentication tokens, normalizes errors, and routes traffic to domain handlers.",
        clientExplanation:
          "Acts like a strict receptionist at the door: verifies the visitor has permission and confirms no required details are missing before passing anything inside.",
        clientBenefit:
          "Blocks broken inputs and unauthorized requests before they ever touch your business data.",
        connections: ["frontend", "backend"],
        io: "Validated payload → Controller dispatch",
        clientIo: "Checks permission & details → Sends inside",
      },
      {
        id: "backend",
        label: "Backend",
        sublabel: "Node.js / Express",
        clientLabel: "App Brain",
        clientSublabel: "Runs the rules",
        x: 470,
        y: 165,
        role: "Business Logic",
        clientRole: "Decision Engine",
        explanation:
          "Executes core application rules, authorization policies, workflow orchestration, and coordinates storage or third-party calls.",
        clientExplanation:
          "The behind-the-scenes engine that follows your business rules—matching available time slots, deciding who can view a file, and triggering the next step.",
        clientBenefit:
          "Keeps pricing, permissions, and sensitive logic locked safely on the server—never exposed in the browser.",
        connections: ["api", "database", "external"],
        io: "Domain operations → Queries & webhooks",
        clientIo: "Applies rules → Updates records & tools",
      },
      {
        id: "database",
        label: "Database",
        sublabel: "MongoDB",
        clientLabel: "Memory Vault",
        clientSublabel: "Saves records",
        x: 685,
        y: 90,
        role: "Persistent Storage",
        clientRole: "Organized Filing",
        explanation:
          "Stores structured documents, indexed references, and transactional audit records with schema-level consistency.",
        clientExplanation:
          "A structured, searchable vault where customer profiles, bookings, and receipts live permanently so nothing disappears when someone closes a tab.",
        clientBenefit:
          "Keeps records accurate, searchable, and reliably organized across every visit.",
        connections: ["backend"],
        io: "Indexed queries → Persistent documents",
        clientIo: "Saves safely → Instant lookup later",
      },
      {
        id: "external",
        label: "External",
        sublabel: "Stripe / OCR / CI",
        clientLabel: "Partner Tools",
        clientSublabel: "Stripe · OCR · PDF",
        x: 685,
        y: 240,
        role: "Specialized Services",
        clientRole: "Trusted Specialists",
        explanation:
          "Handles specialized external capabilities like Stripe payments, OCR document extraction, or automated notifications.",
        clientExplanation:
          "Plugs trusted specialist services directly into your product—such as Stripe for card payments, ID scanning to auto-fill forms, or instant PDF receipts.",
        clientBenefit:
          "Cuts out manual paperwork and processes payments without storing raw card numbers on your server.",
        connections: ["backend"],
        io: "Signed API calls → Verified webhook events",
        clientIo: "Card or ID scan → Verified confirmation",
      },
    ],
    edges: [
      {
        id: "e-fe-api",
        from: "frontend",
        to: "api",
        label: "HTTPS",
        clientLabel: "Sends form",
      },
      {
        id: "e-api-be",
        from: "api",
        to: "backend",
        label: "Dispatch",
        clientLabel: "Verified",
      },
      {
        id: "e-be-db",
        from: "backend",
        to: "database",
        label: "Query",
        clientLabel: "Saves",
      },
      {
        id: "e-be-ext",
        from: "backend",
        to: "external",
        label: "Webhook / SDK",
        clientLabel: "Connects",
      },
    ],
  },
  {
    id: "auth-flow",
    number: "02",
    title: "Authentication Flow",
    clientTitle: "Login & Privacy Security",
    subtitle: "Credentials → Verification → Session/Token → Protected Access",
    clientSubtitle:
      "Login Screen → Password Match → Digital Pass → Security Guard → Private Records",
    disclaimer: "Account security & privacy",
    realWorldExample:
      "Everyday example: A patient or staff member logs in so only they can view their private dashboard and appointments.",
    flowSequence: ["client", "verify", "token", "guard", "resource"],
    nodes: [
      {
        id: "client",
        label: "Sign-In UI",
        sublabel: "HTTPS Form",
        clientLabel: "Login Screen",
        clientSublabel: "Encrypted form",
        x: 90,
        y: 165,
        role: "Credential Entry",
        clientRole: "Locked Front Door",
        explanation:
          "Collects credentials over TLS, prevents double-submission, and displays clear field-level validation feedback.",
        clientExplanation:
          "Collects the user's email and password over an encrypted connection, prevents accidental double-clicks, and shows friendly messages if something is mistyped.",
        clientBenefit:
          "Gives users a smooth login flow while protecting passwords from eavesdropping.",
        connections: ["verify"],
        io: "Credentials → POST /auth/login",
        clientIo: "Email & password → Sent encrypted",
      },
      {
        id: "verify",
        label: "Auth Service",
        sublabel: "Hash & Policy Check",
        clientLabel: "ID Check",
        clientSublabel: "Matches password",
        x: 270,
        y: 165,
        role: "Identity Verification",
        clientRole: "Identity Check",
        explanation:
          "Looks up the account, compares salted password hashes in constant time, and checks account status before issuing access.",
        clientExplanation:
          "Confirms the account exists and matches the scrambled (encrypted) password—the system never stores or reads anyone's plain-text password.",
        clientBenefit:
          "Even if someone inspected the database, real passwords are never readable.",
        connections: ["client", "token"],
        io: "Email + password → Verified identity",
        clientIo: "Login attempt → Confirmed identity",
      },
      {
        id: "token",
        label: "Session / JWT",
        sublabel: "HttpOnly Cookie",
        clientLabel: "Digital Pass",
        clientSublabel: "Secure cookie",
        x: 450,
        y: 165,
        role: "Credential Issuance",
        clientRole: "Visitor Badge",
        explanation:
          "Issues a short-lived signed token or HttpOnly session cookie with minimal claims so subsequent requests stay stateless or revocable.",
        clientExplanation:
          "Hands the browser an invisible, tamper-proof visitor badge so the person stays signed in smoothly without re-typing their password on every click.",
        clientBenefit:
          "Keeps users comfortably signed in while blocking browser scripts from stealing the badge.",
        connections: ["verify", "guard"],
        io: "User ID + role → Signed session token",
        clientIo: "Verified user → Secure visitor badge",
      },
      {
        id: "guard",
        label: "Auth Middleware",
        sublabel: "Signature & Role",
        clientLabel: "Security Guard",
        clientSublabel: "Checks badge",
        x: 630,
        y: 100,
        role: "Route Protection",
        clientRole: "Permission Check",
        explanation:
          "Intercepts incoming API calls, verifies token signature and expiry, and rejects unauthorized roles with 401/403.",
        clientExplanation:
          "Every time a screen asks for private data, this guard checks that the visitor badge is real, unexpired, and has the right permission (e.g., Patient vs. Admin).",
        clientBenefit:
          "Stops expired logins or wrong-role users immediately before private pages ever load.",
        connections: ["token", "resource"],
        io: "Bearer/Cookie → Attached req.user",
        clientIo: "Visitor badge → Verifies access level",
      },
      {
        id: "resource",
        label: "Protected API",
        sublabel: "Scoped Data",
        clientLabel: "Private Vault",
        clientSublabel: "Only your data",
        x: 630,
        y: 235,
        role: "Authorized Execution",
        clientRole: "Scoped Access",
        explanation:
          "Executes only for verified owners or permitted roles, ensuring users only read or mutate records they are authorized to access.",
        clientExplanation:
          "Opens only the specific records belonging to the signed-in person—so Customer A can never see Customer B's details.",
        clientBenefit:
          "Protects customer privacy and supports strict healthcare and business compliance.",
        connections: ["guard"],
        io: "Scoped user ID → Filtered records",
        clientIo: "Verified identity → Only allowed records",
      },
    ],
    edges: [
      { id: "a-1", from: "client", to: "verify", clientLabel: "Checks" },
      { id: "a-2", from: "verify", to: "token", clientLabel: "Issues badge" },
      { id: "a-3", from: "token", to: "guard", clientLabel: "Verifies" },
      { id: "a-4", from: "guard", to: "resource", clientLabel: "Unlocks" },
    ],
  },
  {
    id: "api-flow",
    number: "03",
    title: "API Workflow",
    clientTitle: "What Happens on Click",
    subtitle: "Request → Validation → Controller → Data → Structured Response",
    clientSubtitle:
      "Button Click → Format Check → Task Runner → Database → Clear Reply",
    disclaimer: "Button-to-server lifecycle",
    realWorldExample:
      "Everyday example: Someone clicks 'Confirm Booking' and sees a clear confirmation—or helpful fix note—in under a second.",
    flowSequence: ["req", "validate", "controller", "store", "res"],
    nodes: [
      {
        id: "req",
        label: "HTTP Request",
        sublabel: "Client Call",
        clientLabel: "User Action",
        clientSublabel: "Button click",
        x: 90,
        y: 165,
        role: "Incoming Payload",
        clientRole: "Trigger",
        explanation:
          "Carries HTTP method, route parameters, headers, and JSON body from the client application.",
        clientExplanation:
          "Starts the moment someone clicks a button or submits a form—packaging what they want to do into a neat digital message.",
        clientBenefit:
          "Captures user actions reliably without freezing or reloading the page.",
        connections: ["validate"],
        io: "JSON payload + headers",
        clientIo: "Click or submit → Packaged message",
      },
      {
        id: "validate",
        label: "Middleware",
        sublabel: "Schema & Auth",
        clientLabel: "Format Check",
        clientSublabel: "Checks details",
        x: 265,
        y: 165,
        role: "Input Sanitization",
        clientRole: "Quality Gate",
        explanation:
          "Rejects malformed fields early with deterministic 400 error shapes before touching business logic or the database.",
        clientExplanation:
          "Checks that every required detail—like a valid email or chosen time slot—is complete and properly formatted before doing any heavy work.",
        clientBenefit:
          "Prevents messy, half-complete entries from ever corrupting your records.",
        connections: ["req", "controller"],
        io: "Sanitized input or 400 validation error",
        clientIo: "Clean details → Approved (or fix prompt)",
      },
      {
        id: "controller",
        label: "Controller",
        sublabel: "Domain Rules",
        clientLabel: "Task Runner",
        clientSublabel: "Runs the steps",
        x: 450,
        y: 165,
        role: "Orchestration",
        clientRole: "Coordinator",
        explanation:
          "Applies business constraints, coordinates database writes or payment calls, and handles failure states cleanly.",
        clientExplanation:
          "Carries out the actual task—checking if a slot is still open, saving the booking, and handling fallback behavior if a step fails.",
        clientBenefit:
          "Prevents double-bookings and ensures every step finishes cleanly together.",
        connections: ["validate", "store", "res"],
        io: "Business command → Data mutation",
        clientIo: "Approved request → Coordinates steps",
      },
      {
        id: "store",
        label: "MongoDB",
        sublabel: "Read / Write",
        clientLabel: "Database",
        clientSublabel: "Reads & saves",
        x: 450,
        y: 55,
        role: "Persistence",
        clientRole: "Storage",
        explanation:
          "Executes indexed read or atomic write operations and returns normalized document records.",
        clientExplanation:
          "Looks up the latest schedule or writes the new booking safely into permanent storage.",
        clientBenefit:
          "Keeps data accurate and up to date immediately for every team member.",
        connections: ["controller"],
        io: "Query filter → Matched document",
        clientIo: "Lookup or save → Confirmed record",
      },
      {
        id: "res",
        label: "JSON Response",
        sublabel: "Status + Data",
        clientLabel: "Clear Reply",
        clientSublabel: "Updates screen",
        x: 660,
        y: 165,
        role: "Predictable Output",
        clientRole: "Result",
        explanation:
          "Returns an explicit HTTP status code (200, 201, 400, 500) with a consistent response contract for the UI to render.",
        clientExplanation:
          "Sends a clear confirmation or specific error message back to the screen so the user always knows exactly what happened.",
        clientBenefit:
          "Eliminates silent failures—customers always see clear, trustworthy feedback.",
        connections: ["controller"],
        io: "HTTP 200/201 + typed JSON body",
        clientIo: "Task result → Clear screen update",
      },
    ],
    edges: [
      { id: "r-1", from: "req", to: "validate", clientLabel: "Checks" },
      { id: "r-2", from: "validate", to: "controller", clientLabel: "Passes" },
      { id: "r-3", from: "controller", to: "store", clientLabel: "Saves" },
      { id: "r-4", from: "controller", to: "res", clientLabel: "Replies" },
    ],
  },
  {
    id: "db-rel",
    number: "04",
    title: "Database Relationships",
    clientTitle: "How Records Connect",
    subtitle: "Patient/User ↔ Appointment ↔ Payment ↔ Document Record",
    clientSubtitle:
      "One Customer Profile → Connected Visits, Receipts & Scanned IDs",
    disclaimer: "Structured data connections",
    realWorldExample:
      "Everyday example: A returning patient never re-types their info—every visit, payment, and ID scan stays linked to one profile.",
    flowSequence: ["patient", "appointment", "payment", "document"],
    nodes: [
      {
        id: "patient",
        label: "Patient",
        sublabel: "_id · Profile · Lang",
        clientLabel: "Customer Profile",
        clientSublabel: "Name · Contact · Lang",
        x: 140,
        y: 165,
        role: "Core Entity",
        clientRole: "Single Source",
        explanation:
          "Holds identity, preferred language, and contact details once—avoiding duplicate profile data across visits.",
        clientExplanation:
          "Stores each person's core details—name, contact info, and preferred language—in one place instead of copying it onto every single form.",
        clientBenefit:
          "No duplicate customer records and much faster check-in for returning visitors.",
        connections: ["appointment", "document"],
        io: "1-to-many → Appointments & Documents",
        clientIo: "1 profile → Links to all visits & files",
      },
      {
        id: "appointment",
        label: "Appointment",
        sublabel: "patientId · Slot",
        clientLabel: "Visit Booking",
        clientSublabel: "Date · Time · Status",
        x: 390,
        y: 90,
        role: "Visit Record",
        clientRole: "Schedule Record",
        explanation:
          "Links a patient reference to a scheduled time slot, clinic intake status, and payment reference.",
        clientExplanation:
          "Tracks each booked time slot and links straight back to the customer profile, giving staff the full visit history in one view.",
        clientBenefit:
          "Staff can see past and upcoming visits instantly without digging through spreadsheets.",
        connections: ["patient", "payment"],
        io: "References Patient · Tracks Visit Status",
        clientIo: "Linked to customer → Tracks visit status",
      },
      {
        id: "payment",
        label: "Prepayment",
        sublabel: "appointmentId · Stripe",
        clientLabel: "Payment Receipt",
        clientSublabel: "Amount · Paid status",
        x: 645,
        y: 165,
        role: "Financial Record",
        clientRole: "Billing Audit",
        explanation:
          "Records Stripe payment intent ID, amount, and confirmation timestamp separately so financial state stays auditable.",
        clientExplanation:
          "Stores the Stripe payment confirmation tied directly to that specific visit—kept clean and separate so accounting stays crystal clear.",
        clientBenefit:
          "Clear billing trail showing exactly which visit is paid, pending, or refunded.",
        connections: ["appointment"],
        io: "1-to-1 with Appointment · Webhook verified",
        clientIo: "1-to-1 with visit → Confirmed by Stripe",
      },
      {
        id: "document",
        label: "OCR Document",
        sublabel: "patientId · Extracted",
        clientLabel: "Scanned ID & PDF",
        clientSublabel: "Auto-filled forms",
        x: 390,
        y: 245,
        role: "Verification Artifact",
        clientRole: "Paperwork Helper",
        explanation:
          "Stores extracted OCR fields and generated intake PDF metadata linked back to the patient record.",
        clientExplanation:
          "Saves scanned ID details and generated intake PDFs directly under the customer profile so future visits take seconds.",
        clientBenefit:
          "Reduces front-desk paperwork and eliminates manual typing mistakes.",
        connections: ["patient"],
        io: "References Patient · Feeds Intake Form",
        clientIo: "Linked to customer → Pre-fills PDF forms",
      },
    ],
    edges: [
      {
        id: "d-1",
        from: "patient",
        to: "appointment",
        label: "1 : N",
        clientLabel: "Many visits",
      },
      {
        id: "d-2",
        from: "appointment",
        to: "payment",
        label: "1 : 1",
        clientLabel: "1 receipt",
      },
      {
        id: "d-3",
        from: "patient",
        to: "document",
        label: "1 : N",
        clientLabel: "Many docs",
      },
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
      "I map out screen states, backend API rules, database layout, and third-party tools so every interaction fits together smoothly.",
    clientExpectation:
      "Clear visibility into how the product will look, behave, and handle data before full build begins.",
    deliverables: [
      "Screen & interaction flows",
      "API & database structure outline",
      "Integration plan",
    ],
  },
  {
    number: "03",
    title: "Build",
    summary:
      "Develop the interface, backend, integrations and essential functionality with care.",
    whatHappens:
      "I build responsive React/TypeScript screens, Node.js/Express server logic, input checks, login security, and Stripe or ID-scan tools in reviewable steps.",
    clientExpectation:
      "Steady, reviewable progress with attention to accessibility, edge-case states, and responsive behavior.",
    deliverables: [
      "Frontend screens & interactive states",
      "Backend server & database saving",
      "Connected payment & document tools",
    ],
  },
  {
    number: "04",
    title: "Ship & improve",
    summary:
      "Test, deploy, monitor and continuously improve the product in the real world.",
    whatHappens:
      "I test key customer journeys, run automated build checks (CI), launch cleanly, and refine usability and speed as real feedback arrives.",
    clientExpectation:
      "A reliable release with clean handoff and clear next steps for iteration.",
    deliverables: [
      "Live deployment & automated checks",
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
          "Powers interactive user interfaces—from multi-step healthcare intake and booking flows to fast editorial websites.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
          { title: "KnowledgeBase AI", anchor: "#project-knowledgebase-ai" },
          { title: "Road Sense India", anchor: "#project-road-sense-india" },
        ],
      },
      {
        name: "TypeScript",
        useCase:
          "Catches data and UI bugs before launch by keeping frontend screens and backend API payloads strictly aligned.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "KnowledgeBase AI", anchor: "#project-knowledgebase-ai" },
          { title: "Road Sense India", anchor: "#project-road-sense-india" },
        ],
      },
      {
        name: "Next.js",
        useCase:
          "Delivers fast, SEO-ready full-stack web apps with smooth navigation and built-in server capabilities.",
        projects: [
          { title: "KnowledgeBase AI", anchor: "#project-knowledgebase-ai" },
          { title: "Portfolio Architecture", anchor: "#lab" },
        ],
      },
      {
        name: "Tailwind CSS",
        accent: true,
        useCase:
          "Keeps typography, spacing, and responsive mobile-to-desktop layouts consistent and quick to iterate.",
        projects: [
          { title: "Road Sense India", anchor: "#project-road-sense-india" },
          { title: "Portfolio Design System", anchor: "#top" },
        ],
      },
      {
        name: "shadcn/ui",
        useCase:
          "Provides accessible, keyboard-friendly UI building blocks customized to match each product's brand.",
        projects: [{ title: "Portfolio Design System", anchor: "#top" }],
      },
      {
        name: "i18n",
        useCase:
          "Lets products switch languages smoothly so patients and customers can read every step in their preferred language.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Road Sense India", anchor: "#project-road-sense-india" },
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
          "Runs server-side APIs, secure logins, payment workflows, and document automation behind the scenes.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
          { title: "KnowledgeBase AI", anchor: "#project-knowledgebase-ai" },
        ],
      },
      {
        name: "Express.js",
        accent: true,
        useCase:
          "Organizes API routes, input checks, user permissions, and clear error responses cleanly.",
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
          "Stores flexible customer profiles, patient intake records, and trip bookings reliably as products evolve.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
          { title: "Acting Driver", anchor: "#project-acting-driver" },
        ],
      },
      {
        name: "PostgreSQL",
        accent: true,
        useCase:
          "Handles structured, relational records where strict financial or multi-table data integrity matters.",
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
          "Tracks every change cleanly so features and fixes stay organized across solo or team builds.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "GitHub Actions",
        accent: true,
        useCase:
          "Automatically tests code quality and deploys updates safely so releases don't break live apps.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "Stripe",
        useCase:
          "Handles secure online checkouts, prepayments, and verified payment confirmations without storing card numbers.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "AWS",
        useCase:
          "Provides reliable cloud hosting, file storage, and production infrastructure as traffic grows.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
        ],
      },
      {
        name: "Figma",
        useCase:
          "Turns early ideas into visual layouts and clickable prototypes so clients can review screens before coding starts.",
        projects: [
          { title: "Patient Intake & Prepayment", anchor: "#project-patient-intake" },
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
