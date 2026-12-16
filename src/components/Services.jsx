import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const servicesChapters = [
  {
    num: '01',
    title: 'Full-Stack Web Development',
    desc: 'Complete web applications from interface to database: React front ends, Node.js or PHP backends, MySQL, authentication, payments and deployment with CI.',
    toy: '/images/orange_pyramid_4.png'
  },
  {
    num: '02',
    title: 'Backend & API Development',
    desc: 'REST APIs, relational schema design, background jobs and queues, payment verification, and security basics done properly: rate limiting, CSRF, validation and logging.',
    toy: '/images/blue_cylinder_6.png'
  },
  {
    num: '03',
    title: 'Applied AI Integration & Automation',
    desc: 'Retrieval-augmented features grounded in your own documents, LLM function calling over your data, retries and fallbacks, and an evaluation set so you can see whether it actually works.',
    toy: '/images/purple_sphere_5.png'
  },
  {
    num: '04',
    title: 'UI/UX & Product Design',
    desc: 'User flows, wireframes, design systems and clickable Figma prototypes, designed with the build in mind so handoff to development is clean.',
    toy: '/images/green_element_8.png'
  },
  {
    num: '05',
    title: 'Graphic Design & Creative Technology',
    desc: 'Brand assets, flyers and campaign graphics in Photoshop and Illustrator, including scripted automation that produces editable, layered files.',
    toy: '/images/turquoise_star_7.png'
  },
  {
    num: '06',
    title: 'Technical Training & Mentoring',
    desc: 'Project-based teaching in full-stack JavaScript, web fundamentals and UI/UX, for individuals, cohorts and teams.',
    toy: '/images/yellow_cube_9.png'
  }
];

export default function Services() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const isMobile = window.matchMedia('(max-width: 860px)').matches;
    if (isMobile || prefersReducedMotion()) return undefined;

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
                      <img src={srv.toy} alt="" />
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
