import React, { useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProject, projects } from '../data/projects';
import { ProjectCover } from '../components/Projects';
import { CtaBand } from '../components/PageBits';
import usePageMeta from '../hooks/usePageMeta';
import NotFound from './NotFound';

gsap.registerPlugin(ScrollTrigger);

function ExternalLinks({ links }) {
  if (!links?.length) return null;
  return (
    <div className="cs-links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="cs-link-pill">
          {l.label} ↗
        </a>
      ))}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const ref = useRef(null);

  usePageMeta(project ? project.title : 'Project not found', project ? project.tagline : 'This project does not exist.');

  useLayoutEffect(() => {
    if (!project || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.cs-anim', { y: 28, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', clearProps: 'all' });
      gsap.utils.toArray('.cs-block').forEach((el) => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'all' });
      });
    }, ref);
    return () => ctx.revert();
  }, [slug]);

  if (!project) return <NotFound />;

  const cs = project.caseStudy;
  // Don't repeat the cover image in the evidence gallery.
  const evidence = (cs?.media || []).filter((m) => m.src !== project.image);
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article ref={ref} className="cs-page" style={{ '--cs-accent': project.accent }}>
      <header className="cs-hero">
        <Link to="/projects" className="cs-back cs-anim">← All projects</Link>
        <div className="cs-meta cs-anim">
          <span className="project-status-tag">{project.status}</span>
          <span className="cs-meta-text">{project.category}</span>
          <span className="cs-meta-text">{project.year}</span>
        </div>
        <h1 className="cs-title cs-anim">{project.title}</h1>
        <p className="cs-tagline cs-anim">{project.tagline}</p>
        <div className="cs-anim"><ExternalLinks links={project.links} /></div>
      </header>

      <div className="cs-cover cs-anim">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || ''}
            className={project.image.endsWith('.svg') ? 'is-diagram' : ''}
            decoding="async"
          />
        ) : (
          <ProjectCover project={project} />
        )}
      </div>

      <div className="cs-body">
        <aside className="cs-facts cs-block">
          <dl>
            <dt>Context</dt>
            <dd>{project.context}</dd>
            {cs?.role && (<><dt>My role</dt><dd>{cs.role}</dd></>)}
            <dt>Stack</dt>
            <dd>
              <ul className="cs-stack">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </dd>
          </dl>
        </aside>

        <div className="cs-main">
          {cs?.problem && (
            <section className="cs-block">
              <h2 className="cs-h2">The problem</h2>
              <p className="cs-p">{cs.problem}</p>
            </section>
          )}

          {cs?.sections.map((sec) => (
            <section key={sec.heading} className="cs-block">
              <h2 className="cs-h2">{sec.heading}</h2>
              {sec.body && <p className="cs-p">{sec.body}</p>}
              {sec.list && (
                <ul className="cs-list">{sec.list.map((item) => <li key={item}>{item}</li>)}</ul>
              )}
              {sec.link && <Link to={sec.link.to} className="cs-inline-link">{sec.link.label} →</Link>}
            </section>
          ))}

          {!cs && project.summaryPoints && (
            <section className="cs-block">
              <h2 className="cs-h2">Highlights</h2>
              <ul className="cs-list">{project.summaryPoints.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}

          {evidence.length > 0 && (
            <section className="cs-block">
              <h2 className="cs-h2">Evidence</h2>
              <div className={`cs-media ${evidence.length > 1 ? 'is-grid' : ''}`}>
                {evidence.map((m) => (
                  <figure key={m.src} className="cs-figure">
                    <img src={m.src} alt={m.caption} loading="lazy" decoding="async" />
                    <figcaption><strong>{m.kind}.</strong> {m.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {cs?.limits?.length > 0 && (
            <section className="cs-block cs-limits">
              <h2 className="cs-h2">Limits and what’s next</h2>
              <ul className="cs-list">{cs.limits.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
        </div>
      </div>

      <nav className="cs-next" aria-label="Next project">
        <span className="page-kicker">NEXT PROJECT</span>
        <Link to={`/projects/${next.slug}`} className="cs-next-link">{next.title} →</Link>
      </nav>

      <CtaBand />
    </article>
  );
}
