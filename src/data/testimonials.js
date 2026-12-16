// Endorsements carried over word-for-word from the previous single-page site.
// None is shown publicly until the owner confirms that the person is real, the
// name/role is correct, and they agreed to be quoted. Flip `approved` to true per entry.
//
// Known issue: TNGI's Executive Director is John I. Ojumoola PhD; no "Samuel Ogunleye,
// Founder, TNGImpact" appears in TNGI's records, so entry 3 must be corrected or removed.
export const testimonials = [
  {
    id: 1,
    approved: false,
    name: 'Tunde Adeyemi',
    role: 'Engineering Lead, Classic System',
    quote: 'Victor has a rare ability to bridge thoughtful UI/UX design with clean, maintainable frontend and backend code. Always reliable and detail-oriented.',
    area: 'Web Systems',
  },
  {
    id: 2,
    approved: false,
    name: 'Deborah Olamide',
    role: 'UI/UX Cohort Graduate, GHD Learn',
    quote: 'The mentorship sessions made complex JavaScript and Figma concepts click quickly. Every class was practical, structured, and focused on real projects.',
    area: 'Tech Education',
  },
  {
    id: 3,
    approved: false,
    name: 'Samuel Ogunleye',
    role: 'Founder, TNGImpact',
    quote: 'From initial brand architecture to the final responsive web platform, Victor delivered a clear, polished product that immediately elevated our digital presence.',
    area: 'Product Design',
  },
  {
    id: 4,
    approved: false,
    name: 'Adebayo Michaels',
    role: 'Product Manager, FinTech Initiative',
    quote: 'Working with Victor on our web app architecture was effortless. He ships fast, writes clean React components, and understands user behavior deeply.',
    area: 'Frontend Engineering',
  },
  {
    id: 5,
    approved: false,
    name: 'Grace Oladipo',
    role: 'Creative Director, Studio Brand',
    quote: 'His mastery of both design systems in Figma and motion in GSAP makes every product feel alive and polished without sacrificing speed.',
    area: 'Motion & Brand',
  },
  {
    id: 6,
    approved: false,
    name: 'Chinedu Okafor',
    role: 'Backend Developer, FUTA CRC',
    quote: 'Victor’s ability to structure relational MySQL schemas and clean REST APIs alongside sleek frontend interfaces sets him apart.',
    area: 'Fullstack Delivery',
  },
];

export const publishedTestimonials = testimonials.filter((t) => t.approved);
