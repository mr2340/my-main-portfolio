import React, { useState } from 'react';
import './About.css';

const aboutQuotes = [
  {
    text: "Greetings! I'm Awolola Victor Ayomide, professionally known as GRAPHIC HEART. My work sits at the intersection of software development, product design, visual communication, and technology education. I approach every project with creative curiosity, engineering discipline, and a drive to build meaningful digital experiences."
  },
  {
    text: "My technical foundation was built studying Computer Science at Federal Polytechnic Ile-Oluji, Ondo State, Nigeria, where I completed my National Diploma (ND) programme and final defence. I am continuously advancing my academic and technical journey toward further studies in Software Engineering."
  },
  {
    text: "As founder of GHD Studio (spanning GHD Agency and GHD Learn) and a technology educator contributing to programming and UI/UX instruction at Classic System Infotech / FUTA CRC, my toolkit bridges React, PHP, MySQL, and Node.js with Figma, Adobe Creative tools, and emerging AI creative workflows."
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
          alt="Purple Cube 3D"
          className="about-toy about-purple-cube"
        />
        <img
          src="/images/blue_pyramid_11.png"
          alt="Blue Pyramid 3D"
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
          <span className="cv-label">Read My CV</span>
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
