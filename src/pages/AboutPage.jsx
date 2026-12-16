import React from 'react';
import { useOutletContext } from 'react-router-dom';
import About from '../components/About';
import Stack from '../components/Stack';
import { PageHeader, CtaBand } from '../components/PageBits';
import { site, experience, education } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function AboutPage() {
  const { openContact } = useOutletContext();
  usePageMeta('About', `About ${site.name}: ${site.positioning}. Experience, education and tools.`);

  return (
    <>
      <PageHeader kicker="ABOUT" title={site.name} intro={site.positioning} toy="/images/blue_pyramid_11.png" />
      <About onOpenContact={openContact} />

      <section className="page-section">
        <div className="page-section-inner two-col">
          <div>
            <span className="page-kicker">EXPERIENCE</span>
            <h2 className="section-title">Where I work</h2>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.org} className="timeline-item">
                <span className="timeline-period">{job.period}</span>
                <h3 className="timeline-org">{job.org}</h3>
                <p className="timeline-role">{job.role}</p>
                <p className="timeline-note">{job.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section is-tinted">
        <div className="page-section-inner two-col">
          <div>
            <span className="page-kicker">EDUCATION</span>
            <h2 className="section-title">Study</h2>
          </div>
          <div className="timeline-item">
            <h3 className="timeline-org">{education.award}</h3>
            <p className="timeline-role">{education.school}</p>
          </div>
        </div>
      </section>

      <Stack />
      <CtaBand title="Want the full CV?" text="Ask and I’ll send it by email, with references on request." />
    </>
  );
}
