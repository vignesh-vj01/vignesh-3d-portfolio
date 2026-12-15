import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Globe,
  Github,
  Linkedin,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { RESUME_INFO } from '../data/projectsData';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [openedMailClient, setOpenedMailClient] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const safeName = formData.name.replace(/[\r\n]+/g, ' ').trim();
    const safeEmail = formData.email.replace(/[\r\n]+/g, ' ').trim();
    const safeSubject = formData.subject.replace(/[\r\n]+/g, ' ').trim();
    const safeMessage = formData.message.trim();

    if (!safeName || !safeEmail || !safeSubject || !safeMessage) {
      setErrorMsg('Please fill out your name, email address, subject, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const encodedSubject = encodeURIComponent(`[Portfolio Inquiry] ${safeSubject} — ${safeName}`);
    const encodedBody = encodeURIComponent(
      `Name: ${safeName}\nReply Email: ${safeEmail}\nSubject: ${safeSubject}\n\n${safeMessage}`
    );

    setOpenedMailClient(true);
    window.open(
      `mailto:${RESUME_INFO.email}?subject=${encodedSubject}&body=${encodedBody}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setErrorMsg(`Copy failed. Please email ${RESUME_INFO.email} directly.`);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit">
            <span>CONTACT &amp; INQUIRIES</span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#F8FAFC] leading-[1.12] tracking-tight">
            Let’s Connect &amp; Work Together
          </h1>

          <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed">
            Available for UI/UX Design, Creative Design, Graphic Design, Visual Design, 3D Motion, Web Design, and Frontend Developer opportunities.
          </p>

          <div className="pt-6 border-t border-slate-800 space-y-4 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${RESUME_INFO.email}`}
                className="flex items-center gap-3.5 group hover:text-[#38BDF8] transition-colors min-w-0"
              >
                <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-slate-400 block">Email</span>
                  <span className="font-semibold text-sm text-white truncate block">{RESUME_INFO.email}</span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-slate-200 shrink-0 cursor-pointer transition-colors"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#38BDF8]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={`tel:${RESUME_INFO.phone}`}
              className="flex items-center gap-3.5 group hover:text-[#38BDF8] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#38BDF8] group-hover:border-[#38BDF8] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Phone / WhatsApp</span>
                <span className="font-semibold text-sm text-white">{RESUME_INFO.phone}</span>
              </div>
            </a>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#131822] border border-slate-700/70 flex items-center justify-center text-[#6366F1] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Location</span>
                <span className="font-semibold text-sm text-white">{RESUME_INFO.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={RESUME_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Behance</span>
              </a>
              <a
                href={RESUME_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>GitHub</span>
              </a>
              <a
                href={RESUME_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-xs font-medium text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-3xl">
          {openedMailClient ? (
            <div className="py-10 flex flex-col items-center text-center gap-4" role="status">
              <div className="w-14 h-14 rounded-full bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center border border-[#2563EB]/40">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-white">Email Draft Prepared</h2>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                This static portfolio opens your device’s default email app pre-filled to <strong className="text-white">{RESUME_INFO.email}</strong> (no background server stores your message). If your mail app did not open, copy the email address below to send directly.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 rounded-full bg-[#131822] border border-slate-700 hover:border-[#38BDF8] text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#38BDF8]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Email Copied' : `Copy ${RESUME_INFO.email}`}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenedMailClient(false)}
                  className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold cursor-pointer"
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="pb-2 border-b border-slate-800/80">
                <h2 className="font-heading font-bold text-xl text-white">Send an Email Inquiry</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Fields marked with <span className="text-[#38BDF8]">*</span> are required. Submitting opens your email client to send directly to {RESUME_INFO.email}.
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Name <span className="text-[#38BDF8]">*</span>
                  </label>
                  <input
                    id="contact-name"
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
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Email Address <span className="text-[#38BDF8]">*</span>
                  </label>
                  <input
                    id="contact-email"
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
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Subject <span className="text-[#38BDF8]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={160}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. UI/UX Designer Role or 3D Motion Commission"
                  className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message <span className="text-[#38BDF8]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, project scope, deliverables, and timeline..."
                  className="w-full bg-[#0B0F17] border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#38BDF8] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-xs sm:text-sm tracking-tight transition-colors duration-200 shadow-[0_8px_24px_rgba(37,99,235,0.28)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open in Email Client</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
