import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import './ContactModal.css';

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Software & Web Development (React / Fullstack)',
    budget: 'Open for Discussion / Flexible',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Auto close after 3 seconds on success
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }, 500);
  };

  return (
    <div className="contact-modal-backdrop" onClick={onClose}>
      <div className="contact-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="contact-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="contact-modal-header">
              <span className="pill-badge">LET'S CONNECT</span>
              <h2 className="contact-modal-title">Connect with GRAPHIC HEART</h2>
              <p className="contact-modal-subtitle">
                Have an engineering project, a design inquiry, a job opportunity, or interested in GHD Learn training? Fill out the form and Awolola Victor Ayomide will respond promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="contact-service">Primary Area of Interest</label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option>Software & Web Development (React / Fullstack)</option>
                    <option>UI/UX & Digital Product Design (Figma)</option>
                    <option>Backend Systems & Databases (PHP / Node / MySQL)</option>
                    <option>Brand Identity & Visual Communication</option>
                    <option>Full-Time / Contract Role Opportunity</option>
                    <option>GHD Learn & Technology Mentorship</option>
                    <option>Idea to Motion AI Video Bootcamp</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-budget">Estimated Scope / Budget</label>
                  <select
                    id="contact-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option>Open for Discussion / Flexible</option>
                    <option>Small Project ($300 – $1,000)</option>
                    <option>Medium Project ($1,000 – $3,000)</option>
                    <option>Scale Project ($3,000 – $7,000+)</option>
                    <option>Full-Time / Salaried Opportunity</option>
                    <option>Training / Workshop Enrollment</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Project or Inquiry Details</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell Victor about your project goals, timeline, or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary w-full" style={{ padding: '16px' }}>
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          </>
        ) : (
          <div className="success-state-container">
            <div className="success-icon-wrapper">
              <CheckCircle2 size={56} color="var(--accent-primary, #7546D8)" />
            </div>
            <h3 className="success-title">Message Received!</h3>
            <p className="success-text">
              Thank you for reaching out. Awolola Victor Ayomide (GRAPHIC HEART) has received your inquiry and will follow up shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
