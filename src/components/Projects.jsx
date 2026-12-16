import React, { useState, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects as allProjects } from '../data/projects';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

// Typographic cover used when a project has no genuine screenshot yet.
export function ProjectCover({ project }) {
  return (
    <div className="project-cover" style={{ '--cover': project.accent }}>
      <span className="project-cover-context">{project.context}</span>
      <span className="project-cover-title">{project.title}</span>
      <span className="project-cover-stack">{project.stack.slice(0, 3).join(' · ')}</span>
    </div>
  );
}

export default function Projects({
  items = allProjects,
  kicker = 'SELECTED WORK',
  title = 'Featured Projects',
  footer = null,
}) {
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.project-item-block', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [items]);

  return (
    <section id="projects" ref={sectionRef} className="projects-grid-section">
      <div className="container">
        <div className="projects-section-header">
          <span className="projects-kicker">{kicker}</span>
          <h2 className="projects-section-title">{title}</h2>
        </div>

        <div className="projects-two-col-grid">
          {items.map((project) => (
            <article
              key={project.slug}
              className="project-item-block"
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
            >
              <div className="project-title-meta">
                <div className="project-meta-top-row">
                  <span className="project-tag-muted">{project.category}</span>
                  <span className="project-meta-pills">
                    <span className="project-status-tag">{project.status}</span>
                    <span className="project-year-tag">{project.year}</span>
                  </span>
                </div>
                <h3 className="project-display-name">
                  <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="project-tagline">{project.tagline}</p>
              </div>

              <Link to={`/projects/${project.slug}`} className="project-interactive-frame" tabIndex={-1} aria-hidden="true">
                {project.image ? (
                  <img
                    src={project.image}
                    alt=""
                    className={`project-preview-img ${project.image.endsWith('.svg') ? 'is-diagram' : ''}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <ProjectCover project={project} />
                )}
                <div className={`project-hover-pill ${hoveredSlug === project.slug ? 'visible' : ''}`}>
                  <span className="view-project-label">{project.caseStudy ? 'Read case study' : 'View project'}</span>
                  <span className="view-project-arrow-circle">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {footer}
      </div>
    </section>
  );
}
