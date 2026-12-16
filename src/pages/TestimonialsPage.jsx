import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import Testimonials from '../components/Testimonials';
import { PageHeader, CtaBand } from '../components/PageBits';
import usePageMeta from '../hooks/usePageMeta';

function Pending() {
  const { openContact } = useOutletContext();
  return (
    <section className="page-section">
      <div className="page-section-inner narrow">
        <div className="info-card">
          <h2 className="info-card-title">Endorsements are on their way</h2>
          <p className="info-card-text">
            I only publish an endorsement once the person has agreed to be named. While those are being confirmed, the
            clearest evidence is the work itself: read the <Link to="/projects/examos">ExamOS</Link> and{' '}
            <Link to="/projects/tngimpact">TNGImpact</Link> case studies.
          </p>
          <p className="info-card-text">
            Worked with me or learned with me?{' '}
            <button type="button" className="text-button" onClick={openContact}>Send a few words</button>.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function TestimonialsPage() {
  usePageMeta('Testimonials', 'What colleagues, clients and learners say about working and learning with Victor Awolola.');
  return (
    <>
      <PageHeader kicker="TESTIMONIALS" title="In their words" toy="/images/turquoise_star_7.png" />
      <Testimonials limit={99} title="Endorsements" emptyState={<Pending />} />
      <CtaBand />
    </>
  );
}
