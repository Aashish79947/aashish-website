/**
 * Portfolio Configuration — Aashish S
 * -----------------------------------
 * Synced directly with Aashish S's latest resume (Aashish_S_Resume-1_acf9d03c.pdf)
 * and live GitHub project portfolio.
 */

export type ProjectCategory = 'All' | 'Full-Stack' | 'Interactive' | 'UI Craft';

export interface StatItem {
  value: string;
  label: string;
}

export interface FocusItem {
  index: string;
  discipline: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  code: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface SystemLayer {
  code: string;
  shortTitle: string;
  headline: string;
  description: string;
  capabilities: string[];
}

export interface OrderFlowStep {
  step: string;
  shortLabel: string;
  title: string;
  detail: string;
  actor: 'Customer' | 'Platform' | 'Artisan' | 'Logistics' | 'Both';
}

export interface RolePerspective {
  role: 'customer' | 'artisan';
  label: string;
  headline: string;
  summary: string;
  steps: { title: string; detail: string }[];
  promise: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'All'>;
  subtitle: string;
  title: string;
  shortSummary: string;
  stack: string[];
  year: string;
  role: string;
  client: string;
  challenge: string;
  solution: string;
  metrics: ProjectMetric[];
  highlights: string[];
  screenshotUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    brand: string;
    initials: string;
    heroDisplayTitle: string;
    greeting: string;
    role: string;
    bio: string;
    availabilityLabel: string;
    photoTag: string;
    photoUrl: string;
    resumeUrl: string;
    resumeFilename: string;
    email: string;
    phone: string;
    website: string;
    copyrightOwner: string;
    footerRightLabel: string;
    socials: SocialLink[];
  };
  stats: StatItem[];
  focusAreas: FocusItem[];
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    pullQuote: string;
    principles: PrincipleItem[];
    skillGroups: SkillGroup[];
  };
  flagship: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    badge: string;
    title: string;
    summary: string;
    teamLine: string;
    kpis: StatItem[];
    orderFlow: OrderFlowStep[];
    perspectives: RolePerspective[];
    layers: SystemLayer[];
  };
  matrix: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: ProjectCategory[];
    projects: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    name: 'AASHISH S',
    brand: 'Aashish S',
    initials: 'AS',
    heroDisplayTitle: 'PORTFOLIO',
    greeting: 'Hello there, I am',
    role: 'Full-Stack Developer · B.Tech CSE (8.34 CGPA) · Co-Founder, NOOL',
    bio: 'Final-year B.Tech Computer Science and Engineering student building full-stack React, Node.js, Express, and MongoDB applications with secure auth, real-time Socket.io features, and automated CI testing.',
    availabilityLabel: 'Seeking Entry-Level Software Roles',
    photoTag: 'Kozhikode, Kerala · APJ Abdul Kalam Tech Univ (2027)',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_3.14.46_PM_519d85b3.jpeg',
    resumeUrl: '/assets/aistudio/Aashish_S_Resume-1_acf9d03c.pdf',
    resumeFilename: 'Aashish_S_Resume.pdf',
    email: 'aashishpravitha@gmail.com',
    phone: '+91 79947 79007',
    website: 'https://aashishs.life',
    copyrightOwner: 'Aashish S',
    footerRightLabel: 'Crafted with taste, performance, and purpose.',
    socials: [
      { label: 'github.com/Aashish79947', href: 'https://github.com/Aashish79947' },
      { label: 'aashishs.life', href: 'https://aashishs.life' },
      { label: '+91 79947 79007', href: 'tel:+917994779007' },
      {
        label: 'instagram.com/aah.shyy',
        href: 'https://www.instagram.com/aah.shyy?igsh=MXRsNWNobnptcmE2eQ==',
      },
    ],
  },

  stats: [
    { value: '8.34', label: 'B.Tech CGPA / 10' },
    { value: '23', label: 'CI Test Cases' },
    { value: '2027', label: 'Expected Grad' },
  ],

  focusAreas: [
    {
      index: '01',
      discipline: 'Full-Stack',
      title: 'MERN & Real-Time Systems',
      description:
        'Hands-on production apps built with React, Vite, Node.js, Express, MongoDB, Socket.io real-time chat, JWT, and Google OAuth 2.0.',
    },
    {
      index: '02',
      discipline: 'Testing & CI',
      title: 'Automated QA & Workflows',
      description:
        'Automated API and UI test suites written with Robot Framework and wired into GitHub Actions CI covering auth, CRUD, and navigation.',
    },
    {
      index: '03',
      discipline: 'Leadership',
      title: 'Co-Founder & Team Lead, NOOL',
      description:
        'Leading a 4-member team on market research, product design, and KSUM Idea Grant preparation for Kerala’s GI-tagged handloom artisans.',
    },
  ],

  about: {
    eyebrow: 'Profile & Education',
    heading: 'Background & Philosophy',
    paragraphs: [
      'I’m Aashish S, a final-year B.Tech Computer Science and Engineering student at APJ Abdul Kalam Technological University (CGPA 8.34 / 10, expected graduation 2027) from Kozhikode, Kerala. I build full-stack web applications using React, Node.js, Express, and MongoDB—implementing secure JWT/OAuth authentication, Socket.io real-time features, and automated testing in team projects.',
      'Outside coursework, I co-founded and lead NOOL—coordinating stakeholder research, product design, and technical documentation for a 4-member team connecting customers directly with Kerala’s traditional handloom and embroidery artisans. Strong communicator and quick learner seeking an entry-level Software Development role.',
    ],
    pullQuote:
      '“Building full-stack software with secure authentication, real-time reliability, and automated CI quality — paired with quiet, purposeful product design.”',
    principles: [
      {
        code: 'LEAD',
        title: 'Co-Founder & Team Lead — NOOL (2026)',
        description:
          'Coordinating research, product design, technical documentation, and KSUM Idea Grant feasibility work end to end for a 4-member team.',
      },
      {
        code: '8.34',
        title: 'B.Tech CSE — APJ Abdul Kalam Technological University',
        description:
          'Expected 2027 · Relevant coursework in Data Structures, DBMS, Operating Systems, Compiler Design, and Theory of Computation.',
      },
      {
        code: 'SHIP',
        title: 'Self-Taught Builder & Continuous Shipper',
        description:
          'Consistently shipping full-stack team apps, automated Robot Framework CI pipelines, and responsive personal projects outside coursework.',
      },
    ],
    skillGroups: [
      {
        category: 'Languages',
        summary: 'Core programming and structured query languages.',
        items: ['JavaScript', 'Java', 'Python', 'C', 'SQL'],
      },
      {
        category: 'Web Development',
        summary: 'Full-stack React front-ends and Express REST services.',
        items: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'HTML5 & CSS3', 'Bootstrap', 'REST APIs'],
      },
      {
        category: 'Databases & Auth',
        summary: 'Data persistence, real-time messaging, and secure identity.',
        items: ['MongoDB', 'MySQL', 'Socket.io', 'JWT', 'OAuth 2.0', 'Git & GitHub'],
      },
      {
        category: 'Testing, CI & CS',
        summary: 'Automated quality pipelines and computer science core.',
        items: ['Robot Framework', 'GitHub Actions', 'Data Structures', 'DBMS', 'OS', 'Compiler Design'],
      },
    ],
  },

  flagship: {
    eyebrow: 'Final-Year Venture · 2026',
    heading: 'Flagship Venture',
    subtitle:
      'Co-founding and leading a 4-member team building a full-stack marketplace for Kerala’s GI-tagged handloom and embroidery clusters.',
    badge: 'Co-Founder & Team Lead · KSUM Idea Grant · Final-Year Project',
    title: 'NOOL: Handloom & Embroidery Artisan Marketplace',
    summary:
      'NOOL connects customers who want genuinely bespoke, hand-embroidered garments directly with traditional handloom and embroidery artisans across Kerala—addressing market access gaps for GI-tagged clusters including Chendamangalam, Balaramapuram, and Kuthampully. Grounded in primary ecosystem research with the Directorate of Handlooms and Textiles, Hantex, and Hanveev.',
    teamLine:
      'Co-Founder & Team Lead: Aashish S · Founding Team (GEC Wayanad): Athul Manoj T P · Athmana Ajay · Alen T D',
    kpis: [
      { value: '24-Q', label: 'Field Questionnaire' },
      { value: '4-Phase', label: 'Risk-Mapped Roadmap' },
      { value: '3+ GI', label: 'Kerala Handloom Clusters' },
    ],
    orderFlow: [
      {
        step: '01',
        shortLabel: 'Design',
        title: 'Choose Garment & Embroidery Spec',
        detail:
          'Customer picks a shirt, kurta, or t-shirt, selects fabric and color, and creates a pattern via the in-house library, AI design assistant, or custom brief.',
        actor: 'Customer',
      },
      {
        step: '02',
        shortLabel: 'Escrow',
        title: 'Transparent Pricing & Escrow Lock',
        detail:
          'Upfront pricing and delivery timelines are shown before checkout; payment is securely held in escrow so both buyer and artisan stay protected.',
        actor: 'Platform',
      },
      {
        step: '03',
        shortLabel: 'Match',
        title: 'Feasibility Check & Artisan Match',
        detail:
          'The Design Feasibility Engine evaluates technical risk flags, verifies stitchability, and matches the order to a vetted Kerala handloom artisan.',
        actor: 'Platform',
      },
      {
        step: '04',
        shortLabel: 'Stitch',
        title: 'Hand-Embroidered to Exact Spec',
        detail:
          'The matched artisan accepts the brief directly in the Artisan App and hand-crafts the garment to exact color, placement, and stitch guidelines.',
        actor: 'Artisan',
      },
      {
        step: '05',
        shortLabel: 'Pickup',
        title: 'Quality Pack & Assisted Pickup',
        detail:
          'Once finished, the garment is packed and collected right from the artisan’s cluster by NOOL pickup agents or courier partners.',
        actor: 'Logistics',
      },
      {
        step: '06',
        shortLabel: 'Confirm',
        title: 'Delivery Verification & Release',
        detail:
          'Customer receives and confirms the bespoke garment; escrow automatically releases earnings directly to the artisan minus transparent commission.',
        actor: 'Customer',
      },
      {
        step: '07',
        shortLabel: 'Trust',
        title: 'Two-Way Ratings & Growth',
        detail:
          'Both customer and artisan rate the experience, building verified craft reputation and direct repeat demand across Kerala’s handloom belts.',
        actor: 'Both',
      },
    ],
    perspectives: [
      {
        role: 'customer',
        label: 'Customer App',
        headline: 'Commission genuine hand embroidery as easily as ordering online.',
        summary:
          'Skip fake machine-printed imitations and hard-to-find local tailors—design bespoke garments with full pricing and delivery clarity.',
        steps: [
          {
            title: '3 Ways to Design',
            detail:
              'Pick from NOOL’s curated library, turn a prompt/photo into a stitchable pattern with AI, or submit a custom brief.',
          },
          {
            title: 'Upfront Cost & Escrow',
            detail:
              'See total cost (plus 5–8% convenience fee) and ETA upfront—money only releases after you confirm delivery.',
          },
          {
            title: 'Real Craft, Tracked End-to-End',
            detail:
              'Follow milestone updates from Chendamangalam, Balaramapuram, or Kuthampully artisans straight to your doorstep.',
          },
        ],
        promise: '100% human-made Kerala hand embroidery — zero mass-printed stock.',
      },
      {
        role: 'artisan',
        label: 'Artisan App',
        headline: 'Direct demand, transparent order payouts, zero mandatory fees.',
        summary:
          'Built around fairer pay for independent weavers and embroiderers—eliminating middlemen who take the largest cut of retail price.',
        steps: [
          {
            title: 'Zero Subscription Barrier',
            detail:
              'Joining NOOL is free; revenue is tied to completed orders (8–12% commission), never a flat monthly paywall.',
          },
          {
            title: 'Verified Stitchable Briefs',
            detail:
              'Every incoming order passes the Design Feasibility Engine first, arriving with clear garment, fabric, and thread specs.',
          },
          {
            title: 'Guaranteed Escrow Payouts',
            detail:
              'Doorstep pickup removes logistics overhead, and earnings release automatically the moment delivery is confirmed.',
          },
        ],
        promise: 'Flexible, dignified income rooted in Kerala’s GI-tagged handloom clusters.',
      },
    ],
    layers: [
      {
        code: 'L1',
        shortTitle: 'Customer & Artisan Apps',
        headline: 'Full-Stack Two-Sided Web Platform',
        description:
          'Customer interface to select garments, fabrics, colors, and patterns with end-to-end order tracking, paired with an artisan workflow for receiving matched specs, updating milestones, and viewing payouts.',
        capabilities: [
          'In-house design library',
          'Custom design briefs',
          'Direct artisan spec intake',
        ],
      },
      {
        code: 'L2',
        shortTitle: 'AI Design Assistant',
        headline: 'Prompt or Photo to Embroidery Pattern',
        description:
          'Helps buyers translate text prompts, photos, or logos into embroidery-ready patterns—engineered alongside explicit technical risk flags for real-world thread density and stitch complexity.',
        capabilities: [
          'Text-to-pattern generation',
          'Photo & logo conversion',
          'Risk-flagged pattern output',
        ],
      },
      {
        code: 'L3',
        shortTitle: 'Feasibility Engine',
        headline: 'Design Feasibility Engine',
        description:
          'Automated and manual review layer guarding artisan fulfillment—verifying that every approved pattern can genuinely be hand-stitched before an order enters production.',
        capabilities: [
          'Automated stitch checks',
          'Technical risk flags',
          'Admin matching & onboarding',
        ],
      },
      {
        code: 'L4',
        shortTitle: 'Ecosystem Research',
        headline: 'Handloom Cluster Discovery & KSUM Grant',
        description:
          'Backed by structured research into Kerala’s handloom ecosystem (Directorate of Handlooms and Textiles, Hantex, Hanveev), a 24-question field questionnaire, and feasibility study preparation for the Kerala Startup Mission Idea Grant.',
        capabilities: [
          'Hantex & Hanveev research',
          '24-question field study',
          'KSUM Idea Grant feasibility',
        ],
      },
      {
        code: 'L5',
        shortTitle: 'Kerala Rollout',
        headline: 'Four-Phase GI-Tagged Cluster Roadmap',
        description:
          'Structured 4-phase rollout addressing market access gaps across GI-tagged clusters including Chendamangalam, Balaramapuram, and Kuthampully—with escrow-protected payouts and assisted pickup.',
        capabilities: [
          'Chendamangalam GI cluster',
          'Balaramapuram & Kuthampully',
          'Escrow-protected earnings',
        ],
      },
    ],
  },

  matrix: {
    eyebrow: 'Selected Work',
    heading: 'Project Matrix',
    subtitle:
      'Full-stack team platforms, DBMS builds, and interactive web applications—click any project to inspect its screenshot, engineering notes, and GitHub repo.',
    categories: ['All', 'Full-Stack', 'Interactive', 'UI Craft'],
    projects: [
      {
        id: 'P-01',
        category: 'Full-Stack',
        subtitle: 'Full-Stack Skill-Trading Platform',
        title: 'SkillSwap Platform',
        shortSummary:
          'Built with a 3-member team using React, Node.js, MongoDB, Socket.io real-time chat, JWT/Google OAuth, and 23 automated Robot Framework CI tests.',
        stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'OAuth', 'Robot Framework'],
        year: '2026',
        role: 'Full-Stack Developer (3-Member Team)',
        client: 'Team Full-Stack Project',
        challenge:
          'Building a trustworthy peer skill-exchange platform required secure multi-provider login, structured trade lifecycles, live messaging, and reliable regression testing across APIs and UI.',
        solution:
          'Engineered a MERN + Vite platform featuring JWT & Google OAuth authentication, skill matching, trade request workflows (send, accept, reject, complete), Socket.io real-time chat, ratings/reviews, and 23 Robot Framework automated tests integrated into GitHub Actions CI.',
        metrics: [
          { value: '23', label: 'Automated CI Tests' },
          { value: 'Live', label: 'Socket.io Chat' },
          { value: 'JWT + OAuth', label: 'Secure Auth' },
        ],
        highlights: [
          'Full trade request lifecycle (send, accept, reject, complete) with ratings and reviews',
          'JWT and Google OAuth 2.0 authentication paired with Socket.io real-time chat',
          '23 automated API & UI Robot Framework test cases running in GitHub Actions CI',
        ],
        screenshotUrl: '/src/assets/images/proj_skillswap.webp',
        repoUrl: 'https://github.com/Aashish79947/Skill-Swap-Platform',
      },
      {
        id: 'P-02',
        category: 'Full-Stack',
        subtitle: 'DBMS Mini-Project · Ticket Booking',
        title: 'Movie Reservation System',
        shortSummary:
          'Web-based movie ticket reservation platform built as a DBMS mini-project applying relational schema design and CRUD booking workflows.',
        stack: ['HTML', 'CSS', 'JavaScript', 'DBMS'],
        year: '2025',
        role: 'Creator & Developer',
        client: 'B.Tech DBMS Mini-Project',
        challenge:
          'Ticket reservation systems require clean relational modeling and reliable CRUD state transitions so seat availability, bookings, and pricing stay strictly consistent.',
        solution:
          'Applied relational database design and CRUD architecture to model screenings, seat inventories, and end-to-end ticket reservations inside a clean, intuitive web booking interface.',
        metrics: [
          { value: 'CRUD', label: 'Booking Lifecycle' },
          { value: 'DBMS', label: 'Relational Schema' },
          { value: 'Live', label: 'Seat Selection UI' },
        ],
        highlights: [
          'Relational database schema modeling movies, showtimes, seats, and bookings',
          'End-to-end CRUD workflow for reserving seats and confirming tickets',
          'Clear visual seat-map states with instant ticket and total calculation',
        ],
        screenshotUrl: '/src/assets/images/proj_movie_reservation.webp',
        repoUrl: 'https://github.com/Aashish79947/Movie_Reservation',
      },
      {
        id: 'P-03',
        category: 'Full-Stack',
        subtitle: 'Full-Featured Storefront',
        title: 'CommerceEngine',
        shortSummary:
          'A complete e-commerce storefront covering structured product catalogs, responsive browsing flows, and reusable UI components.',
        stack: ['JavaScript', 'CSS', 'HTML'],
        year: '2025',
        role: 'Creator & Front-End Developer',
        client: 'Personal Web Project',
        challenge:
          'Catalog-heavy storefronts easily become cluttered across viewports unless product data structures and reusable card layouts are planned cleanly.',
        solution:
          'Structured product metadata cleanly in JavaScript and paired it with modular, reusable UI components so browsing products feels fast, familiar, and responsive on every screen size.',
        metrics: [
          { value: 'End-to-End', label: 'Storefront Flow' },
          { value: 'Modular', label: 'UI Components' },
          { value: 'Multi-View', label: 'Responsive Grid' },
        ],
        highlights: [
          'Structured product catalog rendering with reusable card architecture',
          'Smooth storefront browsing experience tailored for desktop and mobile',
          'Clean visual hierarchy keeping pricing and actions effortless to scan',
        ],
        screenshotUrl: '/src/assets/images/proj_ecommerce.webp',
        repoUrl: 'https://github.com/Aashish79947/Ecommerce-Project',
      },
      {
        id: 'P-04',
        category: 'Interactive',
        subtitle: 'Intelligent Chatbot',
        title: 'IntelBot',
        shortSummary:
          'An interactive chatbot application built to simulate human-like conversation and respond to user queries automatically.',
        stack: ['JavaScript', 'CSS', 'HTML'],
        year: '2025',
        role: 'Creator & Front-End Developer',
        client: 'Personal Web Project',
        challenge:
          'Static web pages rarely guide users conversationally; building natural message pacing and clear response states requires thoughtful UI feedback.',
        solution:
          'Engineered a conversational chat interface powered by structured rule-driven intent matching, instant message rendering, and clean thread scrolling that makes the interface feel responsive and alive.',
        metrics: [
          { value: '<50ms', label: 'Query Response' },
          { value: 'Auto', label: 'Intent Matching' },
          { value: 'Live', label: 'Conversational UI' },
        ],
        highlights: [
          'Conversational message thread UI with clear user/bot distinction',
          'Rule-driven JavaScript parser handling common queries automatically',
          'Keyboard-friendly input flow for frictionless back-and-forth chat',
        ],
        screenshotUrl: '/src/assets/images/proj_chatbot.webp',
        repoUrl: 'https://github.com/Aashish79947/Chatbot-Project',
      },
      {
        id: 'P-05',
        category: 'UI Craft',
        subtitle: 'Responsive UI Clone',
        title: 'MetaClone',
        shortSummary:
          'A pixel-faithful responsive recreation of Facebook’s classic login interface focusing on layout precision and form fidelity.',
        stack: ['CSS', 'HTML'],
        year: '2024',
        role: 'Front-End Developer',
        client: 'UI Precision Study',
        challenge:
          'Replicating a recognizable production interface demands disciplined spacing, typography proportion, form styling, and responsive breakpoint behavior.',
        solution:
          'Deconstructed the layout into clean semantic HTML and pure CSS rules, sharpening alignment accuracy, form control geometry, and mobile responsiveness pixel for pixel.',
        metrics: [
          { value: '1:1', label: 'Layout Fidelity' },
          { value: 'Pure CSS', label: 'Zero Frameworks' },
          { value: '100%', label: 'Responsive Forms' },
        ],
        highlights: [
          'Accurate two-column desktop split collapsing cleanly on mobile screens',
          'Crisp form input styling, focus states, and visual button hierarchy',
          'Pure semantic HTML and CSS architecture without helper libraries',
        ],
        screenshotUrl: '/src/assets/images/proj_facebook_clone.webp',
        repoUrl: 'https://github.com/Aashish79947/Facebook-Old-Login-Page-Clone',
      },
      {
        id: 'P-06',
        category: 'Interactive',
        subtitle: 'Simple Web Calculator',
        title: 'CalcCore',
        shortSummary:
          'A minimal, distraction-free web calculator executing arithmetic operations with custom UI and clean JavaScript logic.',
        stack: ['JavaScript', 'CSS', 'HTML'],
        year: '2024',
        role: 'Creator & Front-End Developer',
        client: 'Personal Web Project',
        challenge:
          'Even simple calculators have tricky edge cases around chained operators, decimal precision, clear/backspace states, and ergonomic input.',
        solution:
          'Built both the minimal interface and arithmetic engine from scratch in vanilla JavaScript, prioritizing clear display feedback, responsive key layout, and dependable calculation logic.',
        metrics: [
          { value: '0ms', label: 'Input Latency' },
          { value: 'Vanilla', label: 'Core JS Engine' },
          { value: 'Minimal', label: 'Distraction-Free UI' },
        ],
        highlights: [
          'Custom JavaScript arithmetic evaluator built completely from scratch',
          'Clean keypad layout with tactile visual hover and press feedback',
          'Focused minimalist aesthetic free of unnecessary visual clutter',
        ],
        screenshotUrl: '/src/assets/images/proj_calculator.webp',
        repoUrl: 'https://github.com/Aashish79947/Web-Calculator',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let's Build Something Sharp, Useful, and Memorable.",
    subtitle:
      'Seeking entry-level Software Development roles, internships, and collaborative builds — based in Kozhikode, Kerala, India.',
  },
};
