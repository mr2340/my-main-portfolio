import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Stack from './components/Stack';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Projects from './components/Projects';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import './App.css';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis physics-based smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Scroll progress calculation
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="cohesion-app">
      {/* 3px Top Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Fixed Pill Navbar */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Experience Stream */}
      <main>
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <About onOpenContact={() => setIsContactOpen(true)} />
        <Testimonials />
        <Stack />
        <Services onOpenContact={() => setIsContactOpen(true)} />
        <Pricing onOpenContact={() => setIsContactOpen(true)} />
        <Projects />
      </main>

      {/* Monumental Watermark Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Interactive Project Inquiry Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
