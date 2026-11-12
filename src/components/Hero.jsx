import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const SKILL_TAGS = [
  'Software Developer',
  'UI/UX & Product Designer',
  'Creative Technologist',
  'Technology Educator',
  'Founder, GHD Studio'
];

export default function Hero({ onOpenContact }) {
  const heroRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [tagIndex, setTagIndex] = useState(0);
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  useEffect(() => {
    // Interactive mouse parallax for the floating 3D toys
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xRatio = (clientX / window.innerWidth - 0.5) * 30;
      const yRatio = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to('.toy-orange-pyramid', { x: xRatio * 1.2, y: yRatio * 1.2, duration: 1.2, ease: 'power2.out' });
      gsap.to('.toy-purple-sphere', { x: -xRatio * 0.9, y: -yRatio * 0.9, duration: 1.2, ease: 'power2.out' });
      gsap.to('.toy-blue-cylinder', { x: xRatio * 0.8, y: -yRatio * 1.1, duration: 1.2, ease: 'power2.out' });
      gsap.to('.toy-turquoise-star', { x: -xRatio * 1.1, y: yRatio * 0.8, duration: 1.2, ease: 'power2.out' });
      gsap.to('.toy-green-element', { x: xRatio * 1.0, y: yRatio * 0.7, duration: 1.2, ease: 'power2.out' });
      gsap.to('.toy-yellow-cube', { x: -xRatio * 0.8, y: -yRatio * 1.0, duration: 1.2, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCardMouseEnter = () => {
    setIsFlipped(true);
    setTagIndex((prev) => (prev + 1) % SKILL_TAGS.length);
  };

  const handleCardMouseLeave = () => {
    setIsFlipped(false);
  };

  return (
    <section ref={heroRef} id="home" className="hero-exact-viewport">
      {/* 1. Monumental Background Bold Letters */}
      <div className="hero-monumental-bg" aria-hidden="true">
        <div className="hero-monumental-marquee">
          <span>GRAPHIC HEART</span>
          <span>GRAPHIC HEART</span>
          <span>GRAPHIC HEART</span>
          <span>GRAPHIC HEART</span>
        </div>
      </div>

      {/* 2. Orbiting Floating 3D Toys */}
      <div className="hero-toys-orbit">
        {/* Top-Left: Orange Pyramid */}
        <img
          src="/images/orange_pyramid_4.png"
          alt="Orange Pyramid 3D"
          className="hero-toy toy-orange-pyramid"
        />

        {/* Mid-Left: Purple Sphere */}
        <img
          src="/images/purple_sphere_5.png"
          alt="Purple Sphere 3D"
          className="hero-toy toy-purple-sphere"
        />

        {/* Bottom-Left: Blue Cylinder */}
        <img
          src="/images/blue_cylinder_6.png"
          alt="Blue Cylinder 3D"
          className="hero-toy toy-blue-cylinder"
        />

        {/* Top-Right: Turquoise Star */}
        <img
          src="/images/turquoise_star_7.png"
          alt="Turquoise Star 3D"
          className="hero-toy toy-turquoise-star"
        />

        {/* Mid-Right: Lime Green Element */}
        <img
          src="/images/green_element_8.png"
          alt="Lime Green Element 3D"
          className="hero-toy toy-green-element"
        />

        {/* Bottom-Right: Yellow Cube */}
        <img
          src="/images/yellow_cube_9.png"
          alt="Yellow Cube 3D"
          className="hero-toy toy-yellow-cube"
        />
      </div>

      {/* Back stamp text removed sparkle */}
      <div className="hero-center-stage">
        {/* Top Greeting Headline */}
        <div className="hero-greeting-block">
          <h1 className="hero-name-title">
            Hi, I'm <span className="hero-name-italic">Victor!</span>
          </h1>
          <p className="hero-subtitle keyframe-fade">
            {SKILL_TAGS[tagIndex]}
          </p>
        </div>

        {/* The 3D Flipping Avatar Squircle Card */}
        <div
          className="hero-avatar-flipper-container"
          onMouseEnter={handleCardMouseEnter}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => {
            setIsFlipped(!isFlipped);
            setTagIndex((prev) => (prev + 1) % SKILL_TAGS.length);
          }}
        >
          <div className={`hero-avatar-flipper-card ${isFlipped ? 'is-flipped' : ''}`}>
            {/* Front Face: Brand Purple squircle with portrait */}
            <div className="avatar-card-face avatar-card-front">
              <img
                src="/images/lary_bronx_3.png"
                alt="Graphic Heart — Awolola Victor Ayomide"
                className="hero-avatar-photo"
              />
            </div>

            {/* Back Face: Clean White squircle with spinning circular stamp badge */}
            <div className="avatar-card-face avatar-card-back">
              <div className="back-stamp-wrapper">
                <svg viewBox="0 0 100 100" className="back-stamp-svg">
                  <path
                    id="heroStampPath"
                    d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                  <text className="back-stamp-text">
                    <textPath href="#heroStampPath" startOffset="0%">
                      GRAPHIC HEART • AWOLOLA VICTOR AYOMIDE •
                    </textPath>
                  </text>
                </svg>
                <div className="back-stamp-arrow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <polyline points="19 12 12 19 5 12"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Collaborations Row */}
        <div className="hero-social-proof">
          <div className="hero-client-avatars">
            <img src="/images/variant_1_0.svg" alt="Collaborator 1" className="client-avatar-dot" />
            <img src="/images/variant_1_1.svg" alt="Collaborator 2" className="client-avatar-dot" />
            <img src="/images/variant_1_2.svg" alt="Collaborator 3" className="client-avatar-dot" />
          </div>
          <span className="hero-clients-label">Open for Collaborations & Roles</span>
        </div>

        {/* Primary CTA Button with Spring Action Arrow Icon */}
        <button
          className="hero-cta-pill"
          onClick={onOpenContact}
          onMouseEnter={() => setIsBtnHovered(true)}
          onMouseLeave={() => setIsBtnHovered(false)}
        >
          <span className="cta-label">Let's Work Together!</span>
          <span className={`cta-arrow-circle ${isBtnHovered ? 'visible' : ''}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="7" x2="17" y2="17"></line>
              <polyline points="17 7 17 17 7 17"></polyline>
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
