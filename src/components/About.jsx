import React, { useState } from 'react';
import './About.css';

const aboutQuotes = [
  {
    text: "I'm Victor Awolola, and I work as Graphic Heart. I studied Computer Science at Federal Polytechnic Ile-Oluji, where I earned a National Diploma and learned that I like building things people actually use."
  },
  {
    text: "Since November 2024 I have built and maintained the website and admin platform of TNGImpact, a youth-development nonprofit in Ile-Ife: registrations, payments, security and deployments, as the only developer."
  },
  {
    text: "Today I build applied AI: ExamOS, a retrieval-based study platform, and an evaluation lab that measured my own chatbot honestly. I also design products and teach full-stack JavaScript to the next set of builders."
  }
];

export default function About({ onOpenContact }) {
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  return (
    <section id="about" className="about-sheet-section">
      {/* Pinned / floating 3D elements */}
      <div className="about-toys-layer" aria-hidden="true">
        <img
          src="/images/purple_cube_10.png"
          alt=""
          className="about-toy about-purple-cube"
        />
        <img
          src="/images/blue_pyramid_11.png"
          alt=""
          className="about-toy about-blue-pyramid"
        />
      </div>

      <div className="about-cards-stack">
        {aboutQuotes.map((quote, idx) => (
          <div key={idx} className="about-quote-card">
            <p className="about-quote-text">{quote.text}</p>
          </div>
        ))}
      </div>

      {/* "Read My CV" Signature Pill Button */}
      <div className="about-cta-container">
        <button
          className="about-cv-pill"
          onClick={onOpenContact}
          onMouseEnter={() => setIsBtnHovered(true)}
          onMouseLeave={() => setIsBtnHovered(false)}
        >
          <span className="cv-label">Request my CV</span>
          <span className={`cv-icon-circle ${isBtnHovered ? 'visible' : ''}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
