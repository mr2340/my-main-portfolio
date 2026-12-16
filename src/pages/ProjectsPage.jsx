import React from 'react';
import Projects from '../components/Projects';
import { PageHeader, CtaBand } from '../components/PageBits';
import { projects } from '../data/projects';
import usePageMeta from '../hooks/usePageMeta';

export default function ProjectsPage() {
  usePageMeta('Projects', 'Case studies and projects by Victor Awolola: ExamOS, TNGImpact, an AI reliability lab, Catazet AI and more.');
  return (
    <>
      <PageHeader title="Projects" intro="Every project is labelled with where it really stands: completed, working prototype or in development." />
      <Projects id="case-studies" heading="Case Studies" items={projects.filter((p) => p.caseStudy)} />
      <Projects id="more-work" heading="More Work" items={projects.filter((p) => !p.caseStudy)} />
      <CtaBand />
    </>
  );
}
