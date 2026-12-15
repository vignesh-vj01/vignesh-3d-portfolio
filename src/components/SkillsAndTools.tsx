import React, { Suspense, lazy } from 'react';
import { Film, Code2, Sparkles, Palette } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/projectsData';

const FloatingSkills3D = lazy(() =>
  import('./canvas/FloatingSkills3D').then((m) => ({ default: m.FloatingSkills3D }))
);

export function SkillsAndTools() {
  const skillCategories = [
    {
      title: 'UI/UX DESIGN',
      icon: Sparkles,
      description: 'User-centered interfaces, wireframes & design systems',
      skills: SKILL_CATEGORIES.uiUxDesign,
    },
    {
      title: 'GRAPHIC & VISUAL DESIGN',
      icon: Palette,
      description: 'Brand identity, packaging, posters & print creatives',
      skills: SKILL_CATEGORIES.graphicVisualDesign,
    },
    {
      title: 'MOTION & VIDEO',
      icon: Film,
      description: 'Video editing, kinetic graphics, 3D & AI motion',
      skills: SKILL_CATEGORIES.motionVideo,
    },
    {
      title: 'WEB DEVELOPMENT',
      icon: Code2,
      description: 'Responsive frontend engineering & web stacks',
      skills: SKILL_CATEGORIES.webDevelopment,
    },
  ];

  const tools = [
    { name: 'Figma & Framer', role: 'UI/UX & Interactive Prototypes' },
    { name: 'Adobe Photoshop', role: 'Visual Design & Campaigns' },
    { name: 'Adobe Illustrator', role: 'Vector Branding & Packaging' },
    { name: 'Adobe Premiere Pro', role: 'Commercial Video Editing' },
    { name: 'After Effects & Blender 3D', role: 'Motion Graphics & 3D Motion' },
    { name: 'HTML5, CSS3 & JavaScript', role: 'Responsive Web UI' },
    { name: 'Angular & React', role: 'Frontend Web Applications' },
    { name: 'PHP & Responsive Web', role: 'Server & Multi-Device Builds' },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <span>SKILLS &amp; TOOLSTACK</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Core Disciplines &amp; Tools
          </h2>
        </div>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Combining UI/UX architecture and visual brand design with video editing, 3D motion production, and responsive web development.
        </p>
      </div>

      <Suspense fallback={null}>
        <FloatingSkills3D />
      </Suspense>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold tracking-wider text-[#38BDF8] font-heading">
                    {cat.title}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 rounded-full bg-[#0B0F17] border border-slate-700/70 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase block mb-1">
              Software &amp; Engineering Suite
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#F8FAFC]">Tools I Work With</h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {SKILL_CATEGORIES.softSkills.map((soft) => (
              <span key={soft} className="px-3 py-1 rounded-full bg-[#0B0F17] border border-slate-700/70 text-slate-300">
                {soft}
              </span>
            ))}
            {SKILL_CATEGORIES.languages.map((lang) => (
              <span key={lang.name} className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[#38BDF8] font-medium">
                {lang.name} ({lang.proficiency})
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#0B0F17]/70 border border-slate-800 hover:border-[#38BDF8]/50 transition-colors flex flex-col justify-between gap-1"
            >
              <h4 className="font-heading font-semibold text-xs sm:text-sm text-[#F8FAFC] leading-snug">{tool.name}</h4>
              <p className="text-[11px] text-slate-400 leading-tight mt-1">{tool.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
