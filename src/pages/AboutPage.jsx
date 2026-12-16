import React from 'react';
import About from '../components/About';
import Stack from '../components/Stack';
import { PageHeader, CtaBand } from '../components/PageBits';
import { SectionHeading } from '../components/Kit';
import { site, experience, education } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta('About', `About ${site.name}: ${site.positioning}. Experience, education and tools.`);
  return (
    <>
      <PageHeader title="About Me" intro={site.positioning} />
      <About id="story" heading="My Story" cta={false} />

      <section className="page-band">
        <div className="gh-sheet page-sheet">
          <SectionHeading sub="Where I build and where I teach.">Experience</SectionHeading>
          <div className="exp-list">
            {experience.map((job) => (
              <div key={job.org} className="gh-frame exp-frame">
                <div className="gh-frame-inner exp-card">
                  <span className="exp-period">{job.period}</span>
                  <div>
                    <h3 className="exp-org">{job.org}</h3>
                    <p className="exp-role">{job.role}</p>
                    <p className="exp-note">{job.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="page-sub-block">
            <SectionHeading>Education</SectionHeading>
            <div className="gh-frame exp-frame exp-single">
              <div className="gh-frame-inner exp-card">
                <span className="exp-period">National Diploma</span>
                <div>
                  <h3 className="exp-org">{education.award}</h3>
                  <p className="exp-role">{education.school}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stack />
      <CtaBand title="Want the full CV?" text="Ask and I’ll send it by email, with references on request." />
    </>
  );
}
