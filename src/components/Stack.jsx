import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Stack.css';

gsap.registerPlugin(ScrollTrigger);

const stackItems = [
  {
    id: 'react',
    name: 'React',
    role: 'Frontend Framework',
    desc: 'Component architecture, reactive state management, custom hooks, and modern frontend application logic.',
    icon: (
      <svg width="28" height="28" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    id: 'javascript',
    name: 'JavaScript & GSAP',
    role: 'Interactivity & Motion',
    desc: 'ES6+ JavaScript, DOM orchestration, high-performance scroll triggers, and fluid micro-interactions with GSAP.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path d="M7 16.5C7.5 17.5 8.5 18 10 18C11.5 18 12.5 17 12.5 15.5C12.5 14 11.5 13.5 10 13L9 12.5C7.5 12 6.5 11 6.5 9.5C6.5 7.5 8 6 10.5 6C12 6 13 6.8 13.5 8L11.5 9C11.2 8.3 10.8 8 10.2 8C9.5 8 9 8.5 9 9.2C9 9.8 9.5 10.2 10.5 10.6L11.5 11C13.2 11.7 14.5 12.8 14.5 15C14.5 17.2 12.8 19 10 19C8 19 6.8 18 6 16.5L7 16.5Z" fill="#000000" />
        <path d="M16 6V15C16 17 15 18 13.5 18.5V16.8C14 16.5 14.2 16 14.2 15V6H16Z" fill="#000000" />
      </svg>
    )
  },
  {
    id: 'php',
    name: 'PHP & MySQL',
    role: 'Backend & Databases',
    desc: 'Server-side application logic, relational database schemas, user authentication, and robust backend CRUD workflows.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#777BB4" />
        <path d="M4.5 9h2.2c1.2 0 2 .6 2 1.7 0 1.1-.8 1.7-2 1.7H5.7v2.6H4.5V9zm1.2 2.4h1c.5 0 .9-.2.9-.7 0-.4-.4-.7-.9-.7h-1v1.4zM9.5 9h1.2v2.3h2.1V9H14v6h-1.2v-2.7h-2.1V15H9.5V9zm5.5 0h2.2c1.2 0 2 .6 2 1.7 0 1.1-.8 1.7-2 1.7h-1v2.6H15V9zm1.2 2.4h1c.5 0 .9-.2.9-.7 0-.4-.4-.7-.9-.7h-1v1.4z" fill="#FFFFFF" />
      </svg>
    )
  },
  {
    id: 'node',
    name: 'Node.js & Express',
    role: 'APIs & Services',
    desc: 'REST API architectures, asynchronous runtime operations, middleware pipelines, and npm toolchain integration.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z" fill="#339933" />
        <path d="M12 4.8L18.5 8.5V15.5L12 19.2L5.5 15.5V8.5L12 4.8Z" fill="#FFFFFF" />
        <path d="M12 7.8L16 10.1V14.1L12 16.2L8 14.1V10.1L12 7.8Z" fill="#339933" />
      </svg>
    )
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'UI/UX & Product Design',
    desc: 'Interface design systems, responsive wireframes, design tokens, and clickable interactive user prototypes.',
    icon: (
      <svg width="24" height="32" viewBox="0 0 38 57" fill="none">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
      </svg>
    )
  },
  {
    id: 'creative',
    name: 'Adobe Suite & AI Video',
    role: 'Visual Design & Motion',
    desc: 'Photoshop, Illustrator, CapCut, and AI video workflows (\'Idea to Motion\') for brand identities and visual motion.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#001E36" stroke="#31A8FF" strokeWidth="1" />
        <text x="12" y="17" textAnchor="middle" fill="#31A8FF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="13">Ps</text>
      </svg>
    )
  }
];

export default function Stack() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Clean scroll entrance: each card slides up smoothly one-by-one as user scrolls into the section
      gsap.from('.stack-solid-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'all',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="stack-viewport-section">
      <div className="container">
        {/* Section Header */}
        <div className="stack-section-header">
          <span className="stack-kicker">TOOLS & TECHNOLOGIES</span>
          <h2 className="stack-section-title">Tech Stack</h2>
        </div>

        {/* Background Rotating 3D Cube */}
        <div className="stack-3d-backdrop" aria-hidden="true">
          <img
            src="/images/purple_cube_15.png"
            alt=""
            className="stack-center-toy rotating-cube"
          />
        </div>

        {/* Clean, Non-Flipping Bento Grid Cards */}
        <div className="stack-bento-grid">
          {stackItems.map((tool) => (
            <div key={tool.id} className="stack-solid-card">
              <div className="stack-card-header">
                <div className="stack-icon-box">
                  {tool.icon}
                </div>
                <span className="stack-card-role">{tool.role}</span>
              </div>

              <div className="stack-card-body">
                <h3 className="stack-card-title">{tool.name}</h3>
                <p className="stack-card-desc">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
