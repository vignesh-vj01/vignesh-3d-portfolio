import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_INFO } from '../data/projectsData';
import { Link } from '../context/RouterContext';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#080B12] py-12 px-4 sm:px-6 md:px-8 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        <div className="flex flex-col gap-1.5">
          <Link to="/" className="flex items-center gap-2.5 justify-center lg:justify-start">
            <span className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-heading font-bold text-xs">
              VR
            </span>
            <span className="font-heading font-bold text-[#F8FAFC] text-base tracking-tight">
              {RESUME_INFO.name}
            </span>
          </Link>
          <p className="text-xs text-slate-400">
            {RESUME_INFO.title} · {RESUME_INFO.specializations}
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-5 text-xs font-medium text-slate-300">
          <Link to="/" className="hover:text-[#38BDF8] transition-colors">Home</Link>
          <Link to="/work" className="hover:text-[#38BDF8] transition-colors">Work</Link>
          <Link to="/3d-studio" className="hover:text-[#38BDF8] transition-colors">3D Studio</Link>
          <Link to="/about" className="hover:text-[#38BDF8] transition-colors">About & Resume</Link>
          <Link to="/contact" className="hover:text-[#38BDF8] transition-colors">Contact</Link>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-medium text-slate-400">
          <a
            href={RESUME_INFO.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1"
          >
            <span>Behance</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={RESUME_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={RESUME_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={RESUME_INFO.driveVaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1"
          >
            <span>Drive</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={RESUME_INFO.resumeUrl}
            download="Vigneshraj-Resume.pdf"
            className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1"
          >
            <span>Resume PDF</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <span className="text-slate-600">·</span>
          <span className="text-slate-500">© 2026 {RESUME_INFO.name}</span>
        </div>
      </div>
    </footer>
  );
}
