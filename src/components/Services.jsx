import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from './Kit';
import { prefersReducedMotion } from '../lib/motion';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

export const services = [
  ['Full-Stack Web Development', 'Complete web applications from interface to database: React front ends, Node.js or PHP backends, MySQL, authentication, payments and deployment with CI. Built to stay small, fast and maintainable.', 'orange_pyramid_4.png'],
  ['Backend & API Development', 'REST APIs, relational schema design, background jobs and queues, payment verification, and security done properly: rate limiting, CSRF protection, validation and activity logs.', 'blue_cylinder_6.png'],
  ['Applied AI Integration & Automation', 'Retrieval-augmented features grounded in your own documents, LLM function calling over your data, retries and fallbacks, and an evaluation set so you can see whether it actually works before launch.', 'purple_sphere_5.png'],
  ['UI/UX & Product Design', 'User flows, wireframes, design systems and clickable Figma prototypes, designed with the build in mind so the handoff to development is clean and nothing gets lost.', 'green_element_8.png'],
  ['Graphic Design & Creative Technology', 'Brand assets, flyers and campaign graphics in Photoshop and Illustrator, including scripted automation that produces editable, layered files instead of flat images.', 'turquoise_star_7.png'],
  ['Technical Training & Mentoring', 'Project-based teaching in full-stack JavaScript, web fundamentals and UI/UX, for individuals, cohorts and teams, with mentorship and real projects at the centre.', 'yellow_cube_9.png'],
];

export default function Services({ heading = 'Services' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.service-row').forEach((row) => {
        gsap.fromTo(row.querySelector('.service-toy img'), { rotate: -25, y: 30 }, {
          rotate: 35, y: -50, ease: 'none',
          scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="services-section">
      <SectionHeading>{heading}</SectionHeading>
      <div className="services-list">
        {services.map(([title, text, toy], i) => (
          <article key={title} className="service-row">
            <div className="service-row-inner">
              <div className="service-meta">
                <span className="service-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="service-title">{title}</h3>
              </div>
              <div className="service-body">
                <p className="service-text">{text}</p>
                <div className="service-toy" aria-hidden="true"><img src={`/images/${toy}`} alt="" /></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
