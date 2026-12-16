import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RingPill, SectionHeading } from './Kit';
import { prefersReducedMotion } from '../lib/motion';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export const aboutStory = [
  "Greetings! I'm Victor Awolola, and I work as Graphic Heart. I build software, explore applied AI, design digital products and teach technology, and I care most about work that real people actually use.",
  'My journey began with a National Diploma in Computer Science at Federal Polytechnic Ile-Oluji. Since November 2024 I have built and maintained the website and admin platform of TNGImpact, a youth-development nonprofit, as its only developer.',
  'My stack runs from PHP, MySQL and Node.js to React, Figma and Photoshop. Today I build retrieval-based AI like ExamOS, measure it honestly in my own reliability lab, and teach full-stack JavaScript at GHD Learn.',
];

export default function About({ cta = true, id = 'about', heading = 'About Me' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.about-card');
      cards.forEach((card, i) => {
        if (i === 0) return;
        gsap.fromTo(card.querySelector('.about-card-frame'), { rotate: i % 2 ? 3 : -3, y: 40 }, {
          rotate: 0, y: 0, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 180px', scrub: true },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id={id} ref={ref} className="about-section">
      <div className="gh-sheet about-sheet">
        <SectionHeading>{heading}</SectionHeading>
        <div className="about-stack">
          {aboutStory.map((text, i) => (
            <div key={i} className="about-card" style={{ zIndex: i + 1 }}>
              <div className="gh-frame about-card-frame">
                <img src="/images/purple_cube_10.png" alt="" className="about-peek about-peek-a" aria-hidden="true" />
                <img src="/images/blue_pyramid_11.png" alt="" className="about-peek about-peek-b" aria-hidden="true" />
                <div className="gh-frame-inner about-card-inner">
                  <p>{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cta && (
          <div className="about-cta">
            <RingPill label="Read My CV" icon="doc" to="/about" />
          </div>
        )}
      </div>
    </section>
  );
}
