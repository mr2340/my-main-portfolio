import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import './Pricing.css';

export default function Pricing({ onOpenContact }) {
  const [isFullTimeMode, setIsFullTimeMode] = useState(false);

  const tracks = [
    {
      id: 'engineering',
      name: 'Software & Web Engineering',
      badge: 'DEVELOPMENT',
      subtitle: 'Modern front-to-back web applications, responsive architectures, and database systems',
      modelText: isFullTimeMode ? 'Full-Time / Contract' : 'Per Project Scope',
      modelNote: isFullTimeMode ? 'Open for full-time & remote roles' : 'Milestone-based delivery',
      features: [
        'React, JavaScript & HTML5/CSS3 frontend architecture',
        'Responsive mobile-first layouts across all screen sizes',
        'PHP & Node.js backend logic and REST API endpoints',
        'MySQL database schema modeling and data queries',
        'GSAP fluid micro-animations & scroll interactions',
        'Git & GitHub version control and clean modular code',
        'Technical documentation and post-launch handoff',
      ],
      cta: 'Discuss Engineering Project',
      highlighted: false,
    },
    {
      id: 'product-design',
      name: 'UI/UX Design & Education',
      badge: 'DESIGN & GHD LEARN',
      subtitle: 'Interface design sprints, clickable Figma prototypes, and practical tech training',
      modelText: isFullTimeMode ? 'Design Lead / Instructor' : 'Sprint / Cohort Basis',
      modelNote: isFullTimeMode ? 'Dedicated product & team support' : 'Flexible sprint cycles',
      features: [
        'Complete UI/UX design and wireframing in Figma',
        'Interactive clickable prototypes for stakeholder testing',
        'Design systems, typography scales & token handoff',
        'Brand identity and vector graphics (Photoshop & Illustrator)',
        'GHD Learn: Practical web development training sessions',
        'Idea to Motion: AI-assisted video creation workflows',
        '1-on-1 mentorship and tailored learner curriculum',
        'Direct collaborative communication and rapid iterations',
      ],
      cta: 'Start Design Sprint / Training',
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        {/* Header */}
        <div className="pricing-header">
          <span className="pill-badge">WAYS TO COLLABORATE</span>
          <h2 className="pricing-title">Flexible Engagement Models</h2>
          <p className="pricing-subtitle">
            Whether you are looking to hire a dedicated developer/designer, commission a tailored digital product, or enroll in practical tech training.
          </p>

          {/* Engagement Mode Toggle */}
          <div className="billing-toggle-wrapper">
            <button
              className={`billing-btn ${!isFullTimeMode ? 'active' : ''}`}
              onClick={() => setIsFullTimeMode(false)}
            >
              Project & Sprint Scope
            </button>
            <button
              className={`billing-btn ${isFullTimeMode ? 'active' : ''}`}
              onClick={() => setIsFullTimeMode(true)}
            >
              Full-Time & Dedicated Roles
              <span className="save-badge">Open</span>
            </button>
          </div>
        </div>

        {/* Pricing / Collaboration Cards Grid */}
        <div className="pricing-cards-grid">
          {tracks.map((track) => (
            <div
              key={track.id}
              className={`pricing-card ${track.highlighted ? 'is-highlighted' : ''}`}
            >
              {track.highlighted && (
                <div className="popular-ribbon">
                  <span>{track.badge}</span>
                </div>
              )}

              <div className="pricing-card-top">
                <div className="plan-name-row">
                  <h3 className="plan-name">{track.name}</h3>
                  {!track.highlighted && (
                    <span className="plan-badge-simple">{track.badge}</span>
                  )}
                </div>
                <p className="plan-subtitle">{track.subtitle}</p>

                <div className="plan-price-block">
                  <span className="price-amount" style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', letterSpacing: '-0.8px' }}>
                    {track.modelText}
                  </span>
                </div>

                <span className="annual-billed-note">{track.modelNote}</span>
              </div>

              <div className="pricing-features-list">
                <h4 className="features-headline">Core focus & deliverables:</h4>
                {track.features.map((feat, fIdx) => (
                  <div key={fIdx} className="feature-item">
                    <div className="feature-check-circle">
                      <Check size={14} />
                    </div>
                    <span className="feature-text">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pricing-cta-bottom">
                <button
                  className={track.highlighted ? 'btn-primary w-full' : 'btn-secondary w-full'}
                  onClick={onOpenContact}
                >
                  <span>{track.cta}</span>
                  <ArrowRight size={16} />
                </button>
                <span className="guarantee-note">Direct communication, transparent scope, and dependable delivery</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
