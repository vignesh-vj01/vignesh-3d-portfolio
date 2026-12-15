import React from 'react';
import { FolderDown, ArrowUpRight, Figma, Github, Palette, Globe } from 'lucide-react';
import { RESUME_INFO } from '../data/projectsData';

export function ResourceVault() {
  const portals = [
    {
      title: 'Google Drive Portfolio Vault',
      description: 'Raw 3D motion renders, CRE brochures, PPT decks, and commercial assets.',
      href: RESUME_INFO.driveVaultUrl,
      icon: FolderDown,
      badge: 'Drive Vault',
    },
    {
      title: 'Figma — Simple Pizza Landing UI',
      description: 'Widescreen MacBook Pro 17" hospitality web UI & ordering layout.',
      href: RESUME_INFO.figmaPizzaUrl,
      icon: Figma,
      badge: 'Web UI',
    },
    {
      title: 'Figma — Creative Designs Works',
      description: 'Master Figma design hub with interactive components & product screens.',
      href: RESUME_INFO.figmaCreativeWorksUrl,
      icon: Figma,
      badge: 'Figma Hub',
    },
    {
      title: 'Figma — Pricechecker.ai',
      description: 'Product Pricing Intelligence UI/UX assessment and analytics prototype.',
      href: RESUME_INFO.figmaPricecheckerUrl,
      icon: Figma,
      badge: 'SaaS UX',
    },
    {
      title: 'Figma — Smera UI Experience',
      description: 'Smera editorial interface system and responsive web/mobile design.',
      href: RESUME_INFO.figmaSmeraUrl,
      icon: Figma,
      badge: 'Brand UI',
    },
    {
      title: 'Behance Case Studies',
      description: 'Visual case studies across branding, graphics, and marketing campaigns.',
      href: RESUME_INFO.behanceUrl,
      icon: Palette,
      badge: 'Behance',
    },
    {
      title: 'GitHub — vignesh-vj01',
      description: 'Frontend repositories built with React, Angular, HTML5, CSS3 & JS.',
      href: RESUME_INFO.githubUrl,
      icon: Github,
      badge: 'Code',
    },
    {
      title: 'Previous Portfolio (Vercel)',
      description: 'Earlier live portfolio build showcasing earlier web & UI experiments.',
      href: RESUME_INFO.oldPortfolioUrl,
      icon: Globe,
      badge: 'Archive',
    },
  ];

  return (
    <section id="vault" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <span>OFFICIAL LINKS & SOURCE FILES</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Figma, Drive, Behance & GitHub
          </h2>
        </div>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Direct access to live Figma files, 3D motion & raw video renders, Behance case studies, and GitHub repositories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {portals.map((portal, idx) => {
          const Icon = portal.icon;
          return (
            <a
              key={idx}
              href={portal.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group studio-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-300 bg-[#0B0F17] px-2.5 py-0.5 rounded-full border border-slate-700/70">
                    {portal.badge}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                  {portal.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1.5">{portal.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#38BDF8]">
                <span>Open Resource</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
