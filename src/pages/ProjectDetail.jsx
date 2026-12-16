import React, { useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProject, projects } from '../data/projects';
import { ProjectCover } from '../components/Projects';
import { prefersReducedMotion } from '../lib/motion';
import usePageMeta from '../hooks/usePageMeta';
import NotFound from './NotFound';
import './ProjectDetail.css';

gsap.registerPlugin(ScrollTrigger);

// One image slot: a genuine image, or a labelled placeholder until it is captured.
function Shot({ item, accent, tall }) {
  return (
    <figure className={`cs-shot ${tall ? 'is-tall' : ''}`}>
      <div className="cs-shot-media" style={{ '--cs-accent': accent }}>
        {item.src ? (
          <img src={item.src} alt={item.caption} loading="lazy" decoding="async" className={item.src.endsWith('.svg') ? 'is-diagram' : ''} />
        ) : (
          <div className="cs-shot-pending"><span>{item.caption}</span><small>Screenshot coming soon</small></div>
        )}
      </div>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

function Gallery({ items, accent }) {
  if (!items.length) return null;
  return (
    <div className="cs-gallery">
      {items.map((item, i) => <Shot key={item.caption} item={item} accent={accent} tall={i % 2 === 1} />)}
    </div>
  );
}

function Rows({ rows }) {
  return (
    <div className="cs-rows">
      {rows.map(([label, value]) => (
        <div key={label} className="cs-row">
          <span className="cs-row-label">{label}</span>
          <div className="cs-row-value">{value}</div>
        </div>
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
      gsap.from('.cs-reveal-first', { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'all' });
      gsap.utils.toArray('.cs-reveal').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      gsap.to('.cs-hero-media', { scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.cs-hero', start: 'top top', end: 'bottom top', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, [slug]);

  if (!project) return <NotFound />;

  const cs = project.caseStudy;
  const gallery = (project.gallery || []).filter((g) => g.src !== project.image);
  const firstShots = gallery.slice(0, 2);
  const laterShots = gallery.slice(2);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const overview = [
    ['Overview', <p key="o">{cs?.problem || project.tagline}</p>],
    ...(cs?.role ? [['My role', <p key="r">{cs.role}</p>]] : []),
    ['Status', <p key="s">{project.status} · {project.year} · {project.context}</p>],
    ['Stack', <p key="t">{project.stack.join(', ')}</p>],
  ];

  return (
    <article ref={ref} className="cs" style={{ '--cs-accent': project.accent }}>
      <header className="cs-head">
        <Link to="/projects" className="cs-label cs-reveal-first">{project.title}</Link>
        <h1 className="cs-title cs-reveal-first">{project.tagline}</h1>
      </header>

      <div className="cs-hero cs-reveal-first">
        <div className="cs-hero-media">
          {project.image ? (
            <img src={project.image} alt={project.imageAlt || ''} className={project.image.endsWith('.svg') ? 'is-diagram' : ''} decoding="async" />
          ) : (
            <ProjectCover project={project} />
          )}
        </div>
      </div>

      <section className="cs-block cs-reveal">
        <h2 className="cs-h2">Product overview</h2>
        <Rows rows={overview} />
      </section>

      {firstShots.length > 0 && <div className="cs-reveal"><Gallery items={firstShots} accent={project.accent} /></div>}

      {cs?.sections.map((sec, i) => (
        <React.Fragment key={sec.heading}>
          <section className="cs-block cs-reveal">
            <h2 className="cs-h2">{sec.heading}</h2>
            <div className="cs-split">
              <span className="cs-row-label">{String(i + 1).padStart(2, '0')}</span>
              <div className="cs-split-body">
                {sec.body && <p className="cs-lead">{sec.body}</p>}
                {sec.list && <ul className="cs-bullets">{sec.list.map((item) => <li key={item}>{item}</li>)}</ul>}
                {sec.link && <Link to={sec.link.to} className="cs-underline">{sec.link.label}</Link>}
              </div>
            </div>
          </section>
          {i === 0 && laterShots.length > 0 && <div className="cs-reveal"><Gallery items={laterShots} accent={project.accent} /></div>}
        </React.Fragment>
      ))}

      {!cs && laterShots.length > 0 && <div className="cs-reveal"><Gallery items={laterShots} accent={project.accent} /></div>}

      {!cs && project.summaryPoints && (
        <section className="cs-block cs-reveal">
          <h2 className="cs-h2">Highlights</h2>
          <div className="cs-split">
            <span className="cs-row-label">01</span>
            <ul className="cs-bullets">{project.summaryPoints.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>
      )}

      {cs?.limits?.length > 0 && (
        <section className="cs-block cs-reveal">
          <h2 className="cs-h2">Limits and what’s next</h2>
          <Rows rows={cs.limits.map((l, i) => [`Note ${String(i + 1).padStart(2, '0')}`, <p key={l}>{l}</p>])} />
        </section>
      )}

      {project.links?.length > 0 && (
        <div className="cs-links cs-reveal">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="cs-underline">{l.label}</a>
          ))}
        </div>
      )}

      <Link to={`/projects/${next.slug}`} className="cs-next" aria-label={`Next project: ${next.title}`}>
        <span className="cs-next-name">Next: {next.title}</span>
        <span className="cs-next-marquee" aria-hidden="true">
          <span className="cs-next-track">
            {Array.from({ length: 6 }).map((_, i) => <span key={i}>Next project</span>)}
          </span>
        </span>
      </Link>
    </article>
  );
}
