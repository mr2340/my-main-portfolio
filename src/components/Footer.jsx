import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site';
import './Footer.css';

export default function Footer({ onOpenContact }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [dot, setDot] = useState({ x: 0, y: 0, on: false });

  const columns = [
    { title: 'Contact Me', wide: true, links: [{ label: 'Book a Call', onClick: onOpenContact }, { label: site.email, href: `mailto:${site.email}` }] },
    { title: 'Useful Links', links: [{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: 'Teaching', to: '/teaching' }] },
    { title: 'Social', links: site.socials.map((s) => ({ label: s.label, href: s.href })) },
    { title: 'Pages', links: [{ label: 'About', to: '/about' }, { label: 'Services', to: '/services' }, { label: 'Testimonials', to: '/testimonials' }] },
  ];

  const renderLink = (l) => {
    let el;
    if (l.to) el = <Link to={l.to} className="footer-link">{l.label}</Link>;
    else if (l.onClick) el = <button type="button" className="footer-link" onClick={l.onClick}>{l.label}</button>;
    else el = <a href={l.href} className="footer-link" {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a>;
    return (
      <li key={l.label} onMouseEnter={() => setHovered(l.label)} onMouseLeave={() => setHovered(null)}>
        {el}
        <span className={`footer-open ${hovered === l.label ? 'is-on' : ''}`} aria-hidden="true">Open</span>
      </li>
    );
  };

  return (
    <footer
      id="contact"
      ref={ref}
      className="footer"
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        setDot({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
      }}
      onMouseLeave={() => setDot((d) => ({ ...d, on: false }))}
    >
      <span className={`footer-dot ${dot.on ? 'is-on' : ''}`} style={{ transform: `translate(${dot.x}px, ${dot.y}px)` }} aria-hidden="true" />
      <div className="footer-grid">
        {columns.map((c) => (
          <div key={c.title} className={`footer-col ${c.wide ? 'is-wide' : ''}`}>
            <h4 className="footer-col-title">{c.title}</h4>
            <ul className="footer-links">{c.links.map(renderLink)}</ul>
          </div>
        ))}
      </div>
      <div className="footer-brand" aria-hidden="true">GRAPHIC HEART</div>
      <div className="footer-bottom">
        <span>© Copyright {new Date().getFullYear()}</span>
        <span>Made by <strong>{site.name}</strong></span>
      </div>
    </footer>
  );
}
