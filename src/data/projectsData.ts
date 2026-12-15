import ASSETS from './assetsMap';

export interface ProjectScreen {
  title: string;
  subtitle: string;
  description: string;
  previewType:
    | 'video-player'
    | 'image-gallery'
    | 'pdf-viewer'
    | 'mobile-app'
    | 'dashboard'
    | 'component-kit'
    | 'branding-grid'
    | 'slides-deck'
    | 'packaging-render';
  tags: string[];
  mediaSrc?: string;
}

export interface Project {
  id: string;
  title: string;
  workGroup: 'figma' | 'behance' | 'old-portfolio' | 'graphic' | 'video';
  graphicSubType?: 'poster' | 'banner' | 'label' | 'branding';
  webSubType?: 'live-website' | 'react-ai' | 'games-ts';
  videoSubType?: '3d-simulation' | 'ai-3d' | 'saas-corporate' | 'reels' | 'ads' | '2d-sketch-stock';
  category:
    | 'video-motion'
    | 'cre-brochures'
    | 'social-media'
    | 'branding'
    | 'presentations'
    | 'ui-ux'
    | 'web-dev';
  categoryLabel: string;
  role: string;
  client?: string;
  mediaType: 'video' | 'gallery' | 'image' | 'pdf' | 'interactive';
  videoUrl?: string;
  galleryImages?: string[];
  pdfUrl?: string;
  previewType:
    | 'video-player'
    | 'image-gallery'
    | 'pdf-viewer'
    | 'mobile-app'
    | 'dashboard'
    | 'component-kit'
    | 'branding-grid'
    | 'slides-deck'
    | 'packaging-render';
  description: string;
  detailedDescription: string;
  problemStatement: string;
  solution: string;
  keyOutcomes: string[];
  screens: ProjectScreen[];
  image: string;
  figmaUrl?: string;
  githubUrl?: string;
  behanceUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  tags: string[];
  featured?: boolean;
  highlightStat: string;
  date: string;
}

export const PROJECTS_DATA: Project[] = [
  // ============================
  // 1. FIGMA (UI/UX & PROTOTYPES)
  // ============================
  {
    id: 'pricechecker-ai-zakapps',
    title: 'Pricechecker.ai — Retail Pricing Intelligence UI/UX',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · UI/UX',
    role: 'UI/UX & Product Designer',
    client: 'ZakApps / Pricechecker.ai',
    mediaType: 'interactive',
    image: '',
    previewType: 'component-kit',
    description:
      'Six-screen SaaS UX/UI assessment in Figma covering competitor pricing dashboards, product detail views, analytics, alerts & watchlist, reports, and catalog workflows.',
    detailedDescription:
      'Designed the Pricechecker.ai product pricing intelligence web application in Figma across six structured SaaS screens: Pricechecker.ai overview, 02 Product Detail, 03 Competitor Analysis, 04 Alerts & Watchlist, 05 Reports & Analytics, and 06 Product Catalog. Promotional product launch posters for ZakApps are showcased separately in Graphic Design.',
    problemStatement:
      'Retail merchandisers needed instant clarity into competitor price movements, SKU catalog coverage, and watchlist alerts without wading through raw spreadsheets.',
    solution:
      'Created a six-screen high-contrast SaaS interface in Figma spanning product comparison views, competitor analysis tables, watchlist alert triggers, and analytics reporting.',
    keyOutcomes: [
      'Structured 6-screen Figma SaaS assessment (Overview, Detail, Competitor Analysis, Alerts, Reports, Catalog)',
      'Clear tabular hierarchy and interactive alert/watchlist workflows for pricing teams',
      'Direct inspectable Figma file link available on this case study',
    ],
    screens: [
      {
        title: 'Pricechecker.ai Overview',
        subtitle: '01 Core Dashboard',
        description: 'Primary pricing intelligence workspace and KPI comparison entry.',
        previewType: 'dashboard',
        tags: ['Figma', 'SaaS UX', 'Dashboard'],
      },
      {
        title: '02 Product Detail',
        subtitle: 'SKU Breakdown & Price History',
        description: 'Detailed item pricing comparison and merchant match view.',
        previewType: 'dashboard',
        tags: ['Figma', 'SKU View'],
      },
      {
        title: '03 Competitor Analysis',
        subtitle: 'Cross-Merchant Benchmarking',
        description: 'Side-by-side competitor price spread and positioning table.',
        previewType: 'dashboard',
        tags: ['Figma', 'Analytics'],
      },
      {
        title: '04 Alerts & Watchlist',
        subtitle: 'Price Movement Triggers',
        description: 'Configurable threshold alerts and tracked SKU watchlists.',
        previewType: 'component-kit',
        tags: ['Figma', 'Workflow'],
      },
      {
        title: '05 Reports & Analytics',
        subtitle: 'Margin & Trend Reporting',
        description: 'Exportable pricing intelligence reports and market summaries.',
        previewType: 'dashboard',
        tags: ['Figma', 'Reporting'],
      },
      {
        title: '06 Product Catalog',
        subtitle: 'Inventory & SKU Directory',
        description: 'Filterable catalog view linking monitored SKUs across marketplaces.',
        previewType: 'component-kit',
        tags: ['Figma', 'Catalog UI'],
      },
    ],
    figmaUrl:
      'https://www.figma.com/design/udN7K07XBZKI2Rw4gOu0CI/Pricechecker.ai-%E2%80%93-Product-Pricing-Intelligence-Assessment',
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Figma', 'UI/UX Design', 'SaaS Dashboard', 'Pricechecker.ai', '6 Screens'],
    featured: true,
    highlightStat: '6 Figma Screens',
    date: '2026',
  },
  {
    id: 'figma-creative-designs-works',
    title: 'Creative Designs Works — Master Figma Hub & Design System',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · Design System',
    role: 'UI/UX & Product Designer',
    client: 'Multi-Product Figma Workspace',
    mediaType: 'interactive',
    previewType: 'component-kit',
    description:
      'Master Figma design hub housing interactive mobile flows, web interfaces, auto-layout component libraries, and high-fidelity prototypes.',
    detailedDescription:
      'Consolidated Figma workspace storing end-to-end product screens, component variants, auto-layout templates, and developer-ready interaction specs for web and mobile applications.',
    problemStatement:
      'Cross-functional product teams needed a unified source of truth for design tokens, spacing, typography, and interactive screen flows.',
    solution:
      'Architected modular Figma component variants with strict auto-layout constraints, semantic color styles, and clickable prototype flows.',
    keyOutcomes: [
      'Reusable multi-brand UI component system in Figma & Framer',
      'Developer-ready redlines and responsive desktop/mobile breakpoints',
      'Zero handoff ambiguity across React & Angular builds',
    ],
    screens: [
      {
        title: 'Figma Component & Flow Hub',
        subtitle: 'Interactive Prototypes & Design System',
        description: 'Unified Figma tokens, auto-layout cards, and responsive screen specs.',
        previewType: 'component-kit',
        tags: ['Figma', 'Design Systems', 'Prototyping', 'UI/UX'],
      },
    ],
    image: '',
    figmaUrl: 'https://www.figma.com/design/gdoxSiyga9qajiTBPJKmnh/Creative-Designs-works?node-id=0-1&p=f',
    behanceUrl: 'https://www.behance.net/vigneshraj25',
    tags: ['Figma', 'UI/UX Design', 'Design System', 'Framer', 'Prototyping'],
    featured: true,
    highlightStat: 'Master Figma Hub',
    date: '2025 – 2026',
  },
  {
    id: 'feather-figma-prototype',
    title: 'Feather — App UX/UI Case Study & Figma Prototype',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · Prototype',
    role: 'UI/UX Designer',
    client: 'Feather App (Portfolio Archive)',
    mediaType: 'interactive',
    previewType: 'mobile-app',
    description:
      'Comprehensive UX/UI case study and interactive click-through Figma prototype for the Feather mobile application.',
    detailedDescription:
      'Originally featured on my Vercel portfolio, Feather encompasses user research, wireframing, visual hierarchy, and an interactive high-fidelity Figma prototype flow.',
    problemStatement:
      'Needed an engaging, frictionless mobile app journey with clear visual affordances and consistent UI states.',
    solution:
      'Crafted end-to-end wireframes and an interactive Figma prototype linking onboarding, core workflows, and visual feedback states.',
    keyOutcomes: [
      'Full interactive Figma prototype flow (live link)',
      'Structured mobile UI components and typography system',
      'Featured project from Vigneshraj’s Vercel portfolio',
    ],
    screens: [
      {
        title: 'Feather Interactive Prototype',
        subtitle: 'Mobile UX/UI Flow in Figma',
        description: 'Clickable user journey from onboarding to core screens.',
        previewType: 'mobile-app',
        tags: ['Figma', 'Prototype', 'Mobile UI', 'UX Research'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/09.jpg',
    figmaUrl: 'https://www.figma.com/proto/R4LX3PhoX0fNAoconkpX7m/Feather?node-id=255-6&t=Yz5f8cnkR5jTrXiY-1',
    liveUrl: 'https://my-protofolia-vignesh.vercel.app/',
    tags: ['Figma', 'Prototype', 'UI/UX Design', 'Mobile App'],
    highlightStat: 'Live Figma Proto',
    date: '2025',
  },
  {
    id: 'smera-digital-experience',
    title: 'Smera — Brand & Web Experience UI/UX',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · Web UI',
    role: 'UI/UX Designer',
    client: 'Smera (Freelance)',
    mediaType: 'interactive',
    previewType: 'mobile-app',
    description:
      'Bespoke Figma interface design for Smera featuring refined editorial typography, fluid user flows, and responsive digital product layouts.',
    detailedDescription:
      'Crafted an expressive, high-converting user interface in Figma tailored for Smera. Focused on clean visual storytelling, intuitive navigation patterns, and responsive web-to-mobile parity.',
    problemStatement:
      'Smera needed a modern digital presence that felt elevated, trustworthy, and effortless to navigate across devices.',
    solution:
      'Designed an editorial UI system combining generous whitespace, structured grid rhythm, and clear call-to-action hierarchies in Figma.',
    keyOutcomes: [
      'End-to-end Figma desktop and mobile responsive layouts',
      'Interactive click-through prototype for stakeholder review',
      'Cohesive typography and brand color system',
    ],
    screens: [
      {
        title: 'Smera Interface System',
        subtitle: 'Editorial Web & Mobile Prototype',
        description: 'Responsive hero architecture, product cards, and inquiry flow.',
        previewType: 'mobile-app',
        tags: ['Figma', 'UI/UX', 'Web Design', 'Freelance'],
      },
    ],
    image: '',
    figmaUrl: 'https://www.figma.com/design/rcGipru3cPGhJDIaTHhqVw/Smera?m=auto&t=3IQQvKgIEJxpmsSa-6',
    tags: ['Figma', 'UI/UX', 'Web Design', 'Freelance', 'Prototyping'],
    highlightStat: 'Interactive Figma UI',
    date: '2026',
  },
  {
    id: 'simple-pizza-landing-page',
    title: 'Simple Pizza — MacBook Pro 17" Landing Page UI',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · Landing Page',
    role: 'Web & UI Designer',
    client: 'Food & Hospitality Concept',
    mediaType: 'interactive',
    previewType: 'component-kit',
    description:
      'Appetizing, high-contrast web landing page designed in Figma for widescreen desktop with bold hero framing, menu cards, and order micro-interactions.',
    detailedDescription:
      'Designed a conversion-oriented hospitality landing page in Figma built for MacBook Pro 17" display proportions. Emphasizes vibrant culinary imagery, clean ordering hierarchy, and crisp typography.',
    problemStatement:
      'Local food brands often rely on generic template menus that fail to spark appetite or stand out online.',
    solution:
      'Created a bespoke editorial landing experience with bold flavor showcases, interactive crust/topping selectors, and crisp visual hierarchy.',
    keyOutcomes: [
      'High-resolution widescreen Figma prototype',
      'Modular menu card & promotional banner architecture',
      'Optimized above-the-fold conversion flow',
    ],
    screens: [
      {
        title: 'Widescreen Pizza Landing Experience',
        subtitle: 'Hospitality Web UI in Figma',
        description: 'Hero showcase, interactive menu grid, and express order CTA.',
        previewType: 'component-kit',
        tags: ['Figma', 'Landing Page', 'Web UI', 'Visual Design'],
      },
    ],
    image: '',
    figmaUrl:
      'https://www.figma.com/design/YZqpqzUd8n9jtdE0U8AZ3F/Simple-Pizza-Landing-Page-for-Macbook-Pro-17%22?node-id=0-1&p=f',
    tags: ['Figma', 'Landing Page', 'Web Design', 'UI Design'],
    highlightStat: 'Widescreen Web UI',
    date: '2025',
  },
  {
    id: 'moren-edtech-suite',
    title: 'EdTech Learning Suite & Mobile Application',
    workGroup: 'figma',
    category: 'ui-ux',
    categoryLabel: 'Figma · Mobile UI/UX',
    role: 'UI/UX & Graphic Designer',
    client: 'Moren EdTech and Business Solutions',
    mediaType: 'interactive',
    previewType: 'mobile-app',
    description:
      'End-to-end user experience and mobile application interface featuring interactive curriculum tracking, Figma prototypes, and scalable design systems.',
    detailedDescription:
      'Led UI design for web and mobile applications at Moren EdTech. Developed high-fidelity interactive prototypes in Figma, built a responsive design system, and delivered high-conversion marketing creatives.',
    problemStatement:
      'Learners experienced high drop-off rates on legacy portals due to fragmented navigation and unclear course progression.',
    solution:
      'Designed an intuitive mobile app and web portal featuring micro-learning modules, clear progress rings, and developer-ready interaction specs.',
    keyOutcomes: [
      'Led end-to-end UI for web and mobile applications',
      'Unified Figma design system reducing development friction',
      'High-conversion marketing creatives & landing pages',
    ],
    screens: [
      {
        title: 'Interactive Student Curriculum',
        subtitle: 'Mobile Learning Experience',
        description: 'Bite-sized modules, lesson status, and progress indicators.',
        previewType: 'mobile-app',
        tags: ['Figma', 'User Research', 'Mobile UI', 'Prototyping'],
      },
    ],
    image: '',
    figmaUrl: 'https://www.figma.com/design/gdoxSiyga9qajiTBPJKmnh/Creative-Designs-works?node-id=2918-2437',
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    behanceUrl: 'https://www.behance.net/vigneshraj25',
    tags: ['Figma', 'UI/UX Design', 'Mobile App', 'Design System', 'Prototyping'],
    featured: true,
    highlightStat: 'End-to-End EdTech UI',
    date: '2025 – 2026',
  },

  // ============================
  // 2. BEHANCE PROJECTS
  // ============================
  {
    id: 'behance-amigo-ux-ui',
    title: 'AMIGO — Comprehensive UX/UI Mobile Case Study',
    workGroup: 'behance',
    category: 'ui-ux',
    categoryLabel: 'Behance · UX/UI Case Study',
    role: 'UI/UX Designer',
    client: 'AMIGO App (Behance)',
    mediaType: 'interactive',
    previewType: 'mobile-app',
    description:
      'Complete UX/UI case study for the AMIGO application showcasing user research, information architecture, wireframing, and visual interface design.',
    detailedDescription:
      'Published on Behance and linked from my Vercel portfolio, AMIGO covers end-to-end UX discovery, persona mapping, user flows, low-to-high-fidelity wireframes, and polished UI screens.',
    problemStatement:
      'Users needed a social/companion mobile experience that simplified discovery and engagement without overwhelming navigation.',
    solution:
      'Designed an intuitive, visually balanced mobile interface backed by user flow mapping, clean typography, and cohesive iconography.',
    keyOutcomes: [
      'Published full case study module on Behance',
      'Covers UX research, wireframes, visual design & prototype flows',
      'Featured in Vigneshraj’s Vercel portfolio showcase',
    ],
    screens: [
      {
        title: 'AMIGO UX/UI Case Study',
        subtitle: 'Behance Gallery Module',
        description: 'End-to-end user research, wireframes, and final mobile UI.',
        previewType: 'mobile-app',
        tags: ['Behance', 'UX/UI', 'Case Study', 'Mobile App'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/08.jpg',
    behanceUrl: 'https://www.behance.net/gallery/233467287/AMIGO-UX-UI-CASESTUDY/modules/1340116627',
    liveUrl: 'https://my-protofolia-vignesh.vercel.app/',
    tags: ['Behance', 'UI/UX Design', 'Case Study', 'Wireframing'],
    featured: true,
    highlightStat: 'Behance Case Study',
    date: '2025',
  },
  {
    id: 'behance-thaalai-naturals',
    title: 'Thaalai Naturals — Organic Brand Identity & Packaging',
    workGroup: 'behance',
    category: 'branding',
    categoryLabel: 'Behance · Brand & Packaging',
    role: 'Brand & Packaging Designer',
    client: 'Thaalai Naturals (Behance)',
    mediaType: 'interactive',
    previewType: 'component-kit',
    description:
      'Organic & natural product branding case study on Behance featuring earth-tone visual systems, logo marks, and packaging presentation.',
    detailedDescription:
      'Developed a clean, nature-inspired brand identity for Thaalai Naturals focusing on organic product storytelling, typography pairing, and cohesive retail packaging.',
    problemStatement:
      'Organic product brands must communicate purity, authenticity, and shelf appeal simultaneously.',
    solution:
      'Designed an earthy visual identity system with custom typography, botanical accents, and clean packaging mockups published on Behance.',
    keyOutcomes: [
      'Full brand & packaging presentation live on Behance',
      'Cohesive color palette, wordmark, and product packaging suite',
      'Featured in Vigneshraj’s Vercel portfolio showcase',
    ],
    screens: [
      {
        title: 'Thaalai Naturals Identity',
        subtitle: 'Behance Branding Presentation',
        description: 'Logo mark, earth-tone system, and organic packaging.',
        previewType: 'component-kit',
        tags: ['Behance', 'Brand Identity', 'Packaging', 'Graphic Design'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/06.png',
    behanceUrl: 'https://www.behance.net/gallery/233470455/Thaalai-Naturals',
    liveUrl: 'https://my-protofolia-vignesh.vercel.app/',
    tags: ['Behance', 'Branding', 'Packaging', 'Graphic Design'],
    highlightStat: 'Behance Gallery',
    date: '2025',
  },
  {
    id: 'behance-chennai-eats',
    title: 'Chennai Eats — Indian Cuisine Restaurant Brand & UI',
    workGroup: 'behance',
    category: 'branding',
    categoryLabel: 'Behance · Restaurant Brand',
    role: 'Brand & UI Designer',
    client: 'Chennai Eats (Behance)',
    mediaType: 'interactive',
    previewType: 'component-kit',
    description:
      'Culinary brand identity, menu presentation, and digital restaurant experience published on Behance.',
    detailedDescription:
      'Created a vibrant hospitality brand identity and visual menu presentation for Chennai Eats Indian Cuisine Restaurant, blending South Indian culinary heritage with modern digital presentation.',
    problemStatement:
      'Local cuisine restaurants need appetizing visual storytelling across both physical menus and online ordering touchpoints.',
    solution:
      'Crafted rich food photography framing, warm spice-inspired brand palettes, and clean digital menu layouts on Behance.',
    keyOutcomes: [
      'Published hospitality branding gallery on Behance',
      'Menu layout, color system, and digital storefront UI',
      'Featured in Vigneshraj’s Vercel portfolio',
    ],
    screens: [
      {
        title: 'Chennai Eats Brand System',
        subtitle: 'Behance Hospitality Case Study',
        description: 'Restaurant identity, menu design, and digital experience.',
        previewType: 'component-kit',
        tags: ['Behance', 'Restaurant Branding', 'UI Design', 'Menu'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/07.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/233469669/Chennai-Eats-Indian-Cuisine-Restaurent-1/modules/1340132005',
    liveUrl: 'https://my-protofolia-vignesh.vercel.app/',
    tags: ['Behance', 'Branding', 'Hospitality UI', 'Graphic Design'],
    highlightStat: 'Behance Gallery',
    date: '2025',
  },
  {
    id: 'behance-portfolio-collection',
    title: 'Behance 16-Project Archive — Tositos, Regency Astra, Meesho & Smart1.cz',
    workGroup: 'behance',
    category: 'branding',
    categoryLabel: 'Behance · 16 Projects',
    role: 'Brand, Graphic & Motion Designer',
    client: 'Behance Portfolio (vigneshraj25)',
    mediaType: 'interactive',
    previewType: 'component-kit',
    description:
      'Full 16-project Behance portfolio spanning Tositos Infused Chicken, Regency Astra Brochure, Smart1.cz IT Management, Meesho Redesign, Five Thinai, Maami Restaurant, and AI Reels.',
    detailedDescription:
      'Complete Behance creative showcase (behance.net/vigneshraj25) featuring 16 published works across Brand Identity & Menu Systems (Tositos Infused Chicken, Maami Restaurant, Five Thinai), Brochures (Regency Astra), Corporate Web (smart1.cz), Brand Redesign (Meesho), Fast Food Posters, Visiting Cards, and Viral AI + Motion Reels.',
    problemStatement:
      'Recruiters and freelance clients need one curated portal to browse all 16 published Behance case studies.',
    solution:
      'Consolidated and directly linked your full 16-project Behance portfolio alongside live Drive & Figma assets.',
    keyOutcomes: [
      '16 published works on behance.net/vigneshraj25',
      'Includes Tositos, Regency Astra, Smart1.cz, Meesho Redesign, Five Thinai & Maami',
      'Covers Branding, Brochures, Posters, Web UI & AI Motion Reels',
    ],
    screens: [
      {
        title: 'Full Behance Profile Archive',
        subtitle: 'behance.net/vigneshraj25',
        description: 'All 16 branding, brochure, UI/UX, and motion design projects.',
        previewType: 'component-kit',
        tags: ['Behance', 'Branding', 'Brochures', 'Motion Reels'],
      },
    ],
    image: 'https://mir-s3-cdn-cf.behance.net/projects/808_webp/cde3d8245110571.Y3JvcCw4MDgsNjMyLDAsMA.png',
    behanceUrl: 'https://www.behance.net/vigneshraj25',
    liveUrl: 'https://smart1.cz/',
    tags: ['Behance', 'Brand Redesign', 'Brochures', 'Motion Reels'],
    featured: true,
    highlightStat: '16 Behance Works',
    date: '2024 – 2026',
  },

  // ============================
  // 3. WEB DESIGN & DEV (GITHUB + LIVE WEBSITES)
  // ============================
  {
    id: 'old-portfolio-blooming-fiesta',
    title: 'Blooming Fiesta — Floral E-Commerce Website',
    workGroup: 'old-portfolio',
    webSubType: 'live-website',
    category: 'web-dev',
    categoryLabel: 'Web Dev · Live Website',
    role: 'Frontend & UI Developer',
    client: 'Blooming Fiesta (Netlify Live)',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Responsive e-commerce storefront for a floral brand with curated bouquet filtering, seamless navigation, and checkout flow — deployed live on Netlify.',
    detailedDescription:
      'Featured live web project from Vigneshraj’s portfolio (my-protofolia-vignesh.vercel.app), built as a full responsive floral storefront.',
    problemStatement:
      'Online floral buyers need effortless arrangement browsing and fast mobile-friendly checkout.',
    solution:
      'Built a vibrant responsive storefront with clean product cards and intuitive checkout UX.',
    keyOutcomes: [
      'Live deployed website at blooming-fiesta.netlify.app',
      'Responsive product catalog and streamlined cart UX',
      'Featured project on my-protofolia-vignesh.vercel.app',
    ],
    screens: [
      {
        title: 'Blooming Fiesta Storefront',
        subtitle: 'Live E-Commerce Website',
        description: 'Floral catalog, arrangement previews, and checkout UX.',
        previewType: 'dashboard',
        tags: ['Web Design', 'E-Commerce', 'Responsive UI', 'Netlify'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/03.jpg',
    liveUrl: 'https://blooming-fiesta.netlify.app/',
    githubUrl: 'https://github.com/vignesh-vj01',
    tags: ['Web Design', 'Live Website', 'E-Commerce', 'HTML/CSS/JS'],
    featured: true,
    highlightStat: 'Live Web Store',
    date: '2024',
  },
  {
    id: 'old-portfolio-resume-maker',
    title: 'CV Resume Maker — Instant Browser Resume Builder',
    workGroup: 'old-portfolio',
    webSubType: 'live-website',
    category: 'web-dev',
    categoryLabel: 'Web Dev · Live App & GitHub',
    role: 'Web Developer',
    client: 'Open Source / Netlify Live',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Interactive web app that builds formatted professional CVs in minutes — deployed live on Netlify with open-source code on GitHub (CV-Resume-Maker).',
    detailedDescription:
      'Built and deployed live on Netlify alongside the public GitHub repository vignesh-vj01/CV-Resume-Maker.',
    problemStatement:
      'Job seekers waste hours fixing document spacing and margins when creating resumes.',
    solution:
      'Created an instant form-to-resume web application with structured sections and clean export layout.',
    keyOutcomes: [
      'Live website: cv-resume-makers.netlify.app',
      'GitHub repo: github.com/vignesh-vj01/CV-Resume-Maker',
      'Featured in Vigneshraj’s Vercel portfolio',
    ],
    screens: [
      {
        title: 'Instant CV Generator UI',
        subtitle: 'Netlify Live & GitHub Repo',
        description: 'Structured input panels with formatted CV preview.',
        previewType: 'dashboard',
        tags: ['HTML5/CSS3', 'JavaScript', 'Live Website', 'GitHub'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/04.jpeg',
    liveUrl: 'https://cv-resume-makers.netlify.app/',
    githubUrl: 'https://github.com/vignesh-vj01/CV-Resume-Maker',
    tags: ['Web App', 'JavaScript', 'GitHub', 'Live Website'],
    highlightStat: 'Live + GitHub',
    date: '2024',
  },
  {
    id: 'web-smart1-and-previous-portfolio',
    title: 'Smart1.cz IT Website & Previous Portfolio Showcase',
    workGroup: 'old-portfolio',
    webSubType: 'live-website',
    category: 'web-dev',
    categoryLabel: 'Web Design · Live Websites',
    role: 'Web Designer & UI Developer',
    client: 'Smart1.cz & Personal Web Archive',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Corporate IT management website (smart1.cz) alongside Vigneshraj’s previous Vercel portfolio site and Rurutek Pvt Ltd responsive web components.',
    detailedDescription:
      'Showcases live production websites including IT management company smart1.cz (featured on Behance), my-protofolia-vignesh.vercel.app, and GitHub portfolio repositories (portfolio_task_site & My-Portfolio).',
    problemStatement:
      'Enterprise IT clients and recruiters require crisp, cross-browser responsive web interfaces that load cleanly across devices.',
    solution:
      'Designed and built modular responsive layouts across HTML5, CSS3, JavaScript, React, and Angular.',
    keyOutcomes: [
      'Live corporate site: smart1.cz',
      'Previous Vercel portfolio: my-protofolia-vignesh.vercel.app',
      'GitHub portfolio code: portfolio_task_site & Rurutek UI builds',
    ],
    screens: [
      {
        title: 'Smart1.cz & Portfolio Architecture',
        subtitle: 'Production Web Design',
        description: 'Responsive corporate layouts and cross-browser UI components.',
        previewType: 'dashboard',
        tags: ['Web Design', 'React', 'Angular', 'Responsive UI'],
      },
    ],
    image: '',
    liveUrl: 'https://smart1.cz/',
    githubUrl: 'https://github.com/vignesh-vj01/portfolio_task_site',
    behanceUrl: 'https://www.behance.net/vigneshraj25',
    tags: ['Web Design', 'Live Website', 'GitHub', 'React', 'Angular'],
    highlightStat: 'Live IT Website',
    date: '2023 – 2026',
  },
  {
    id: 'github-vidnest-platform',
    title: 'VidNest — Full-Stack Media & Link Analytics (React 19)',
    workGroup: 'old-portfolio',
    webSubType: 'react-ai',
    category: 'web-dev',
    categoryLabel: 'GitHub · React 19 + Supabase',
    role: 'Full-Stack UI Engineer',
    client: 'GitHub Open Source (VidNest)',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Full-stack media platform for video extraction and real-time link analytics built with React 19, Tailwind CSS v4, and Supabase Realtime.',
    detailedDescription:
      'Modern web engineering repository on GitHub (vignesh-vj01/VidNest and VidNest_old) pairing crisp dark SaaS UI components with real-time Supabase synchronization.',
    problemStatement:
      'Creators needed fast media extraction workflows paired with instant analytics telemetry.',
    solution:
      'Engineered a modular React 19 + Tailwind CSS v4 frontend wired to Supabase Realtime analytics.',
    keyOutcomes: [
      'Public GitHub repos: VidNest & VidNest_old',
      'Built with React 19, Tailwind CSS v4 & Supabase Realtime',
      'Real-time media extraction & link tracking dashboard UI',
    ],
    screens: [
      {
        title: 'VidNest Analytics Interface',
        subtitle: 'github.com/vignesh-vj01/VidNest',
        description: 'React 19 + Tailwind CSS v4 media platform with Supabase Realtime.',
        previewType: 'dashboard',
        tags: ['React 19', 'Tailwind v4', 'Supabase', 'GitHub'],
      },
    ],
    image: '',
    githubUrl: 'https://github.com/vignesh-vj01/VidNest',
    liveUrl: 'https://my-protofolia-vignesh.vercel.app/',
    tags: ['GitHub', 'React 19', 'Tailwind CSS v4', 'Supabase', 'Web Dev'],
    featured: true,
    highlightStat: 'React 19 + Supabase',
    date: '2026',
  },
  {
    id: 'github-obvix-ai',
    title: 'Obvix — Browser-Native Computer Vision AI Toolkit',
    workGroup: 'old-portfolio',
    webSubType: 'react-ai',
    category: 'web-dev',
    categoryLabel: 'GitHub · React 19 + TensorFlow.js',
    role: 'AI Frontend Engineer',
    client: 'GitHub Open Source (Obvix)',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Browser-native visual intelligence toolkit built with React 19 and TensorFlow.js for real-time Face Mesh, Pose Detection, Hand Tracking, OCR, and Image Classification.',
    detailedDescription:
      'Open-source machine learning web app (vignesh-vj01/Obvix) running neural computer-vision pipelines client-side in JavaScript without server latency.',
    problemStatement:
      'Running real-time computer vision demos in standard web browsers typically requires heavy backend GPUs.',
    solution:
      'Integrated TensorFlow.js models directly into a clean React 19 interface supporting live Face Mesh, Pose, Hand Tracking, and OCR.',
    keyOutcomes: [
      'Public GitHub repo: github.com/vignesh-vj01/Obvix',
      'Real-time Face Mesh, Pose, Hand Tracking, OCR & Image Classification',
      'Zero-backend browser inference in React 19 & TensorFlow.js',
    ],
    screens: [
      {
        title: 'Obvix Vision Pipeline',
        subtitle: 'github.com/vignesh-vj01/Obvix',
        description: 'TensorFlow.js Face Mesh, Pose & OCR models in React 19.',
        previewType: 'dashboard',
        tags: ['TensorFlow.js', 'React 19', 'Machine Learning', 'GitHub'],
      },
    ],
    image: '',
    githubUrl: 'https://github.com/vignesh-vj01/Obvix',
    tags: ['GitHub', 'TensorFlow.js', 'React 19', 'Computer Vision', 'Web Dev'],
    highlightStat: 'Browser AI · TF.js',
    date: '2026',
  },
  {
    id: 'github-revolyx-and-ts-suite',
    title: 'Revolyx, TheIdea-Decorator & TypeScript Web Suite',
    workGroup: 'old-portfolio',
    webSubType: 'react-ai',
    category: 'web-dev',
    categoryLabel: 'GitHub · Dev Tools & TypeScript',
    role: 'Frontend & Product Developer',
    client: 'GitHub (vignesh-vj01 · 33 Repos)',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Developer tools & UI playground ecosystem (Revolyx) plus 2026 TypeScript projects: TheIdea-Decorator, Underlay, Sims House Builder, MG Arts, Jabal-Dreams, and Interia.',
    detailedDescription:
      'Collection of modern JavaScript and TypeScript repositories on github.com/vignesh-vj01 showcasing developer tools, interactive configurators, API explorers, and responsive web interfaces.',
    problemStatement:
      'Developers and interior/creative planners benefit from fast, browser-based playgrounds and configurators.',
    solution:
      'Built Revolyx and specialized TypeScript web apps (TheIdea-Decorator, sims-house-builder, underlay, mg-arts, Jabal-Dreams) with clean component architecture.',
    keyOutcomes: [
      'Public GitHub repos: Revolyx, TheIdea-Decorator, sims-house-builder, underlay, mg-arts',
      '33 total public repositories on github.com/vignesh-vj01',
      'Built across TypeScript, JavaScript, React & CSS3',
    ],
    screens: [
      {
        title: 'Revolyx & TypeScript Repositories',
        subtitle: 'github.com/vignesh-vj01',
        description: 'Dev utilities, UI playgrounds, and interactive TS web apps.',
        previewType: 'dashboard',
        tags: ['TypeScript', 'Revolyx', 'TheIdea-Decorator', 'GitHub'],
      },
    ],
    image: '',
    githubUrl: 'https://github.com/vignesh-vj01/Revolyx',
    tags: ['GitHub', 'TypeScript', 'Revolyx', 'Web Dev', '33 Repos'],
    highlightStat: 'TypeScript Suite',
    date: '2026',
  },
  {
    id: 'old-portfolio-spiderman-ninja-games',
    title: 'Spiderman 2D & Ninja Fighting — HTML5 Canvas Games',
    workGroup: 'old-portfolio',
    webSubType: 'games-ts',
    category: 'web-dev',
    categoryLabel: 'Web Games · Live + GitHub',
    role: 'JavaScript Game Developer',
    client: 'Open Source / Netlify Live',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Two playable 2D browser action games built with HTML5 Canvas and JavaScript: Spiderman 2D Game and Ninja Fighting Game — deployed live on Netlify with GitHub source.',
    detailedDescription:
      'Custom sprite animation, collision detection, keyboard combat controls, and 60fps requestAnimationFrame loops deployed to spiderman2dgame.netlify.app and ninjafightingame.netlify.app.',
    problemStatement:
      'Delivering responsive sprite combat and smooth frame pacing in vanilla HTML5 Canvas without heavy engines.',
    solution:
      'Wrote clean Canvas physics, multi-villain attack states, and keyboard input handlers with open-source code on GitHub.',
    keyOutcomes: [
      'Play Spiderman 2D Live: spiderman2dgame.netlify.app',
      'Play Ninja Fighting Live: ninjafightingame.netlify.app',
      'GitHub repos: spiderman-2D-game & ninja-fighting-game',
    ],
    screens: [
      {
        title: 'Spiderman 2D Game',
        subtitle: 'Live at spiderman2dgame.netlify.app',
        description: 'HTML5 Canvas combat against villains with responsive controls.',
        previewType: 'dashboard',
        tags: ['HTML5 Canvas', 'JavaScript', 'Netlify', 'GitHub'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/01.jpg',
    galleryImages: [
      'https://my-protofolia-vignesh.vercel.app/assets/images/projects/01.jpg',
      'https://my-protofolia-vignesh.vercel.app/assets/images/projects/02.jpg',
    ],
    liveUrl: 'https://spiderman2dgame.netlify.app/',
    githubUrl: 'https://github.com/vignesh-vj01/spiderman-2D-game',
    tags: ['HTML5 Canvas', 'JavaScript', 'Game Dev', 'Live Website', 'GitHub'],
    highlightStat: '2 Playable Games',
    date: '2022 – 2025',
  },
  {
    id: 'old-portfolio-match3-unity',
    title: 'Match 3 Unity Game — Puzzle Web Build',
    workGroup: 'old-portfolio',
    webSubType: 'games-ts',
    category: 'web-dev',
    categoryLabel: 'Unity & Web · Live + GitHub',
    role: 'Game & Web Developer',
    client: 'Portfolio Live Builds',
    mediaType: 'interactive',
    previewType: 'dashboard',
    description:
      'Unity Match-3 puzzle game web build deployed on Vercel (ems-bice-rho.vercel.app) alongside open-source Unity template code on GitHub.',
    detailedDescription:
      'Interactive Match-3 tile puzzle game linked from Vigneshraj’s Vercel portfolio and backed by the Match-3-Unity-Game-Template repository on GitHub.',
    problemStatement:
      'Demonstrating deterministic grid matching, score multipliers, and responsive WebGL puzzle play in browser builds.',
    solution:
      'Built modular puzzle board state management, cascading swaps, and level progression deployed directly to Vercel.',
    keyOutcomes: [
      'Live Match 3 Web Build: ems-bice-rho.vercel.app',
      'Open-source GitHub repository: Match-3-Unity-Game-Template',
    ],
    screens: [
      {
        title: 'Match 3 Unity Puzzle Game',
        subtitle: 'Live at ems-bice-rho.vercel.app',
        description: 'Colorful puzzle grid matching & level progression in Unity.',
        previewType: 'dashboard',
        tags: ['Unity', 'WebGL', 'Vercel', 'GitHub'],
      },
    ],
    image: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/05.jpeg',
    liveUrl: 'https://ems-bice-rho.vercel.app/',
    githubUrl: 'https://github.com/vignesh-vj01/Match-3-Unity-Game-Template',
    tags: ['Unity', 'Puzzle Game', 'Vercel', 'GitHub'],
    highlightStat: 'Unity + Vercel',
    date: '2023 – 2025',
  },

  // ============================
  // 4. GRAPHIC DESIGN (POSTERS, BANNERS, LABELS, BRANDING)
  // ============================
  {
    id: 'zakapps-product-posters',
    title: 'Pricechecker.ai — SaaS Campaign Posters',
    workGroup: 'graphic',
    graphicSubType: 'poster',
    category: 'social-media',
    categoryLabel: 'Graphic · Posters',
    role: 'Visual & Graphic Designer',
    client: 'ZakApps / Pricechecker.ai',
    mediaType: 'gallery',
    image: ASSETS.zakapps.poster1,
    galleryImages: ASSETS.zakapps.allAssets,
    previewType: 'image-gallery',
    description:
      'High-conversion dark and light SaaS marketing posters highlighting real-time competitor pricing graphs and 99.8% AI match telemetry.',
    detailedDescription:
      'Designed dark-mode and light-mode promotional posters for Pricechecker.ai product marketing across LinkedIn and digital ad placements.',
    problemStatement:
      'B2B SaaS buyers scroll past generic stock-photo graphics; the product value needed immediate visual proof.',
    solution:
      'Embedded crisp product UI mockups, bold display headlines, and data-point callouts directly into high-contrast poster compositions.',
    keyOutcomes: [
      'Dual dark & light theme campaign posters',
      'Clear hierarchy highlighting 99.8% AI match accuracy',
      'Print and social-ready 1:1 campaign formats',
    ],
    screens: [
      {
        title: 'Dark & Light SaaS Posters',
        subtitle: 'B2B Product Marketing Posters',
        description: 'High-contrast comparison graphics with embedded product UI.',
        previewType: 'image-gallery',
        tags: ['Poster Design', 'Photoshop', 'SaaS Marketing', 'Graphic Design'],
        mediaSrc: ASSETS.zakapps.poster1,
      },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Poster Design', 'Graphic Design', 'Photoshop', 'Social Media'],
    featured: true,
    highlightStat: 'SaaS Launch Posters',
    date: '2026',
  },
  {
    id: 'sfl-campaign-posters',
    title: 'SFL Worldwide — USA & India Campaign Posters & Carousels',
    workGroup: 'graphic',
    graphicSubType: 'poster',
    category: 'social-media',
    categoryLabel: 'Graphic · Posters',
    role: 'Brand & Social Media Designer',
    client: 'SFL Worldwide',
    mediaType: 'gallery',
    image: ASSETS.social.usa[0],
    galleryImages: [
      ...ASSETS.social.usa,
      ...ASSETS.social.ind,
      ...ASSETS.social.carousel,
    ],
    previewType: 'image-gallery',
    description:
      'Multi-region promotional poster suite and panoramic 3-slide LinkedIn/Instagram carousels tailored for USA and India shipping corridors.',
    detailedDescription:
      'Created cohesive regional posters and seamless multi-slide carousels for SFL Worldwide, combining bold logistics typography, cargo iconography, and clear CTAs.',
    problemStatement:
      'International shipping campaigns required localized visual appeal across both US and Indian audiences while preserving brand consistency.',
    solution:
      'Built modular poster templates and connecting 3-slide panoramic carousels in Photoshop and Illustrator.',
    keyOutcomes: [
      '12+ regional campaign posters across USA and India feeds',
      'Seamless 3-slide panoramic carousel boundary alignment',
      'Consistent brand typography and color governance',
    ],
    screens: [
      {
        title: 'Global Shipping Posters & Carousels',
        subtitle: 'USA & India Campaign Suite',
        description: 'Localized social posters and panoramic carousels.',
        previewType: 'image-gallery',
        tags: ['Poster Design', 'Carousels', 'Illustrator', 'Photoshop'],
        mediaSrc: ASSETS.social.usa[0],
      },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Poster Design', 'Carousels', 'Social Media', 'Graphic Design'],
    highlightStat: '12+ Campaign Posters',
    date: '2026',
  },
  {
    id: 'dental-social-campaigns',
    title: 'Healthcare & Dental Social Ad Posters & Stories',
    workGroup: 'graphic',
    graphicSubType: 'poster',
    category: 'social-media',
    categoryLabel: 'Graphic · Posters',
    role: 'Lead Visual Designer',
    client: 'Healthy Smiles of Georgia & Vacaville Dental Group',
    mediaType: 'gallery',
    image: ASSETS.feeds.dentalGeorgia1,
    galleryImages: [
      ASSETS.feeds.dentalGeorgia1,
      ASSETS.feeds.vacavilleDental1,
      ASSETS.feeds.dentalGeorgiaStory,
      ASSETS.feeds.vacavilleDentalStory,
      ASSETS.feeds.sflFeed1,
    ],
    previewType: 'image-gallery',
    description:
      'Performance-driven 1:1 feed posters and 9:16 vertical story creatives crafted for US dental and healthcare clinics.',
    detailedDescription:
      'Engineered a warm, trustworthy visual framework for healthcare clinics featuring clear consultation callouts, patient trust badges, and clean typographic hierarchy.',
    problemStatement:
      'Medical & dental posters often appear either overly clinical and cold, or cluttered and untrustworthy.',
    solution:
      'Designed empathetic, clean layouts combining photography, patient trust cues, and crisp CTA badges.',
    keyOutcomes: [
      'Multi-format delivery across 1:1 feed posters and 9:16 stories',
      'Consistent clinic branding for US healthcare partners',
      'Reusable multi-variant poster template system',
    ],
    screens: [
      {
        title: 'Healthy Smiles & Vacaville Posters',
        subtitle: 'Healthcare Social Creatives',
        description: 'Feed posters and vertical 9:16 stories.',
        previewType: 'image-gallery',
        tags: ['Poster Design', 'Photoshop', 'Healthcare', 'Social Media'],
        mediaSrc: ASSETS.feeds.dentalGeorgia1,
      },
    ],
    tags: ['Poster Design', 'Social Media', 'Graphic Design', 'Photoshop'],
    highlightStat: 'Feed & Story Posters',
    date: '2025 – 2026',
  },
  {
    id: 'sfl-iam-banner-booth',
    title: 'SFL IAM Conference Exhibition Banner & Booth Backdrop',
    workGroup: 'graphic',
    graphicSubType: 'banner',
    category: 'branding',
    categoryLabel: 'Graphic · Banners',
    role: 'Environmental & Print Banner Designer',
    client: 'SFL Worldwide',
    mediaType: 'image',
    image: ASSETS.banner.sflBannerMockup,
    galleryImages: [ASSETS.banner.sflBannerMockup, ASSETS.banner.emailSignWithLogo],
    previewType: 'image-gallery',
    description:
      'Large-scale trade show exhibition banner, booth backdrop graphics, and corporate digital email signature banners for IAM 2026.',
    detailedDescription:
      'Designed massive physical exhibition booth backdrops and pull-up banners with vector precision, print-ready CMYK EPS/PSD production files, and coordinated digital email signature banners.',
    problemStatement:
      'Exhibition banners require high legibility from 50 feet away while remaining razor-sharp up close.',
    solution:
      'Engineered high-resolution vector banner layouts with bold route graphics, strong contrast, and clean logo placement.',
    keyOutcomes: [
      'Print-ready vector EPS and layered PSD banner production specs',
      'High-visibility footprint at international logistics trade shows',
      'Coordinated corporate email signature banner kit',
    ],
    screens: [
      {
        title: 'Exhibition Booth Banner Mockup',
        subtitle: 'Large Format Trade Show Banner',
        description: 'Full-scale physical backdrop and digital signature banner.',
        previewType: 'image-gallery',
        tags: ['Banner Design', 'Large Format', 'Print Production', 'Illustrator'],
        mediaSrc: ASSETS.banner.sflBannerMockup,
      },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Banner Design', 'Trade Show', 'Large Format', 'Print', 'Graphic Design'],
    highlightStat: 'Large Format Banner',
    date: '2026',
  },
  {
    id: 'lowfare-travel-banners',
    title: 'Lowfare Travel — 1200×628 Digital Ad Banners',
    workGroup: 'graphic',
    graphicSubType: 'banner',
    category: 'social-media',
    categoryLabel: 'Graphic · Banners',
    role: 'Graphic & Ad Designer',
    client: 'Lowfare Travel',
    mediaType: 'gallery',
    image: ASSETS.feeds.lowfareTravelBanner,
    galleryImages: [ASSETS.feeds.lowfareTravelBanner, ASSETS.feeds.lowfareTravelFeed],
    previewType: 'image-gallery',
    description:
      'High-CTR 1200×628 web display banners and square travel campaign creatives designed for flight & holiday promotions.',
    detailedDescription:
      'Crafted promotional web and social display banners for Lowfare Travel balancing destination imagery, pricing callouts, and clear booking CTAs.',
    problemStatement:
      'Travel display banners compete for attention in high-density ad networks and social feeds.',
    solution:
      'Combined crisp destination photography, bold fare badges, and clean contrast overlays across 1200×628 and 1:1 banner formats.',
    keyOutcomes: [
      'Multi-size display banner kit (1200×628 web banner & 1:1 social)',
      'High-contrast fare callout typography',
      'Ready for Google Display & Meta Ads Manager',
    ],
    screens: [
      {
        title: '1200×628 Web Display Banner',
        subtitle: 'Travel Advertising Banner',
        description: 'Responsive ad banner layout with clear fare CTA.',
        previewType: 'image-gallery',
        tags: ['Banner Design', 'Display Ads', 'Photoshop', 'Travel'],
        mediaSrc: ASSETS.feeds.lowfareTravelBanner,
      },
    ],
    tags: ['Banner Design', 'Display Ads', 'Photoshop', 'Graphic Design'],
    highlightStat: '1200×628 Ad Banners',
    date: '2025',
  },
  {
    id: 'zel-print-label-emblem',
    title: 'Zel Brand — 8"×8" Print Label & Sticker Specifications',
    workGroup: 'graphic',
    graphicSubType: 'label',
    category: 'branding',
    categoryLabel: 'Graphic · Labels & Print',
    role: 'Print & Brand Designer',
    client: 'Zel Brand',
    mediaType: 'pdf',
    image: ASSETS.branding.vigneshLogo,
    pdfUrl: ASSETS.labels.zelBrownPdf,
    previewType: 'pdf-viewer',
    description:
      'Print-ready 8×8 inch square label and emblem deliverables produced in dual Brown and Green brand colorways.',
    detailedDescription:
      'Prepared exact-dimension 8 inch × 8 inch vector print label PDFs in Brown and Green variants for physical packaging, stickers, and brand merchandise.',
    problemStatement:
      'Physical product labels require exact bleed dimensions, crisp vector outlines, and consistent colorway variants for print presses.',
    solution:
      'Delivered press-ready 8"×8" PDF label masters in two signature colorways (Brown & Green).',
    keyOutcomes: [
      'Exact 8"×8" print-ready vector PDF label files',
      'Dual colorway production (Brown & Green)',
      'Zero raster pixelation at any print scale',
    ],
    screens: [
      {
        title: '8"×8" Print Label Specs',
        subtitle: 'Brown & Green Press-Ready PDFs',
        description: 'Exact-scale vector label artwork.',
        previewType: 'pdf-viewer',
        tags: ['Label Design', 'Print Production', 'Illustrator', 'PDF'],
      },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Label Design', 'Print Production', 'Illustrator', 'Branding'],
    highlightStat: '8"×8" Print Labels',
    date: '2025',
  },
  {
    id: 'cre-luxury-brochure',
    title: 'CRE — Print Folder Architecture & Editorial Brochures',
    workGroup: 'graphic',
    graphicSubType: 'label',
    category: 'cre-brochures',
    categoryLabel: 'Graphic · Print & Folder',
    role: 'Lead Graphic & Editorial Designer',
    client: 'CRE / SFL Worldwide',
    mediaType: 'gallery',
    videoUrl: ASSETS.videos.creVideo,
    image: ASSETS.cre.folderDesign,
    galleryImages: ASSETS.cre.allPhotos,
    previewType: 'image-gallery',
    description:
      'Custom die-cut pocket folder design, multi-page editorial print collateral, physical mockups, and video showcase.',
    detailedDescription:
      'Designed a full physical print folder and brochure collateral package including custom die-cut pocket layouts, high-resolution photography grids, and print-ready specifications.',
    problemStatement:
      'Physical take-home folders required clean fold alignment, crisp sponsor branding, and balanced photo spreads.',
    solution:
      'Crafted an organized die-cut folder layout with balanced typography, brand marks, and full physical mockup verification.',
    keyOutcomes: [
      'Multi-format print package (Die-cut folder + 4 physical photo views)',
      'Print-ready layout with pocket flap orientation',
      'Accompanied by HD physical product video walkthrough',
    ],
    screens: [
      {
        title: 'Die-Cut Folder Architecture',
        subtitle: 'Print & Editorial Collateral',
        description: 'Clean brand geometry with custom pocket fold engineering.',
        previewType: 'image-gallery',
        tags: ['Photoshop', 'Illustrator', 'Print Design', 'Folder'],
        mediaSrc: ASSETS.cre.folderDesign,
      },
    ],
    tags: ['Brochure Design', 'Print Architecture', 'Label & Folder', 'Illustrator'],
    featured: true,
    highlightStat: 'Print & Folder Suite',
    date: '2025 – 2026',
  },
  {
    id: 'vizmaya-collections-branding',
    title: 'Vīzmaya Collections — Luxury Brand DNA & Packaging',
    workGroup: 'graphic',
    graphicSubType: 'branding',
    category: 'branding',
    categoryLabel: 'Graphic · Brand & Packaging',
    role: 'Lead Brand Designer',
    client: 'Vīzmaya Collections',
    mediaType: 'gallery',
    image: ASSETS.vizmaya.moodboard,
    galleryImages: ASSETS.vizmaya.allAssets,
    previewType: 'image-gallery',
    description:
      'Complete luxury jewelry & heritage brand DNA system featuring bespoke Palakka-inspired monogram, gold emblems, rigid packaging boxes, and carry bags.',
    detailedDescription:
      'Developed the full luxury identity for Vīzmaya Collections ("Heritage Meets Tomorrow"). Designed the VM Palakka leaf filigree monogram, gold foil storefront signage, velvet jewelry boxes, shopping bags, invoices, and loyalty cards.',
    problemStatement:
      'The jewelry house needed an unmistakable luxury identity bridging traditional Kerala Palakka heritage with modern retail sophistication.',
    solution:
      'Crafted a royal maroon and brushed-gold visual language anchored by a custom botanical-filigree emblem and bespoke serif typography.',
    keyOutcomes: [
      'Full Brand DNA Moodboard spanning storefront, boxes, bags & stationery',
      'Scalable SVG, EPS, PDF, and gold-foil PNG emblem suite',
      'Cohesive luxury packaging & print collateral system',
    ],
    screens: [
      {
        title: 'Luxury Brand DNA & Palakka Monogram',
        subtitle: 'Identity, Packaging & Retail Collateral',
        description: 'Storefront fascia, velvet box packaging, carry bag, and gold crest.',
        previewType: 'image-gallery',
        tags: ['Brand Identity', 'Illustrator', 'Luxury Packaging', 'Logo'],
        mediaSrc: ASSETS.vizmaya.moodboard,
      },
    ],
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['Brand Identity', 'Luxury Branding', 'Logo Design', 'Packaging', 'Graphic Design'],
    featured: true,
    highlightStat: 'Luxury Brand DNA',
    date: '2026',
  },
  {
    id: 'client-brand-identity-suite',
    title: 'Corporate Brand Identity & Vector Logo Systems',
    workGroup: 'graphic',
    graphicSubType: 'branding',
    category: 'branding',
    categoryLabel: 'Graphic · Logos',
    role: 'Brand Identity Designer',
    mediaType: 'gallery',
    image: ASSETS.logos[0].src,
    galleryImages: ASSETS.logos.map((l) => l.src),
    previewType: 'image-gallery',
    description:
      'Suite of vector logos and brand visual identities designed for luxury jewelry, international logistics, dental healthcare, real estate, and wellness.',
    detailedDescription:
      'Each logo was developed through moodboarding, geometric grid alignment, and custom typography pairing. Includes vector SVG assets, dark/light variations, and print-ready marks.',
    problemStatement:
      'Growing companies required distinctive, memorable marks that scale cleanly from a 16px favicon to exhibition billboards.',
    solution:
      'Designed balanced vector marks with high-legibility typography and flexible monochrome and full-color variants.',
    keyOutcomes: [
      '7+ official logos deployed across web, print, and physical signage',
      'Vector deliverables in SVG, PNG, PDF, and EPS formats',
      'Includes SFL Worldwide, Robinson Homes, Divine Flower, Lakeshore Dental & more',
    ],
    screens: [
      {
        title: 'Corporate Logo Showcase',
        subtitle: 'Scalable Vector Marks',
        description: 'Balanced visual marks engineered for cross-medium application.',
        previewType: 'image-gallery',
        tags: ['Logo Design', 'Vector Art', 'Brand Guidelines', 'Illustrator'],
        mediaSrc: ASSETS.logos[0].src,
      },
    ],
    tags: ['Logo Design', 'Branding', 'Vector Art', 'Illustrator', 'Graphic Design'],
    featured: true,
    highlightStat: '7+ Official Logos',
    date: '2024 – 2026',
  },
  {
    id: 'sfl-iam-conference-presentation',
    title: 'SFL Worldwide — IAM Conference 2026 Keynote Deck',
    workGroup: 'graphic',
    graphicSubType: 'label',
    category: 'presentations',
    categoryLabel: 'Graphic · Presentation',
    role: 'Executive Presentation Designer',
    client: 'SFL Worldwide',
    mediaType: 'pdf',
    image: ASSETS.banner.sflBannerMockup,
    pdfUrl: ASSETS.presentations.sflIamConference,
    previewType: 'pdf-viewer',
    description:
      'Master keynote presentation deck designed for the International Association of Movers (IAM) Conference, delivering strategic logistics data and partnership visions.',
    detailedDescription:
      'Engineered a comprehensive executive presentation deck featuring custom infographics, global shipping route diagrams, milestones, and crisp typography.',
    problemStatement:
      'Presenting high-stakes corporate logistics capabilities at an international conference requires polished executive slide aesthetics.',
    solution:
      'Created an executive keynote deck with bespoke vector iconography, clean charts, and structured visual storytelling.',
    keyOutcomes: [
      'Presented at the IAM Global Conference 2026',
      'Bespoke visual infographics for international freight lanes',
      'Downloadable high-resolution executive PDF presentation',
    ],
    screens: [
      {
        title: 'Executive Keynote Deck',
        subtitle: 'IAM Conference 2026 Global Stage',
        description: 'High-impact slide architecture with corporate data visualization.',
        previewType: 'pdf-viewer',
        tags: ['Keynote', 'PowerPoint', 'Corporate Deck', 'Infographics'],
        mediaSrc: ASSETS.banner.sflBannerMockup,
      },
    ],
    tags: ['Presentations', 'Keynote', 'PowerPoint', 'Graphic Design'],
    featured: true,
    highlightStat: 'IAM Global Keynote',
    date: '2026',
  },
  {
    id: 'robinson-homes-deck',
    title: 'Robinson Homes — Luxury Real Estate Pitch Deck',
    workGroup: 'graphic',
    graphicSubType: 'label',
    category: 'presentations',
    categoryLabel: 'Graphic · Pitch Deck',
    role: 'Pitch Deck & Real Estate Designer',
    client: 'Robinson Homes',
    mediaType: 'pdf',
    image: ASSETS.branding.robinsonWhite,
    pdfUrl: ASSETS.presentations.robinsonHomes,
    previewType: 'pdf-viewer',
    description:
      'Luxury architectural investment pitch deck balancing refined typography, architectural renders, and residential portfolio showcases.',
    detailedDescription:
      'Developed an editorial pitch deck for residential developments featuring generous breathing room, refined type pairings, ROI summaries, and floorplan spreads.',
    problemStatement:
      'Standard real estate decks felt cluttered and failed to convey architectural prestige.',
    solution:
      'Curated an architectural monograph aesthetic with full-bleed imagery, clean type hierarchies, and clear investment breakdowns.',
    keyOutcomes: [
      'Multi-page luxury property portfolio pitch deck',
      'Editorial typography and architectural layout system',
      'Downloadable investor-ready PDF deck',
    ],
    screens: [
      {
        title: 'Luxury Property Pitch Deck',
        subtitle: 'Monograph Style Investor Presentation',
        description: 'Architectural spreads and property investment breakdowns.',
        previewType: 'pdf-viewer',
        tags: ['Real Estate', 'Pitch Deck', 'Editorial', 'PowerPoint'],
        mediaSrc: ASSETS.branding.robinsonWhite,
      },
    ],
    tags: ['Pitch Deck', 'Real Estate', 'Editorial', 'Graphic Design'],
    highlightStat: 'Luxury Investor Deck',
    date: '2025',
  },

  // ============================
  // 5. VIDEO (MOTION VIDEO & 3D) — BY CATEGORY & CLIP NAME
  // ============================
  {
    id: 'coffee-animation-3d',
    title: 'Coffee_animation.mp4 — 3D Cinematic Coffee Simulation',
    workGroup: 'video',
    videoSubType: '3d-simulation',
    category: 'video-motion',
    categoryLabel: 'Video · 3D & Miniature',
    role: '3D Motion Designer & 3D Artist',
    client: '3D Liquid & Product Motion',
    mediaType: 'video',
    videoUrl: ASSETS.videos.coffeeAnimation,
    previewType: 'video-player',
    description:
      'Clip: Coffee_animation.mp4 — Dynamic 3D coffee animation featuring photorealistic fluid simulation, volumetric lighting, and orbiting camera curves.',
    detailedDescription:
      'Rendered with precision 3D modeling, studio HDRI lighting, and fluid physics simulation. Engineered for commercial beverage advertising with high-retention visual hooks and 60fps motion playback.',
    problemStatement:
      'Commercial beverage advertising demands photorealistic fluid dynamics, crisp specular highlights, and seamless camera choreography.',
    solution:
      'Built a custom 3D scene with fluid particle emitters, steam refraction, and smooth spline camera paths synchronized to commercial pacing.',
    keyOutcomes: [
      'Video Clip: Coffee_animation.mp4 (3D Fluid Simulation)',
      '60fps photorealistic fluid and particle simulation',
      'Dynamic 360-degree commercial camera choreography',
    ],
    screens: [
      {
        title: 'Coffee_animation.mp4',
        subtitle: '3D Fluid Physics & Particle Engine',
        description: 'Realistic coffee pour and foam dispersion with shallow depth-of-field.',
        previewType: 'video-player',
        tags: ['Blender 3D', 'After Effects', '3D Motion', 'Fluid Dynamics'],
        mediaSrc: ASSETS.videos.coffeeAnimation,
      },
    ],
    image: ASSETS.posters.coffee,
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['3D Animation', 'Coffee_animation.mp4', 'Blender', 'After Effects'],
    featured: true,
    highlightStat: '3D Fluid Motion',
    date: '2026',
  },
  {
    id: 'miniature-3d-diorama',
    title: 'Telugu 49.mp4 — 3D Miniature World Diorama Commercial',
    workGroup: 'video',
    videoSubType: '3d-simulation',
    category: 'video-motion',
    categoryLabel: 'Video · 3D & Miniature',
    role: '3D Motion & Commercial Designer',
    client: 'Miniature 3D Campaign',
    mediaType: 'video',
    videoUrl: ASSETS.videos.miniatureTelugu49,
    previewType: 'video-player',
    description:
      'Clip: Telugu 49.mp4 — Stylized 3D miniature diorama commercial featuring tilt-shift depth, sculptural lighting, and lively 3D camera motion.',
    detailedDescription:
      'Crafted a vibrant miniature-world 3D commercial blending handcrafted scale proportions, tactile surface shaders, and smooth orbital camera moves tailored for high-retention digital advertising.',
    problemStatement:
      'Standing out in crowded social video feeds requires memorable visual worlds beyond standard talking-head or stock footage.',
    solution:
      'Built a stylized 3D miniature aesthetic with exaggerated scale, warm studio rim lighting, and crisp kinetic pacing.',
    keyOutcomes: [
      'Video Clip: Telugu 49.mp4 (Miniature 3D Diorama)',
      'Custom 3D lighting, depth-of-field & surface shading',
      'Delivered ready for multi-platform commercial feeds',
    ],
    screens: [
      {
        title: 'Telugu 49.mp4',
        subtitle: '3D Miniature Diorama Scene',
        description: 'Tilt-shift miniature staging with dynamic 3D motion.',
        previewType: 'video-player',
        tags: ['3D Design', 'Blender 3D', 'Diorama', 'Motion Video'],
        mediaSrc: ASSETS.videos.miniatureTelugu49,
      },
    ],
    image: ASSETS.posters.miniature,
    driveUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
    tags: ['3D Design', 'Telugu 49.mp4', 'Miniature Diorama', 'Blender'],
    featured: true,
    highlightStat: '3D Diorama Motion',
    date: '2026',
  },
  {
    id: 'ai-3d-commercials',
    title: 'Telugu Festival Ads & Tamil Replication 2 — AI 3D Characters',
    workGroup: 'video',
    videoSubType: 'ai-3d',
    category: 'video-motion',
    categoryLabel: 'Video · AI 3D Characters',
    role: 'GenAI Creative Technologist',
    client: '3D With Character Consistency',
    mediaType: 'video',
    videoUrl: ASSETS.videos.ai3DFestival,
    previewType: 'video-player',
    description:
      'Clips: 10 telugu festival ads rework 2-.mp4 & Tamil Replication 2.mp4 — Generative AI 3D commercials maintaining exact character & facial identity across shots.',
    detailedDescription:
      'Developed an end-to-end GenAI workflow utilizing custom LoRAs, ControlNet depth conditioning, and multi-prompt seed locking across bilingual festival and brand replication cuts.',
    problemStatement:
      'Traditional AI video generation produces random morphing, character drift, and lack of visual continuity across shots.',
    solution:
      'Implemented seed-anchored 3D mesh references and frame-to-frame stabilization across both 10 telugu festival ads rework 2 and Tamil Replication 2.',
    keyOutcomes: [
      'Clip 1: 10 telugu festival ads rework 2-.mp4',
      'Clip 2: Tamil Replication 2.mp4',
      'Consistent 3D character identity across bilingual scenes',
    ],
    screens: [
      {
        title: '10 telugu festival ads rework 2-.mp4',
        subtitle: 'AI 3D Character Consistency — Telugu',
        description: 'Seed-locked identity preservation across festival ad scenes.',
        previewType: 'video-player',
        tags: ['GenAI Video', '3D Characters', 'Telugu Ad'],
        mediaSrc: ASSETS.videos.ai3DFestival,
      },
      {
        title: 'Tamil Replication 2.mp4',
        subtitle: 'AI 3D Character Consistency — Tamil',
        description: 'Consistent character commercial adaptation in Tamil.',
        previewType: 'video-player',
        tags: ['GenAI Video', 'Tamil Replication 2', '3D Motion'],
        mediaSrc: ASSETS.videos.aiTamilReplication,
      },
    ],
    image: ASSETS.posters.ai3d,
    tags: ['AI Video', 'Character Consistency', '10 telugu festival ads', 'Tamil Replication 2'],
    highlightStat: '2 AI 3D Cuts',
    date: '2026',
  },
  {
    id: 'upgraded-saas-promotions',
    title: 'Upgraded Promotions & CRE Showcase — SaaS & Brand Explainers',
    workGroup: 'video',
    videoSubType: 'saas-corporate',
    category: 'video-motion',
    categoryLabel: 'Video · SaaS & Brand',
    role: 'Motion Graphic Designer & Video Editor',
    client: 'Upgraded Promotions & CRE',
    mediaType: 'video',
    videoUrl: ASSETS.videos.saasPromo,
    previewType: 'video-player',
    description:
      'Clips: Upgraded Promotions.mp4 (Enterprise SaaS Explainer) & CRE Video 1.mp4 (Print & Brand Collateral Walkthrough) featuring kinetic typography and UI motion.',
    detailedDescription:
      'Produced an end-to-end promotional video suite combining the Upgraded Promotions SaaS kinetic UI explainer and the CRE brand folder physical showcase video.',
    problemStatement:
      'Explaining multi-step SaaS tools and luxury print collateral in static text caused lower audience engagement.',
    solution:
      'Distilled each narrative into kinetic motion videos with animated UI callouts, smooth transitions, and conversion CTAs.',
    keyOutcomes: [
      'Clip 1: Upgraded Promotions.mp4 (Enterprise SaaS Explainer)',
      'Clip 2: Video 1.mp4 (CRE Print & Collateral Walkthrough)',
      'Animated feature walkthrough pairing kinetic typography with clear SaaS UI callouts',
    ],
    screens: [
      {
        title: 'Upgraded Promotions.mp4',
        subtitle: 'Enterprise SaaS Explainer Motion Video',
        description: 'Kinetic UI walkthrough, timeline transitions, and visual feature highlights.',
        previewType: 'video-player',
        tags: ['SaaS Explainer', 'After Effects', 'Upgraded Promotions'],
        mediaSrc: ASSETS.videos.saasPromo,
      },
      {
        title: 'Video 1.mp4 (CRE Showcase)',
        subtitle: 'Brand & Print Collateral Motion Walkthrough',
        description: 'Physical collateral and brand presentation video.',
        previewType: 'video-player',
        tags: ['CRE', 'Brand Video', 'Motion Showcase'],
        mediaSrc: ASSETS.videos.creVideo,
      },
    ],
    image: ASSETS.posters.saas,
    tags: ['SaaS Explainer', 'Upgraded Promotions.mp4', 'Video 1.mp4', 'After Effects'],
    featured: true,
    highlightStat: '2 SaaS & Brand Cuts',
    date: '2025',
  },
  {
    id: 'sfl-how-to-ship-reel',
    title: 'How to Ship with SFL Worldwide — Reel & Landscape Explainer',
    workGroup: 'video',
    videoSubType: 'reels',
    category: 'video-motion',
    categoryLabel: 'Video · Social Reels',
    role: 'Creative Director & Video Editor',
    client: 'SFL Worldwide',
    mediaType: 'video',
    videoUrl: ASSETS.videos.sflReel,
    image: ASSETS.videos.sflReelThumb,
    previewType: 'video-player',
    description:
      'Clips: How to Ship with SFL Worldwide - Reel.mp4 & How to Ship with SFL Worldwide.mp4 — High-retention logistics reel + full widescreen explainer.',
    detailedDescription:
      'Scripted, designed, and animated both the vertical Instagram/TikTok reel cut and the full landscape explainer guiding customers through international shipping and packaging.',
    problemStatement:
      'Cross-border shipping procedures are complex and intimidate first-time senders.',
    solution:
      'Produced a step-by-step visual reel and widescreen cut combining live footage with animated iconography and kinetic captions.',
    keyOutcomes: [
      'Clip 1: How to Ship with SFL Worldwide - Reel.mp4',
      'Clip 2: How to Ship with SFL Worldwide.mp4 (Landscape Version)',
      'Step-by-step international shipping guide with kinetic captions and brand overlays',
    ],
    screens: [
      {
        title: 'How to Ship with SFL Worldwide - Reel.mp4',
        subtitle: 'Vertical Social Reel',
        description: 'Punchy captions, brand overlays, and 3-step shipping flow.',
        previewType: 'video-player',
        tags: ['Reels', 'After Effects', 'SFL Worldwide'],
        mediaSrc: ASSETS.videos.sflReel,
      },
      {
        title: 'How to Ship with SFL Worldwide.mp4',
        subtitle: 'Main Widescreen Explainer',
        description: 'Full-length global relocation and shipping guide video.',
        previewType: 'video-player',
        tags: ['Explainer Video', 'Premiere Pro', 'Logistics'],
        mediaSrc: ASSETS.videos.sflMain,
      },
    ],
    tags: ['Social Reels', 'SFL Worldwide', 'How to Ship Reel', 'After Effects'],
    featured: true,
    highlightStat: 'Reel + Main Cut',
    date: '2026',
  },
  {
    id: 'connecto-dating-app-ads',
    title: 'Connecto 40, 10_connecto, 17 & 19 — Realistic Dating App Ads',
    workGroup: 'video',
    videoSubType: 'ads',
    category: 'video-motion',
    categoryLabel: 'Video · App & Ad Spots',
    role: 'Performance Video Ad Designer',
    client: 'Connecto Mobile App',
    mediaType: 'video',
    videoUrl: ASSETS.videos.datingAppConnecto,
    previewType: 'video-player',
    description:
      'Clips: Connecto 40.mp4, 10_connecto.mp4, 17.mp4 & 19 connecto.mp4 — Multi-variant mobile app motion ads with UI overlays and storytelling hooks.',
    detailedDescription:
      'Designed a modular mobile app ad system featuring 4 distinct production cuts exploring visual hooks, kinetic typography, and in-app matching UI animations.',
    problemStatement:
      'Generic app ads suffer from banner blindness and fail to communicate real in-app interactions clearly.',
    solution:
      'Crafted UGC-paced motion video variations with UI mockups across Connecto 40, 10_connecto, 17, and 19 connecto.',
    keyOutcomes: [
      '4 Playable Cuts: Connecto 40.mp4, 10_connecto.mp4, 17.mp4, 19 connecto.mp4',
      'Built vertical 9:16 cuts tailored for mobile social feeds',
      'Combined UI overlays, typographic hooks, and live-action storytelling',
    ],
    screens: [
      {
        title: 'Connecto 40.mp4',
        subtitle: 'Primary App Ad Cut',
        description: 'Dynamic UI overlays and emotional hook pacing.',
        previewType: 'video-player',
        tags: ['Connecto 40', 'Mobile Ads', 'After Effects'],
        mediaSrc: ASSETS.videos.datingAppConnecto,
      },
      {
        title: '10_connecto.mp4',
        subtitle: 'Connecto Variant 10',
        description: 'Paced hook cut and profile card motion.',
        previewType: 'video-player',
        tags: ['10_connecto', 'App Promo', 'Motion Video'],
        mediaSrc: ASSETS.videos.datingApp10,
      },
      {
        title: '17.mp4',
        subtitle: 'Connecto Variant 17',
        description: 'Lifestyle storytelling cut for vertical social feeds.',
        previewType: 'video-player',
        tags: ['17.mp4', 'Social Ad', 'UI Motion'],
        mediaSrc: ASSETS.videos.datingApp17,
      },
      {
        title: '19 connecto.mp4',
        subtitle: 'Connecto Variant 19',
        description: 'Call-to-action swipe interaction ad cut.',
        previewType: 'video-player',
        tags: ['19 connecto', 'App Ads', 'Motion Video'],
        mediaSrc: ASSETS.videos.datingApp19,
      },
    ],
    image: ASSETS.posters.connecto,
    tags: ['Connecto 40', '10_connecto', '17.mp4', '19 connecto', 'Motion Ads'],
    highlightStat: '4 Connecto Cuts',
    date: '2025',
  },
  {
    id: 'realistic-commercial-arivu-talk',
    title: 'Arivu_3_Avi.mp4 & TAlk.mp4 — Realistic Commercial Ad Spots',
    workGroup: 'video',
    videoSubType: 'ads',
    category: 'video-motion',
    categoryLabel: 'Video · App & Ad Spots',
    role: 'Commercial Video Editor & Motion Designer',
    client: 'Realistic Ad Campaigns',
    mediaType: 'video',
    videoUrl: ASSETS.videos.realisticAdArivu,
    previewType: 'video-player',
    description:
      'Clips: Arivu_3_Avi.mp4 & TAlk.mp4 — Photorealistic dialogue-driven commercial ads combining crisp sound sync, color grading, and motion lower-thirds.',
    detailedDescription:
      'Produced realistic product & brand ad spots (Arivu_3_Avi and TAlk) with tight editorial cuts, clean motion lower-thirds, and social-first pacing.',
    problemStatement:
      'Performance campaigns require believable talent-led storytelling enhanced with sharp brand graphics.',
    solution:
      'Edited Arivu_3_Avi.mp4 and TAlk.mp4 with synchronized kinetic callouts, crisp audio mastering, and clean color grading.',
    keyOutcomes: [
      'Clip 1: Arivu_3_Avi.mp4 (Realistic Ad Spot)',
      'Clip 2: TAlk.mp4 (Dialogue Commercial Cut)',
      'Editorial pacing paired with clean lower-third motion graphics',
    ],
    screens: [
      {
        title: 'Arivu_3_Avi.mp4',
        subtitle: 'Realistic Ad Spot 1',
        description: 'Talent-led realistic ad with kinetic captions and brand callouts.',
        previewType: 'video-player',
        tags: ['Arivu_3_Avi', 'Realistic Ad', 'Video Editing'],
        mediaSrc: ASSETS.videos.realisticAdArivu,
      },
      {
        title: 'TAlk.mp4',
        subtitle: 'Realistic Ad Spot 2',
        description: 'Conversational commercial cut with dynamic overlays.',
        previewType: 'video-player',
        tags: ['TAlk.mp4', 'Commercial Video', 'After Effects'],
        mediaSrc: ASSETS.videos.realisticAdTalk,
      },
    ],
    image: ASSETS.posters.arivu,
    tags: ['Arivu_3_Avi.mp4', 'TAlk.mp4', 'Realistic Ads', 'Video Editing'],
    highlightStat: '2 Ad Spot Cuts',
    date: '2025',
  },
  {
    id: '2d-illustration-sketch-stock-videos',
    title: 'Tamil 2, Tamil Replication 18 & TELUGU 12 FACEBOOK — 2D, Sketch & Stock',
    workGroup: 'video',
    videoSubType: '2d-sketch-stock',
    category: 'video-motion',
    categoryLabel: 'Video · 2D, Sketch & Stock',
    role: '2D Motion & Ad Video Designer',
    client: 'Regional Campaign Videos',
    mediaType: 'video',
    videoUrl: ASSETS.videos.illustrationTamil,
    previewType: 'video-player',
    description:
      'Clips: Tamil 2 .mp4 (2D Illustration), Tamil Replication 18.mp4 (Sketch Animation) & TELUGU 12 FACEBOOK .mp4 (Stock Footage Motion Ad).',
    detailedDescription:
      'Demonstrates versatile multi-style motion video production across three distinct visual treatments: custom 2D vector illustration animation (Tamil 2), hand-drawn sketch storytelling (Tamil Replication 18), and curated stock-footage social ads (TELUGU 12 FACEBOOK).',
    problemStatement:
      'Different regional audiences respond best to varied creative formats — from illustrated explainers to sketchy whiteboards and live-action stock cuts.',
    solution:
      'Built three dedicated motion video pipelines tailored for Tamil and Telugu digital marketing campaigns.',
    keyOutcomes: [
      '2D Illustration Video: Tamil 2 .mp4',
      'Sketch Style Video: Tamil Replication 18.mp4',
      'Stock Images Motion Ad: TELUGU 12 FACEBOOK .mp4',
    ],
    screens: [
      {
        title: 'Tamil 2 .mp4 (2D Illustration)',
        subtitle: '2D Illustrated Motion Video',
        description: 'Custom vector characters and scene transitions in After Effects.',
        previewType: 'video-player',
        tags: ['2D Illustration', 'Tamil 2 .mp4', 'After Effects'],
        mediaSrc: ASSETS.videos.illustrationTamil,
      },
      {
        title: 'Tamil Replication 18.mp4 (Sketch)',
        subtitle: 'Hand-Drawn Sketch Motion Video',
        description: 'Sketch-line visual storytelling and kinetic typography.',
        previewType: 'video-player',
        tags: ['Sketch Motion', 'Tamil Replication 18', 'Storytelling'],
        mediaSrc: ASSETS.videos.sketchTamilReplication,
      },
      {
        title: 'TELUGU 12 FACEBOOK .mp4 (Stock)',
        subtitle: 'Stock Footage Facebook Ad Cut',
        description: 'High-retention Facebook video ad mixing stock scenes & bold text.',
        previewType: 'video-player',
        tags: ['Stock Video', 'TELUGU 12 FACEBOOK', 'Facebook Ads'],
        mediaSrc: ASSETS.videos.stockImagesTelugu,
      },
    ],
    image: ASSETS.posters.illustration,
    tags: ['2D Illustration', 'Sketch Motion', 'Stock Video', 'Tamil 2', 'Tamil Replication 18', 'TELUGU 12 FACEBOOK'],
    highlightStat: '3 Style Cuts',
    date: '2025 – 2026',
  },
];

export const TOTAL_PROJECTS_COUNT = PROJECTS_DATA.length;

export interface Certificate {
  title: string;
  topics: string;
}

export const CERTIFICATES_DATA: Certificate[] = [
  {
    title: 'UI/UX Design',
    topics: 'User Research, Wireframing, Prototyping & Figma',
  },
  {
    title: 'Website Development',
    topics: 'HTML, CSS, JavaScript, React and MongoDB & Web Development',
  },
  {
    title: 'Microsoft Office',
    topics: 'MS Word, Excel & PowerPoint',
  },
  {
    title: 'Tally',
    topics: 'Accounting & Tally Software',
  },
];

export const SKILL_CATEGORIES = {
  uiUxDesign: [
    'User Interface Design',
    'User Experience Design',
    'Wireframing',
    'Prototyping',
    'Design Systems',
    'Responsive Design',
    'Figma',
  ],
  graphicVisualDesign: [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Branding',
    'Poster Design',
    'Packaging Design',
    'Marketing Creatives',
    'Print Design',
  ],
  motionVideo: [
    'Adobe Premiere Pro',
    'Video Editing',
    'Motion Graphics',
    '3D Motion',
    'AI Video Creation',
    'Blender 3D',
  ],
  webDevelopment: [
    'HTML',
    'CSS',
    'JavaScript',
    'Angular',
    'React',
    'PHP',
    'Responsive Web Development',
  ],
  softSkills: ['Design Thinking', 'Problem Solving', 'Attention to Detail'],
  languages: [
    { name: 'English', proficiency: 'Professional' },
    { name: 'Tamil', proficiency: 'Native' },
  ],
};

export const VIGNESH_SKILLS = [
  { name: 'Figma & UI/UX Prototyping', category: 'UI/UX', detail: 'Wireframes, Flows & Systems' },
  { name: 'User Research & Responsive UI', category: 'UI/UX', detail: 'Mobile & Desktop Interfaces' },
  { name: 'Adobe Photoshop & Illustrator', category: 'Graphic', detail: 'Branding, Posters & Packaging' },
  { name: 'Print & Exhibition Collaterals', category: 'Graphic', detail: 'Banners, Brochures & Labels' },
  { name: 'Adobe Premiere Pro & Motion Graphics', category: 'Motion', detail: 'Explainers & Social Reels' },
  { name: 'Blender 3D & AI Video Creation', category: 'Motion', detail: '3D Motion & Character Ads' },
  { name: 'HTML, CSS & JavaScript', category: 'Web', detail: 'Responsive Frontend Systems' },
  { name: 'Angular, React & PHP', category: 'Web', detail: 'Web Apps & UI Components' },
];

export const RESUME_INFO = {
  name: 'Vigneshraj S',
  title: 'UI/UX & Creative Designer',
  specializations: 'Graphic Design | 3D Motion | Web Development | Visual Design',
  subtitle: 'Graphic Design | 3D Motion | Web Development | Visual Design',
  location: 'Avadi, Tamil Nadu, India',
  email: 'vigneshrajs3011@gmail.com',
  phone: '+91 7708659288',
  siteUrl: 'https://vignesh-3d-portfolio.vercel.app',
  resumeUrl: '/Vigneshraj-Resume.pdf',
  driveVaultUrl: 'https://drive.google.com/drive/folders/183HczYbw7Q6Zb4Ch07lrB4U-PlsxUfOx',
  behanceUrl: 'https://www.behance.net/vigneshraj25',
  githubUrl: 'https://github.com/vignesh-vj01',
  linkedinUrl: 'https://www.linkedin.com/in/vigneshraj-s-b98879219',
  oldPortfolioUrl: 'https://my-protofolia-vignesh.vercel.app/',
  figmaCreativeWorksUrl:
    'https://www.figma.com/design/gdoxSiyga9qajiTBPJKmnh/Creative-Designs-works?node-id=0-1&p=f',
  figmaPricecheckerUrl:
    'https://www.figma.com/design/udN7K07XBZKI2Rw4gOu0CI/Pricechecker.ai-%E2%80%93-Product-Pricing-Intelligence-Assessment',
  figmaPizzaUrl:
    'https://www.figma.com/design/YZqpqzUd8n9jtdE0U8AZ3F/Simple-Pizza-Landing-Page-for-Macbook-Pro-17%22?node-id=0-1&p=f',
  figmaSmeraUrl:
    'https://www.figma.com/design/rcGipru3cPGhJDIaTHhqVw/Smera?m=auto&t=3IQQvKgIEJxpmsSa-6',
  figmaFeatherUrl:
    'https://www.figma.com/proto/R4LX3PhoX0fNAoconkpX7m/Feather?node-id=255-6&t=Yz5f8cnkR5jTrXiY-1',
  profileSummary:
    'Multidisciplinary designer with professional experience in UI/UX design, graphic design, digital branding, visual communication, web development and motion content creation.',
};

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  statusBadge?: string;
  highlights: string[];
  skills: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    period: 'Present',
    role: 'Creative & Visual Designer',
    company: 'CPF Aqua',
    statusBadge: 'Current Position',
    highlights: [
      'Designing exhibition and event visual materials, banners, and promotional graphics for trade expos and company events.',
      'Producing brand packaging artwork, print-ready calendar layouts, and promotional collateral.',
      'Creating expo running motion videos and presentation graphics for sales meetings.',
    ],
    skills: ['Graphic Design', 'Packaging Design', 'Print Production', 'Expo Visuals', 'Motion Video'],
  },
  {
    period: 'Jan 2025 – Sep 2026',
    role: 'UI/UX and Graphic Designer',
    company: 'Moren EdTech and Business Solutions Pvt Ltd',
    statusBadge: 'Full-Time Role',
    highlights: [
      'End-to-End Design: Led the UI design for web and mobile applications, focusing on intuitive navigation and brand consistency.',
      'Prototyping: Developed high-fidelity interactive prototypes in Figma, reducing development friction by providing clear interaction specs.',
      'Responsive Systems: Built and maintained a scalable design system that ensured consistent layouts across device sizes.',
      'Marketing Creatives: Crafted marketing visuals and landing pages to support digital campaigns.',
    ],
    skills: ['Figma', 'UI/UX Design', 'Prototyping', 'Design Systems', 'Photoshop', 'Illustrator', 'Motion'],
  },
  {
    period: 'Feb 2023 – Jul 2024',
    role: 'UI Developer',
    company: 'Rurutek Pvt Ltd',
    statusBadge: 'Full-Time Role',
    highlights: [
      'Developed responsive UI components using HTML, CSS, and JavaScript.',
      'Collaborated with UI/UX designers to translate design prototypes into functional interfaces.',
      'Improved website performance and cross-browser compatibility.',
      'Ensured responsive layouts across desktop, tablet, and mobile devices.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular', 'Responsive Web Development'],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  score: string;
  year: string;
}

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'B.Sc Computer Science',
    institution: 'Sri Sankara Arts and Science College',
    score: '72%',
    year: '2022',
  },
  {
    degree: 'Higher Secondary',
    institution: 'W.T. Masilamani Mudaliyar Hr Sec School',
    score: '54%',
    year: '2019',
  },
  {
    degree: 'SSLC',
    institution: 'W.T. Masilamani Mudaliyar Hr Sec School',
    score: '72%',
    year: '2017',
  },
];
