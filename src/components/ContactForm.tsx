import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, Globe, Github } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RESUME_INFO } from '../data/projectsData';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'UI/UX Design & Prototyping',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = formData.name.replace(/[\r\n]+/g, ' ').trim();
    const safeEmail = formData.email.replace(/[\r\n]+/g, ' ').trim();
    const safeProjectType = formData.projectType.replace(/[\r\n]+/g, ' ').trim();
    const safeMessage = formData.message.trim();

    if (!safeName || !safeEmail || !safeMessage) return;

    setSubmitted(true);
    confetti({
      particleCount: 65,
      spread: 65,
      origin: { y: 0.7 },
    });

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${safeProjectType} — ${safeName}`);
    const body = encodeURIComponent(
      `Name: ${safeName}\nEmail: ${safeEmail}\nProject Type: ${safeProjectType}\n\n${safeMessage}`
    );
    window.open(`mailto:${RESUME_INFO.email}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit">
            <span>LET’S COLLABORATE</span>
          </div>

          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F8FAFC] leading-[1.1] tracking-tight">
            Ready to craft your next 3D & digital product?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed">
            Available for UI/UX Design, Web Development, Graphic Design, and 3D Motion commissions or full-time opportunities.
          </p>

          <div className="pt-6 border-t border-slate-800 space-y-4 text-sm text-slate-300">
            <a
              href={`mailto:${RESUME_INFO.email}`}
              className="flex items-center gap-3.5 group hover:text-[#38BDF8] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Email</span>
                <span className="font-semibold text-sm text-white">{RESUME_INFO.email}</span>
              </div>
            </a>

            <a
              href={`tel:${RESUME_INFO.phone}`}
              className="flex items-center gap-3.5 group hover:text-[#38BDF8] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Phone / WhatsApp</span>
                <span className="font-semibold text-sm text-white">{RESUME_INFO.phone}</span>
              </div>
            </a>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#6366F1]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Location</span>
                <span className="font-semibold text-sm text-white">{RESUME_INFO.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={RESUME_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>behance.net/vigneshraj25</span>
              </a>
              <a
                href={RESUME_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>github.com/vignesh-vj01</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel p-7 sm:p-10 rounded-3xl">
          {submitted ? (
            <div className="py-12 flex flex-col items-center text-center gap-4 animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center border border-[#2563EB]/40">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-white">Inquiry Ready!</h3>
              <p className="text-sm text-slate-400 max-w-sm">
                Your email client has been opened with your inquiry details, or you can email {RESUME_INFO.email} directly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Project Type</label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#38BDF8] transition-colors"
                >
                  <option>UI/UX Design & Prototyping</option>
                  <option>3D Motion & Commercial Video</option>
                  <option>Web & Frontend Development</option>
                  <option>Graphic & Brand Identity</option>
                  <option>Full-Time Creative Role Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Project Details</label>
                <textarea
                  rows={4}
                  required
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share your goals, deliverables, and target timeline..."
                  className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm tracking-tight transition-all duration-200 shadow-[0_8px_24px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
