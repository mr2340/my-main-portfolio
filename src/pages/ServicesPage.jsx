import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import { PageHeader } from '../components/PageBits';
import usePageMeta from '../hooks/usePageMeta';

export default function ServicesPage() {
  const { openContact } = useOutletContext();
  usePageMeta('Services', 'Full-stack development, backend and APIs, applied AI, UI/UX, graphic design and technical training. Quoted per project.');
  return (
    <>
      <PageHeader title="Services" intro="Six things I do well. Every engagement is quoted on its actual scope." />
      <Services heading="What I Do" />
      <Pricing onOpenContact={openContact} />
    </>
  );
}
