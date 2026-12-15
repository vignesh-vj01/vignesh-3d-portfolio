import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Figma,
  Palette,
  Film,
  Globe,
  Code2,
  FileDown,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { PROJECTS_DATA, Project, RESUME_INFO, TOTAL_PROJECTS_COUNT } from '../data/projectsData';
import { Link } from '../context/RouterContext';
import { ASSETS } from '../data/assetsMap';

interface HomePageProps {
  onSelectProject: (project: Project) => void;
  onOpenAI: () => void;
}

export function HomePage({ onSelectProject, onOpenAI }: HomePageProps) {
  const countGroup = (group: Project['workGroup']) =>
    PROJECTS_DATA.filter((p) => p.workGroup === group).length;

  const disciplineCards = [
    {
      title: 'Figma / UI/UX',
      description: 'Pricechecker.ai, Creative Designs Works, Feather, Smera, Simple Pizza & Moren EdTech.',
      to: '/work?tab=figma',
      cta: `Explore Figma (${countGroup('figma')})`,
      icon: Figma,
      preview: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/09.jpg',
      fallbackPreview: ASSETS.banner.emailSignWithLogo,
    },
    {
      title: 'Behance',
      description: 'AMIGO UX/UI, Thaalai Naturals, Chennai Eats, Tositos, Regency Astra & Meesho Redesign.',
      to: '/work?tab=behance',
      cta: `Explore Behance (${countGroup('behance')})`,
      icon: Globe,
      preview: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/08.jpg',
      fallbackPreview: ASSETS.social.carousel[0],
    },
    {
      title: 'Web Development',
      description: 'Blooming Fiesta, Resume Maker, Smart1.cz, VidNest, Obvix AI, Revolyx & HTML5/Unity Games.',
      to: '/work?tab=web-dev',
      cta: `Explore Web & GitHub (${countGroup('old-portfolio')})`,
      icon: Code2,
      preview: 'https://my-protofolia-vignesh.vercel.app/assets/images/projects/03.jpg',
      fallbackPreview: ASSETS.banner.emailSignWithLogo,
    },
    {
      title: 'Graphic Design',
      description: 'SaaS & social posters, IAM 2026 banners, Lowfare ads, Zel 8"×8" labels & CRE folders.',
      to: '/work?tab=graphic',
      cta: `Explore Graphic Design (${countGroup('graphic')})`,
      icon: Palette,
      preview: ASSETS.vizmaya.moodboard,
    },
    {
      title: 'Video & Motion',
      description: '3D Coffee, Miniature Telugu 49, AI Festival & Tamil 2, SaaS Promo, SFL Reel, Connecto & Sketch.',
      to: '/work?tab=video',
      cta: `Explore Video & Motion (${countGroup('video')})`,
      icon: Film,
      preview: ASSETS.posters.coffee,
      fallbackPreview: ASSETS.videos.sflReelThumb,
    },
  ];

  return (
    <>
      <HeroSection
        projects={PROJECTS_DATA}
        onSelectProject={onSelectProject}
        onOpenAI={onOpenAI}
      />

      {/* Separated Work Disciplines Directory */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PORTFOLIO DIRECTORY · {TOTAL_PROJECTS_COUNT} PROJECTS</span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#F8FAFC] tracking-tight">
              Browse Work by Discipline
            </h2>
          </div>
          <p className="text-slate-400 text-sm md:text-base max-w-md">
            Navigate across Figma / UI/UX, Behance branding, Web Development &amp; GitHub builds, Graphic Design, and 3D Motion &amp; Video.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {disciplineCards.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group studio-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div className="h-44 bg-[#090D16] border-b border-slate-800 p-2.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.preview}
                    alt={item.title}
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      if ('fallbackPreview' in item && item.fallbackPreview) {
                        e.currentTarget.src = item.fallbackPreview;
                      }
                    }}
                    className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8] mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-[#38BDF8]">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Resume Summary Banner right on Home */}
      <section className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto pt-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
              Curriculum Vitae · {RESUME_INFO.name}
            </span>
            <h3 className="font-heading font-bold text-2xl text-white">
              {RESUME_INFO.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                {RESUME_INFO.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                {RESUME_INFO.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#6366F1]" />
                {RESUME_INFO.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RESUME_INFO.resumeUrl}
              download="Vigneshraj-Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#0B0F17] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              <span>Full Skills & Brands</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Full Experience, Education & Certificates Tabs right on Home */}
      <ExperienceSection />
    </>
  );
}
