import React from 'react';
import { Film, Code2, Sparkles } from 'lucide-react';
import { FloatingSkills3D } from './canvas/FloatingSkills3D';
import { SKILL_CATEGORIES } from '../data/projectsData';

export function SkillsAndTools() {
  const skillCategories = [
    {
      title: 'UI/UX DESIGN',
      icon: Sparkles,
      description: 'Research-backed interfaces & scalable systems',
      skills: SKILL_CATEGORIES.uxDesign,
    },
    {
      title: 'UX TOOLS & CODE',
      icon: Code2,
      description: 'Prototyping tools & frontend engineering',
      skills: SKILL_CATEGORIES.toolsAndCode,
    },
    {
      title: '3D MOTION & GRAPHICS',
      icon: Film,
      description: 'Commercial video, 3D & print design',
      skills: SKILL_CATEGORIES.creativeMedia,
    },
  ];

  const tools = [
    { name: 'Figma & Framer', role: 'UI/UX & Interactive Prototypes' },
    { name: 'Adobe XD', role: 'Product Wireframes & Specs' },
    { name: 'Photoshop', role: 'Digital Art & Campaigns' },
    { name: 'Illustrator', role: 'Vector Logos & Print' },
    { name: 'After Effects', role: '3D Motion & Kinetic Type' },
    { name: 'Premiere Pro', role: 'Commercial Video Editing' },
    { name: 'Blender 3D', role: '3D Modeling & Fluid Sim' },
    { name: 'React & Angular', role: 'Frontend UI Engineering' },
    { name: 'HTML5 / CSS3 / JS', role: 'Responsive Web Systems' },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <span>SKILLS & TOOLSTACK</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Disciplines, Tools & Code
          </h2>
        </div>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Combining Figma & Adobe Creative Suite mastery with 3D motion production and frontend engineering in React, Angular, and HTML5/CSS3/JS.
        </p>
      </div>

      <FloatingSkills3D />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div key={idx} className="studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold tracking-wider text-[#38BDF8] font-heading">
                    {cat.title}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-slate-400 mb-4">{cat.description}</p>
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
              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Production Proven</span>
                <span className="text-[#38BDF8] font-medium">Verified</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase block mb-1">
              Software & Engineering Suite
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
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
