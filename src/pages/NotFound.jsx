import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <section className="notfound">
      <img src="/images/purple_cube_15.png" alt="" className="notfound-toy" aria-hidden="true" />
      <span className="notfound-code">404</span>
      <h1 className="notfound-title">This page doesn’t exist</h1>
      <p className="notfound-text">The link may be old, or the address mistyped.</p>
      <div className="cta-band-actions">
        <Link to="/" className="hero-cta-pill cta-band-primary"><span className="cta-label">Go home</span></Link>
        <Link to="/projects" className="cta-band-link">See projects →</Link>
      </div>
    </section>
  );
}
