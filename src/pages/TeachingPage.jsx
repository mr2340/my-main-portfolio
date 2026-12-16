import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, CtaBand } from '../components/PageBits';
import { SectionHeading } from '../components/Kit';
import usePageMeta from '../hooks/usePageMeta';

const roles = [
  { org: 'GHD Learn', role: 'Full-Stack JavaScript Instructor', text: 'Project-based teaching of web development, from HTML and CSS to JavaScript, React and APIs. ExamOS, my AI study platform, was built for GHD Learn’s students.' },
  { org: 'Classic System Infotech', role: 'Programming and UI/UX instruction · Oct 2026 – present', text: 'Teaching programming fundamentals and interface design to learners.' },
];

const tracks = [
  { title: 'Web Development', length: '4-month programme', tone: 'orange', topics: ['HTML & CSS', 'JavaScript', 'React', 'Responsive web', 'APIs', 'AI-assisted coding'] },
  { title: 'UI/UX Design', length: '2-month programme', tone: 'blue', topics: ['Figma', 'UI design', 'UX research', 'Wireframing', 'Prototyping', 'AI design tools'] },
  { title: 'AI Video & Motion', length: 'Class and weekend bootcamp', tone: 'orange', topics: ['AI video generation', 'Kinetic typography', 'Photoshop & After Effects compositing', 'Sound sync and reel editing'] },
];

const principles = [
  ['Project-based', 'Every programme is built around real projects that learners ship, not notes they collect.'],
  ['Mentorship and peer projects', 'Learners get one-to-one mentoring and build projects alongside their peers.'],
  ['AI as part of the toolkit', 'AI-assisted coding and AI design tools are taught inside the curriculum, next to the fundamentals.'],
];

const materials = [
  { src: '/work/design-webdev-flyer.png', caption: 'Web development programme' },
  { src: '/work/design-uiux-flyer.png', caption: 'UI/UX programme' },
  { src: '/work/design-ai-motion-flyer.png', caption: 'AI motion graphics class' },
];

export default function TeachingPage() {
  usePageMeta('Teaching', 'Victor Awolola teaches full-stack JavaScript at GHD Learn, plus programming, UI/UX and AI motion design.');
  return (
    <>
      <PageHeader title="Teaching" intro="I teach what I build: full-stack JavaScript, web fundamentals, UI/UX and AI-assisted creative work." />

      <section className="page-band">
        <div className="gh-sheet page-sheet">
          <SectionHeading>Where I Teach</SectionHeading>
          <div className="exp-list">
            {roles.map((r) => (
              <div key={r.org} className="gh-frame exp-frame">
                <div className="gh-frame-inner exp-card">
                  <span className="exp-period">{r.role}</span>
                  <div>
                    <h3 className="exp-org">{r.org}</h3>
                    <p className="exp-note">{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band is-canvas">
        <SectionHeading>What I Teach</SectionHeading>
        <div className="track-grid">
          {tracks.map((t) => (
            <div key={t.title} className="gh-frame is-soft plan-frame">
              <div className="gh-frame-inner plan-card">
                <h3 className="plan-name">{t.title}</h3>
                <p className={`track-length is-${t.tone}`}>{t.length}</p>
                <ul className="plan-features">
                  {t.topics.map((x) => <li key={x}><span className="teal-dot" aria-hidden="true" />{x}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-band is-canvas">
        <SectionHeading>How I Teach</SectionHeading>
        <div className="principle-list">
          {principles.map(([title, text], i) => (
            <div key={title} className="service-row-inner principle-row">
              <div className="service-meta">
                <span className="service-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="service-title">{title}</h3>
              </div>
              <p className="service-text">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-band">
        <div className="gh-sheet page-sheet">
          <SectionHeading sub={<>Built with my own Photoshop automation pipeline, <Link to="/projects/ghd-design-intelligence">GHD Design Intelligence</Link>.</>}>
            Programme Materials
          </SectionHeading>
          <div className="material-grid">
            {materials.map((m) => (
              <figure key={m.src} className="gh-frame is-grey material-frame">
                <img src={m.src} alt={m.caption} loading="lazy" decoding="async" />
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Training for you or your team?" text="Tell me who is learning and what they need to build, and I’ll propose a plan." />
    </>
  );
}
