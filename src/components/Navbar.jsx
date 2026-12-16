import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/scroll';
import './Navbar.css';

// Same six items as the reference. On the landing page they scroll to sections;
// elsewhere they open the landing page at that section. Contact = the footer, on every page.
const items = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

const pages = [
  { label: 'About page', to: '/about' },
  { label: 'All projects', to: '/projects' },
  { label: 'Services & plans', to: '/services' },
  { label: 'Teaching', to: '/teaching' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact page', to: '/contact' },
];

const routeActive = (path) => {
  if (path.startsWith('/about') || path.startsWith('/teaching')) return 'about';
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/projects')) return 'projects';
  if (path.startsWith('/contact')) return 'contact';
  return null;
};

export default function Navbar({ onOpenContact }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';
  const [active, setActive] = useState(isHome ? 'home' : routeActive(pathname));
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // Scroll-spy on the landing page; footer "contact" wins when it is in view.
  useEffect(() => {
    if (!isHome) {
      setActive(routeActive(pathname));
      return undefined;
    }
    const onScroll = () => {
      const probe = window.innerHeight * 0.4;
      let current = 'home';
      for (const { id } of items.slice(1)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, pathname]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (id === 'contact' || isHome) {
      if (scrollToId(id)) return;
    }
    navigate(id === 'home' ? '/' : `/#${id}`);
  };

  return (
    <>
      <div className="top-blur-band" aria-hidden="true" />
      <header className="navbar-container">
        <nav className="navbar-main-pill" aria-label="Main">
          {items.map((it) => (
            <a
              key={it.id}
              href={it.id === 'home' ? '/' : `/#${it.id}`}
              className={`navbar-item ${active === it.id ? 'is-active' : ''}`}
              aria-current={active === it.id ? 'true' : undefined}
              onClick={(e) => go(e, it.id)}
            >
              {it.label}
            </a>
          ))}
          <button className="navbar-mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        <button className="navbar-signup-pill" onClick={onOpenContact}>Hire Me</button>
      </header>

      <div className={`mobile-drawer-backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
        <div className="mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer-top">
            <span className="mobile-drawer-brand">Menu</span>
            <button className="mobile-drawer-close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
          </div>
          <nav className="mobile-drawer-nav" aria-label="Mobile">
            {items.map((it) => (
              <a key={it.id} href={`/#${it.id}`} className={`mobile-drawer-link ${active === it.id ? 'active' : ''}`} onClick={(e) => go(e, it.id)}>
                {it.label}
              </a>
            ))}
            <span className="mobile-drawer-divider">Pages</span>
            {pages.map((p) => (
              <Link key={p.to} to={p.to} className={`mobile-drawer-link is-page ${pathname === p.to ? 'active' : ''}`}>{p.label}</Link>
            ))}
          </nav>
          <button className="mobile-drawer-signup" onClick={() => { setOpen(false); onOpenContact(); }}>Hire Me</button>
        </div>
      </div>
    </>
  );
}
