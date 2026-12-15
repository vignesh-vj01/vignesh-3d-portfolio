import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Bot } from 'lucide-react';
import { RESUME_INFO } from '../data/projectsData';
import { Link, useRouter } from '../context/RouterContext';

interface NavbarProps {
  onOpenAI: () => void;
  onSelectCategory?: (catId: string) => void;
  activeCategory?: string;
}

export function Navbar({ onOpenAI }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [path]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: '3D Studio', to: '/3d-studio' },
    { label: 'About & Resume', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 py-3.5 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-full px-5 py-2.5 flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0F17]/92 backdrop-blur-xl border border-slate-700/60 shadow-[0_12px_36px_rgba(2,6,23,0.75)]'
            : 'bg-[#131822]/75 backdrop-blur-md border border-slate-700/45'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-heading font-bold text-xs tracking-tight transition-transform duration-300 group-hover:scale-105">
            VR
          </span>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm tracking-tight text-[#F8FAFC] leading-tight">
              {RESUME_INFO.name}
            </span>
            <span className="text-[11px] text-slate-400 font-medium leading-tight">
              UI/UX &amp; Creative Designer
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1.5 text-[13px] font-medium text-slate-300" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#2563EB]/20 text-[#38BDF8] border border-[#38BDF8]/35 font-semibold'
                    : 'hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenAI}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:text-white bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 transition-colors cursor-pointer whitespace-nowrap"
            title="Ask AI Portfolio Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>AI Guide</span>
          </button>

          <a
            href={RESUME_INFO.resumeUrl}
            download="Vigneshraj-Resume.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold tracking-tight transition-all duration-200 whitespace-nowrap shadow-sm"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenAI}
            className="p-2 rounded-full bg-slate-800 text-[#38BDF8]"
            aria-label="AI Assistant"
          >
            <Bot className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-100 hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden mt-2 max-w-sm mx-auto bg-[#131822]/95 backdrop-blur-xl rounded-2xl p-5 border border-slate-700/60 shadow-2xl flex flex-col gap-2 text-sm"
        >
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded-xl font-medium transition-colors ${
                  active ? 'bg-[#2563EB]/20 text-[#38BDF8]' : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={RESUME_INFO.resumeUrl}
            download="Vigneshraj-Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-center text-xs font-semibold flex items-center justify-center gap-2"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
