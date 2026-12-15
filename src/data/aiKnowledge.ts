import { PROJECTS_DATA, Project, RESUME_INFO, EXPERIENCE_DATA, EDUCATION_DATA } from './projectsData';

export interface AIResponse {
  text: string;
  action?: {
    type: 'FILTER_CATEGORY' | 'OPEN_MODAL' | 'OPEN_LINK' | 'SCROLL_TO';
    target: string;
  };
  suggestedQuestions?: string[];
  recommendedProjects?: Project[];
}

export const VERIFIED_PORTFOLIO_KNOWLEDGE = {
  personal: {
    name: RESUME_INFO.name,
    title: RESUME_INFO.title,
    subtitle: RESUME_INFO.subtitle,
    location: RESUME_INFO.location,
    summary: RESUME_INFO.profileSummary,
  },
  skills: [
    'UI/UX Design, User Research & Flows, Wireframing & Prototyping',
    'Frontend & Web UI Development (React, Angular, HTML5, CSS3, JavaScript)',
    '3D Motion Design, Fluid Simulation & Commercial Video Editing',
    'Graphic Design & Editorial Print (CRE Brochures, Banners, Social)',
    'Brand Identity & Vector Logo Systems (Vīzmaya Collections, SFL Worldwide)',
    'Generative AI Video & Character Consistency Pipelines',
  ],
  software: [
    'Figma, Framer & Adobe XD',
    'Adobe Photoshop & Illustrator',
    'Adobe Premiere Pro & After Effects',
    'Blender 3D & Three.js',
    'HTML, CSS, JavaScript, Angular, React & PHP',
  ],
  experience: EXPERIENCE_DATA,
  education: EDUCATION_DATA,
  contact: {
    email: RESUME_INFO.email,
    phone: RESUME_INFO.phone,
    location: RESUME_INFO.location,
    behance: RESUME_INFO.behanceUrl,
    github: RESUME_INFO.githubUrl,
    drive: RESUME_INFO.resumeUrl,
    oldPortfolio: RESUME_INFO.oldPortfolioUrl,
  },
};

export function processAIQuery(query: string): AIResponse {
  const q = query.toLowerCase().trim();

  const getProjectsByIds = (ids: string[]): Project[] => {
    return ids
      .map((id) => PROJECTS_DATA.find((p) => p.id === id))
      .filter((p): p is Project => Boolean(p));
  };

  if (
    q.includes('specialize') ||
    q.includes('what does') ||
    q.includes('who is') ||
    q.includes('about him') ||
    q.includes('overview')
  ) {
    return {
      text: "Vigneshraj S is a **UI/UX & Creative Designer** from Avadi, Tamil Nadu, India specializing in Graphic Design, 3D Motion, Web Development, and Visual Design.\n\nHe holds a **B.Sc in Computer Science (2022)** and works across UI Development (**RURUTEK Pvt Ltd**), UI/UX & Graphic Design (**Moren EdTech**), and current creative/expo/packaging design at **CPF Aqua**.",
      suggestedQuestions: [
        'Show 3D & motion work',
        'Show UI/UX & Figma projects',
        'Show branding work',
        'Contact Vigneshraj',
      ],
    };
  }

  if (q.includes('behance') || q.includes('amigo') || q.includes('thaalai') || q.includes('chennai eats') || q.includes('tositos')) {
    const recommended = getProjectsByIds([
      'behance-amigo-ux-ui',
      'behance-thaalai-naturals',
      'behance-chennai-eats',
      'behance-portfolio-collection',
    ]);
    return {
      text: "Vigneshraj has **16 published case studies on Behance** (`behance.net/vigneshraj25`), including **AMIGO UX/UI Case Study**, **Thaalai Naturals**, **Chennai Eats**, **Tositos Infused Chicken**, **Regency Astra Brochure**, and **Meesho Brand Redesign**:",
      action: { type: 'FILTER_CATEGORY', target: 'behance' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show Figma projects',
        'Show old portfolio & GitHub apps',
        'Show Graphic Design posters & banners',
      ],
    };
  }

  if (q.includes('old portfolio') || q.includes('vercel') || q.includes('blooming') || q.includes('vidnest') || q.includes('obvix') || q.includes('github') || q.includes('game') || q.includes('web')) {
    const recommended = getProjectsByIds([
      'old-portfolio-blooming-fiesta',
      'old-portfolio-resume-maker',
      'github-vidnest-platform',
      'github-obvix-ai',
      'old-portfolio-spiderman-ninja-games',
    ]);
    return {
      text: "Under **Web Design & Dev (`/work?tab=web-dev`)**, Vigneshraj showcases live websites (**Blooming Fiesta**, **CV Resume Maker**, **Smart1.cz**, **Spiderman 2D**, **Match 3 Unity**, previous Vercel portfolio) alongside **GitHub** projects (**VidNest**, **Obvix AI**, **Revolyx**, **TheIdea-Decorator**):",
      action: { type: 'FILTER_CATEGORY', target: 'old-portfolio' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show Behance works',
        'Show Figma projects',
        'Show Motion Video categories',
      ],
    };
  }

  if (q.includes('vizmaya') || q.includes('brand') || q.includes('logo') || q.includes('identity')) {
    const recommended = getProjectsByIds([
      'vizmaya-collections-branding',
      'client-brand-identity-suite',
      'cre-luxury-brochure',
    ]);
    return {
      text: "Vigneshraj has crafted full **Brand Identities and Vector Logo Systems** including **Vīzmaya Collections** (Kerala Heritage gold Palakka monogram & packaging), **SFL Worldwide**, and **CRE Real Estate**:",
      action: { type: 'FILTER_CATEGORY', target: 'branding' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show 3D & motion work',
        'Show UI/UX & Figma projects',
        'What tools does he use?',
      ],
    };
  }

  if (
    q.includes('video') ||
    q.includes('motion') ||
    q.includes('3d') ||
    q.includes('animation') ||
    q.includes('reel') ||
    q.includes('coffee')
  ) {
    const recommended = getProjectsByIds([
      'coffee-animation-3d',
      'miniature-3d-diorama',
      'ai-3d-commercials',
      'upgraded-saas-promotions',
      'sfl-how-to-ship-reel',
      'connecto-dating-app-ads',
      'realistic-commercial-arivu-talk',
      '2d-illustration-sketch-stock-videos',
    ]);
    return {
      text: "Motion Videos in `/work?tab=video` are organized across 6 categories: **3D & Miniature** (`Coffee_animation.mp4`, `Telugu 49.mp4`), **AI 3D Characters** (`10 telugu festival ads rework 2-.mp4`, `Tamil Replication 2.mp4`), **SaaS & Brand** (`Upgraded Promotions.mp4`, `Video 1.mp4`), **Social Reels** (`How to Ship with SFL Worldwide - Reel.mp4` & main), **App & Ad Spots** (`Connecto 40/10/17/19`, `Arivu_3_Avi.mp4`, `TAlk.mp4`), and **2D, Sketch & Stock** (`Tamil 2 .mp4`, `Tamil Replication 18.mp4`, `TELUGU 12 FACEBOOK .mp4`).",
      action: { type: 'FILTER_CATEGORY', target: 'video' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show UI/UX & Figma projects',
        'Show branding work',
        'What tools does he use?',
      ],
    };
  }

  if (
    q.includes('ui') ||
    q.includes('ux') ||
    q.includes('figma') ||
    q.includes('pricechecker') ||
    q.includes('smera') ||
    q.includes('pizza') ||
    q.includes('feather')
  ) {
    const recommended = getProjectsByIds([
      'pricechecker-ai-zakapps',
      'figma-creative-designs-works',
      'feather-figma-prototype',
      'smera-digital-experience',
      'simple-pizza-landing-page',
      'moren-edtech-suite',
    ]);
    return {
      text: "In **Figma (UI/UX & Prototypes)**, Vigneshraj designed **Pricechecker.ai**, **Creative Designs Works**, **Feather App**, **Smera**, **Simple Pizza Landing Page**, and the **Moren EdTech Suite**:",
      action: { type: 'FILTER_CATEGORY', target: 'figma' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show Behance works',
        'Show old portfolio & GitHub apps',
        'Show 3D & motion work',
      ],
    };
  }

  if (q.includes('social') || q.includes('feed') || q.includes('carousel') || q.includes('dental') || q.includes('poster') || q.includes('banner') || q.includes('label')) {
    const recommended = getProjectsByIds([
      'zakapps-product-posters',
      'sfl-campaign-posters',
      'sfl-iam-banner-booth',
      'zel-print-label-emblem',
      'dental-social-campaigns',
    ]);
    return {
      text: "Here are Vigneshraj's **Graphic Design** works organized across **Posters**, **Banners**, **Labels & Print**, and **Social Campaigns**:",
      action: { type: 'FILTER_CATEGORY', target: 'graphic' },
      recommendedProjects: recommended,
      suggestedQuestions: [
        'Show UI/UX & Figma projects',
        'Show 3D & motion work',
        'Contact Vigneshraj',
      ],
    };
  }

  if (q.includes('tool') || q.includes('software') || q.includes('stack') || q.includes('skill') || q.includes('php')) {
    return {
      text: "Vigneshraj's curated skills across 4 disciplines:\n\n• **UI/UX Design**: User Interface Design, User Experience Design, Wireframing, Prototyping, Design Systems, Responsive Design, Figma\n• **Graphic & Visual Design**: Adobe Photoshop, Adobe Illustrator, Branding, Poster Design, Packaging Design, Marketing Creatives, Print Design\n• **Motion & Video**: Adobe Premiere Pro, Video Editing, Motion Graphics, 3D Motion, AI Video Creation, Blender 3D\n• **Web Development**: HTML, CSS, JavaScript, Angular, React, PHP, Responsive Web Development",
      suggestedQuestions: [
        'Show 3D & motion work',
        'Show UI/UX & Figma projects',
        'His work experience & education',
      ],
    };
  }

  if (
    q.includes('experience') ||
    q.includes('education') ||
    q.includes('career') ||
    q.includes('job') ||
    q.includes('cpf') ||
    q.includes('moren') ||
    q.includes('rurutek') ||
    q.includes('college')
  ) {
    return {
      text: "**Work Experience:**\n• **Creative & Visual Designer** — *CPF Aqua* (Present)\n• **UI/UX and Graphic Designer** — *Moren EdTech and Business Solutions Pvt Ltd* (Jan 2025 – Sep 2026)\n• **UI Developer** — *Rurutek Pvt Ltd* (Feb 2023 – Jul 2024)\n\n**Education:**\n• **B.Sc Computer Science (72%)** — Sri Sankara Arts and Science College (2022)\n• **Higher Secondary (54%)** & **SSLC (72%)** — W.T. Masilamani Mudaliyar Hr Sec School",
      action: { type: 'SCROLL_TO', target: 'experience' },
      suggestedQuestions: [
        'Open Google Drive vault',
        'Show UI/UX & Figma projects',
        'Contact Vigneshraj',
      ],
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return {
      text: "You can reach Vigneshraj directly:\n\n• **Email**: vigneshrajs3011@gmail.com\n• **Phone / WhatsApp**: +91 7708659288\n• **Location**: Avadi, Tamil Nadu, India\n• **Behance**: behance.net/vigneshraj25\n• **GitHub**: github.com/vignesh-vj01",
      action: { type: 'SCROLL_TO', target: 'contact' },
      suggestedQuestions: [
        'Show 3D & motion work',
        'Show UI/UX & Figma projects',
        'What tools does he use?',
      ],
    };
  }

  if (q.includes('resume') || q.includes('cv')) {
    return {
      text: "Opening Vigneshraj S's downloadable Resume PDF (`/Vigneshraj-Resume.pdf`).",
      action: { type: 'OPEN_LINK', target: RESUME_INFO.resumeUrl },
      suggestedQuestions: [
        'Open Google Drive vault',
        'Show UI/UX & Figma projects',
        'Contact Vigneshraj',
      ],
    };
  }

  if (q.includes('drive') || q.includes('vault')) {
    return {
      text: "Opening Vigneshraj's Google Drive raw design & video asset folder:",
      action: { type: 'OPEN_LINK', target: RESUME_INFO.driveVaultUrl },
      suggestedQuestions: [
        'Download Resume PDF',
        'Show branding work',
        'Contact Vigneshraj',
      ],
    };
  }

  return {
    text: "I'm Vigneshraj's **3D Studio Assistant**! Ask me about his **3D Design & Motion Reels**, **UI/UX & Figma prototypes**, **Vīzmaya Branding**, **Web Development**, or **Resume & Experience**.",
    suggestedQuestions: [
      'Show 3D & motion work',
      'Show UI/UX & Figma projects',
      'Show branding work',
      'His work experience & education',
    ],
  };
}
