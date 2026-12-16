import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Stack from '../components/Stack';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import Projects from '../components/Projects';
import { projects } from '../data/projects';
import usePageMeta from '../hooks/usePageMeta';

// Landing page: the full story in the reference's order, with links into the detail pages.
export default function Home() {
  const { openContact } = useOutletContext();
  usePageMeta(
    null,
    'Victor Awolola (Graphic Heart): software developer, applied AI builder, product and UI/UX designer, and technology educator based in Nigeria.'
  );
  return (
    <>
      <Hero onOpenContact={openContact} />
      <About />
      <Stack />
      <Services />
      <Pricing onOpenContact={openContact} />
      <Projects items={projects.slice(0, 6)} showMore />
    </>
  );
}
