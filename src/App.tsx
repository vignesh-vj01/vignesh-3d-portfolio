import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/common/CustomCursor';
import { RouterProvider, useRouter } from './context/RouterContext';
import { HomePage } from './pages/HomePage';
import { PROJECTS_DATA, Project, RESUME_INFO } from './data/projectsData';
import { Bot } from 'lucide-react';

const ParticleBackground = lazy(() =>
  import('./components/canvas/ParticleBackground').then((m) => ({ default: m.ParticleBackground }))
);
const AiAssistantModal = lazy(() =>
  import('./components/AiAssistantModal').then((m) => ({ default: m.AiAssistantModal }))
);
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const Studio3DPage = lazy(() => import('./pages/Studio3DPage').then((m) => ({ default: m.Studio3DPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6" role="status" aria-live="polite">
      <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#131822] border border-slate-800 text-xs font-medium text-slate-300">
        <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
        <span>Loading view...</span>
      </div>
    </div>
  );
}

function getRouteMeta(path: string) {
  if (path.startsWith('/work/')) {
    const id = path.replace('/work/', '').trim();
    const project = PROJECTS_DATA.find((p) => p.id === id);
    if (project) {
      return {
        title: `${project.title} | ${RESUME_INFO.name}`,
        description: project.description,
        canonical: `${RESUME_INFO.siteUrl}/work/${project.id}`,
      };
    }
  }
  if (path === '/work') {
    return {
      title: `Work Archive | ${RESUME_INFO.name} — UI/UX, Web, Graphic & 3D Motion`,
      description: 'Browse Vigneshraj’s curated Figma UI/UX, Behance branding, web development, graphic design, and 3D motion projects.',
      canonical: `${RESUME_INFO.siteUrl}/work`,
    };
  }
  if (path === '/3d-studio') {
    return {
      title: `3D Studio & Motion Reels | ${RESUME_INFO.name}`,
      description: 'Interactive 3D showcase frames, 3D animations, SaaS explainers, and motion commercial reels by Vigneshraj S.',
      canonical: `${RESUME_INFO.siteUrl}/3d-studio`,
    };
  }
  if (path === '/about') {
    return {
      title: `About & Resume | ${RESUME_INFO.name} — UI/UX & Creative Designer`,
      description: 'Experience across CPF Aqua, Moren EdTech, and RURUTEK Pvt Ltd, technical & creative skills, education, and downloadable resume PDF.',
      canonical: `${RESUME_INFO.siteUrl}/about`,
    };
  }
  if (path === '/contact') {
    return {
      title: `Contact | ${RESUME_INFO.name} — UI/UX, Graphic & 3D Motion Designer`,
      description: 'Get in touch with Vigneshraj S via email, phone, Behance, GitHub, or LinkedIn for creative design and frontend roles.',
      canonical: `${RESUME_INFO.siteUrl}/contact`,
    };
  }
  return {
    title: 'Vigneshraj S | UI/UX & Creative Designer | 3D Motion & Web',
    description:
      "Explore Vigneshraj's portfolio featuring UI/UX design, creative design, graphic branding, 3D motion graphics, video production and web development.",
    canonical: `${RESUME_INFO.siteUrl}/`,
  };
}

function PortfolioShell() {
  const { path, navigate } = useRouter();
  const [isAiOpen, setIsAiOpen] = useState(false);

  useEffect(() => {
    const meta = getRouteMeta(path);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);
  }, [path]);

  const handleSelectProject = (project: Project) => {
    navigate(`/work/${project.id}`);
  };

  const renderPage = () => {
    if (path.startsWith('/work/')) {
      const projectId = path.replace('/work/', '').trim();
      return <ProjectDetailPage projectId={projectId} />;
    }
    if (path === '/work') {
      return <WorkPage onSelectProject={handleSelectProject} />;
    }
    if (path === '/3d-studio') {
      return <Studio3DPage onSelectProject={handleSelectProject} />;
    }
    if (path === '/about') {
      return <AboutPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onSelectProject={handleSelectProject} onOpenAI={() => setIsAiOpen(true)} />;
  };

  return (
    <div className="min-h-screen relative text-[#F8FAFC] bg-[#0B0F17] studio-ambient-bg overflow-x-hidden font-sans selection:bg-[#2563EB] selection:text-white flex flex-col">
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <CustomCursor />

      <Navbar onOpenAI={() => setIsAiOpen(true)} />

      <main className="relative z-10 flex-1 flex flex-col">
        <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
      </main>

      <Footer />

      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setIsAiOpen(true)}
          aria-label="Open Portfolio Assistant"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          title="Ask about Vigneshraj"
        >
          <Bot className="w-4 h-4" />
          <span className="font-heading tracking-tight">Ask AI</span>
        </button>
      </div>

      {isAiOpen && (
        <Suspense fallback={null}>
          <AiAssistantModal
            isOpen={isAiOpen}
            onClose={() => setIsAiOpen(false)}
            onFilterCategory={(catId) => {
              navigate(`/work?tab=${encodeURIComponent(catId)}`);
            }}
            onSelectProject={(project) => handleSelectProject(project)}
          />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <PortfolioShell />
    </RouterProvider>
  );
}

export default App;
