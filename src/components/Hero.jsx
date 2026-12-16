import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { site } from '../data/site';
import { RingPill } from './Kit';
import { prefersReducedMotion } from '../lib/motion';
import './Hero.css';

const toys = [
  ['orange_pyramid_4.png', 'toy-orange', 1.2, 1.2],
  ['turquoise_star_7.png', 'toy-star', -1.1, 0.8],
  ['purple_sphere_5.png', 'toy-sphere', -0.9, -0.9],
  ['green_element_8.png', 'toy-green', 1.0, 0.7],
  ['blue_cylinder_6.png', 'toy-cylinder', 0.8, -1.1],
  ['yellow_cube_9.png', 'toy-cube', -0.8, -1.0],
];

export default function Hero({ onOpenContact }) {
  const ref = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Cycle the role line, as the reference does.
  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % site.roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-toy', { scale: 0.4, opacity: 0, duration: 1.1, stagger: 0.06, ease: 'back.out(1.6)' });
      gsap.from('.hero-card-wrap', { y: 40, opacity: 0, rotate: -6, duration: 1, ease: 'power3.out' });
      toys.forEach(([, cls], i) => {
        gsap.to(`.${cls}`, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 6 : -6, duration: 3 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
    }, ref);
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      toys.forEach(([, cls, fx, fy]) => {
        const el = ref.current?.querySelector(`.${cls}-wrap`);
        if (el) gsap.to(el, { x: x * fx, y: y * fy, duration: 1.2, ease: 'power2.out' });
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => { ctx.revert(); window.removeEventListener('mousemove', onMove); };
  }, []);

  const marqueeText = `${site.name.toUpperCase()} • ${site.brand.toUpperCase()} • `;

  return (
    <section ref={ref} id="home" className="hero">
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[0, 1, 2, 3].map((i) => <span key={i}>{marqueeText}</span>)}
        </div>
      </div>

      {toys.map(([src, cls]) => (
        <div key={cls} className={`hero-toy-wrap ${cls}-wrap`} aria-hidden="true">
          <img src={`/images/${src}`} alt="" className={`hero-toy ${cls}`} />
        </div>
      ))}

      <div className="hero-stage">
        <h1 className="hero-title">
          Hi, I’m <em>{site.name.split(' ')[0]}</em>!
        </h1>
        <p className="hero-role" key={roleIndex} aria-live="polite">{site.roles[roleIndex]}</p>

        <div
          className="hero-card-wrap"
          onMouseEnter={() => setFlipped(true)}
          onMouseLeave={() => setFlipped(false)}
          onClick={() => setFlipped((f) => !f)}
        >
          <div className={`hero-card ${flipped ? 'is-flipped' : ''}`}>
            <div className="hero-card-face hero-card-front">
              {site.portrait ? (
                <img src={site.portrait} alt={site.name} className="hero-card-photo" />
              ) : (
                <div className="hero-monogram" aria-label={site.name}>
                  <span className="hero-monogram-letters">VA</span>
                  <span className="hero-monogram-caption">{site.brand}</span>
                </div>
              )}
            </div>
            <div className="hero-card-face hero-card-back">
              <svg viewBox="0 0 100 100" className="hero-stamp">
                <path id="heroStampPath" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                <text><textPath href="#heroStampPath">GRAPHIC HEART • VICTOR AWOLOLA • </textPath></text>
              </svg>
              <span className="hero-stamp-arrow">↓</span>
            </div>
          </div>
        </div>

        <div className="hero-proof">
          <span className="hero-proof-dot" aria-hidden="true" />
          <span>Open to remote roles & projects</span>
        </div>

        <RingPill label="Let’s Work Together!" icon="arrow-dl" onClick={onOpenContact} className="hero-cta" />
      </div>
    </section>
  );
}
