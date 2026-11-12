import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const initialTestimonials = [
  {
    id: 1,
    avatar: '/images/testimonials_12.png',
    name: 'Tunde Adeyemi',
    role: 'Engineering Lead, Classic System',
    quote: '“Victor has a rare ability to bridge thoughtful UI/UX design with clean, maintainable frontend and backend code. Always reliable and detail-oriented.”',
    metric: 'Web Systems'
  },
  {
    id: 2,
    avatar: '/images/testimonials_13.png',
    name: 'Deborah Olamide',
    role: 'UI/UX Cohort Graduate, GHD Learn',
    quote: '“The mentorship sessions made complex JavaScript and Figma concepts click quickly. Every class was practical, structured, and focused on real projects.”',
    metric: 'Tech Education'
  },
  {
    id: 3,
    avatar: '/images/testimonials_14.png',
    name: 'Samuel Ogunleye',
    role: 'Founder, TNGImpact',
    quote: '“From initial brand architecture to the final responsive web platform, Victor delivered a clear, polished product that immediately elevated our digital presence.”',
    metric: 'Product Design'
  }
];

const extraTestimonials = [
  {
    id: 4,
    avatar: '/images/testimonials_12.png',
    name: 'Adebayo Michaels',
    role: 'Product Manager, FinTech Initiative',
    quote: '“Working with Victor on our web app architecture was effortless. He ships fast, writes clean React components, and understands user behavior deeply.”',
    metric: 'Frontend Engineering'
  },
  {
    id: 5,
    avatar: '/images/testimonials_13.png',
    name: 'Grace Oladipo',
    role: 'Creative Director, Studio Brand',
    quote: '“His mastery of both design systems in Figma and motion in GSAP makes every product feel alive and polished without sacrificing speed.”',
    metric: 'Motion & Brand'
  },
  {
    id: 6,
    avatar: '/images/testimonials_14.png',
    name: 'Chinedu Okafor',
    role: 'Backend Developer, FUTA CRC',
    quote: '“Victor’s ability to structure relational MySQL schemas and clean REST APIs alongside sleek frontend interfaces sets him apart.”',
    metric: 'Fullstack Delivery'
  }
];

export default function Testimonials() {
  const [showMore, setShowMore] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  const visibleTestimonials = showMore
    ? [...initialTestimonials, ...extraTestimonials]
    : initialTestimonials;

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Header */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">Endorsements & Feedback</h2>
        </div>

        {/* 3-Column Grid */}
        <div className="testimonials-grid">
          {visibleTestimonials.map((item) => (
            <div key={item.id} className="testimonial-card">
              {/* Top Row: Avatar & Stars */}
              <div className="testimonial-top">
                <div className="avatar-wrapper">
                  <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
                  <div>
                    <h4 className="client-name">{item.name}</h4>
                    <span className="client-role">{item.role}</span>
                  </div>
                </div>
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#FACC15" color="#FACC15" />
                  ))}
                </div>
              </div>

              {/* Serif Quote */}
              <blockquote className="testimonial-quote">
                {item.quote}
              </blockquote>

              {/* Bottom Metric Pill */}
              <div className="testimonial-bottom">
                <span className="metric-pill">{item.metric}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Signature Pill Button to View More / Less */}
        <div className="testimonials-cta-container">
          <button
            className="testimonials-more-pill"
            onClick={() => setShowMore(!showMore)}
            onMouseEnter={() => setIsBtnHovered(true)}
            onMouseLeave={() => setIsBtnHovered(false)}
          >
            <span className="more-label">{showMore ? 'Show Less' : 'View More Feedback'}</span>
            <span className={`more-icon-circle ${isBtnHovered ? 'visible' : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {showMore ? (
                  <polyline points="18 15 12 9 6 15"></polyline>
                ) : (
                  <polyline points="6 9 12 15 18 9"></polyline>
                )}
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
