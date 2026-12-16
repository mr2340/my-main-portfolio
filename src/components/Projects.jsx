import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects as allProjects } from '../data/projects';
import { RingPill, SectionHeading } from './Kit';
import './Projects.css';

// Typographic cover used until a project has a genuine screenshot.
export function ProjectCover({ project }) {
  return (
    <div className="project-cover" style={{ '--cover': project.accent }}>
      <span className="project-cover-context">{project.context}</span>
      <span className="project-cover-title">{project.title}</span>
      <span className="project-cover-stack">{project.stack.slice(0, 3).join(' · ')}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  const frameRef = useRef(null);
  const [pill, setPill] = useState({ x: 0, y: 0, on: false });

  const move = (e) => {
    const r = frameRef.current.getBoundingClientRect();
    setPill({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
  };

  return (
    <article className="project-card">
      <Link
        to={`/projects/${project.slug}`}
        className="gh-frame is-grey project-frame"
        ref={frameRef}
        onMouseMove={move}
        onMouseLeave={() => setPill((p) => ({ ...p, on: false }))}
        aria-label={`${project.title}: ${project.caseStudy ? 'read case study' : 'view project'}`}
      >
        <div className="project-media">
          {project.image ? (
            <img src={project.image} alt="" loading="lazy" decoding="async" className={project.image.endsWith('.svg') ? 'is-diagram' : ''} />
          ) : (
            <ProjectCover project={project} />
          )}
        </div>
        <span className={`project-pill ${pill.on ? 'is-on' : ''}`} style={{ left: pill.x, top: pill.y }} aria-hidden="true">
          View Project
          <span className="project-pill-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </span>
        </span>
      </Link>
      <span className="project-category">{project.category} · {project.status}</span>
      <h3 className="project-title"><Link to={`/projects/${project.slug}`}>{project.title} - {project.short}</Link></h3>
    </article>
  );
}

export default function Projects({ items = allProjects, heading = 'Projects', showMore = false, id = 'projects' }) {
  return (
    <section id={id} className="projects-section">
      {heading && <SectionHeading>{heading}</SectionHeading>}
      <div className="projects-grid">
        {items.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
      {showMore && (
        <div className="projects-more">
          <RingPill label="View More" icon="arrow-dl" to="/projects" />
        </div>
      )}
    </section>
  );
}
