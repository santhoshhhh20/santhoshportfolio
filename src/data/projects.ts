export interface ProjectAgentOrModule {
  code: string;
  title: string;
  description: string;
}

export interface ProjectStackGroup {
  layer: string;
  items: string[];
}

export interface ProjectCaseStudy {
  id: string;
  num: string;
  name: string;
  tagline: string;
  category: string;
  filterGroup: 'Agentic AI' | 'Full Stack' | 'UI/UX & Brand';
  developer: string;
  event?: string;
  recognition?: string;
  status: string;
  accent: string;
  cardAccent: string;
  image: string;
  imageAlt: string;
  summary: string;
  problem: string[];
  solution: string[];
  pipeline: string[];
  architectureHeading: string;
  architectureSubtitle: string;
  architectureModules: ProjectAgentOrModule[];
  relatedConcepts?: {
    title: string;
    note: string;
    items: string[];
  };
  coreFeatures: string[];
  stack: ProjectStackGroup[];
  highlights: string[];
  contribution: string;
  applications: string[];
  valueNote: string;
  statusNote: string;
}

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'syncid',
    num: '01',
    name: 'SyncID',
    tagline: 'Omnichannel Customer Identity & 7-Agent CX Platform',
    category: 'Agentic AI • Enterprise SaaS • CX',
    filterGroup: 'Agentic AI',
    developer: 'Santhosh Kumar V & Team',
    event: 'KIT Internal 24-Hour Hackathon',
    status: 'Hackathon Prototype',
    accent: '#B600A8',
    cardAccent: '#A21CAF',
    image: '/projects/syncid.jpg',
    imageAlt: 'SyncID n8n multi-agent orchestration workflow across Telegram, Web, and Supabase',
    summary:
      'Unifies customer identities, chat history, RAG policy lookup, and ticket triage across web and Telegram.',
    problem: [
      'Disconnected support channels force users to repeat issues and re-verify identity.',
      'Manual ticket triage and fragmented histories slow down response times.',
    ],
    solution: [
      'One unified customer identity syncs context across web chat and Telegram.',
      'Seven AI agents handle OTP auth, RAG lookup, urgency scoring, and human handoff.',
    ],
    pipeline: [
      'Web / Telegram',
      'Email OTP Auth',
      'Intent Routing',
      '7-Agent Swarm',
      'RAG & Ticketing',
      'Supabase Sync',
      'AI Reply / Escalation',
    ],
    architectureHeading: '7-Agent Architecture',
    architectureSubtitle: 'Each support task is handled by a focused agent orchestrated via n8n.',
    architectureModules: [
      {
        code: 'AGENT 01',
        title: 'Customer Auth',
        description: 'Verifies users with email OTP and binds channel identity.',
      },
      {
        code: 'AGENT 02',
        title: 'Conversation & Intent',
        description: 'Classifies incoming requests and routes to the right workflow.',
      },
      {
        code: 'AGENT 03',
        title: 'Knowledge RAG',
        description: 'Fetches answers from docs using vector semantic search.',
      },
      {
        code: 'AGENT 04',
        title: 'Ticket Manager',
        description: 'Creates, links, and updates support tickets automatically.',
      },
      {
        code: 'AGENT 05',
        title: 'Ticket Scoring',
        description: 'Assigns priority based on issue urgency and severity.',
      },
      {
        code: 'AGENT 06',
        title: 'Policy Intelligence',
        description: 'Checks company policies to keep AI replies compliant.',
      },
      {
        code: 'AGENT 07',
        title: 'Human Escalation',
        description: 'Routes complex cases directly to live human agents.',
      },
    ],
    coreFeatures: [
      'Unified customer identity',
      'Web & Telegram continuity',
      'Email OTP verification',
      'RAG policy & doc retrieval',
      'Automated ticket creation',
      'Urgency scoring & triage',
      'Centralized interaction history',
      'Human-in-the-loop handoff',
    ],
    stack: [
      { layer: 'Frontend', items: ['React.js', 'Vite', 'Tailwind CSS'] },
      { layer: 'Orchestration', items: ['n8n', 'REST APIs', 'Webhooks'] },
      { layer: 'Database & Auth', items: ['Supabase', 'PostgreSQL', 'Realtime'] },
      { layer: 'AI & Channels', items: ['Google Gemini', 'RAG', 'Telegram Bot API'] },
    ],
    highlights: ['7 AI agents', 'Cross-channel memory', 'Auto urgency scoring', 'Human handoff'],
    contribution:
      'Built the multi-agent architecture, n8n workflows, Supabase OTP auth, and product UI.',
    applications: ['E-commerce', 'Enterprise CX', 'Fintech', 'Healthcare', 'CCaaS platforms'],
    valueNote: 'Aims to cut repeat support requests and reduce manual ticket triage.',
    statusNote: '24-hour hackathon prototype demonstrating omnichannel CX architecture.',
  },
  {
    id: 'gowithflow',
    num: '02',
    name: 'GoWithFlow',
    tagline: 'AI Career Intelligence & Skill-Gap Platform',
    category: 'EdTech • Career AI • Agentic Systems',
    filterGroup: 'Agentic AI',
    developer: 'Santhosh Kumar V & Team',
    event: 'Google PromptWars · Rathinam Campus',
    recognition: 'Top 50 among ~250 builders',
    status: 'Hackathon Prototype',
    accent: '#06B6D4',
    cardAccent: '#0E7490',
    image: '/projects/gowithflow.jpg',
    imageAlt: 'GoWithFlow career growth with intelligence hero landing screen',
    summary:
      'Analyzes a student’s skills, projects, and certifications to spot skill gaps and build tailored learning paths.',
    problem: [
      'Students struggle to map coursework to real industry expectations.',
      'Generic course platforms ignore existing projects, skills, and goals.',
    ],
    solution: [
      'Structured profiles capture skills, certifications, and project history.',
      'AI agents score readiness and generate personalized career roadmaps.',
    ],
    pipeline: [
      'Auth & Onboarding',
      'Learner Profile',
      'Skills & Projects',
      'AI Orchestration',
      'Scoring & Matching',
      'Roadmap Insights',
    ],
    architectureHeading: 'AI Agent Intelligence',
    architectureSubtitle: 'Two core agents convert student profiles into focused learning guidance.',
    architectureModules: [
      {
        code: 'AGENT 01',
        title: 'Recommendation Intelligence',
        description: 'Generates path-specific learning steps from skills, projects, and goals.',
      },
      {
        code: 'AGENT 02',
        title: 'Skill Scoring Intelligence',
        description: 'Evaluates profile strength and highlights missing core competencies.',
      },
    ],
    relatedConcepts: {
      title: 'Future Vision · Inovia & Veltria',
      note: 'Related roadmap concepts explored separately (not completed features):',
      items: [
        'Resume & ATS scoring',
        'GitHub & LinkedIn analysis',
        'AI career mentoring',
        'Opportunity matching',
      ],
    },
    coreFeatures: [
      'Supabase user auth',
      'Structured learner profiles',
      'Skill & certification tracking',
      'Project portfolio tracking',
      'Skill-gap detection',
      'Personalized AI roadmaps',
      'Readiness scoring',
      'Progress tracking',
    ],
    stack: [
      { layer: 'Frontend', items: ['React.js', 'Vite'] },
      { layer: 'Automation', items: ['n8n', 'REST APIs', 'Webhooks'] },
      { layer: 'Database & Auth', items: ['Supabase', 'PostgreSQL'] },
      { layer: 'AI Layer', items: ['LLMs', 'AI Agents', 'Prompt Engineering'] },
    ],
    highlights: ['Top 50 / ~250 builders', 'Profile-aware paths', 'Skill tracking', 'Inovia vision'],
    contribution:
      'Co-created the product concept and led AI agents, n8n workflows, and Supabase integration.',
    applications: ['Engineering colleges', 'Placement cells', 'Mentorship', 'Upskilling'],
    valueNote: 'Helps learners focus on the exact skills needed for target roles.',
    statusNote: 'Hackathon prototype (Top 50 at Google PromptWars; scoring is a planning aid).',
  },
  {
    id: 'syncyou',
    num: '03',
    name: 'SYNCYOU',
    tagline: 'Agentic Public Transit & Fleet Optimization',
    category: 'Smart Cities • Transit AI • Optimization',
    filterGroup: 'Agentic AI',
    developer: 'Santhosh Kumar V & Team',
    event: 'NGP College Hackathon',
    recognition: 'Formerly TransitMind AI',
    status: 'Hackathon Prototype',
    accent: '#22C55E',
    cardAccent: '#15803D',
    image: '/projects/syncyou.jpg',
    imageAlt: 'SYNCYOU 6 Autonomous Regulating Agents Swarm dashboard running on MacBook Pro',
    summary:
      'Analyzes transit GPS data and passenger demand to detect crowding, simulate changes, and recommend bus reallocations.',
    problem: [
      'Bus networks suffer from crowded peak routes while other corridors run empty.',
      'Static schedules fail to react to live demand spikes or route disruptions.',
    ],
    solution: [
      'Ingests GPS and demand signals to spot crowding and recommend fleet shifts.',
      'Validates plans through simulation and human dispatcher sign-off before publishing.',
    ],
    pipeline: [
      'GPS Ingestion',
      'Demand & Crowd Analysis',
      'Route Intelligence',
      'Fleet Reallocation',
      'Simulation & Checks',
      'Human Approval',
      'Impact Monitoring',
    ],
    architectureHeading: '11-Module Swarm Architecture',
    architectureSubtitle: 'Modular transit agents covering telemetry, optimization, simulation, and dispatch.',
    architectureModules: [
      { code: 'MOD 01', title: 'GPS Ingestion', description: 'Collects live vehicle location streams.' },
      { code: 'MOD 02', title: 'Demand Intelligence', description: 'Tracks ridership patterns by corridor.' },
      { code: 'MOD 03', title: 'Crowd Detection', description: 'Flags overcrowded routes early.' },
      { code: 'MOD 04', title: 'Route Intelligence', description: 'Evaluates corridor speed and health.' },
      { code: 'MOD 05', title: 'Timetable Planning', description: 'Suggests headway and schedule shifts.' },
      { code: 'MOD 06', title: 'Fleet Optimization', description: 'Computes constraint-safe bus swaps.' },
      { code: 'MOD 07', title: 'Simulation', description: 'Tests schedule edits before rollout.' },
      { code: 'MOD 08', title: 'Plan Validation', description: 'Checks depot and fleet constraints.' },
      { code: 'MOD 09', title: 'Approval & Publish', description: 'Requires dispatcher sign-off.' },
      { code: 'MOD 10', title: 'Impact Monitoring', description: 'Tracks KPIs after deployment.' },
      { code: 'MOD 11', title: 'Disruption Handling', description: 'Plans recovery during delays.' },
    ],
    coreFeatures: [
      'Real-time GPS ingestion',
      'Crowd & demand forecasting',
      'Dynamic fleet reallocation',
      'Timetable simulation',
      'Constraint validation',
      'Human-approved publishing',
      'Disruption recovery',
      'Route KPI monitoring',
    ],
    stack: [
      { layer: 'Backend', items: ['Python', 'FastAPI', 'JavaScript'] },
      { layer: 'Database', items: ['Supabase', 'PostgreSQL'] },
      { layer: 'AI & Workflows', items: ['n8n', 'LLMs', 'Multi-Agent Swarm'] },
      { layer: 'Optimization', items: ['Rule-Based Logic', 'Simulation', 'OR-Tools (explored)'] },
    ],
    highlights: ['11-module swarm', 'FastAPI + Python', 'Human approval', 'OR-Tools path'],
    contribution:
      'Designed the transit pipeline, multi-agent n8n workflows, FastAPI integration, and allocation logic.',
    applications: ['City transit', 'Smart cities', 'Private fleets', 'Campus shuttles'],
    valueNote: 'Aims to cut overcrowding and improve bus fleet utilization.',
    statusNote: 'Hackathon prototype; OR-Tools and city-wide feeds explored as next steps.',
  },
  {
    id: 'vekara',
    num: '04',
    name: 'VEKARA',
    tagline: 'Modular Menswear E-Commerce & WhatsApp Automation',
    category: 'E-Commerce • Full Stack • Automation',
    filterGroup: 'Full Stack',
    developer: 'Santhosh Kumar V',
    status: 'In Development',
    accent: '#F59E0B',
    cardAccent: '#B45309',
    image: '/projects/vekara.jpg',
    imageAlt: 'VEKARA men’s multibrand fashion storefront with interactive clothing rail',
    summary:
      'A production-focused men’s fashion e-commerce platform built with Next.js App Router, Zod validation, Docker, and WhatsApp engagement.',
    problem: [
      'Template stores tangle storefront UI, cart state, and admin tools without clean boundaries.',
      'Manual messaging follow-ups slow down customer retention and repeat orders.',
    ],
    solution: [
      'Built a typed modular monolith using Next.js App Router, Server Actions, and Zod.',
      'Integrated automated WhatsApp marketing and customer engagement workflows.',
    ],
    pipeline: [
      'Next.js App Router',
      'Server Components',
      'Server Actions & Zod',
      'Catalog / Cart / Admin',
      'Docker Runtime',
      'WhatsApp Automation',
    ],
    architectureHeading: 'Production Engineering Focus',
    architectureSubtitle: 'Clean modular architecture designed for maintainability and containerized deployment.',
    architectureModules: [
      {
        code: 'ARCH 01',
        title: 'Modular Monolith',
        description: 'Separates catalog, cart, and admin logic cleanly inside one TypeScript repo.',
      },
      {
        code: 'ARCH 02',
        title: 'Next.js Server Stack',
        description: 'Uses React Server Components, Server Actions, and Zod schema validation.',
      },
      {
        code: 'ARCH 03',
        title: 'Docker Packaging',
        description: 'Containerized with pnpm and env configs; evaluating Cloudflare and Railway.',
      },
      {
        code: 'ARCH 04',
        title: 'WhatsApp Automation',
        description: 'Automates customer outreach and promotional messaging flows.',
      },
    ],
    coreFeatures: [
      'Product catalog architecture',
      'Shopping cart & order flow',
      'Admin inventory modules',
      'Strict Zod validation',
      'Server Actions & handlers',
      'Dockerized setup',
      'WhatsApp outreach flows',
    ],
    stack: [
      { layer: 'Framework', items: ['Next.js App Router', 'React', 'TypeScript'] },
      { layer: 'Backend', items: ['Node.js', 'Server Actions', 'Zod'] },
      { layer: 'Infra', items: ['pnpm', 'Docker', 'Cloudflare / Railway (planned)'] },
      { layer: 'Automation', items: ['WhatsApp Business Workflows'] },
    ],
    highlights: ['Next.js App Router', 'Modular monolith', 'Docker ready', 'WhatsApp flows'],
    contribution:
      'Sole full-stack developer building the storefront, backend modules, Docker setup, and WhatsApp flows.',
    applications: ['Fashion retail', 'D2C apparel', 'WhatsApp commerce'],
    valueNote: 'Marks the shift from rapid prototypes to maintainable production software.',
    statusNote: 'In active development; Cloudflare and Railway are under evaluation, not yet live.',
  },
  {
    id: 'brandbuzz',
    num: '05',
    name: 'Brandbuzz',
    tagline: 'Monochrome Digital Marketing Agency Website',
    category: 'Web Development • Branding • UI/UX',
    filterGroup: 'UI/UX & Brand',
    developer: 'Santhosh Kumar V',
    status: 'Agency Showcase',
    accent: '#D7E2EA',
    cardAccent: '#18181B',
    image: '/projects/brandbuzz.jpg',
    imageAlt: 'Brandbuzz digital marketing agency hero showcase',
    summary:
      'A high-contrast black-and-white agency website pairing bold typography with a clear, responsive service showcase.',
    problem: [
      'Generic agency templates feel cluttered and fail to communicate strategic brand authority.',
    ],
    solution: [
      'Designed a clean black-and-white identity with sharp typography and service-first navigation.',
    ],
    pipeline: [
      'Creative Direction',
      'Monochrome System',
      'Type Hierarchy',
      'Component UI',
      'Responsive Delivery',
    ],
    architectureHeading: 'Design & Engineering Pillars',
    architectureSubtitle: 'Focused creative direction backed by clean, reusable frontend components.',
    architectureModules: [
      {
        code: 'PILLAR 01',
        title: 'Monochrome Identity',
        description: 'Black-and-white palette for sharp contrast and visual authority.',
      },
      {
        code: 'PILLAR 02',
        title: 'Modern Typography',
        description: 'Strong type scale guiding attention through services and messaging.',
      },
      {
        code: 'PILLAR 03',
        title: 'Service Navigation',
        description: 'Structured layout built around client discovery and inquiries.',
      },
      {
        code: 'PILLAR 04',
        title: 'Responsive Components',
        description: 'Modular UI adapting smoothly across desktop and mobile screens.',
      },
    ],
    coreFeatures: [
      'Black-and-white visual system',
      'Editorial display typography',
      'Service-focused navigation',
      'Clear content hierarchy',
      'Modular component build',
      'Responsive across devices',
    ],
    stack: [
      { layer: 'Design & UX', items: ['Creative Direction', 'UI/UX', 'Typography'] },
      { layer: 'Frontend', items: ['Component Architecture', 'Responsive Web Design'] },
    ],
    highlights: ['Monochrome UI', 'Bold typography', 'Service-first UX', 'Responsive build'],
    contribution:
      'Led creative direction, brand positioning layout, UI/UX design, and frontend build.',
    applications: ['Marketing agencies', 'Brand studios', 'B2B consulting'],
    valueNote: 'Blends visual direction with practical, business-focused web engineering.',
    statusNote: 'Completed digital marketing agency UI/UX and frontend showcase.',
  },
];
