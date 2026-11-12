import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const servicesChapters = [
  {
    num: '01',
    title: 'Web & Frontend Engineering',
    desc: 'Modern, responsive web applications built with React, JavaScript, HTML5/CSS3, and GSAP. Focused on clean semantic markup, component-driven architecture, smooth micro-interactions, and high performance across desktop and mobile screens.',
    toy: '/images/orange_pyramid_4.png'
  },
  {
    num: '02',
    title: 'Backend & Database Systems',
    desc: 'Server-side web development using PHP, Node.js, Express, and MySQL. Designing relational database schemas, RESTful APIs, secure authentication flows, and data management pipelines that power resilient web products.',
    toy: '/images/blue_cylinder_6.png'
  },
  {
    num: '03',
    title: 'UI/UX & Digital Product Design',
    desc: 'Crafting intuitive user interfaces and tactile user experiences in Figma. From initial wireframing and user journey mapping to design systems, component tokens, and interactive clickable prototypes ready for developer handoff.',
    toy: '/images/green_element_8.png'
  },
  {
    num: '04',
    title: 'Brand Identity & Visual Design',
    desc: 'Creating memorable brand systems, logo identities, visual guidelines, vector assets, and marketing graphics with Adobe Photoshop, Illustrator, and Canva. Communicating clarity, personality, and technical craft.',
    toy: '/images/turquoise_star_7.png'
  },
  {
    num: '05',
    title: 'Technology Training & Mentorship',
    desc: 'Practical, project-based programming and UI/UX instruction through GHD Learn and Classic System Infotech / FUTA CRC. Including the "Idea to Motion" AI-assisted video creation masterclass, empowering creators with practical tech skills.',
    toy: '/images/purple_sphere_5.png'
  }
];

export default function Services() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const isMobile = window.matchMedia('(max-width: 860px)').matches;
    if (isMobile) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.service-sticky-card');

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return; // Last card stays visible

        const nextCard = cards[i + 1];

        // When next item scrolls up and overlaps this item, fade out and gently move previous item
        ScrollTrigger.create({
          trigger: nextCard,
          start: 'top 80%',
          end: 'top 25%',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(card, {
              scale: 1 - self.progress * 0.06,
              opacity: 1 - self.progress * 1.0,
              y: -self.progress * 40,
              filter: `blur(${self.progress * 4}px)`,
            });
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="services" className="services-deck-section">
      <div className="container">
        {/* Pinned Title Header */}
        <div className="services-deck-header">
          <h2 className="services-deck-title">Services</h2>
        </div>

        {/* Overlapping Sticky Stacking Runway — No Boxed Shadow Cards */}
        <div className="services-stack-runway">
          {servicesChapters.map((srv, idx) => (
            <div
              key={srv.num}
              className="service-sticky-card"
              style={{
                zIndex: idx + 1,
                top: `${120 + idx * 6}px`,
              }}
            >
              <div className="service-card-layout">
                {/* Left Column: Giant Number + Title */}
                <div className="service-meta-side">
                  <div className="service-giant-num" aria-hidden="true">
                    {srv.num}
                  </div>
                  <h3 className="service-display-title">{srv.title}</h3>
                </div>

                {/* Right Column: Narrative Description + 3D Floating Toy */}
                <div className="service-narrative-side">
                  <p className="service-body-copy">{srv.desc}</p>
                  {srv.toy && (
                    <div className="service-floating-toy">
                      <img src={srv.toy} alt={`Service ${srv.num} 3D element`} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
