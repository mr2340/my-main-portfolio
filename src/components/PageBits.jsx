import React, { useLayoutEffect, useRef } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';

// Large page opener used on every inner page.
export function PageHeader({ kicker, title, intro, toy = '/images/purple_sphere_5.png' }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.page-header-anim', { y: 28, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'all' });
      gsap.to('.page-header-toy', { y: -14, rotate: 8, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={ref} className="page-header">
      <div className="page-header-inner">
        <span className="page-kicker page-header-anim">{kicker}</span>
        <h1 className="page-title page-header-anim">{title}</h1>
        {intro && <p className="page-intro page-header-anim">{intro}</p>}
      </div>
      {toy && <img src={toy} alt="" className="page-header-toy" aria-hidden="true" />}
    </header>
  );
}

// Closing call to action shared by pages.
export function CtaBand({ title = 'Have something in mind?', text = 'Tell me what you are building. I reply by email.' }) {
  const { openContact } = useOutletContext();
  return (
    <section className="cta-band">
      <div className="cta-band-inner">
        <h2 className="cta-band-title">{title}</h2>
        <p className="cta-band-text">{text}</p>
        <div className="cta-band-actions">
          <button type="button" className="hero-cta-pill cta-band-primary" onClick={openContact}>
            <span className="cta-label">Let’s work together</span>
          </button>
          <Link to="/projects" className="cta-band-link">See the work →</Link>
        </div>
      </div>
    </section>
  );
}
