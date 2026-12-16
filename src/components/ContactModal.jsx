import React, { useEffect, useState } from 'react';
import { X, Send, Mail } from 'lucide-react';
import { site } from '../data/site';
import './ContactModal.css';

const interests = [
  'Full-stack web development',
  'Backend & API development',
  'Applied AI integration & automation',
  'UI/UX & product design',
  'Graphic design & creative technology',
  'Technical training & mentoring',
  'Full-time or contract role',
];

const scopes = ['Not sure yet', 'Small project', 'Medium project', 'Large project', 'Ongoing role', 'Training or workshop'];

// The form does not send anything to a server. It opens the visitor's own
// email app with the message filled in, addressed to the owner.
export function ContactForm({ onSent }) {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', service: interests[0], scope: scopes[0], message: '' });
  const update = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `[Portfolio] ${formData.service} — ${formData.name}`;
    const body = [
      formData.message,
      '',
      `Name: ${formData.name}`,
      `Reply to: ${formData.email}`,
      `Area: ${formData.service}`,
      `Scope: ${formData.scope}`,
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    onSent?.();
  };

  if (sent) {
    return (
      <div className="success-state-container" role="status">
        <div className="success-icon-wrapper">
          <Mail size={52} color="var(--accent-primary, #7546D8)" />
        </div>
        <h3 className="success-title">Your email app should now be open</h3>
        <p className="success-text">
          Your message is filled in and ready to send. If nothing opened, email me directly at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button type="button" className="btn-secondary" onClick={() => setSent(false)}>Edit message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="form-group-row">
        <div className="form-group">
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" type="text" required autoComplete="name" value={formData.name} onChange={update('name')} />
        </div>
        <div className="form-group">
          <label htmlFor="contact-email">Your email</label>
          <input id="contact-email" type="email" required autoComplete="email" value={formData.email} onChange={update('email')} />
        </div>
      </div>
      <div className="form-group-row">
        <div className="form-group">
          <label htmlFor="contact-service">Area of interest</label>
          <select id="contact-service" value={formData.service} onChange={update('service')}>
            {interests.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="contact-scope">Scope</label>
          <select id="contact-scope" value={formData.scope} onChange={update('scope')}>
            {scopes.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="contact-message">Project or enquiry details</label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="What are you building, and by when?"
          value={formData.message}
          onChange={update('message')}
        />
      </div>
      <button type="submit" className="btn-primary w-full" style={{ padding: '16px' }}>
        <span>Write the email</span>
        <Send size={16} />
      </button>
      <p className="contact-form-note">This opens your own email app; nothing is stored on this site.</p>
    </form>
  );
}

export default function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="contact-modal-backdrop" onClick={onClose} data-lenis-prevent>
      <div
        className="contact-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="contact-close-btn" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <div className="contact-modal-header">
          <span className="pill-badge">LET'S TALK</span>
          <h2 id="contact-modal-title" className="contact-modal-title">Work with {site.name}</h2>
          <p className="contact-modal-subtitle">
            A project, a role, a design brief or a training request. Tell me what you need and I’ll reply by email.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
