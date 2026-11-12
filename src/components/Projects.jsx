import React, { useState, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projectsList = [
  {
    id: 1,
    title: 'GHD Studio — Creative & Digital Platform',
    category: 'Fullstack & Studio Agency',
    year: '2025',
    image: '/images/photo1_33.png',
    link: '#contact'
  },
  {
    id: 2,
    title: 'Idea to Motion — AI Video & Motion Bootcamp',
    category: 'Creative Technology & AI',
    year: '2025',
    image: '/images/photo1_32.png',
    link: '#contact'
  },
  {
    id: 3,
    title: 'TNGImpact — Technology Platform & Web Systems',
    category: 'Backend & Database Architecture',
    year: '2024',
    image: '/images/photo1_30.png',
    link: '#contact'
  },
  {
    id: 4,
    title: 'Classic System Infotech / FUTA CRC Learning System',
    category: 'EdTech & UI/UX Education',
    year: '2024',
    image: '/images/photo1_27.jpg',
    link: '#contact'
  },
  {
    id: 5,
    title: 'Crave — Modern Mobile Food Ordering Flow',
    category: 'Product Design & Prototype',
    year: '2024',
    image: '/images/photo1_28.jpg',
    link: '#contact'
  },
  {
    id: 6,
    title: 'ClipForge — Generative AI Video Workflows',
    category: 'Creative Tech & Prompt Systems',
    year: '2025',
    image: '/images/photo1_34.png',
    link: '#contact'
  },
  {
    id: 7,
    title: 'GHD Learn — Practical Web & UI/UX Curriculum',
    category: 'Technology Training',
    year: '2024',
    image: '/images/photo1_31.png',
    link: '#contact'
  },
  {
    id: 8,
    title: 'Vector Brand Identity & Design Systems',
    category: 'Brand & Visual Communication',
    year: '2024',
    image: '/images/photo1_35.png',
    link: '#contact'
  }
];

export default function Projects() {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-item-block', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects-grid-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-section-header">
          <span className="projects-kicker">SELECTED WORK</span>
          <h2 className="projects-section-title">Featured Projects</h2>
        </div>

        <div className="projects-two-col-grid">
          {projectsList.map((project) => {
            const isHovered = hoveredProjectId === project.id;

            return (
              <div
                key={project.id}
                className="project-item-block"
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
              >
                {/* Meta details above card */}
                <div className="project-title-meta">
                  <div className="project-meta-top-row">
                    <span className="project-tag-muted">{project.category}</span>
                    <span className="project-year-tag">{project.year}</span>
                  </div>
                  <h3 className="project-display-name">{project.title}</h3>
                </div>

                {/* Card Container with Image */}
                <a
                  href={project.link}
                  className="project-interactive-frame"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-preview-img"
                  />

                  {/* Signature Hover Floating Action Pill */}
                  <div className={`project-hover-pill ${isHovered ? 'visible' : ''}`}>
                    <span className="view-project-label">View Project</span>
                    <span className="view-project-arrow-circle">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
