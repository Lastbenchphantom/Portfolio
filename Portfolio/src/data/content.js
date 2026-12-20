export const profile = {
  name: 'MD Zakaria',
  handle: 'Lastbenchphantom',
  role: 'Full-Stack Developer',
  title: 'Full-Stack Developer | React, Node.js, PostgreSQL',
  university: 'International Islamic University Chittagong (IIUC)',
  location: 'Chittagong, Bangladesh',
  email: 'zakariazak13913@gmail.com',
  github: 'https://github.com/Lastbenchphantom',
  linkedin: 'https://www.linkedin.com/in/md-zakaria-197180361/',
  facebook: 'https://www.facebook.com/zakaria.zakari.3958',
  resume: '/resume.pdf',
  site: 'https://zakariawebdev.vercel.app',
  headline: 'Building Modern Web Experiences & Digital Solutions.',
  intro:
    "I'm MD Zakaria, a full-stack developer building responsive websites and web applications with React, Node.js, and PostgreSQL, from the interface to the database.",
  bio: "I'm MD Zakaria, a full-stack developer based in Chittagong. I build responsive websites and web applications, and the backends behind them: APIs, databases, and admin tools. Recent work includes a stock-management system for my father's pharmacy and a Supabase-backed website for a real estate company. I care about clean interfaces, responsive layouts, and code that is easy to maintain.",
  focus: [
    'Responsive websites and modern web applications',
    'Business websites with clear, usable interfaces',
    'Full-stack web applications with Node.js, PostgreSQL, and Supabase',
    'Admin tools and databases behind real businesses',
  ],
};

export const skills = [
  {
    group: 'Frontend Development',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    group: 'Backend & Database',
    items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Prisma', 'Supabase'],
  },
  {
    group: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'Vercel'],
  },
  {
    group: 'Problem Solving',
    items: ['C++', 'Data Structures & Algorithms'],
  },
];

export const projectFilters = [
  'All Projects',
  'Frontend Development',
  'Business Websites',
  'Educational Websites',
  'Healthcare',
  'Full-Stack Development',
];

export const projects = [
  {
    slug: 'urban-american-development',
    title: 'Urban American Development',
    blurb: 'A real estate company website built with React and Supabase, with project pages, news, careers, and a staff admin page.',
    overview: 'Urban American Development is a real estate website I built as an unpaid project. The React frontend has 18 pages, including projects, an apartment finder, news, careers, landowner partnership, and contact. The repository also holds a Supabase backend: a Postgres schema with row-level security, a rate-limited edge function for public form submissions, and an admin page.',
    category: 'Real Estate / Full-Stack Web App',
    categories: ['Business Websites', 'Full-Stack Development'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    repo: 'https://github.com/Lastbenchphantom/urban_american_development',
    live: 'https://urban-american-development.vercel.app/',
    year: '2026',
    role: 'Solo developer (unpaid)',
    featured: true,
    image: '/projects/urban.jpg',
    imageAlt:
      'Homepage of Urban American Development, a real estate website with the headline Building Safe, Contemporary Homes.',
    features: [
      '18 pages: projects, apartment finder, news, careers, landowner partnership, contact',
      'Postgres schema with row-level security, managed through Supabase migrations',
      'Rate-limited edge function for public form submissions',
      'Staff roles and an admin page',
    ],
  },
  {
    slug: 'apollo-pharmacy',
    title: 'Apollo Pharmacy',
    blurb: 'A pharmacy website and stock-management system I built for my father\'s pharmacy, with a React frontend and an Express, Prisma, and PostgreSQL backend.',
    overview: 'Apollo Pharmacy is a full-stack web app I built for my father\'s pharmacy. Visitors get a public pharmacy site and medicine catalogue. Staff get an admin side for managing stock: medicines, batches and expiry dates, manual adjustments, and importing supplier receipts with OCR.',
    category: 'Healthcare / Full-Stack Web App',
    categories: ['Healthcare', 'Full-Stack Development'],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Tesseract OCR'],
    repo: 'https://github.com/Lastbenchphantom/pharmacy_project',
    live: 'https://apollopharmacy.vercel.app/',
    year: '2026',
    role: 'Solo developer',
    featured: true,
    image: '/projects/apollo.jpg',
    imageAlt:
      'Homepage of the Apollo Pharmacy website, showing a pharmacy storefront and the Apollo Pharmacy name.',
    features: [
      'Express API with Prisma on PostgreSQL',
      'Admin login and stock adjustments tracked as batches and transactions',
      'Supplier receipt import: upload, OCR with Tesseract, review, confirm',
    ],
  },
  {
    slug: 'jaskm-madrasa',
    title: 'JASKM — Jamea Ahmadia Sunnia Kamil Madrasah',
    blurb:
      'An educational institution website for Jamea Ahmadia Sunnia Kamil Madrasah.',
    overview:
      'JASKM is an educational institution website for Jamea Ahmadia Sunnia Kamil Madrasah. The live site presents the madrasah, its campus, and public information for visitors.',
    category: 'Institutional / Educational Website',
    categories: ['Educational Websites'],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    repo: 'https://github.com/Lastbenchphantom/jaskm_madrasa_website',
    live: 'https://jaskm-madrasa-website.vercel.app/',
    year: '2026',
    role: 'Solo developer (unpaid)',
    featured: true,
    image: '/projects/jaskm.jpg',
    imageAlt:
      'Homepage of Jamea Ahmadia Sunnia Kamil Madrasah, showing the campus building and the madrasah name.',
  },
  {
    slug: 'payoo-mobile-bank',
    title: 'Payoo Mobile Bank',
    blurb:
      'A mobile banking UI flow focused on clear money movements, account actions, and a practical fintech interface.',
    overview:
      'Banking apps often bury core actions behind clutter. Payoo Mobile Bank maps the main paths — login, a balance glance, sending money, and transaction history — into a mobile-first layout with reusable sections and a clear visual hierarchy.',
    category: 'Frontend Development',
    categories: ['Frontend Development'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Lastbenchphantom/Payoo-Mobile-Bank',
    live: null,
    year: '2026',
    role: 'Solo developer',
    featured: false,
    image: null,
    imageAlt: '',
    features: [
      'Mobile-first layout with readable money states',
      'Separated screens for core banking actions',
      'Emphasis on clarity over decorative UI noise',
    ],
  },
  {
    slug: 'amazon-clone',
    title: 'Amazon Clone',
    blurb:
      'An HTML and CSS recreation of a large e-commerce layout, practicing structure, spacing, and product-grid composition.',
    overview:
      'Complex storefronts teach layout discipline. This project recreates a dense e-commerce shell in HTML and CSS, broken into header, navigation, product grid, and footer regions, with attention to spacing and visual rhythm.',
    category: 'Frontend Development',
    categories: ['Frontend Development'],
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Lastbenchphantom/amazon_clone',
    live: null,
    year: '2025',
    role: 'Solo developer',
    featured: false,
    image: null,
    imageAlt: '',
    features: [
      'Semantic HTML sectioning',
      'Product-grid composition practice',
      'Spacing and hierarchy across a dense page',
    ],
  },
  {
    slug: 'tools-project',
    title: 'Tools Project',
    blurb:
      'A set of small JavaScript utilities and UI helpers, each scoped to a single practical job.',
    overview:
      'Tools Project is a sandbox of small JavaScript utilities and UI helpers. Each tool stays focused on one job so the code remains readable and easy to extend.',
    category: 'Frontend Development',
    categories: ['Frontend Development'],
    stack: ['JavaScript'],
    repo: 'https://github.com/Lastbenchphantom/tools_project',
    live: null,
    year: '2025',
    role: 'Solo developer',
    featured: false,
    image: null,
    imageAlt: '',
    features: [
      'Small utilities with a single responsibility',
      'Practice in JavaScript and DOM work',
      'A repo structure meant to keep growing',
    ],
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    blurb:
      'This site: a React and Vite portfolio with route-based project pages, an accessible light design, and an email-first contact flow.',
    overview:
      'This portfolio is a React and Vite site with a light, high-contrast design and a teal accent. It presents selected work, an about page, academics, and a contact page that leads with a direct email address and a form that opens the visitor’s email client.',
    category: 'Frontend Development',
    categories: ['Frontend Development'],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    repo: 'https://github.com/Lastbenchphantom/Portfolio',
    live: null,
    year: '2026',
    role: 'Designer and developer',
    featured: false,
    image: null,
    imageAlt: '',
    features: [
      'Custom visual system and typography',
      'Project pages with live demos where a deployment exists',
      'Contact flow, page metadata, and responsive layout',
    ],
  },
  {
    slug: 'cpp-dsa',
    title: 'C++ DSA Practice',
    blurb:
      'Ongoing data structures and algorithms practice in C++, focused on complexity, edge cases, and cleaner implementations.',
    overview:
      'C++ DSA Practice is a living archive of data structures and algorithms work in C++. Problems are solved with attention to complexity, edge cases, and clearer implementations over time.',
    category: 'Practice',
    categories: [],
    stack: ['C++', 'DSA'],
    repo: 'https://github.com/Lastbenchphantom/c-',
    live: null,
    year: '2025',
    role: 'Solo learner',
    featured: false,
    image: null,
    imageAlt: '',
    features: [
      'C++ implementations of core DSA patterns',
      'Attention to complexity and edge cases',
      'Practice kept alongside coursework',
    ],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export const academics = {
  degree: 'B.Sc. in Computer Science & Engineering',
  institution: 'International Islamic University Chittagong (IIUC)',
  status: 'Undergraduate student, graduating 2027',
  summary:
    'Studying CSE with a bias toward software engineering, databases, and systems. Outside lectures I practice by shipping UI, solving DSA problems, and learning how maintainable applications are built.',
  coursework: [
    {
      title: 'Programming Fundamentals',
      detail: 'C and C++ foundations, problem solving, and structured thinking.',
    },
    {
      title: 'Data Structures & Algorithms',
      detail: 'Arrays, trees, graphs, complexity analysis, and practice in C++.',
    },
    {
      title: 'Web Development',
      detail: 'Component-based interfaces, responsive layout, and API integration.',
    },
    {
      title: 'Databases',
      detail: 'Relational modeling, SQL, and PostgreSQL-oriented application design.',
    },
  ],
  milestones: [
    {
      label: 'Now',
      title: 'Building full-stack projects',
      detail: 'Apollo Pharmacy (Express, Prisma, PostgreSQL) and Urban American Development (Supabase) are public on GitHub.',
    },
    {
      label: 'Study',
      title: 'CSE at IIUC',
      detail: 'Undergraduate coursework in programming, algorithms, the web, and databases.',
    },
    {
      label: 'Practice',
      title: 'Public repositories',
      detail: 'Source on GitHub, with live frontends deployed where a URL is confirmed.',
    },
  ],
};
