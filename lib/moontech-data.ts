export interface CaseStudyData {
  slug: string;
  projectNum: string;
  client: string;
  titlePrefix: string;
  titleAccent: string;
  fullTitle: string;
  industry: string;
  duration: string;
  caseBg: string;
  coverImg: string;
  showcaseImg: string;
  galleryImgs: { src: string; caption: string }[];
  tags: string[];
  homePills: string[];
  summary: string;
  homeDesc: string;
  problemTitle?: string;
  aboutParagraphs: string[];
  ourRole: string;
  problems: { bold: string; text: string }[];
  solutionGroups: { heading: string; bullets: string[] }[];
  underTheHood: { bold: string; text: string }[];
  whereItStands: string;
}

export interface ServiceAccordionItem {
  title: string;
  body: string;
}

export interface ServiceBlockItem {
  title: string;
  text: string;
}

export interface ServiceDetailData {
  slug: string;
  num: string;
  menuIcon: string;
  menuTitle: string;
  menuSub: string;
  homeTitle: string;
  homeLead: string;
  homeMeta: string;
  homeTags: string[];
  heroImg: string;
  eyebrow: string;
  title: string;
  titleBefore?: string;
  titleAccent: string;
  titleAfter?: string;
  lead: string;
  highlightQuote: string;
  accordionItems: ServiceAccordionItem[];
  deliverables: ServiceBlockItem[];
  processSteps: ServiceBlockItem[];
  questions: ServiceBlockItem[];
}

export const CASE_STUDIES: CaseStudyData[] = [
  {
    slug: 'calliana-virtual-receptionist-call-platform',
    projectNum: 'Project 01',
    client: 'Calliana',
    titlePrefix: 'Calliana —',
    titleAccent: 'Virtual Receptionist Call Platform',
    fullTitle: 'Calliana — Virtual Receptionist Call Platform',
    industry: 'Customer Service',
    duration: '3 months',
    caseBg: '#fbe9e0',
    coverImg: '/images/moontech_case_lumina_1795982374953.jpg',
    showcaseImg: '/images/moontech_case_lumina_1795982374953.jpg',
    galleryImgs: [
      {
        src: '/images/moontech_case_lumina_1795982374953.jpg',
        caption: 'Live CTI call workspace with caller ID, script guidance, and instant appointment booking.',
      },
      {
        src: '/images/moontech_case_apex_1795982377285.jpg',
        caption: 'Practice client portal and after-hours routing rule manager.',
      },
    ],
    tags: [
      'Call workspace (CTI)',
      'VoIP integration',
      'Agent, client & admin portals',
      'React & Node.js',
      'PostgreSQL',
    ],
    homePills: ['Customer Service', '3 months'],
    summary:
      'A browser-based call workspace for virtual receptionists: caller ID, client context, scripts, calendars and voicemail in one place.',
    homeDesc:
      'We replaced an ageing in-house tool with a clean browser workspace for virtual receptionists. When a call arrives, the agent sees who is calling, which practice they are calling for, the script to follow, and the calendar to book into — plus separate portals for practices and admins.',
    aboutParagraphs: [
      'Calliana runs a virtual receptionist service. Its agents answer calls on behalf of medical, dental and professional practices, often from far away, and handle each call the way that practice wants: identify the caller, follow the practice’s instructions, book appointments, take messages and pass the result back.',
      'The company asked MoonTech to replace its ageing in-house system. This isn’t a classic CRM. It’s a call workspace that links live phone calls to client context, scripts, calendars and follow-up.',
    ],
    ourRole:
      'product design and full-stack development: UX/UI for all three roles, the React frontend, and the Node.js backend and database.',
    problems: [
      {
        bold: 'A dated, crowded interface.',
        text: 'New agents struggled to know what to do next during a live call.',
      },
      {
        bold: 'Context in too many places.',
        text: 'Caller history, the practice’s instructions, the calendar and scripts all lived on different screens.',
      },
      {
        bold: 'Easy-to-break call rules.',
        text: 'Missed calls must be called back and completed before the practice sees them as handled; after-hours calls follow different rules.',
      },
      {
        bold: 'No proper client or admin side.',
        text: 'Practices and administrators needed their own tools, designed from scratch because the old screens weren’t available.',
      },
    ],
    solutionGroups: [
      {
        heading: 'Agent workspace: everything for the call on one screen',
        bullets: [
          'Incoming number shown and matched to a known contact and practice',
          'Practice and sub-client (e.g. the specific doctor) with the practice’s instructions, greetings and FAQs',
          'Step-by-step script and note-taking panel right beside the active call controls',
          'Built-in calendar view so agents can book, reschedule or cancel appointments without switching tabs',
        ],
      },
      {
        heading: 'Practice & administrator portals',
        bullets: [
          'Practices can review call logs, listen to recordings, update availability, and edit scripts in real time',
          'Admins manage agent queues, VoIP trunk routing, after-hours rules, and practice billing tiers',
        ],
      },
    ],
    underTheHood: [
      {
        bold: 'Low-latency CTI & VoIP event stream:',
        text: 'WebSockets push incoming caller ID and practice context to the browser before the first ring finishes.',
      },
      {
        bold: 'Strict state machine for call completion:',
        text: 'Ensures missed calls and voicemails remain queued until an agent logs a verified callback outcome.',
      },
      {
        bold: 'Role-isolated multi-tenant PostgreSQL schema:',
        text: 'Keeps hundreds of medical and professional practices cleanly separated with audit logging.',
      },
    ],
    whereItStands:
      'The platform launched across Calliana’s receptionist floor and onboarded its first wave of medical and professional practices with faster call handling and dramatically shorter agent training times.',
  },
  {
    slug: 'supreme-prospects-athletic-recruitment-platform',
    projectNum: 'Project 02',
    client: 'Supreme Prospects',
    titlePrefix: 'Supreme Prospects —',
    titleAccent: 'Athletic Recruitment Platform',
    fullTitle: 'Supreme Prospects — Athletic Recruitment Platform',
    industry: 'Sports Tech',
    duration: '12 weeks',
    caseBg: '#e6effc',
    coverImg: '/images/moontech_case_apex_1795982377285.jpg',
    showcaseImg: '/images/moontech_case_apex_1795982377285.jpg',
    galleryImgs: [
      {
        src: '/images/moontech_case_apex_1795982377285.jpg',
        caption: 'Verified athlete profile, combine metrics, and highlight film breakdown.',
      },
      {
        src: '/images/moontech_case_velox_1795982378080.jpg',
        caption: 'College scout discovery filters and direct recruiting pipeline board.',
      },
    ],
    tags: [
      'Athlete profiles & video',
      'Coach & scout discovery',
      'Role-based dashboards',
      'Next.js & TypeScript',
      'PostgreSQL',
    ],
    homePills: ['Sports Tech', '12 weeks'],
    summary:
      'A web platform where high-school athletes build verified profiles with stats and highlight video, and college coaches search, filter and track recruits.',
    homeDesc:
      'We built a recruitment platform from scratch for a US sports startup: athlete profiles with verified stats and highlight videos, a search and shortlist tool for college coaches, and an admin panel to run events and manage memberships.',
    aboutParagraphs: [
      'Supreme Prospects connects high-school student-athletes with college coaching programs across the United States. Before working with MoonTech, prospect data lived across scattered spreadsheets, social clips, and event rosters.',
      'They needed a single web platform where athletes could maintain verified measurables, academic records, and game tape while college scouts filtered prospects by position, graduation class, and verified combine metrics.',
    ],
    ourRole:
      'end-to-end product architecture, UI/UX design, Next.js frontend, Node.js/PostgreSQL API, and video processing pipeline.',
    problems: [
      {
        bold: 'Unverified stats and scattered video.',
        text: 'Coaches couldn’t trust self-reported numbers or hunt across five different video links.',
      },
      {
        bold: 'Slow recruiting discovery.',
        text: 'Scouts needed instant multi-attribute filtering across thousands of student-athletes on mobile and desktop.',
      },
      {
        bold: 'Event & subscription management.',
        text: 'The operations team needed to check in athletes at live showcases and publish verified metrics straight to profiles.',
      },
    ],
    solutionGroups: [
      {
        heading: 'Verified athlete profiles & highlight reels',
        bullets: [
          'Structured athletic profiles with verified combine metrics, GPA/test scores, and coach evaluations',
          'Integrated highlight video player with chapter markers and downloadable recruiting cards',
        ],
      },
      {
        heading: 'College coach discovery & watchlists',
        bullets: [
          'Instant search and filter by graduation year, position, height/weight, 40-yard dash, and state',
          'Private recruiting boards and prospect watchlists with change alerts when an athlete posts new film',
        ],
      },
    ],
    underTheHood: [
      {
        bold: 'Indexed PostgreSQL search queries:',
        text: 'Sub-100ms multi-facet filtering across tens of thousands of athlete records and measurables.',
      },
      {
        bold: 'Automated media ingestion:',
        text: 'Adaptive streaming playback so scouts can review game tape smoothly on stadium Wi-Fi.',
      },
    ],
    whereItStands:
      'Shipped on schedule in 12 weeks; actively used by high-school prospects, showcase directors, and college recruiting coordinators across multiple states.',
  },
  {
    slug: 'nexus-courier-logistics-platform',
    projectNum: 'Project 03',
    client: 'Nexus Courier',
    titlePrefix: 'Nexus Courier —',
    titleAccent: 'Logistics & Fleet Management Platform',
    fullTitle: 'Nexus Courier — Logistics & Fleet Management Platform',
    industry: 'Logistics',
    duration: '14 weeks',
    caseBg: '#e4f2ee',
    coverImg: '/images/moontech_case_velox_1795982378080.jpg',
    showcaseImg: '/images/moontech_case_velox_1795982378080.jpg',
    galleryImgs: [
      {
        src: '/images/moontech_case_velox_1795982378080.jpg',
        caption: 'Live dispatch control tower, route clustering, and driver telemetry.',
      },
      {
        src: '/images/moontech_case_lumina_1795982374953.jpg',
        caption: 'Merchant booking portal, automated COD reconciliation, and customer tracking.',
      },
    ],
    tags: [
      'Dispatch & route planning',
      'Courier mobile app',
      'Live shipment tracking',
      'React & Flutter',
      'Node.js & Redis',
    ],
    homePills: ['Logistics', '14 weeks'],
    summary:
      'An end-to-end delivery platform covering parcel booking, hub sorting, driver route dispatch, live GPS tracking, and automated merchant payouts.',
    homeDesc:
      'We designed and engineered a unified logistics system for a regional courier network: a dispatch control dashboard, a Flutter mobile app for drivers with offline proof-of-delivery, and a self-serve portal for e-commerce merchants.',
    aboutParagraphs: [
      'Nexus Courier handles thousands of daily parcels for e-commerce merchants and enterprise shippers. As daily volume grew, manual route assignment and delayed cash-on-delivery reconciliation created bottlenecks at sorting hubs.',
      'MoonTech partnered with Nexus to build a modern logistics core connecting dispatchers, warehouse scanners, road couriers, and merchants in real time.',
    ],
    ourRole:
      'system architecture, web control tower, Flutter courier application, and real-time tracking backend.',
    problems: [
      {
        bold: 'Blind spots between hub and doorstep.',
        text: 'Dispatchers lacked real-time visibility into failed deliveries, re-attempts, and driver load balance.',
      },
      {
        bold: 'Slow COD & merchant settlements.',
        text: 'Reconciling cash collected at the door against merchant invoices took days of spreadsheet work.',
      },
      {
        bold: 'Spotty mobile connectivity.',
        text: 'Couriers needed a fast mobile app that could scan barcodes and capture proof-of-delivery even in low-signal zones.',
      },
    ],
    solutionGroups: [
      {
        heading: 'Dispatch control tower & hub scanning',
        bullets: [
          'Zone-based route assignment, manifest generation, and live fleet map with exception alerts',
          'Fast barcode scan workflows for hub intake, bag sealing, and last-mile handoff',
        ],
      },
      {
        heading: 'Courier mobile app & merchant portal',
        bullets: [
          'Offline-resilient Flutter app for turn-by-turn stops, digital signature/photo POD, and cash collection logging',
          'Self-serve merchant dashboard for bulk order uploads, live tracking links, and automated payout statements',
        ],
      },
    ],
    underTheHood: [
      {
        bold: 'Event-driven parcel ledger:',
        text: 'Every scan and status transition is recorded immutably with Redis pub/sub streaming live updates to customers.',
      },
      {
        bold: 'Offline queue synchronization:',
        text: 'Driver actions sync automatically with conflict resolution as soon as cellular signal returns.',
      },
    ],
    whereItStands:
      'Running daily across regional sorting hubs and delivery fleets, cutting dispatch prep time and giving merchants same-day visibility into deliveries and payouts.',
  },
];

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: 'system-architecture-planning',
    num: '01',
    menuIcon: '/brand/menu/layers-3.svg',
    menuTitle: 'System Architecture & Planning',
    menuSub: 'Discovery · Data models · Roadmap',
    homeTitle: 'System Architecture & Planning',
    homeLead:
      'Every scalable product starts with clear architecture. We define the technical blueprint, data flows, and infrastructure decisions before writing code—preventing costly rewrites later.',
    homeMeta: '01 / Architecture Blueprint',
    homeTags: ['Discovery', 'Data Models', 'Tech Stack', 'Roadmap'],
    heroImg: '/images/moontech_case_velox_1795982378080.jpg',
    eyebrow: '01 / Architecture blueprint',
    title: 'System architecture & planning',
    titleBefore: 'System ',
    titleAccent: 'architecture',
    titleAfter: ' & planning',
    lead: 'Turn a complex idea into a clear, buildable plan. We map the requirements, technical decisions and delivery priorities before development begins.',
    highlightQuote: 'Clarity before code.',
    accordionItems: [
      {
        title: 'Product discovery & technical requirements',
        body: 'Align the team on users, business goals, constraints and acceptance criteria. Leave with a shared requirements brief.',
      },
      {
        title: 'System architecture & data flows',
        body: 'Map application boundaries, data models and service connections so each technical decision has a clear purpose.',
      },
      {
        title: 'Technology selection & integrations',
        body: 'Compare the stack, hosting and third-party services against your product needs, maintenance effort and expected growth.',
      },
      {
        title: 'MVP scope & delivery roadmap',
        body: 'Define the smallest valuable release, dependencies and delivery milestones. Turn the plan into an actionable backlog.',
      },
    ],
    deliverables: [
      {
        title: 'Product discovery & technical requirements',
        text: 'Align the team on users, business goals, constraints and acceptance criteria. Leave with a shared requirements brief.',
      },
      {
        title: 'System architecture & data flows',
        text: 'Map application boundaries, data models and service connections so each technical decision has a clear purpose.',
      },
      {
        title: 'Technology selection & integrations',
        text: 'Compare the stack, hosting and third-party services against your product needs, maintenance effort and expected growth.',
      },
      {
        title: 'MVP scope & delivery roadmap',
        text: 'Define the smallest valuable release, dependencies and delivery milestones. Turn the plan into an actionable backlog.',
      },
    ],
    processSteps: [
      {
        title: 'Understand the product',
        text: 'Review the idea, existing system or brief. Identify the users, core workflows and technical constraints.',
      },
      {
        title: 'Model the system',
        text: 'Design the data model, service boundaries, permissions and external integrations.',
      },
      {
        title: 'Stress-test the decisions',
        text: 'Check cost, security, performance and delivery risk before any code is committed.',
      },
      {
        title: 'Hand over a build-ready plan',
        text: 'Deliver diagrams, technical specs and a milestone backlog that our team—or yours—can build from immediately.',
      },
    ],
    questions: [
      {
        title: 'Can we start with architecture before committing to the full build?',
        text: 'Yes. Many clients start with a focused 1–2 week architecture and scoping sprint. You keep every diagram, specification and backlog item whether you build with MoonTech or in-house.',
      },
      {
        title: 'What if we already have an existing codebase?',
        text: 'We audit the current repository, database schema and deployment setup, then map out the safest path to refactor, extend or migrate without disrupting live users.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    num: '02',
    menuIcon: '/brand/menu/pen-tool.svg',
    menuTitle: 'UI/UX Design',
    menuSub: 'User flows · Prototypes · Design systems',
    homeTitle: 'UI/UX Design',
    homeLead:
      'Interfaces designed around how people actually work. We move from user flows and wireframes to interactive Figma prototypes and reusable component systems ready for engineering.',
    homeMeta: '02 / Product Experience',
    homeTags: ['User Flows', 'Wireframes', 'Design Systems', 'Prototypes'],
    heroImg: '/images/moontech_case_lumina_1795982374953.jpg',
    eyebrow: '02 / Product experience',
    title: 'UI/UX design',
    titleBefore: '',
    titleAccent: 'UI/UX',
    titleAfter: ' design',
    lead: 'Design interfaces that feel clear on day one. We turn complex workflows into structured user flows, interactive prototypes and reusable design systems.',
    highlightQuote: 'Designed to be built, not just admired.',
    accordionItems: [
      {
        title: 'User research & workflow mapping',
        body: 'Clarify user roles, key tasks and edge cases. Translate complex journeys into clear user flows and information architecture.',
      },
      {
        title: 'Wireframes & interactive prototypes',
        body: 'Explore layout and interaction early with clickable prototypes. Test critical flows before visual polish or engineering.',
      },
      {
        title: 'Visual interface design',
        body: 'Craft typography, colour, spacing and states that match your brand and hold up across web and mobile screens.',
      },
      {
        title: 'Design system & developer handoff',
        body: 'Deliver reusable components, tokens and responsive specs in Figma—aligned with how our frontend engineers build.',
      },
    ],
    deliverables: [
      {
        title: 'User research & workflow mapping',
        text: 'Clarify user roles, key tasks and edge cases. Translate complex journeys into clear user flows and information architecture.',
      },
      {
        title: 'Wireframes & interactive prototypes',
        text: 'Explore layout and interaction early with clickable prototypes. Test critical flows before visual polish or engineering.',
      },
      {
        title: 'Visual interface design',
        text: 'Craft typography, colour, spacing and states that match your brand and hold up across web and mobile screens.',
      },
      {
        title: 'Design system & developer handoff',
        text: 'Deliver reusable components, tokens and responsive specs in Figma—aligned with how our frontend engineers build.',
      },
    ],
    processSteps: [
      {
        title: 'Map every role and flow',
        text: 'Trace what each user needs to accomplish, from first login to daily power-user tasks.',
      },
      {
        title: 'Wireframe the structure',
        text: 'Lock information hierarchy and screen transitions in low-friction wireframes before spending time on polish.',
      },
      {
        title: 'Craft high-fidelity screens',
        text: 'Apply brand typography, colour tokens, micro-interactions and empty/error states across desktop and mobile.',
      },
      {
        title: 'Systemize for engineering',
        text: 'Organize components, variants and layout constraints in Figma so frontend implementation is fast and exact.',
      },
    ],
    questions: [
      {
        title: 'Do your designers work directly with the developers?',
        text: 'Yes. Because design and engineering sit on the same MoonTech team, every component is reviewed for technical feasibility while it is being designed.',
      },
      {
        title: 'Do we get the source Figma files?',
        text: 'Always. You receive full ownership of the organized Figma file, design tokens, component library and interactive prototypes.',
      },
    ],
  },
  {
    slug: 'backend-development-ai',
    num: '03',
    menuIcon: '/brand/menu/file-code-2.svg',
    menuTitle: 'Backend Development & AI',
    menuSub: 'APIs · Databases · Applied AI',
    homeTitle: 'Backend Development & AI',
    homeLead:
      'Reliable APIs, clean database schemas, and practical AI integrations. We build the core logic, background workers, and data pipelines that keep your product fast under real load.',
    homeMeta: '03 / Core Engineering',
    homeTags: ['Node.js & NestJS', 'PostgreSQL', 'REST & GraphQL', 'AI Workflows'],
    heroImg: '/images/moontech_case_apex_1795982377285.jpg',
    eyebrow: '03 / Core engineering',
    title: 'Backend development & AI',
    titleBefore: 'Backend ',
    titleAccent: 'development',
    titleAfter: ' & AI',
    lead: 'Build a dependable engine under the product. We develop secure APIs, relational data models, real-time services and practical AI features that hold up under production load.',
    highlightQuote: 'Built for reliability under real load.',
    accordionItems: [
      {
        title: 'API design & service development',
        body: 'Build clean REST, GraphQL or real-time services with Node.js, NestJS and TypeScript—structured for clarity and long-term maintenance.',
      },
      {
        title: 'Database architecture & performance',
        body: 'Design relational schemas, indexing strategies and caching layers using PostgreSQL, Redis and modern ORMs.',
      },
      {
        title: 'Authentication, permissions & integrations',
        body: 'Implement role-based access control, billing, webhooks and third-party APIs with careful error handling and audit trails.',
      },
      {
        title: 'Practical AI & automation workflows',
        body: 'Integrate LLM workflows, document extraction, semantic search and background job pipelines where they genuinely save time.',
      },
    ],
    deliverables: [
      {
        title: 'API design & service development',
        text: 'Build clean REST, GraphQL or real-time services with Node.js, NestJS and TypeScript—structured for clarity and long-term maintenance.',
      },
      {
        title: 'Database architecture & performance',
        text: 'Design relational schemas, indexing strategies and caching layers using PostgreSQL, Redis and modern ORMs.',
      },
      {
        title: 'Authentication, permissions & integrations',
        text: 'Implement role-based access control, billing, webhooks and third-party APIs with careful error handling and audit trails.',
      },
      {
        title: 'Practical AI & automation workflows',
        text: 'Integrate LLM workflows, document extraction, semantic search and background job pipelines where they genuinely save time.',
      },
    ],
    processSteps: [
      {
        title: 'Schema & contract design',
        text: 'Define strict TypeScript API contracts and normalized PostgreSQL schemas before writing service logic.',
      },
      {
        title: 'Core services & integrations',
        text: 'Implement domain logic, role permissions, third-party webhooks and background job queues.',
      },
      {
        title: 'AI & data pipelines',
        text: 'Wire up structured LLM prompts, embeddings or automated extraction with guardrails and cost controls.',
      },
      {
        title: 'Load & edge-case hardening',
        text: 'Profile slow queries, add Redis caching and verify rate limits and retry behavior.',
      },
    ],
    questions: [
      {
        title: 'How do you approach AI features so they are reliable in production?',
        text: 'We treat AI as a deterministic software component: structured schemas, fallback handling, latency budgets and clear human-in-the-loop review where accuracy is critical.',
      },
      {
        title: 'Which backend stack do you use?',
        text: 'Our primary backend stack is TypeScript, Node.js, NestJS, PostgreSQL, Drizzle/Prisma and Redis, deployed in Docker containers.',
      },
    ],
  },
  {
    slug: 'frontend-development',
    num: '04',
    menuIcon: '/brand/menu/monitor-smartphone.svg',
    menuTitle: 'Frontend Development',
    menuSub: 'Web apps · Mobile apps · Dashboards',
    homeTitle: 'Frontend Development',
    homeLead:
      'Responsive web applications and cross-platform mobile apps built with React, Next.js, TypeScript, and Flutter—engineered for snappy interactions, accessibility, and clean state management.',
    homeMeta: '04 / Client Applications',
    homeTags: ['React & Next.js', 'TypeScript', 'Flutter Mobile', 'Performance'],
    heroImg: '/images/moontech_case_lumina_1795982374953.jpg',
    eyebrow: '04 / Client applications',
    title: 'Frontend development',
    titleBefore: '',
    titleAccent: 'Frontend',
    titleAfter: ' development',
    lead: 'Bring the product to life across web and mobile. We build fast, accessible interfaces in React, Next.js and Flutter that stay faithful to the design and responsive under heavy data.',
    highlightQuote: 'Fast, accessible and faithful to the design.',
    accordionItems: [
      {
        title: 'Web applications & SaaS platforms',
        body: 'Build modern web apps with React, Next.js and TypeScript—combining server rendering, smooth client transitions and clean state management.',
      },
      {
        title: 'Cross-platform mobile apps',
        body: 'Ship iOS and Android applications from a single Flutter codebase without sacrificing native feel or performance.',
      },
      {
        title: 'Role-based dashboards & workspaces',
        body: 'Implement data-heavy tables, live updates, charts and keyboard-friendly workflows for operators, admins and customers.',
      },
      {
        title: 'Performance, accessibility & polish',
        body: 'Tune Core Web Vitals, responsive breakpoints, semantic markup and micro-interactions across devices.',
      },
    ],
    deliverables: [
      {
        title: 'Web applications & SaaS platforms',
        text: 'Build modern web apps with React, Next.js and TypeScript—combining server rendering, smooth client transitions and clean state management.',
      },
      {
        title: 'Cross-platform mobile apps',
        text: 'Ship iOS and Android applications from a single Flutter codebase without sacrificing native feel or performance.',
      },
      {
        title: 'Role-based dashboards & workspaces',
        text: 'Implement data-heavy tables, live updates, charts and keyboard-friendly workflows for operators, admins and customers.',
      },
      {
        title: 'Performance, accessibility & polish',
        text: 'Tune Core Web Vitals, responsive breakpoints, semantic markup and micro-interactions across devices.',
      },
    ],
    processSteps: [
      {
        title: 'Component foundation',
        text: 'Translate Figma tokens and primitives into reusable, strictly typed React or Flutter components.',
      },
      {
        title: 'Data wiring & state',
        text: 'Connect real API endpoints, optimistic updates, form validation and real-time WebSocket streams.',
      },
      {
        title: 'Responsive & accessibility pass',
        text: 'Verify every screen across mobile, tablet and desktop viewports with keyboard navigation and focus states.',
      },
      {
        title: 'Bundle & runtime optimization',
        text: 'Audit rendering performance, image loading and Core Web Vitals before release.',
      },
    ],
    questions: [
      {
        title: 'Can you build both our web app and mobile app?',
        text: 'Yes. We regularly pair a Next.js web platform with a Flutter iOS/Android app backed by the same TypeScript API.',
      },
      {
        title: 'How close will the coded product be to the Figma design?',
        text: 'Because our designers and frontend engineers collaborate daily, spacing, typography, states and transitions match the Figma system 1:1.',
      },
    ],
  },
  {
    slug: 'sqa-security-testing',
    num: '05',
    menuIcon: '/brand/menu/square-mouse-pointer.svg',
    menuTitle: 'SQA & Security Testing',
    menuSub: 'Functional QA · Automation · Security',
    homeTitle: 'SQA & Security Testing',
    homeLead:
      'Quality isn’t an afterthought before launch. We run continuous functional testing, automated regression suites, and security checks throughout every sprint so releases stay predictable.',
    homeMeta: '05 / Quality Assurance',
    homeTags: ['Automated QA', 'E2E Testing', 'Load Testing', 'Security Checks'],
    heroImg: '/images/moontech_case_velox_1795982378080.jpg',
    eyebrow: '05 / Quality assurance',
    title: 'SQA & security testing',
    titleBefore: 'SQA & ',
    titleAccent: 'security',
    titleAfter: ' testing',
    lead: 'Catch edge cases before your users do. We run functional QA, automated regression suites, load testing and application security checks alongside every sprint.',
    highlightQuote: 'Tested continuously, not just before launch.',
    accordionItems: [
      {
        title: 'Functional & edge-case testing',
        body: 'Verify every user flow, role permission and validation rule against acceptance criteria across browsers and devices.',
      },
      {
        title: 'Automated regression suites',
        body: 'Protect critical paths like sign-in, checkout, booking and payouts with repeatable end-to-end and API tests.',
      },
      {
        title: 'Performance & load testing',
        body: 'Simulate concurrent traffic and heavy data volumes to uncover bottlenecks before launch day.',
      },
      {
        title: 'Application security checks',
        body: 'Review authentication flows, access boundaries, input handling and dependency vulnerabilities.',
      },
    ],
    deliverables: [
      {
        title: 'Functional & edge-case testing',
        text: 'Verify every user flow, role permission and validation rule against acceptance criteria across browsers and devices.',
      },
      {
        title: 'Automated regression suites',
        text: 'Protect critical paths like sign-in, checkout, booking and payouts with repeatable end-to-end and API tests.',
      },
      {
        title: 'Performance & load testing',
        text: 'Simulate concurrent traffic and heavy data volumes to uncover bottlenecks before launch day.',
      },
      {
        title: 'Application security checks',
        text: 'Review authentication flows, access boundaries, input handling and dependency vulnerabilities.',
      },
    ],
    processSteps: [
      {
        title: 'Test plan & acceptance criteria',
        text: 'Turn product requirements into clear test cases covering happy paths, boundary inputs and permission rules.',
      },
      {
        title: 'In-sprint verification',
        text: 'Test every feature on staging before it merges into the release branch.',
      },
      {
        title: 'Regression & load automation',
        text: 'Build automated checks for critical business flows and benchmark API response times under load.',
      },
      {
        title: 'Pre-release sign-off',
        text: 'Run a full cross-device and security checklist prior to production deployment.',
      },
    ],
    questions: [
      {
        title: 'Is QA included in your standard development process?',
        text: 'Yes. Dedicated QA engineers test features inside every sprint rather than waiting until the end of the project.',
      },
      {
        title: 'Can you audit and test an application built by another team?',
        text: 'Absolutely. We can run a structured QA and security assessment on your existing staging or production app and deliver a prioritized fix report.',
      },
    ],
  },
  {
    slug: 'deployment-ongoing-support',
    num: '06',
    menuIcon: '/brand/menu/cloud-cog.svg',
    menuTitle: 'Deployment & Ongoing Support',
    menuSub: 'CI/CD · Cloud · Monitoring & care',
    homeTitle: 'Deployment & Ongoing Support',
    homeLead:
      'Zero-downtime CI/CD pipelines, Dockerized cloud infrastructure, uptime monitoring, and post-launch engineering support so your product keeps evolving smoothly after day one.',
    homeMeta: '06 / Cloud & Operations',
    homeTags: ['Docker & CI/CD', 'Cloud Infra', 'Monitoring', 'Post-Launch Care'],
    heroImg: '/images/moontech_case_apex_1795982377285.jpg',
    eyebrow: '06 / Cloud & operations',
    title: 'Deployment & ongoing support',
    titleBefore: 'Deployment & ',
    titleAccent: 'ongoing',
    titleAfter: ' support',
    lead: 'Ship cleanly and keep improving after launch. We set up containerized deployments, CI/CD pipelines, monitoring, backups and ongoing engineering support.',
    highlightQuote: 'Launch is day one, not the finish line.',
    accordionItems: [
      {
        title: 'Cloud setup & containerized deployment',
        body: 'Configure staging and production environments with Docker, managed databases, SSL and environment isolation.',
      },
      {
        title: 'CI/CD release pipelines',
        body: 'Automate builds, tests, database migrations and zero-downtime rollouts so shipping updates is routine.',
      },
      {
        title: 'Monitoring, backups & incident response',
        body: 'Track uptime, error logs and performance metrics with automated database backups and clear recovery paths.',
      },
      {
        title: 'Post-launch improvements & retainers',
        body: 'Continue iterating with the same team that built your product—handling new features, upgrades and support.',
      },
    ],
    deliverables: [
      {
        title: 'Cloud setup & containerized deployment',
        text: 'Configure staging and production environments with Docker, managed databases, SSL and environment isolation.',
      },
      {
        title: 'CI/CD release pipelines',
        text: 'Automate builds, tests, database migrations and zero-downtime rollouts so shipping updates is routine.',
      },
      {
        title: 'Monitoring, backups & incident response',
        text: 'Track uptime, error logs and performance metrics with automated database backups and clear recovery paths.',
      },
      {
        title: 'Post-launch improvements & retainers',
        text: 'Continue iterating with the same team that built your product—handling new features, upgrades and support.',
      },
    ],
    processSteps: [
      {
        title: 'Environment provisioning',
        text: 'Set up isolated staging and production infrastructure in your own cloud accounts from day one.',
      },
      {
        title: 'Automated CI/CD & migrations',
        text: 'Configure repeatable build, test and database migration pipelines for safe releases.',
      },
      {
        title: 'Observability & backups',
        text: 'Enable health checks, structured error alerts and automated point-in-time database backups.',
      },
      {
        title: 'Continuous care & iteration',
        text: 'Provide post-launch warranty support and optional monthly product engineering retainers.',
      },
    ],
    questions: [
      {
        title: 'Who owns the cloud accounts and servers?',
        text: 'You do. We provision everything inside your company’s cloud, GitHub and domain accounts so you always have full control.',
      },
      {
        title: 'What happens after launch if we need new features?',
        text: 'Every project includes a post-launch stabilization window, and you can continue on a flexible monthly retainer with the exact engineers who built v1.',
      },
    ],
  },
  {
    slug: 'cybersecurity-blockchain',
    num: '07',
    menuIcon: '/brand/menu/shield-check.svg',
    menuTitle: 'Cybersecurity & Blockchain',
    menuSub: 'Hardening · Smart contracts · Web3',
    homeTitle: 'Cybersecurity & Blockchain',
    homeLead:
      'Hardened application security, smart contract engineering in Solidity, wallet integrations, and tamper-evident audit trails for products handling sensitive assets or on-chain workflows.',
    homeMeta: '07 / Security & Web3',
    homeTags: ['Security Audits', 'Solidity', 'Smart Contracts', 'Access Control'],
    heroImg: '/images/moontech_case_velox_1795982378080.jpg',
    eyebrow: '07 / Security & Web3',
    title: 'Cybersecurity & blockchain',
    titleBefore: 'Cybersecurity & ',
    titleAccent: 'blockchain',
    titleAfter: '',
    lead: 'Protect high-trust workflows and digital assets. We harden web applications, design verifiable audit trails and engineer smart contracts and Web3 integrations.',
    highlightQuote: 'High-trust engineering for sensitive systems.',
    accordionItems: [
      {
        title: 'Application security hardening',
        body: 'Strengthen authentication, session management, encryption, rate limiting and API access controls.',
      },
      {
        title: 'Smart contract development',
        body: 'Write, test and deploy Solidity smart contracts with clear permission boundaries and gas-conscious logic.',
      },
      {
        title: 'Wallet & on-chain integrations',
        body: 'Connect web applications to wallets, indexers and on-chain events without confusing the end user.',
      },
      {
        title: 'Security audits & threat reviews',
        body: 'Review codebases and contract logic for common attack vectors, privilege escalation and data exposure.',
      },
    ],
    deliverables: [
      {
        title: 'Application security hardening',
        text: 'Strengthen authentication, session management, encryption, rate limiting and API access controls.',
      },
      {
        title: 'Smart contract development',
        text: 'Write, test and deploy Solidity smart contracts with clear permission boundaries and gas-conscious logic.',
      },
      {
        title: 'Wallet & on-chain integrations',
        text: 'Connect web applications to wallets, indexers and on-chain events without confusing the end user.',
      },
      {
        title: 'Security audits & threat reviews',
        text: 'Review codebases and contract logic for common attack vectors, privilege escalation and data exposure.',
      },
    ],
    processSteps: [
      {
        title: 'Threat model & trust boundaries',
        text: 'Identify what assets, credentials or on-chain states need protection and where attack surfaces exist.',
      },
      {
        title: 'Secure architecture & contract design',
        text: 'Design least-privilege access controls, cryptographic verification or Solidity contract state machines.',
      },
      {
        title: 'Adversarial testing',
        text: 'Run unit, fuzz and invariant tests against edge cases, re-entrancy, replay and permission bypasses.',
      },
      {
        title: 'Verification & monitoring',
        text: 'Deploy with audit logging, multi-sig controls and real-time anomaly alerts.',
      },
    ],
    questions: [
      {
        title: 'Do we need blockchain if we just want stronger application security?',
        text: 'Not at all. Most clients engage us purely for web/API security hardening, role-based access reviews and tamper-evident audit logging.',
      },
      {
        title: 'Which EVM chains and tools do you support for Web3 work?',
        text: 'We build and test Solidity smart contracts across Ethereum and major EVM Layer-2 networks using Foundry/Hardhat and typed wallet connectors.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What types of products do you build?',
    a: 'We build web applications, mobile apps, internal business tools, SaaS platforms, customer portals, admin systems, and AI-enabled workflows. Some clients come to us for a new product from scratch; others need an existing system redesigned, rebuilt, or extended.',
  },
  {
    q: 'Can you handle the whole project, or only development?',
    a: 'Both. Most clients hire MoonTech for the complete journey—architecture, UI/UX design, backend, frontend, QA, and deployment—so nothing gets lost between vendors. If you already have designs or an existing engineering team, we can also plug into a specific discipline.',
  },
  {
    q: 'How do we start if our idea is not fully defined yet?',
    a: 'You don’t need a 50-page specification to begin. We can start with a short discovery and system architecture phase to map user roles, core workflows, technical choices, and an MVP release plan before committing to full development.',
  },
  {
    q: 'How will we track progress during the build?',
    a: 'We work in two-week sprints. At the end of every sprint, you see working software deployed to a live staging link—not just slide decks or status percentages—plus direct communication with the engineers building your product.',
  },
  {
    q: 'Who owns the code, designs, and infrastructure?',
    a: 'You do, 100%. All source code, Figma design systems, documentation, and cloud environments belong to your company. We set up repositories and deployments directly under your organization accounts.',
  },
  {
    q: 'Do you offer support after the product launches?',
    a: 'Yes. Every build includes a post-launch warranty window to ensure a smooth rollout, and we offer ongoing monthly retainers for continuous feature development, monitoring, and infrastructure care.',
  },
];
