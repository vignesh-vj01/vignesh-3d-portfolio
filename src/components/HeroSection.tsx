import React from 'react';
import { ArrowDownRight, FileDown, ArrowUpRight, Sparkles, Figma } from 'lucide-react';
import { ASSETS } from '../data/assetsMap';
import { RESUME_INFO, Project } from '../data/projectsData';
import { FloatingCreativeSculpture } from './canvas/FloatingCreativeSculpture';
import { InteractiveCard3D } from './common/InteractiveCard3D';
import { Link } from '../context/RouterContext';

interface HeroSectionProps {
  projects?: Project[];
  activeProject?: Project | null;
  onSelectProject?: (p: Project) => void;
  onOpenAI?: () => void;
}

export function HeroSection({ onSelectProject, projects }: HeroSectionProps) {
  const handleOpenProject = (id: string) => {
    if (!projects || !onSelectProject) return;
    const found = projects.find((p) => p.id === id);
    if (found) onSelectProject(found);
  };

  const disciplines = [
    'UI/UX DESIGN',
    '3D DESIGN & MOTION',
    'WEB DEVELOPMENT',
    'GRAPHIC DESIGN',
    'BRAND IDENTITY',
    'COMMERCIAL VIDEO',
  ];

  const highlightCards = [
    {
      id: 'coffee-animation-3d',
      tag: '3D Design · Fluid Motion',
      title: '3D Cinematic Coffee Animation',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'pricechecker-ai-zakapps',
      tag: 'UI/UX · Figma System',
      title: 'Pricechecker.ai SaaS Platform',
      image: ASSETS.zakapps.poster1,
    },
    {
      id: 'vizmaya-collections-branding',
      tag: 'Brand Identity · DNA',
      title: 'Vīzmaya Collections Heritage',
      image: ASSETS.vizmaya.moodboard,
    },
    {
      id: 'cre-luxury-brochure',
      tag: 'Editorial · Print & Video',
      title: 'CRE Real Estate Brochure',
      image: ASSETS.cre.folderDesign,
    },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 md:mb-20">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 text-slate-300 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>Vigneshraj · UI/UX, Web, Graphic & 3D Motion Designer</span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl xl:text-[3.4rem] text-[#F8FAFC] leading-[1.12] tracking-tight">
              Crafting{' '}
              <span className="text-[#38BDF8]">3D Motion</span>, Digital{' '}
              <span className="text-[#6366F1]">Interfaces</span> & Brand Worlds.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed max-w-xl">
              I’m <strong className="font-semibold text-white">Vigneshraj</strong> — a UI/UX Designer, Frontend Web Developer, Graphic Designer, and 3D Motion Artist building Figma design systems, interactive 3D visuals, and responsive web experiences.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:scale-[1.02]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </Link>

              <Link
                to="/3d-studio"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#131822] hover:bg-slate-800 text-slate-100 font-semibold text-xs sm:text-sm border border-slate-700/80 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                <span>3D Studio & Motion</span>
              </Link>

              <a
                href={RESUME_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-transparent hover:bg-slate-800/60 text-slate-300 hover:text-white font-medium text-xs sm:text-sm border border-slate-700/60 transition-all duration-200"
              >
                <FileDown className="w-4 h-4 text-[#38BDF8]" />
                <span>Resume & Vault</span>
              </a>
            </div>

            {/* External Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-300">
              <a
                href={RESUME_INFO.figmaCreativeWorksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] hover:text-white transition-colors"
              >
                <Figma className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Figma Works</span>
              </a>
              <a
                href={RESUME_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] hover:text-white transition-colors"
              >
                <span>Behance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={RESUME_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={RESUME_INFO.oldPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] hover:text-white transition-colors"
              >
                <span>Previous Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Live 3D Video Texture Sculpture */}
          <div className="lg:col-span-6 w-full">
            <FloatingCreativeSculpture onSelectProjectById={handleOpenProject} />
          </div>
        </div>
      </div>

      {/* Discipline Marquee */}
      <div className="border-y border-slate-800/80 bg-[#131822]/50 py-3.5 overflow-hidden mb-14">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...disciplines, ...disciplines, ...disciplines].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 text-xs sm:text-sm font-heading font-semibold tracking-wider text-slate-300"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
            </span>
          ))}
        </div>
      </div>

      {/* 4 Featured Cards with Clean Uncropped Framing & High-Contrast Footer Bar */}
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Featured 3D Motion, UI/UX & Brand Highlights
          </span>
          <Link to="/work" className="text-xs font-semibold text-[#38BDF8] hover:underline flex items-center gap-1">
            <span>View All {projects?.length || 16} Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlightCards.map((card) => (
            <InteractiveCard3D
              key={card.id}
              onClick={() => handleOpenProject(card.id)}
              maxTilt={6}
              className="h-full"
            >
              <div className="group studio-card rounded-2xl overflow-hidden flex flex-col h-full">
                {/* Clean Framed Image Area */}
                <div className="relative h-48 bg-[#090D16] border-b border-slate-800 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#131822]/90 border border-slate-700 flex items-center justify-center text-slate-200 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* High-Contrast Text Footer */}
                <div className="p-4 flex-1 flex flex-col justify-center">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38BDF8]">
                    {card.tag}
                  </span>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#F8FAFC] mt-1 leading-snug group-hover:text-[#38BDF8] transition-colors">
                    {card.title}
                  </h3>
                </div>
              </div>
            </InteractiveCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
