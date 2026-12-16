import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, CtaBand } from '../components/PageBits';
import usePageMeta from '../hooks/usePageMeta';

const roles = [
  {
    org: 'GHD Learn',
    role: 'Full-Stack JavaScript Instructor',
    text: 'Project-based teaching of web development, from HTML and CSS to JavaScript, React and APIs. ExamOS, my AI study platform, was built for GHD Learn’s students.',
  },
  {
    org: 'Classic System Infotech',
    role: 'Programming and UI/UX instruction · Oct 2026 – present',
    text: 'Teaching programming fundamentals and interface design to learners.',
  },
];

const tracks = [
  {
    title: 'Web development',
    length: '4-month programme',
    topics: ['HTML & CSS', 'JavaScript', 'React', 'Responsive web', 'APIs', 'AI-assisted coding'],
  },
  {
    title: 'UI/UX design',
    length: '2-month programme',
    topics: ['Figma', 'UI design', 'UX research', 'Wireframing', 'Prototyping', 'AI design tools'],
  },
  {
    title: 'AI video & motion design',
    length: 'Short class and weekend bootcamp',
    topics: ['AI video generation', 'Kinetic typography', 'Photoshop & After Effects compositing', 'Sound sync and reel editing'],
  },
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
      <PageHeader
        kicker="TEACHING"
        title="I teach what I build"
        intro="Full-stack JavaScript, web fundamentals, UI/UX and AI-assisted creative work, taught through real projects."
        toy="/images/yellow_cube_9.png"
      />

      <section className="page-section">
        <div className="page-section-inner">
          <span className="page-kicker">ROLES</span>
          <h2 className="section-title">Where I teach</h2>
          <div className="card-grid two">
            {roles.map((r) => (
              <div key={r.org} className="info-card">
                <h3 className="info-card-title">{r.org}</h3>
                <p className="info-card-sub">{r.role}</p>
                <p className="info-card-text">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section is-tinted">
        <div className="page-section-inner">
          <span className="page-kicker">CURRICULUM</span>
          <h2 className="section-title">What I teach</h2>
          <div className="card-grid three">
            {tracks.map((t) => (
              <div key={t.title} className="info-card">
                <h3 className="info-card-title">{t.title}</h3>
                <p className="info-card-sub">{t.length}</p>
                <ul className="topic-list">{t.topics.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner two-col">
          <div>
            <span className="page-kicker">APPROACH</span>
            <h2 className="section-title">How I teach</h2>
          </div>
          <ol className="principles">
            {principles.map(([title, text], i) => (
              <li key={title}>
                <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="timeline-org">{title}</h3>
                  <p className="timeline-note">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section is-tinted">
        <div className="page-section-inner">
          <span className="page-kicker">PROGRAMME MATERIALS</span>
          <h2 className="section-title">Class flyers I designed</h2>
          <p className="section-lead">
            Built with my own Photoshop automation pipeline,{' '}
            <Link to="/projects/ghd-design-intelligence">GHD Design Intelligence</Link>.
          </p>
          <div className="card-grid three">
            {materials.map((m) => (
              <figure key={m.src} className="cs-figure">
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
