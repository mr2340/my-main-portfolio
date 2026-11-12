import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onOpenContact }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'stack', 'services', 'projects', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Stack', href: '#stack', id: 'stack' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, link) => {
    if (link.id === 'contact') {
      e.preventDefault();
      onOpenContact();
    }
    setActiveSection(link.id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="navbar-container">
        {/* Main Nav Pill */}
        <nav className="navbar-main-pill">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`navbar-item ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, link)}
              >
                {link.label}
              </a>
            );
          })}

          {/* Mobile hamburger icon inside pill on mobile */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Separate Standalone Sign Up Pill */}
        <button className="navbar-signup-pill" onClick={onOpenContact}>
          Sign Up
        </button>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`} onClick={() => setMobileMenuOpen(false)}>
        <div className="mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer-top">
            <span className="mobile-drawer-brand">Menu</span>
            <button className="mobile-drawer-close" onClick={() => setMobileMenuOpen(false)}>
              <X size={22} />
            </button>
          </div>
          <div className="mobile-drawer-nav">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`mobile-drawer-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, link)}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            className="mobile-drawer-signup"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </>
  );
}
