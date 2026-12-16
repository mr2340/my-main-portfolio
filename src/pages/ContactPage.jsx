import React from 'react';
import { ContactForm } from '../components/ContactModal';
import { PageHeader } from '../components/PageBits';
import { site } from '../data/site';
import usePageMeta from '../hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta('Contact', `Contact ${site.name} about a project, a role, design work or training.`);
  return (
    <>
      <PageHeader title="Contact Me" intro="A project, a role, a design brief or a training request. I reply by email." />
      <section className="page-band">
        <div className="gh-sheet page-sheet contact-layout">
          <div className="contact-details">
            <div>
              <h3 className="footer-col-title">Email</h3>
              <a className="contact-big-link" href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div>
              <h3 className="footer-col-title">Based in</h3>
              <p className="contact-detail-text">{site.location}</p>
            </div>
            <div>
              <h3 className="footer-col-title">Social</h3>
              <ul className="contact-socials">
                {site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            </div>
          </div>
          <div className="gh-frame contact-form-frame">
            <div className="gh-frame-inner contact-form-inner"><ContactForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
