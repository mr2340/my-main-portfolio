import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import { CtaBand } from '../components/PageBits';
import { projects } from '../data/projects';
import usePageMeta from '../hooks/usePageMeta';

const pillars = [
  { num: '01', title: 'I build software', text: 'Full-stack web platforms in PHP, Node.js and React, running in production.', to: '/projects/tngimpact', link: 'TNGImpact platform' },
  { num: '02', title: 'I explore applied AI', text: 'Retrieval-augmented study tools, and benchmarks that tell me honestly when my AI falls short.', to: '/projects/examos', link: 'ExamOS case study' },
  { num: '03', title: 'I design digital experiences', text: 'Interfaces, product flows and brand graphics, designed with the build in mind.', to: '/projects/catazet', link: 'Catazet AI' },
  { num: '04', title: 'I teach technology', text: 'Full-stack JavaScript, web fundamentals and UI/UX, taught through real projects.', to: '/teaching', link: 'Teaching' },
];

export default function Home() {
  const { openContact } = useOutletContext();
  usePageMeta(
    null,
    'Victor Awolola (Graphic Heart): software developer, applied AI builder, product and UI/UX designer, and technology educator based in Nigeria.'
  );

  return (
    <>
      <Hero onOpenContact={openContact} />

      <section className="pillars-section" aria-label="What I do">
        <div className="pillars-grid">
          {pillars.map((p) => (
            <Link key={p.num} to={p.to} className="pillar-card">
              <span className="pillar-num">{p.num}</span>
              <h2 className="pillar-title">{p.title}</h2>
              <p className="pillar-text">{p.text}</p>
              <span className="pillar-link">{p.link} →</span>
            </Link>
          ))}
        </div>
      </section>

      <Projects
        items={projects.filter((p) => p.featured)}
        kicker="SELECTED WORK"
        title="Featured projects"
        footer={
          <div className="section-more">
            <Link to="/projects" className="section-more-link">All projects →</Link>
          </div>
        }
      />

      <Testimonials limit={3} />
      <CtaBand />
    </>
  );
}
