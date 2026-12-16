import React, { useState } from 'react';
import { publishedTestimonials } from '../data/testimonials';
import './Testimonials.css';

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');

// Renders only endorsements the owner has confirmed (approved: true).
// With none confirmed it renders nothing, unless `emptyState` is given.
export default function Testimonials({ limit = 3, title = 'Endorsements & Feedback', emptyState = null }) {
  const [showMore, setShowMore] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  if (publishedTestimonials.length === 0) return emptyState;

  const visible = showMore ? publishedTestimonials : publishedTestimonials.slice(0, limit);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">{title}</h2>
        </div>

        <div className="testimonials-grid">
          {visible.map((item) => (
            <figure key={item.id} className="testimonial-card">
              <div className="testimonial-top">
                <div className="avatar-wrapper">
                  <span className="testimonial-initials" aria-hidden="true">{initials(item.name)}</span>
                  <figcaption>
                    <h4 className="client-name">{item.name}</h4>
                    <span className="client-role">{item.role}</span>
                  </figcaption>
                </div>
              </div>
              <blockquote className="testimonial-quote">“{item.quote}”</blockquote>
              <div className="testimonial-bottom">
                <span className="metric-pill">{item.area}</span>
              </div>
            </figure>
          ))}
        </div>

        {publishedTestimonials.length > limit && (
          <div className="testimonials-cta-container">
            <button
              className="testimonials-more-pill"
              onClick={() => setShowMore(!showMore)}
              onMouseEnter={() => setIsBtnHovered(true)}
              onMouseLeave={() => setIsBtnHovered(false)}
            >
              <span className="more-label">{showMore ? 'Show less' : 'View more feedback'}</span>
              <span className={`more-icon-circle ${isBtnHovered ? 'visible' : ''}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  {showMore ? <polyline points="18 15 12 9 6 15" /> : <polyline points="6 9 12 15 18 9" />}
                </svg>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
