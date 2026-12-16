import React from 'react';
import { ContactForm } from '../components/ContactModal';
import { PageHeader } from '../components/PageBits';
import { site } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta('Contact', `Contact ${site.name} about a project, a role, design work or training.`);
  return (
    <>
      <PageHeader
        kicker="CONTACT"
        title="Let’s talk"
        intro="A project, a role, a design brief or a training request. I reply by email."
        toy="/images/purple_cube_10.png"
      />
      <section className="page-section">
        <div className="page-section-inner contact-layout">
          <div className="contact-details">
            <div>
              <span className="page-kicker">EMAIL</span>
              <a className="contact-big-link" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div>
              <span className="page-kicker">BASED IN</span>
              <p className="contact-detail-text">{site.location}</p>
            </div>
            <div>
              <span className="page-kicker">PROFILES</span>
              <ul className="contact-socials">
                {site.socials.map((s) => (
                  <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="contact-form-card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
