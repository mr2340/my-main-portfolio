import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import { PageHeader, CtaBand } from '../components/PageBits';
import usePageMeta from '../hooks/usePageMeta';

export default function ServicesPage() {
  const { openContact } = useOutletContext();
  usePageMeta('Services', 'Full-stack development, backend and APIs, applied AI, UI/UX, graphic design and technical training. Quoted per project.');
  return (
    <>
      <PageHeader
        kicker="SERVICES"
        title="How I can help"
        intro="Six things I do well. Every engagement is quoted on its actual scope."
        toy="/images/green_element_8.png"
      />
      <Services onOpenContact={openContact} />
      <Pricing onOpenContact={openContact} />
      <CtaBand title="Request a quotation" text="Describe the scope and timeline, and you’ll get a written quote." />
    </>
  );
}
