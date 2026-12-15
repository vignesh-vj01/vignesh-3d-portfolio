import React, { useState } from 'react';
import { Building2, Check, Award, FileDown } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA, CERTIFICATES_DATA, RESUME_INFO } from '../data/projectsData';

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'certificates'>('experience');

  return (
    <section id="experience" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit">
              <span>VERIFIED RESUME TIMELINE</span>
            </div>
            <a
              href={RESUME_INFO.resumeUrl}
              download="Vigneshraj-Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Experience, Education & Certifications
          </h2>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-1.5 p-1.5 bg-[#131822] border border-slate-700/70 rounded-full w-fit">
          {(
            [
              { id: 'experience', label: 'Work Experience' },
              { id: 'education', label: 'Education' },
              { id: 'certificates', label: 'Certificates' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'experience' && (
        <div className="space-y-6">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div key={idx} className="studio-card rounded-2xl p-6 sm:p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-semibold text-[#38BDF8] tracking-wider uppercase block mb-1">
                    {exp.period}
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-[#F8FAFC]">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-medium mt-1">
                    <Building2 className="w-4 h-4 text-[#6366F1]" />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0B0F17] border border-slate-700/70 text-xs font-medium text-slate-300 w-fit">
                  {exp.statusBadge || 'Full-Time Role'}
                </span>
              </div>

              <ul className="space-y-3 mb-6 text-sm text-slate-300">
                {exp.highlights.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#2563EB]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                    </div>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 rounded-full bg-[#0B0F17] text-[11px] font-medium text-slate-300 border border-slate-700/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'education' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION_DATA.map((edu, idx) => (
            <div key={idx} className="studio-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#38BDF8] block mb-1">{edu.year}</span>
                <h4 className="font-heading font-bold text-lg text-[#F8FAFC]">{edu.degree}</h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">{edu.institution}</p>
              </div>
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Result</span>
                <span className="text-xs font-bold text-white">{edu.score}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'certificates' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {CERTIFICATES_DATA.map((cert, idx) => (
            <div key={idx} className="studio-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-[#F8FAFC]">{cert.title}</h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">{cert.topics}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
