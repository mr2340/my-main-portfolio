import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './Navbar';
import Footer from './Footer';
import ContactModal from './ContactModal';
import { setLenis, scrollToId } from '../lib/scroll';
import './Kit.css';

export default function Layout() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const lenisRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    if (!reduceMotion) {
      const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 1.5 });
      lenisRef.current = lenis;
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
    }
    return () => {
      cancelAnimationFrame(frame);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // New page: go to the requested section, or to the top.
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) scrollToId(hash.slice(1));
    }, 160);
    return () => clearTimeout(id);
  }, [pathname, hash]);

  const openContact = () => setIsContactOpen(true);

  return (
    <div className="cohesion-app">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar onOpenContact={openContact} />
      <main id="main">
        <Outlet context={{ openContact }} />
      </main>
      <Footer onOpenContact={openContact} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
