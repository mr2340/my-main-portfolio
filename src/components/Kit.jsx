import React from 'react';
import { Link } from 'react-router-dom';

const icons = {
  'arrow-d': <><line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" /></>,
  'arrow-dl': <><line x1="17" y1="7" x2="7" y2="17" /><polyline points="17 17 7 17 7 7" /></>,
  'arrow-r': <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
  'arrow-ur': <><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  doc: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></>,
};

// White pill with a soft lavender ring; a black icon circle flips in on hover.
export function RingPill({ label, to, href, onClick, icon = 'arrow-r', size = 'lg', className = '' }) {
  const inner = (
    <>
      <span className="ring-pill-label">{label}</span>
      <span className="ring-pill-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
      </span>
    </>
  );
  const cls = `ring-pill ring-pill-${size} ${className}`;
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{inner}</a>;
  return <button type="button" onClick={onClick} className={cls}>{inner}</button>;
}

export function SectionHeading({ children, as: Tag = 'h2', sub }) {
  return (
    <div className="gh-heading-wrap">
      <Tag className="gh-heading">{children}</Tag>
      {sub && <p className="gh-heading-sub">{sub}</p>}
    </div>
  );
}

// "Need something more?" call-to-action row used across pages.
export function NeedMore({ onOpenContact, title = 'Need something more?', text = 'I craft custom plans to fit your project’s specific needs. Contact me for a quote!' }) {
  return (
    <div className="need-more">
      <div className="need-more-copy">
        <h3 className="need-more-title">{title}</h3>
        <p className="need-more-text">{text}</p>
      </div>
      <RingPill label="Book a Call" icon="phone" onClick={onOpenContact} />
    </div>
  );
}
