import React from 'react';
import { NeedMore, SectionHeading } from './Kit';
import './Pricing.css';

// No prices are published until confirmed; plans are quoted per scope.
const plans = [
  {
    name: 'Project Plan',
    sub: 'For a website, web app or AI feature with a clear scope',
    unit: '/project',
    tone: 'orange',
    features: [
      'Full-stack build: React front end, Node.js or PHP backend',
      'Mobile-responsive design',
      'MySQL database design',
      'Payments and authentication',
      'Admin dashboard',
      'Deployment with CI',
      'Documentation and handoff',
    ],
  },
  {
    name: 'Partner Plan',
    sub: 'Ongoing development, AI work, design or training',
    unit: '/month',
    tone: 'blue',
    features: [
      'Everything in the Project Plan',
      'Retrieval-augmented AI features',
      'An evaluation set before AI goes live',
      'UI/UX design and Figma prototypes',
      'Brand graphics and campaign assets',
      'Team training in full-stack JavaScript',
      'Priority email support',
    ],
  },
];

export default function Pricing({ onOpenContact, heading = 'Ways to Work Together' }) {
  return (
    <section className="plans-section">
      <div className="gh-sheet plans-sheet">
        <SectionHeading>{heading}</SectionHeading>
        <div className="plans-grid">
          {plans.map((p) => (
            <div key={p.name} className="gh-frame is-soft plan-frame">
              <div className="gh-frame-inner plan-card">
                <h3 className="plan-name">{p.name}</h3>
                <p className="plan-sub">{p.sub}</p>
                <p className="plan-price">
                  <span className={`plan-amount is-${p.tone}`}>Custom</span>
                  <span className="plan-unit">{p.unit}</span>
                </p>
                <div className="plan-btn-ring">
                  <button type="button" className={`plan-btn is-${p.tone}`} onClick={onOpenContact}>
                    <span>Request a Quote</span>
                  </button>
                </div>
                <ul className="plan-features">
                  {p.features.map((f) => (
                    <li key={f}><span className="teal-dot" aria-hidden="true" />{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="plans-more">
          <NeedMore onOpenContact={onOpenContact} />
        </div>
      </div>
    </section>
  );
}
