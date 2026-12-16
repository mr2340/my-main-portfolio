import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { NeedMore } from './Kit';

// Inner-page opener in the same style as the landing page's section headings.
export function PageHeader({ kicker, title, intro }) {
  return (
    <header className="page-head">
      {kicker && <span className="page-head-kicker">{kicker}</span>}
      <h1 className="gh-heading page-head-title">{title}</h1>
      {intro && <p className="gh-heading-sub">{intro}</p>}
    </header>
  );
}

// Closing "Need something more?" sheet shared by inner pages.
export function CtaBand({ title, text }) {
  const { openContact } = useOutletContext();
  return (
    <section className="cta-sheet-wrap">
      <div className="gh-sheet cta-sheet">
        <NeedMore onOpenContact={openContact} title={title} text={text} />
      </div>
    </section>
  );
}
