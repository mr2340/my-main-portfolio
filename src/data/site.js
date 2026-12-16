// Single source of truth for identity and contact details.
// Only values the owner has confirmed belong here.
export const site = {
  brand: 'Graphic Heart',
  name: 'Victor Awolola',
  fullName: 'Awolola Victor Ayomide',
  positioning: 'Software Developer | Applied AI Builder | Product & UI/UX Designer | Technology Educator',
  roles: [
    'Software Developer',
    'Applied AI Builder',
    'Product & UI/UX Designer',
    'Technology Educator',
  ],
  email: 'victorawolola307@gmail.com',
  location: 'Ile-Ife, Nigeria · Remote worldwide',
  url: 'https://graphicheart.vercel.app',
  // Set to a real photo path (e.g. '/images/victor.jpg') once one is supplied.
  // While null, the hero shows a monogram instead of a stand-in face.
  portrait: null,
  socials: [
    { label: 'GitHub', href: 'https://github.com/mr2340' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/victor-awolola-46b323402' },
  ],
};

export const experience = [
  {
    org: 'TNGImpact (Transforming the Next Generation Initiative)',
    role: 'Web Developer — website and admin platform',
    period: 'Nov 2024 – Present',
    note: 'Designed, built and maintain the nonprofit’s PHP/MySQL website and admin platform.',
  },
  {
    org: 'Classic System Infotech',
    role: 'Programming and UI/UX instruction',
    period: 'Oct 2026 – Present',
    note: 'Teaching programming and interface design to learners.',
  },
  {
    org: 'GHD Learn',
    role: 'Full-Stack JavaScript Instructor',
    period: 'Ongoing',
    note: 'Project-based web development instruction; ExamOS was built as GHD Learn’s study platform.',
  },
];

export const education = {
  award: 'National Diploma (ND), Computer Science',
  school: 'Federal Polytechnic Ile-Oluji, Ondo State',
};
