import React, { Suspense, lazy } from 'react';
import { ArrowDownRight, FileDown, ArrowUpRight, Sparkles, Figma } from 'lucide-react';
import { ASSETS } from '../data/assetsMap';
import { RESUME_INFO, Project, PROJECTS_DATA, TOTAL_PROJECTS_COUNT } from '../data/projectsData';
import { InteractiveCard3D } from './common/InteractiveCard3D';
import { Link } from '../context/RouterContext';

const FloatingCreativeSculpture = lazy(() =>
  import('./canvas/FloatingCreativeSculpture').then((m) => ({ default: m.FloatingCreativeSculpture }))
);

interface HeroSectionProps {
  projects?: Project[];
  activeProject?: Project | null;
  onSelectProject?: (p: Project) => void;
  onOpenAI?: () => void;
}

const FEATURED_IDS = [
  'pricechecker-ai-zakapps',
  'coffee-animation-3d',
  'vizmaya-collections-branding',
  'cre-luxury-brochure',
  'behance-amigo-ux-ui',
  'sfl-how-to-ship-reel',
] as const;

export function HeroSection({ onSelectProject, projects }: HeroSectionProps) {
  const sourceList = projects && projects.length > 0 ? projects : PROJECTS_DATA;
  const featuredProjects = FEATURED_IDS.map((id) => sourceList.find((p) => p.id === id)).filter(
    (p): p is Project => Boolean(p)
  );

  const handleOpenProject = (id: string) => {
    const found = sourceList.find((p) => p.id === id);
    if (found && onSelectProject) onSelectProject(found);
  };

  const disciplines = [
    'UI/UX DESIGN',
    'GRAPHIC DESIGN',
    '3D MOTION',
    'WEB DEVELOPMENT',
    'VISUAL DESIGN',
    'BRAND IDENTITY',
  ];

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 md:mb-20">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 text-xs font-medium text-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
              <span className="font-semibold text-white">{RESUME_INFO.name}</span>
              <span className="text-slate-500">·</span>
              <span className="text-[#38BDF8]">{RESUME_INFO.title}</span>
            </div>

            <p className="text-xs sm:text-sm font-medium tracking-wide text-slate-400">
              {RESUME_INFO.specializations}
            </p>

            <h1 className="font-heading font-bold text-3xl sm:text-5xl xl:text-[3.35rem] text-[#F8FAFC] leading-[1.12] tracking-tight">
              Designing Digital{' '}
              <span className="text-[#38BDF8]">Experiences</span> &amp; Visual{' '}
              <span className="text-[#6366F1]">Stories.</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl">
              I’m Vigneshraj, a multidisciplinary creative designer working across UI/UX design, graphic design, brand identity, web development and 3D motion. I create thoughtful digital experiences and engaging visual communication by combining creativity, design principles and technology.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-xs sm:text-sm transition-colors duration-200 shadow-[0_6px_20px_rgba(37,99,235,0.3)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </Link>

              <Link
                to="/3d-studio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#131822] hover:bg-slate-800 text-slate-100 font-semibold text-xs sm:text-sm border border-slate-700/80 transition-colors duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                <span>View 3D Studio</span>
              </Link>

              <a
                href={RESUME_INFO.resumeUrl}
                download="Vigneshraj-Resume.pdf"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full bg-transparent hover:bg-slate-800/60 text-slate-200 hover:text-white font-medium text-xs sm:text-sm border border-slate-700/70 transition-colors duration-200"
              >
                <FileDown className="w-4 h-4 text-[#38BDF8]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Platform Profile Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-300">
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
                href={RESUME_INFO.figmaCreativeWorksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] hover:text-white transition-colors"
              >
                <Figma className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Figma</span>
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
            </div>
          </div>

          {/* Right Column: Lazy-Loaded 3D Showcase */}
          <div className="lg:col-span-6 w-full">
            <Suspense
              fallback={
                <div className="w-full rounded-3xl glass-panel p-4 sm:p-5">
                  <div className="w-full h-[310px] sm:h-[360px] lg:h-[390px] rounded-2xl bg-[#090D16] border border-slate-800 flex items-center justify-center p-4">
                    <img
                      src={ASSETS.zakapps.poster1}
                      alt="Pricechecker.ai UI preview"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                </div>
              }
            >
              <FloatingCreativeSculpture onSelectProjectById={handleOpenProject} />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Discipline Strip */}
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

      {/* 6 Selected Featured Projects */}
      <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-semibold text-[#38BDF8] uppercase tracking-widest block">
              Selected Featured Work
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#F8FAFC] mt-1">
              Featured UI/UX, Graphic, Brand &amp; 3D Motion Projects
            </h2>
          </div>
          <Link to="/work" className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline flex items-center gap-1">
            <span>View All {sourceList.length || TOTAL_PROJECTS_COUNT} Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <InteractiveCard3D
              key={project.id}
              onClick={() => handleOpenProject(project.id)}
              maxTilt={4}
              className="h-full"
            >
              <div className="group studio-card rounded-2xl overflow-hidden flex flex-col h-full">
                <div className="relative aspect-[16/10] bg-[#090D16] border-b border-slate-800 p-2.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B0F17]/85 border border-slate-700/70 text-[10px] font-semibold text-slate-100">
                    {project.categoryLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[#F8FAFC] leading-snug group-hover:text-[#38BDF8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#0B0F17] border border-slate-700/70 text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-[#38BDF8]">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
