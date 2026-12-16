import React from 'react';
import { RingPill } from '../components/Kit';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <section className="notfound">
      <img src="/images/turquoise_star_7.png" alt="" className="notfound-toy is-a" aria-hidden="true" />
      <img src="/images/orange_pyramid_4.png" alt="" className="notfound-toy is-b" aria-hidden="true" />
      <span className="notfound-code">404</span>
      <h1 className="gh-heading">This page doesn’t exist</h1>
      <p className="gh-heading-sub">The link may be old, or the address mistyped.</p>
      <div className="notfound-cta"><RingPill label="Back Home" icon="arrow-dl" to="/" /></div>
    </section>
  );
}
