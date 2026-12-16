import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import './Pricing.css';

export default function Pricing({ onOpenContact }) {
  const [isFullTimeMode, setIsFullTimeMode] = useState(false);

  const tracks = [
    {
      id: 'engineering',
      name: 'Software & AI Engineering',
      badge: 'DEVELOPMENT',
      subtitle: 'Web applications, backends and APIs, and AI features grounded in your own data',
      modelText: isFullTimeMode ? 'Full-time or contract' : 'Quoted per project',
      modelNote: isFullTimeMode ? 'Open to remote roles' : 'Scope first, then a written quote and milestones',
      features: [
        'React front ends, responsive on every screen size',
        'Node.js or PHP backends, REST APIs and MySQL schemas',
        'Payments, authentication and admin dashboards',
        'Retrieval-augmented AI features with fallbacks and retries',
        'An evaluation set for AI features before launch',
        'Git-based workflow, CI deploys and clear documentation',
      ],
      cta: 'Request a quotation',
      highlighted: false,
    },
    {
      id: 'product-design',
      name: 'Design & Training',
      badge: 'DESIGN & TEACHING',
      subtitle: 'Interface design, brand graphics and practical technology training',
      modelText: isFullTimeMode ? 'Design or instructor role' : 'Quoted per sprint or cohort',
      modelNote: isFullTimeMode ? 'Dedicated product and team support' : 'Fixed scope, agreed in writing',
      features: [
        'UI/UX design, wireframes and Figma prototypes',
        'Design systems and developer-ready handoff',
        'Brand assets and campaign graphics in Photoshop and Illustrator',
        'Full-stack JavaScript and web fundamentals training',
        'One-to-one mentoring and cohort teaching',
        'Curriculum built around real projects',
      ],
      cta: 'Request a quotation',
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        {/* Header */}
        <div className="pricing-header">
          <span className="pill-badge">WAYS TO COLLABORATE</span>
          <h2 className="pricing-title">Ways to work together</h2>
          <p className="pricing-subtitle">
            Prices depend on scope, so every engagement starts with a short conversation and a written quotation.
          </p>

          {/* Engagement Mode Toggle */}
          <div className="billing-toggle-wrapper">
            <button
              className={`billing-btn ${!isFullTimeMode ? 'active' : ''}`}
              onClick={() => setIsFullTimeMode(false)}
            >
              Projects & sprints
            </button>
            <button
              className={`billing-btn ${isFullTimeMode ? 'active' : ''}`}
              onClick={() => setIsFullTimeMode(true)}
            >
              Full-time & contract roles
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
                <h4 className="features-headline">What this covers:</h4>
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
                <span className="guarantee-note">No fixed price list: you get a quote for your actual scope.</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
