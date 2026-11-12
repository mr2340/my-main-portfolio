import React, { useState } from 'react';
import './Footer.css';

export default function Footer({ onOpenContact }) {
  const [hoveredLink, setHoveredLink] = useState(null);

  const renderLink = (label, href, onClick) => {
    const isHovered = hoveredLink === label;

    return (
      <li
        className="footer-link-wrapper"
        onMouseEnter={() => setHoveredLink(label)}
        onMouseLeave={() => setHoveredLink(null)}
      >
        <a
          href={href || '#'}
          className="footer-nav-anchor"
          onClick={(e) => {
            if (onClick) {
              e.preventDefault();
              onClick();
            }
          }}
        >
          {label}
        </a>

        {/* Floating Purple "Open" Pill Badge on Hover */}
        {isHovered && (
          <span className="footer-open-pill">
            Open
          </span>
        )}
      </li>
    );
  };

  return (
    <footer id="contact" className="footer-exact-container">
      <div className="container">
        {/* 4-Column Directory Grid */}
        <div className="footer-exact-grid">
          {/* Column 1: Contact Victor */}
          <div className="footer-quad-col">
            <h4 className="footer-col-header">Get in Touch</h4>
            <ul className="footer-items-list">
              {renderLink('Discuss an Opportunity', '#contact', onOpenContact)}
              {renderLink('graphicheartstudio@gmail.com', 'mailto:graphicheartstudio@gmail.com')}
              {renderLink('Ondo State & Worldwide', '#contact', onOpenContact)}
            </ul>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-quad-col">
            <h4 className="footer-col-header">Navigation</h4>
            <ul className="footer-items-list">
              {renderLink('Home', '#home')}
              {renderLink('About Victor', '#about')}
              {renderLink('Tech Stack', '#stack')}
              {renderLink('Services', '#services')}
              {renderLink('Selected Projects', '#projects')}
            </ul>
          </div>

          {/* Column 3: Brand & Ventures */}
          <div className="footer-quad-col">
            <h4 className="footer-col-header">Ventures & Roles</h4>
            <ul className="footer-items-list">
              {renderLink('GHD Studio', '#contact', onOpenContact)}
              {renderLink('GHD Learn', '#contact', onOpenContact)}
              {renderLink('Idea to Motion', '#contact', onOpenContact)}
              {renderLink('Classic System Infotech', '#about')}
              {renderLink('TNGImpact (Volunteer)', '#about')}
            </ul>
          </div>

          {/* Column 4: Profiles & Social */}
          <div className="footer-quad-col">
            <h4 className="footer-col-header">Profiles & Social</h4>
            <ul className="footer-items-list">
              {renderLink('GitHub', 'https://github.com')}
              {renderLink('LinkedIn', 'https://linkedin.com')}
              {renderLink('Figma Community', 'https://figma.com')}
              {renderLink('X (Twitter)', 'https://x.com')}
            </ul>
          </div>
        </div>

        {/* Monumental Brand Watermark */}
        <div className="footer-giant-brand-row">
          <h1 className="footer-monumental-text">GRAPHIC HEART</h1>
        </div>

        {/* Sub-footer Copyright Bar */}
        <div className="footer-bottom-bar">
          <span className="footer-copyright">
            © 2026 GRAPHIC HEART — Awolola Victor Ayomide. All rights reserved.
          </span>
          <div className="footer-credits-row">
            <span className="footer-credit-author">
              Software Developer · Product Designer · Technology Educator
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
