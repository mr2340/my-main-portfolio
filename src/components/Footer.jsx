import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site';
import './Footer.css';

export default function Footer({ onOpenContact }) {
  const [hoveredLink, setHoveredLink] = useState(null);

  // to = internal route, href = external link, onClick = action
  const renderLink = ({ label, to, href, onClick }) => {
    const props = {
      className: 'footer-nav-anchor',
    };
    let el;
    if (to) el = <Link to={to} {...props}>{label}</Link>;
    else if (onClick) el = <button type="button" onClick={onClick} {...props}>{label}</button>;
    else {
      const external = href.startsWith('http');
      el = (
        <a href={href} {...props} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {label}
        </a>
      );
    }
    return (
      <li
        key={label}
        className="footer-link-wrapper"
        onMouseEnter={() => setHoveredLink(label)}
        onMouseLeave={() => setHoveredLink(null)}
      >
        {el}
        {hoveredLink === label && <span className="footer-open-pill">Open</span>}
      </li>
    );
  };

  const columns = [
    {
      title: 'Get in touch',
      links: [
        { label: 'Discuss an opportunity', onClick: onOpenContact },
        { label: site.email, href: `mailto:${site.email}` },
        { label: 'Contact page', to: '/contact' },
      ],
    },
    {
      title: 'Pages',
      links: [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: 'Projects', to: '/projects' },
        { label: 'Services', to: '/services' },
      ],
    },
    {
      title: 'More',
      links: [
        { label: 'Teaching', to: '/teaching' },
        { label: 'Testimonials', to: '/testimonials' },
        { label: 'ExamOS case study', to: '/projects/examos' },
        { label: 'TNGImpact case study', to: '/projects/tngimpact' },
      ],
    },
    {
      title: 'Profiles',
      links: site.socials.map((s) => ({ label: s.label, href: s.href })),
    },
  ];

  return (
    <footer className="footer-exact-container">
      <div className="container">
        <div className="footer-exact-grid">
          {columns.map((col) => (
            <div key={col.title} className="footer-quad-col">
              <h4 className="footer-col-header">{col.title}</h4>
              <ul className="footer-items-list">{col.links.map(renderLink)}</ul>
            </div>
          ))}
        </div>

        <div className="footer-giant-brand-row" aria-hidden="true">
          <span className="footer-monumental-text">GRAPHIC HEART</span>
        </div>

        <div className="footer-bottom-bar">
          <span className="footer-copyright">
            © {new Date().getFullYear()} {site.name} · {site.brand}
          </span>
          <div className="footer-credits-row">
            <span className="footer-credit-author">{site.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
