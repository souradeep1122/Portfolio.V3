export const SITE_META = {
  brand: 'SOURADEEP',
  designer: 'Souradeep Saha',
  email: 'souradeep418saha@gmail.com',
  phone: '+91 8697031458',
  location: 'Kolkata, India',
  availability: 'Open for projects',
  cvPath: '/souradeepResume.pdf',
  copyright: '© 2026 Souradeep Saha. All rights reserved.',
  tagline:
    'Passionate MERN Stack Developer and UI/UX Designer crafting functional web applications and intuitive, user-centric digital experiences.',
  socials: [
    { abbr: 'Li', name: 'LinkedIn', url: 'https://www.linkedin.com/in/souradeep-saha-19571228a/' },
    { abbr: 'Gh', name: 'GitHub', url: 'https://github.com/souradeep1122' },
  ],
};

export const SKILLS_MARQUEE = [
  'MERN Stack',
  'React.js',
  'Node.js',
  'UI/UX',
  'Figma',
  'Tailwind',
  'MongoDB',
  'AWS',
];

export const STATS = [
  { value: 8, suffix: '.19', label: 'B.Tech CGPA (UEM)' },
  { value: 3, suffix: ' Mo', label: 'UI/UX Internship' },
  { value: 12, suffix: '+', label: 'Core Technologies' },
  { value: 2, suffix: '', label: 'Certifications' },
];

export const PROJECTS = [
  {
    slug: 'housing-society-management',
    title: 'Housing Society Management',
    year: '2026',
    category: 'Web App',
    type: 'SaaS Dashboard · Web Design',
    client: 'Sunrise Heights CHS & RWAs',
    role: 'Product Designer & Frontend Developer',
    tools: ['React', 'Tailwind', 'UI/UX', 'Dashboard'],
    description:
      'A unified platform simplifying housing society maintenance billing, online payments, expense tracking, and resident communication.',
    image: '/projects/housing-management.png',
    secondaryImage: '/projects/housing-management.png',
    liveUrl: 'https://housing-management-nu.vercel.app/',
    aspect: 'landscape',
    featured: true,
    challenge:
      'Residential welfare associations relied on fragmented spreadsheets and manual paper receipts to track maintenance dues, expenses, and member complaints.',
    approach:
      'Designed an approachable landing experience paired with a live financial ledger preview, clear role-based Resident/Admin entry points, and transparent audit-ready reporting.',
    motionPrinciple:
      'Crisp card elevation and scannable status indicators keep financial figures immediately legible without visual clutter.',
    result:
      'Streamlined society ledger transparency with real-time collection tracking, digital receipts, and faster resident issue resolution.',
    metrics: [
      { value: '₹12.5L', label: 'Tracked collections' },
      { value: '100%', label: 'Digital receipts' },
      { value: '2 Roles', label: 'Resident & Admin' },
    ],
  },
  {
    slug: 'mobile-banking-app',
    title: 'Mobile Banking App',
    year: '2026',
    category: 'UI/UX',
    type: 'Fintech Mobile App · Figma UI/UX',
    client: 'Bank Pro Concept',
    role: 'Lead UI/UX Designer',
    tools: ['Figma', 'UI/UX', 'Design System', 'Prototyping'],
    description:
      'An end-to-end Figma UI/UX system for a modern mobile banking app featuring onboarding, account overview, UPI transactions, and card management.',
    image: '/projects/mobile-banking-ui.png',
    secondaryImage: '/projects/mobile-banking-ui.png',
    aspect: 'landscape',
    featured: true,
    challenge:
      'Many mobile banking apps overwhelm users with dense menus and inconsistent card hierarchies across transfers, balances, and multi-card controls.',
    approach:
      'Crafted a calm sage-and-cream mobile interface in Figma with a clear 4-tab architecture (Bank, Cards, Loans, Insurance), quick-action tiles, and searchable UPI transaction feeds.',
    motionPrinciple:
      'Smooth sheet transitions and tactile card-stack spacing make checking balances and switching debit or credit cards feel effortless.',
    result:
      'Delivered a cohesive multi-screen Figma prototype covering secure onboarding, live balance masking, and multi-card management.',
    metrics: [
      { value: '4 Core', label: 'Key user flows' },
      { value: '1-Tap', label: 'UPI & card actions' },
      { value: 'AA', label: 'Contrast & legibility' },
    ],
  },
  {
    slug: 'pumpsense',
    title: 'PumpSense',
    year: '2026',
    category: 'Client Project',
    type: 'Fluid Engineering Portal · Client Project',
    client: 'PumpSense Fluid Engineering',
    role: 'UI/UX & Web Developer',
    tools: ['Figma', 'React', 'Web Design', 'Auth Portal'],
    description:
      'A unified client portal for PumpSense Fluid Engineering enabling engineers to analyze, compare, and optimize fluid performance reports.',
    image: '/projects/pumpsense.png',
    secondaryImage: '/projects/pumpsense.png',
    liveUrl: 'https://www.pumpsensetestbed.com/login',
    aspect: 'landscape',
    featured: true,
    challenge:
      'PumpSense needed a modern, trustworthy entry portal for industrial and fluid engineering clients to access performance reports and design specifications.',
    approach:
      'Built a high-contrast split-screen authentication experience pairing a deep navy technical brand panel with a clean, distraction-free sign-in interface.',
    motionPrinciple:
      'Focused input states and subtle button elevation guide engineers straight into their performance dashboards.',
    result:
      'Launched PumpSense Systems V2.0 with a unified client onboarding and portal sign-in flow.',
    metrics: [
      { value: 'V2.0', label: 'Portal release' },
      { value: 'Unified', label: 'Report & spec access' },
      { value: '<1s', label: 'Portal load time' },
    ],
  },
  {
    slug: 'boatpro-ios-ui',
    title: 'BoatPro — iOS Charter App',
    year: '2026',
    category: 'UI/UX',
    type: 'iOS Design · Figma UI/UX',
    client: 'BoatPro Marine Concept',
    role: 'UI/UX Designer',
    tools: ['Figma', 'iOS Design', 'Auto Layout', 'Prototyping'],
    description:
      'A clean, light-themed iOS boat and yacht charter application featuring vessel discovery, amenity chips, harbor preferences, and crew support flows.',
    image: '/projects/uiux-035.png',
    secondaryImage: '/projects/uiux-035.png',
    aspect: 'landscape',
    featured: true,
    challenge:
      'Marine charter platforms often bury key vessel specs—capacity, length, cabins, and hourly rates—behind cluttered booking forms.',
    approach:
      'Designed an iOS-native interface in Figma with full-bleed onboarding, scannable vessel cards, rounded pill filters for trip types and amenities, and a dedicated harbor settings & support hub.',
    motionPrinciple:
      'Spring-based iOS sheet transitions and smooth horizontal gallery carousels keep browsing effortless on mobile.',
    result:
      'Delivered a 5-screen iOS design flow covering onboarding, search discovery, vessel detail specs, profile preferences, and crew contact.',
    metrics: [
      { value: 'iOS', label: 'Native design language' },
      { value: '5 Flows', label: 'End-to-end screens' },
      { value: 'Figma', label: 'Component system' },
    ],
  },
  {
    slug: 'yacht-pro-glass-ui',
    title: 'Yacht Pro — Glassmorphism iOS UI',
    year: '2026',
    category: 'UI/UX',
    type: 'Glass Design · iOS & Mobile UI/UX',
    client: 'Yacht Pro (Kyptronix LLP)',
    role: 'UI/UX Intern',
    tools: ['Figma', 'Glassmorphism', 'iOS Design', 'Custom Icons'],
    description:
      'A dark glassmorphism iOS & mobile yacht booking and telemetry app featuring frosted translucent role cards, glowing gradient CTAs, Platinum loyalty dashboard, KYC controls, and live route tracking.',
    image: '/projects/uiux-347.png',
    secondaryImage: '/projects/uiux-410.png',
    aspect: 'landscape',
    featured: true,
    challenge:
      'Create a luxury multi-role maritime app serving Customers, Yacht Owners, and Crew Members while presenting dense booking telemetry—guest counts, itinerary tabs, route progress, knots, and heading—over dark ocean gradients.',
    approach:
      'Applied layered glassmorphism (frosted translucent surfaces, subtle 1px inner highlights, and deep navy backdrops) across role selection, account creation, My Bookings, Platinum loyalty progress, and the live Monaco-to-Antibes telemetry screen.',
    motionPrinciple:
      'Soft backdrop-blur depth transitions, copyable booking references, and live route progress indicators keep multi-screen iOS navigation intuitive.',
    result:
      'Delivered a cohesive dark glass design system with custom icons and consistent visual language across onboarding, booking management, account security, and voyage tracking.',
    metrics: [
      { value: 'Glass UI', label: 'Frosted depth & blur' },
      { value: '3 Roles', label: 'Customer, Owner & Crew' },
      { value: 'iOS', label: 'Live telemetry & booking' },
    ],
  },
];

export const SERVICES_HOME = [
  {
    num: '01',
    title: 'Web design',
    description: 'Editorial layouts, bespoke typography, and art-directed digital flagships.',
    deliverables: ['Art direction', 'Responsive systems', 'Design tokens', 'Interactive prototypes'],
  },
  {
    num: '02',
    title: 'UI/UX design',
    description: 'Clear information architecture and conversion-focused user journeys in Figma.',
    deliverables: ['User flows', 'Wireframes', 'Component libraries', 'Usability audits'],
  },
  {
    num: '03',
    title: 'Full-Stack Web Application Dev',
    description: 'End-to-end MERN stack web applications with REST APIs, databases, and cloud deployment.',
    deliverables: ['React.js', 'Node.js & Express', 'MongoDB & MySQL', 'AWS (EC2, S3, RDS)'],
  },
  {
    num: '04',
    title: 'System design',
    description: 'Scalable architecture, database modeling, API contracts, and modular component systems.',
    deliverables: ['Database modeling', 'API architecture', 'Cloud deployment', 'Component systems'],
  },
];

export const SERVICES_FULL = [...SERVICES_HOME];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    text: 'We audit your brand positioning, audience, and editorial references to define a sharp creative thesis.',
  },
  {
    num: '02',
    title: 'Design',
    text: 'Typography, grid rhythm, and art direction come together in high-craft Figma spreads and prototypes.',
  },
  {
    num: '03',
    title: 'Build',
    text: 'Production-grade Framer or React development with purposeful motion, CMS structure, and AA accessibility.',
  },
  {
    num: '04',
    title: 'Launch',
    text: 'Rigorous cross-device QA, performance tuning, SEO metadata, and a smooth handoff for your team.',
  },
];

export const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '$4,800',
    timeline: '2–3 weeks',
    description: 'For emerging studios and capsule launches needing a sharp editorial presence.',
    features: [
      'Custom 1–3 page editorial site',
      'Typography & color token system',
      'Purposeful scroll & hover motion',
      'Responsive mobile optimization',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '$9,500',
    timeline: '4–6 weeks',
    description: 'Full multi-page flagship for fashion, beauty, and creative brands ready to scale.',
    features: [
      'Up to 8 bespoke editorial pages',
      'Case study & journal CMS setup',
      'Custom Framer / React motion system',
      'Art direction & imagery curation',
      'Performance & SEO launch audit',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$16,000+',
    timeline: '6–10 weeks',
    description: 'End-to-end brand world, e-commerce flagship, and ongoing creative direction.',
    features: [
      'Full brand + digital design system',
      'Unlimited editorial templates',
      'Bespoke interactive & WebGL moments',
      'E-commerce UX & conversion tuning',
      '60-day post-launch design support',
    ],
    popular: false,
  },
];

export const FAQS = [
  {
    q: 'What is your typical project timeline?',
    a: 'Most multi-page editorial websites take 4 to 6 weeks from kickoff to launch, depending on content readiness and custom motion scope.',
  },
  {
    q: 'Do you build in Framer, React, or both?',
    a: 'I build primarily in Framer for marketing and editorial flagships, and in React + Tailwind + Framer Motion for custom web applications and storefronts.',
  },
  {
    q: 'Can you work with our existing photography and brand guidelines?',
    a: 'Yes. I regularly collaborate with in-house creative teams—refining digital typography, motion rules, and image crops to elevate existing brand assets.',
  },
  {
    q: 'How do payments and booking work?',
    a: 'A 50% deposit reserves your slot in the studio calendar, with the remaining 50% due upon final QA and launch.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'I had a great experience working with Souradeep on the PumpSenseTestbed project. He understood our requirements, developed the solution professionally, and delivered the project with dedication and good technical expertise. I appreciate his commitment and would gladly recommend him for future development projects.',
    name: 'Mr. Shantanu Dashgupta',
    role: 'Director',
    company: 'PumpSense',
    initials: 'SD',
  },
  {
    quote:
      'Souradeep contributed to the BoatPro project at Kyptronix LLP, where he worked on designing intuitive, user-friendly interfaces and translating project requirements into practical UI/UX solutions. I was particularly impressed by his attention to detail, ability to understand design requirements, and commitment to delivering quality work. I would confidently recommend him for UI/UX design and frontend development opportunities.',
    name: 'Kyptronix LLP',
    role: 'UI/UX & Product Team',
    company: 'Kyptronix LLP',
    initials: 'KL',
  },
];

export const JOURNAL_POSTS = [
  {
    slug: 'why-typography-makes-or-breaks-a-portfolio',
    title: 'Why typography makes or breaks an editorial portfolio',
    category: 'Design',
    date: 'Feb 2026',
    readTime: '4 min read',
    excerpt:
      'Before a visitor reads a single case study, scale, contrast, and negative space have already communicated your standards.',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    pullQuote:
      'Typography is not decoration around the work—typography is the architecture that lets the work breathe.',
    body: [
      'Most portfolios fail before the first image even loads. They rely on safe, mid-weight sans-serifs at timid sizes, leaving the page feeling interchangeable with a generic SaaS template.',
      'In fashion and beauty direction, type carries emotional weight. An oversized headline with tight tracking (-0.02em) creates immediate tension and authority, while crisp monospace metadata anchors the layout with technical precision.',
      'The secret is restraint: limit your system to two expressive voices, establish a clear 12-column rhythm, and resist the urge to fill every quiet margin.',
    ],
  },
  {
    slug: 'purposeful-motion-in-framer',
    title: 'Purposeful motion: why nothing should move without reason',
    category: 'Process',
    date: 'Jan 2026',
    readTime: '5 min read',
    excerpt:
      'How exponential easing curves and restrained 400–800ms reveals create calm confidence instead of visual noise.',
    image:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    pullQuote:
      'If an animation draws attention to itself instead of the content, it is doing too much.',
    body: [
      'Motion on the web often suffers from two extremes: static pages that feel lifeless, or over-choreographed scroll traps that exhaust the reader.',
      'Here, every transition follows one curve—cubic-bezier(0.22, 1, 0.36, 1)—delivering a fast start and a long, poised deceleration. Headlines rise cleanly out of masks; images scale gently by 4% on hover.',
      'Equally important is respecting prefers-reduced-motion. Great craft means every visitor experiences clarity, whether they welcome motion or prefer stillness.',
    ],
  },
  {
    slug: 'translating-print-magazines-to-responsive-web',
    title: 'Translating print magazines into responsive web systems',
    category: 'Web design',
    date: 'Dec 2025',
    readTime: '6 min read',
    excerpt:
      'Lessons from 1990s fashion lookbooks on asymmetric grids, pacing, and mobile-first editorial storytelling.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    pullQuote:
      'A great digital spread knows when to shout at full bleed and when to whisper in a 12px caption.',
    body: [
      'Print magazines never treat every page identically. A full-bleed portrait spread is followed by a dense, structured index, then a quiet interview column.',
      'On the web, alternating between deep oxblood hero moments, warm off-white editorial sections, and sharp hairline dividers recreates that same tactile pacing.',
      'When collapsed to 390px mobile viewports, the hierarchy must hold: generous vertical breathing room, legible 16px body copy, and thumb-friendly CTAs.',
    ],
  },
];

export const ABOUT_PRINCIPLES = [
  {
    num: '01',
    title: 'Typography as architecture',
    text: 'Every layout begins with typographic scale, line-height, and negative space before a single color or image is placed.',
  },
  {
    num: '02',
    title: 'Restraint over decoration',
    text: 'Hairline borders, warm neutral surfaces, and one deliberate crimson accent let photography and copy command attention.',
  },
  {
    num: '03',
    title: 'Motion with intent',
    text: 'Animations guide reading order, confirm interaction, and establish mood—never distracting from the brand story.',
  },
  {
    num: '04',
    title: 'Built for real conversion',
    text: 'Editorial beauty means nothing if it is slow or unclear. Every site is engineered for 60fps fluidity and WCAG AA clarity.',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: 'Jul 2026 — Sept 2026',
    role: 'UI/UX Intern (3 Months)',
    company: 'Kyptronix LLP',
    summary:
      'Contributed to mobile (Android & iOS) and desktop UI/UX projects using glassmorphism themes, wireframes, user flows, interactive Figma prototypes, and custom icons.',
  },
  {
    period: 'Mar 2026',
    role: 'Full-Stack Developer — PumpSense Dashboard',
    company: 'Pumpsense Fluid Engineering Pvt. Ltd.',
    summary:
      'Built a production report processing & management dashboard with HTML, Tailwind CSS, Node.js, ExpressJS, MongoDB, VPS hosting, and AWS S3 storage.',
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: 'CGPA 8.19 (Till 7th)',
    degree: 'Bachelor of Technology in Computer Science and Technology',
    institution: 'University of Engineering and Management, Kolkata',
  },
  {
    period: '83% (X) · 73% (XII)',
    degree: '(X) CBSE & (XII) CBSE',
    institution: 'Kendriya Vidyalaya Ordnance Factory Dum Dum',
  },
];

export const CERTIFICATIONS_LIST = [
  {
    year: 'Dec 2025',
    title: 'Foundations of User Experience (UX) Design',
    issuer: 'LinkedIn Learning',
  },
  {
    year: 'Mar 2025',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (EC2, S3, RDS)',
  },
];

export const CV_SKILLS = [
  {
    label: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript'],
  },
  {
    label: 'Web Technologies',
    items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js', 'Figma', 'Canva', 'AWS (EC2, S3, RDS)'],
  },
  {
    label: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'MySQL', 'MongoDB'],
  },
  {
    label: 'Course Work',
    items: ['MySQL', 'MongoDB', 'Operating Systems', 'AI/ML', 'OOPS'],
  },
];

export const CV_ADDITIONAL = {
  languages: ['English', 'Hindi', 'Bengali'],
  interests: ['Videography', 'Personal Fitness'],
};

export const AWARDS_LIST = CERTIFICATIONS_LIST.map((cert) => ({
  year: cert.year,
  award: cert.title,
  project: cert.issuer,
}));
