// Every claim here was checked against source code, live sites or saved outputs.
// status is one of: Completed · Working prototype · Concept / design exploration · In development · Archived
// image: null renders a typographic cover instead of a stand-in picture.

export const projects = [
  {
    slug: 'examos',
    gallery: [
      { src: '/work/examos-architecture.svg', caption: 'Retrieval pipeline, drawn from the source code.' },
      { src: null, caption: 'Student dashboard' },
      { src: null, caption: 'A quiz generated from uploaded notes' },
      { src: null, caption: 'Personal study plan' },
    ],
    short: 'AI Study Platform',
    title: 'ExamOS',
    tagline: 'An AI study platform that turns a student’s own notes into quizzes, flashcards and a study plan.',
    context: 'GHD Learn',
    category: 'Applied AI · Full-stack',
    status: 'In development',
    year: '2026',
    accent: '#7546D8',
    image: '/work/examos-architecture.svg',
    imageAlt: 'Diagram of the ExamOS retrieval pipeline',
    stack: ['Node.js', 'Express 5', 'Prisma (MySQL)', 'Pinecone', 'LangChain text splitter', 'Redis + BullMQ', 'Socket.IO', 'React'],
    links: [{ label: 'Source code', href: 'https://github.com/mr2340/examos' }],
    featured: true,
    caseStudy: {
      role: 'Sole developer: architecture, backend, AI pipeline and front end.',
      problem:
        'Students revise from their own scattered notes, but generic AI tools answer from general knowledge, not from what the lecturer actually taught. ExamOS grounds every quiz and study plan in the material the student uploads.',
      sections: [
        {
          heading: 'Retrieval-augmented generation',
          list: [
            'Uploaded material is split with a recursive character splitter (1,500 characters, 200 overlap).',
            'Each chunk is embedded with text-embedding-3-small and stored in Pinecone, with a copy kept in MySQL.',
            'For each topic, the topic name is embedded and Pinecone returns the top 3 chunks, filtered to the student’s own workspace so one student never retrieves another’s notes.',
            'If Pinecone is not configured or the query fails, a keyword scorer over the MySQL chunks takes over, so generation still works.',
          ],
        },
        {
          heading: 'Reliability and safety around the model',
          list: [
            'Model calls rotate across up to six API keys, retry up to five times and back off exponentially (2ⁿ × 2 s) on rate limits, network errors and malformed JSON.',
            'Retrieved text is wrapped in <untrusted_context> tags with a system instruction to treat it as data, a basic defence against prompt injection hidden in uploaded notes.',
            'A separate code-review feature runs on a BullMQ queue (concurrency 2) with a Redis cache, and cascades through several hosted open models if one fails.',
          ],
        },
        {
          heading: 'Evaluation',
          body:
            'I benchmarked the keyword fallback offline in the Reliability Lab. It found the right passage in the top 3 for 75% of short topic queries but only 38% of natural questions, while a BM25 baseline scored 96% and 71%. That result is why BM25 is the planned replacement for the fallback.',
          link: { label: 'Read the Reliability Lab case study', to: '/projects/reliability-lab' },
        },
      ],
      limits: [
        'No automated test suite yet.',
        'Not publicly deployed; the code is open source on GitHub.',
        'Retrieval quality of the Pinecone path has not yet been measured with the lab’s test set.',
      ],
      media: [
        { src: '/work/examos-architecture.svg', caption: 'Retrieval pipeline, drawn from the source code.', kind: 'Diagram' },
      ],
      mediaNeeded: 'Screenshots of the ExamOS dashboard, a generated quiz and a study plan, captured from a running local instance with demo data.',
    },
  },
  {
    slug: 'tngimpact',
    gallery: [
      { src: null, caption: 'Home page' },
      { src: null, caption: 'Programme registration' },
      { src: null, caption: 'Donations with Paystack verification' },
      { src: null, caption: 'Admin panel, shown with demo data' },
    ],
    short: 'Nonprofit Web Platform',
    title: 'TNGImpact',
    tagline: 'The website and admin platform for a youth-development nonprofit in Ile-Ife, Nigeria.',
    context: 'Transforming the Next Generation Initiative',
    category: 'Backend · PHP & MySQL',
    status: 'Completed',
    year: '2024 – now',
    accent: '#1F6FB8',
    image: null,
    stack: ['PHP (OOP)', 'MySQL', 'Paystack', 'PHPMailer', 'GitHub Actions', 'cPanel'],
    links: [{ label: 'tngimpact.org', href: 'https://tngimpact.org' }],
    featured: true,
    caseStudy: {
      role:
        'I designed, built and maintain the website and admin platform. The programmes, content, photography and impact figures belong to TNGI’s team.',
      problem:
        'TNGI runs mentoring and leadership programmes (SMDP, YMLA), school outreaches, an alumni network and an AI Summit. Registration, donations and communication needed to move online, on cheap shared hosting, maintained by one developer.',
      sections: [
        {
          heading: 'Backend architecture',
          list: [
            'Plain object-oriented PHP with an autoloader and 19 domain classes on MySQL: no framework, so it stays small and cheap to host on cPanel.',
            'Online registration for SMDP and YMLA, an alumni registry, events and updates, search, and AI Summit 2026 pages.',
            'Donations through Paystack with server-side payment verification.',
            'Newsletter subscription with a queued email worker (PHPMailer).',
          ],
        },
        {
          heading: 'Admin platform',
          list: [
            'An admin panel of 36 files for content, registrations, newsletters and settings.',
            'An admin assistant: staff ask in plain language (“how many YMLA registrations this week?”), the model calls PHP functions that query MySQL, and it summarises the result. Without an API key it falls back to rule-based commands.',
          ],
        },
        {
          heading: 'Security',
          list: [
            'A central Security class: rate limiting, brute-force lockout, IP and email blocking, CSRF tokens, upload validation, password policy and activity logs.',
          ],
        },
        {
          heading: 'Delivery',
          list: [
            'Push-to-deploy with GitHub Actions to cPanel through a token-protected endpoint.',
            'English and French language files, a service worker with an offline page, a sitemap and Search Console verification.',
          ],
        },
      ],
      limits: [
        'No automated tests yet.',
        'I withdrew the visitor chatbot: it was slow, and the Reliability Lab later showed its knowledge covered only 9 of 24 typical visitor questions.',
        'The source repository is private because it belongs to the organisation.',
      ],
      media: [],
      mediaNeeded: 'Public-page screenshots of tngimpact.org (home, a programme registration page, the donate page) once maintenance mode is off. No admin screens with real registrant data.',
    },
  },
  {
    slug: 'reliability-lab',
    gallery: [
      { src: '/work/lab-results.svg', caption: 'hit@3 by retriever and query type.' },
      { src: null, caption: 'Benchmark console output' },
    ],
    short: 'AI Evaluation Benchmark',
    title: 'TNGImpact AI Reliability Lab',
    tagline: 'An offline benchmark that measured whether my own AI assistant could answer what visitors actually ask.',
    context: 'Personal research',
    category: 'Applied AI · Evaluation',
    status: 'Completed',
    year: '2026',
    accent: '#D2582C',
    image: '/work/lab-results.svg',
    imageAlt: 'Bar chart comparing keyword retrieval with BM25',
    stack: ['Node.js', 'BM25', 'hit@k / MRR'],
    links: [{ label: 'Source code and results', href: 'https://github.com/mr2340/tngi-reliability-lab' }],
    featured: true,
    caseStudy: {
      role: 'Sole author: test set, benchmark code and analysis.',
      problem:
        'I had built a visitor chatbot for TNGI and withdrawn it. Before rebuilding it, I wanted numbers instead of impressions: how much could it answer, and which retrieval method would find the right passage?',
      sections: [
        {
          heading: 'Method',
          list: [
            'Corpus: TNGI’s 2026 handbook split into 51 chunks with the same settings as ExamOS (1,500 characters, 200 overlap). The handbook itself is not published.',
            '24 hand-written questions, each with a natural question, a short topic query and a gold phrase from the passage that answers it.',
            'Two retrievers: the ExamOS keyword fallback, copied as written, and a BM25 baseline (k1 = 1.2, b = 0.75).',
            'Metrics: hit@1, hit@3 and mean reciprocal rank. Runs in under a second with no API calls.',
          ],
        },
        {
          heading: 'Results',
          list: [
            'The chatbot’s hand-written knowledge covered 9 of 24 questions.',
            'Short topic queries, hit@3: keyword 75%, BM25 96% (MRR 0.472 vs 0.868).',
            'Natural questions, hit@3: keyword 38%, BM25 71% (MRR 0.264 vs 0.625).',
          ],
        },
        {
          heading: 'What changed because of it',
          body:
            'The visitor chatbot stays offline until a retrieval-based rebuild passes this test set. BM25 becomes the fallback retriever in ExamOS.',
        },
      ],
      limits: [
        '24 questions is a small test set, written by me; it shows direction, not a definitive score.',
        'Measures retrieval only, not the quality of generated answers.',
      ],
      media: [
        { src: '/work/lab-results.svg', caption: 'hit@3 by retriever and query type, from results/benchmark_results.json.', kind: 'Chart' },
      ],
    },
  },
  {
    slug: 'catazet',
    gallery: [
      { src: '/work/catazet-home.png', caption: 'Public landing page.' },
      { src: null, caption: 'Specialist application flow' },
      { src: null, caption: 'Mobile layout' },
    ],
    short: 'UI/UX for an AI Talent Platform',
    title: 'Catazet AI',
    tagline: 'A platform connecting companies with domain-expert contributors for AI evaluation and training data.',
    context: 'US-based company',
    category: 'UI/UX · Product design',
    status: 'Working prototype',
    year: '2026',
    accent: '#2F6FED',
    image: '/work/catazet-home.png',
    imageAlt: 'Catazet AI landing page',
    stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    links: [{ label: 'Live site', href: 'https://catazet-ai.vercel.app' }],
    featured: true,
    caseStudy: {
      role:
        'UI/UX design and the front-end build of the public site. I did not build the backend; authentication and data services belong to the client’s stack.',
      problem:
        'The company needed a credible, enterprise-grade public face for two audiences at once: AI teams looking for verified experts, and specialists applying to contribute.',
      sections: [
        {
          heading: 'Design decisions',
          list: [
            'A restrained brand system: one blue, ink-dark text, soft tints and Plus Jakarta Sans, defined as tokens.',
            'Two clear calls to action, “Partner with us” and “Apply to contribute”, so each audience finds its path immediately.',
            'A truthful-content rule: no invented clients, jobs, earnings or testimonials. Empty states say so honestly instead of using placeholder data.',
            'Fixed aspect ratios on 3D imagery to avoid layout shift; lazy loading below the fold; card stacks instead of compressed grids on mobile.',
          ],
        },
      ],
      limits: ['Backend, authentication and data handling were outside my scope.'],
      media: [{ src: '/work/catazet-home.png', caption: 'Public landing page.', kind: 'Screenshot' }],
    },
  },
  {
    slug: 'ghd-design-intelligence',
    gallery: [
      { src: '/work/design-ai-motion-flyer.png', caption: 'Class flyer built as editable layers.' },
      { src: '/work/design-webdev-flyer.png', caption: 'Web development programme flyer.' },
      { src: '/work/design-uiux-flyer.png', caption: 'UI/UX programme flyer.' },
      { src: null, caption: 'The layered PSD open in Photoshop' },
    ],
    short: 'Photoshop Design Automation',
    title: 'GHD Design Intelligence',
    tagline: 'A local system that drives Adobe Photoshop from code to produce editable, layered designs.',
    context: 'Creative automation',
    category: 'Creative technology · Automation',
    status: 'In development',
    year: '2026',
    accent: '#5B2FC9',
    image: '/work/design-ai-motion-flyer.png',
    imageAlt: 'Flyer produced through the Photoshop automation pipeline',
    stack: ['Node.js', 'Photoshop scripting (ExtendScript)', 'Windows COM', 'ag-psd'],
    links: [],
    featured: false,
    caseStudy: {
      role: 'Sole developer and designer.',
      problem:
        'Producing recurring flyers and brand assets by hand is slow, and AI image tools give flat pictures that cannot be edited. I wanted outputs that stay as real, editable Photoshop layers.',
      sections: [
        {
          heading: 'What is implemented',
          list: [
            'Controls Photoshop 2021 directly: Remote Connections over TCP first, Windows COM as the fallback.',
            'Builds native, editable vector shape layers and text, with a library of 132 shapes and 3D-style layer effects.',
            'A local asset index with command-line search and SHA-256 duplicate detection (170 assets, 0 duplicates in the latest check).',
            'Output verification: each render is checked visually and its PSD layer structure is read back with ag-psd.',
            'An infrastructure test suite that currently passes.',
          ],
        },
        {
          heading: 'What is planned, not built',
          body:
            'Figma and Three.js integrations are on the roadmap. There is no Figma or Three.js code in the project yet.',
        },
      ],
      limits: ['Runs locally on Windows with Photoshop installed; not a hosted product.', 'Source is private.'],
      media: [
        { src: '/work/design-ai-motion-flyer.png', caption: 'Class flyer built through the pipeline as editable layers.', kind: 'Output' },
        { src: '/work/design-webdev-flyer.png', caption: 'Web development class flyer.', kind: 'Output' },
        { src: '/work/design-uiux-flyer.png', caption: 'UI/UX class flyer.', kind: 'Output' },
      ],
    },
  },
  {
    slug: 'crave',
    gallery: [
      { src: '/work/crave-desktop.png', caption: 'Home screen on desktop.' },
      { src: '/work/crave-mobile.png', caption: 'Mobile layout with the pill navigation.' },
    ],
    short: 'Food Ordering Front End',
    title: 'Crave',
    tagline: 'A mobile-first food discovery and ordering front end.',
    context: 'Product design demo',
    category: 'Front end · Product design',
    status: 'Working prototype',
    year: '2026',
    accent: '#F26B1D',
    image: '/work/crave-desktop.png',
    imageAlt: 'Crave food ordering home screen',
    stack: ['React', 'Vite', 'Tailwind CSS', 'GSAP'],
    links: [{ label: 'Source code', href: 'https://github.com/mr2340/CRAVE' }],
    featured: false,
    summaryPoints: [
      'Cart totals calculated in integer kobo to avoid floating-point rounding errors.',
      'Accessible cart drawer built on the native <dialog> element: focus trapping and Escape handling.',
      'Desktop drawer becomes a mobile bottom sheet; dedicated mobile pill navigation.',
    ],
  },
  {
    slug: 'idea-to-motion',
    gallery: [
      { src: '/work/idea-to-motion.png', caption: 'Bootcamp landing page.' },
    ],
    short: 'Bootcamp Landing Page',
    title: 'Idea to Motion',
    tagline: 'Landing page for a weekend bootcamp on AI video, motion design and content creation.',
    context: 'GHD Studio bootcamp',
    category: 'Web · Teaching',
    status: 'Completed',
    year: '2026',
    accent: '#F5B83D',
    image: '/work/idea-to-motion.png',
    imageAlt: 'Idea to Motion bootcamp landing page',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    links: [{ label: 'Live page', href: 'https://motion-ai-video-azure.vercel.app' }],
    featured: false,
    summaryPoints: ['Multi-currency pricing for African and global audiences.', 'Interactive video previews and a three-day schedule.'],
  },
  {
    slug: 'dosepal',
    gallery: [
      { src: '/work/dosepal-login.png', caption: 'Sign-in screen.' },
    ],
    short: 'Medication Reminder App',
    title: 'DosePal',
    tagline: 'A medication-adherence web app for tracking schedules and sending reminders.',
    context: 'Health tech',
    category: 'Web app',
    status: 'Completed',
    year: '2026',
    accent: '#14B8A6',
    image: '/work/dosepal-login.png',
    imageAlt: 'DosePal sign-in screen',
    stack: ['Web app', 'PWA install'],
    links: [{ label: 'Live site', href: 'https://dosepal.com.ng' }],
    featured: false,
  },
  {
    slug: 'attendease',
    short: 'School Attendance App',
    title: 'AttendEase Pro',
    tagline: 'An installable attendance-verification web app for schools, with automated reports.',
    context: 'School systems',
    category: 'Backend · PHP & MySQL',
    status: 'Working prototype',
    year: '2026',
    accent: '#E04F8C',
    image: null,
    stack: ['PHP', 'MySQL', 'PWA'],
    links: [{ label: 'Source code', href: 'https://github.com/mr2340/AttendEase-Pro' }],
    featured: false,
  },
  {
    slug: 'fracerstore',
    short: 'Real Estate Platform',
    title: 'FracerStore',
    tagline: 'A Nigerian real-estate listing platform with property search, an admin panel and Paystack payments.',
    context: 'Real estate',
    category: 'Full-stack',
    status: 'Working prototype',
    year: '2026',
    accent: '#0F9F84',
    image: null,
    stack: ['PHP', 'Node.js', 'MySQL', 'Paystack'],
    links: [{ label: 'Source code', href: 'https://github.com/mr2340/FracerStore' }],
    featured: false,
  },
  {
    slug: 'wakelit-studio',
    short: 'AI Video Production Engine',
    title: 'Wakelit Studio',
    tagline: 'A local engine that automates AI video production: story breakdown, prompts, generation and FFmpeg editing.',
    context: 'Creative automation',
    category: 'Creative technology',
    status: 'In development',
    year: '2026',
    accent: '#3B3FD8',
    image: null,
    stack: ['Node.js', 'Playwright', 'FFmpeg'],
    links: [{ label: 'Source code', href: 'https://github.com/mr2340/Wakelit-Studio' }],
    featured: false,
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const caseStudies = projects.filter((p) => p.caseStudy);
