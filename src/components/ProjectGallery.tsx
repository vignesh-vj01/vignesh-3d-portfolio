import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Search, Figma, Palette, Film, Layers, Globe, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../data/projectsData';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { InteractiveCard3D } from './common/InteractiveCard3D';

interface ProjectGalleryProps {
  projects: Project[];
  activeCategory: string;
  activeSubFilter?: string;
  onSelectCategory: (catId: string) => void;
  onSelectSubFilter?: (subId: string) => void;
  onSelectProject: (project: Project) => void;
}

const PRIMARY_TABS = [
  { id: 'all', label: 'All Projects', icon: Layers },
  { id: 'figma', label: 'Figma / UI/UX', icon: Figma },
  { id: 'behance', label: 'Behance', icon: Globe },
  { id: 'old-portfolio', label: 'Web Development', icon: Code2 },
  { id: 'graphic', label: 'Graphic Design', icon: Palette },
  { id: 'video', label: 'Video & Motion', icon: Film },
] as const;

const WEB_SUB_FILTERS = [
  { id: 'all', label: 'All Web & GitHub' },
  { id: 'live-website', label: 'Live Websites' },
  { id: 'react-ai', label: 'React 19 & AI' },
  { id: 'games-ts', label: 'Games & Unity' },
] as const;

const GRAPHIC_SUB_FILTERS = [
  { id: 'all', label: 'All Graphic' },
  { id: 'poster', label: 'Posters' },
  { id: 'banner', label: 'Banners' },
  { id: 'label', label: 'Labels & Print' },
  { id: 'branding', label: 'Logos & Branding' },
] as const;

const VIDEO_SUB_FILTERS = [
  { id: 'all', label: 'All Videos' },
  { id: '3d-simulation', label: '3D & Miniature' },
  { id: 'ai-3d', label: 'AI 3D Characters' },
  { id: 'saas-corporate', label: 'SaaS & Brand' },
  { id: 'reels', label: 'Social Reels' },
  { id: 'ads', label: 'App & Ad Spots' },
  { id: '2d-sketch-stock', label: '2D, Sketch & Stock' },
] as const;

export function ProjectGallery({
  projects,
  activeCategory,
  activeSubFilter = 'all',
  onSelectCategory,
  onSelectSubFilter,
  onSelectProject,
}: ProjectGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [localSub, setLocalSub] = useState(activeSubFilter);

  useEffect(() => {
    setLocalSub(activeSubFilter);
  }, [activeSubFilter]);

  const handleSubChange = (sub: string) => {
    setLocalSub(sub);
    if (onSelectSubFilter) onSelectSubFilter(sub);
  };

  const countByGroup = (groupId: string) => {
    if (groupId === 'all') return projects.length;
    return projects.filter((p) => p.workGroup === groupId).length;
  };

  const filteredProjects = projects.filter((p) => {
    const matchesPrimary = activeCategory === 'all' ? true : p.workGroup === activeCategory;
    const matchesSub =
      localSub === 'all'
        ? true
        : activeCategory === 'graphic'
        ? p.graphicSubType === localSub
        : activeCategory === 'old-portfolio'
        ? p.webSubType === localSub
        : activeCategory === 'video'
        ? p.videoSubType === localSub
        : true;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.client || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesPrimary && matchesSub && matchesSearch;
  });

  const activeSubFilters =
    activeCategory === 'graphic'
      ? { heading: 'Graphic Categories:', items: GRAPHIC_SUB_FILTERS }
      : activeCategory === 'old-portfolio'
      ? { heading: 'Web & GitHub:', items: WEB_SUB_FILTERS }
      : activeCategory === 'video'
      ? { heading: 'Video Categories:', items: VIDEO_SUB_FILTERS }
      : null;

  return (
    <section id="work" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <span>PORTFOLIO ARCHIVE · {projects.length} PROJECTS</span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Selected Works &amp; Case Studies
          </h1>
        </div>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Filter across <strong className="text-slate-200">Figma / UI/UX</strong>, <strong className="text-slate-200">Behance</strong>, <strong className="text-slate-200">Web Development</strong>, <strong className="text-slate-200">Graphic Design</strong>, and <strong className="text-slate-200">Video &amp; Motion</strong>.
        </p>
      </div>

      {/* Primary Discipline Tabs + Search */}
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onSelectCategory(tab.id);
                  handleSubChange('all');
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]'
                    : 'bg-[#131822] text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-[#0B0F17] text-slate-400'
                  }`}
                >
                  {countByGroup(tab.id)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Figma, Behance, poster..."
            className="w-full bg-[#131822] border border-slate-700/70 rounded-full pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#38BDF8] transition-colors"
          />
        </div>
      </div>

      {/* Contextual Sub-Categories (Web & GitHub / Graphic / Video) */}
      {activeSubFilters && (
        <div className="mb-8 p-3.5 rounded-2xl bg-[#131822]/80 border border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8] mr-2">
            {activeSubFilters.heading}
          </span>
          {activeSubFilters.items.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleSubChange(sub.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                localSub === sub.id
                  ? 'bg-[#38BDF8] text-[#0B0F17] font-bold'
                  : 'bg-[#0B0F17] text-slate-300 hover:text-white border border-slate-700/70'
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      <div className="border-b border-slate-800 mb-10" />

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 studio-card rounded-2xl p-8">
          <p className="text-slate-400 text-sm">No projects found matching this filter.</p>
          <button
            onClick={() => {
              onSelectCategory('all');
              handleSubChange('all');
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-9">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <InteractiveCard3D onClick={() => onSelectProject(project)} className="h-full">
                  <div className="group flex flex-col studio-card rounded-2xl overflow-hidden h-full">
                    <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden bg-[#090D16] border-b border-slate-800">
                      <ProjectVisualPreview
                        project={project}
                        type={project.previewType}
                        title={project.title}
                      />

                      <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
                        <span className="px-3 py-1 rounded-full bg-[#0B0F17]/85 backdrop-blur-md text-[11px] font-medium text-slate-100 border border-slate-700/70">
                          {project.categoryLabel}
                        </span>
                      </div>

                      {project.highlightStat && (
                        <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
                          <span className="px-3 py-1 rounded-full bg-[#2563EB] text-[10px] font-semibold text-white shadow-sm">
                            {project.highlightStat}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-5">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wider">
                          <span>{project.role}</span>
                          {project.client && (
                            <>
                              <span>•</span>
                              <span className="text-[#38BDF8]">{project.client}</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-slate-300 text-sm line-clamp-2 mt-2 leading-relaxed font-normal">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full bg-[#0B0F17] border border-slate-700/70 text-[11px] font-medium text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                        <div
                          className="flex flex-wrap gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.figmaUrl && (
                            <a
                              href={project.figmaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-full bg-[#0B0F17] hover:bg-[#2563EB] text-[11px] font-semibold text-slate-200 hover:text-white border border-slate-700 transition-colors"
                            >
                              Figma ↗
                            </a>
                          )}
                          {project.behanceUrl && (
                            <a
                              href={project.behanceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-full bg-[#0B0F17] hover:bg-[#2563EB] text-[11px] font-semibold text-slate-200 hover:text-white border border-slate-700 transition-colors"
                            >
                              Behance ↗
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-full bg-[#0B0F17] hover:bg-[#2563EB] text-[11px] font-semibold text-slate-200 hover:text-white border border-slate-700 transition-colors"
                            >
                              Live Website ↗
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-full bg-[#0B0F17] hover:bg-[#2563EB] text-[11px] font-semibold text-slate-200 hover:text-white border border-slate-700 transition-colors"
                            >
                              GitHub ↗
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] shrink-0">
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </InteractiveCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
