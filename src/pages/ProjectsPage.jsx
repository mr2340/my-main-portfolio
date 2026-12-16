import React from 'react';
import Projects from '../components/Projects';
import { PageHeader, CtaBand } from '../components/PageBits';
import { projects } from '../data/projects';
import usePageMeta from '../hooks/usePageMeta';

export default function ProjectsPage() {
  usePageMeta('Projects', 'Case studies and projects by Victor Awolola: ExamOS, TNGImpact, an AI reliability lab, Catazet AI and more.');
  const studies = projects.filter((p) => p.caseStudy);
  const more = projects.filter((p) => !p.caseStudy);

  return (
    <>
      <PageHeader
        kicker="WORK"
        title="Projects"
        intro="Each project is labelled with where it really stands: completed, working prototype or in development."
        toy="/images/orange_pyramid_4.png"
      />
      <Projects items={studies} kicker="CASE STUDIES" title="In depth" />
      <Projects items={more} kicker="MORE WORK" title="Shorter projects" />
      <CtaBand />
    </>
  );
}
