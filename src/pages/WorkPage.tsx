import React, { useState, useEffect } from 'react';
import { ProjectGallery } from '../components/ProjectGallery';
import { SystemAndPhotoShowcase } from '../components/SystemAndPhotoShowcase';
import { PROJECTS_DATA, Project } from '../data/projectsData';
import { useRouter } from '../context/RouterContext';

interface WorkPageProps {
  onSelectProject: (project: Project) => void;
}

export function WorkPage({ onSelectProject }: WorkPageProps) {
  const { search } = useRouter();
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSubFilter, setActiveSubFilter] = useState('all');

  useEffect(() => {
    const params = new URLSearchParams(search);
    const tab = params.get('tab');
    const sub = params.get('sub');
    const legacyCat = params.get('category');

    if (
      tab === 'figma' ||
      tab === 'behance' ||
      tab === 'old-portfolio' ||
      tab === 'graphic' ||
      tab === 'video' ||
      tab === 'all'
    ) {
      setActiveCategory(tab);
      setActiveSubFilter(sub || 'all');
    } else if (tab === 'web-dev') {
      setActiveCategory('old-portfolio');
      setActiveSubFilter(sub || 'all');
    } else if (legacyCat) {
      if (legacyCat === 'ui-ux') setActiveCategory('figma');
      else if (legacyCat === 'motion' || legacyCat === 'video') setActiveCategory('video');
      else if (legacyCat === 'branding' || legacyCat === 'social-media') setActiveCategory('graphic');
      else setActiveCategory('all');
      setActiveSubFilter('all');
    }
  }, [search]);

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS_DATA.find((p) => p.id === id);
    if (found) onSelectProject(found);
  };

  return (
    <div className="pt-16">
      <ProjectGallery
        projects={PROJECTS_DATA}
        activeCategory={activeCategory}
        activeSubFilter={activeSubFilter}
        onSelectCategory={setActiveCategory}
        onSelectSubFilter={setActiveSubFilter}
        onSelectProject={onSelectProject}
      />

      <SystemAndPhotoShowcase onSelectProjectById={handleSelectProjectById} />
    </div>
  );
}
