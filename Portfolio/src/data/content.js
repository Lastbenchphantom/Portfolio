export const profile = {
  name: 'MD Zakaria',
  handle: 'Lastbenchphantom',
  role: 'Frontend Developer',
  title: 'Frontend Developer | Full-Stack Developer | AI & Automation Enthusiast',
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
    "I'm MD Zakaria, a developer focused on building responsive websites, modern web applications, and AI-powered digital solutions that turn ideas into functional products.",
  bio: "I'm MD Zakaria, a developer focused on creating modern, responsive, and functional digital experiences. My work spans frontend development, full-stack web applications, business websites, and AI-powered solutions. I enjoy transforming ideas into practical digital products with modern technologies, with attention to clean interfaces, responsive layouts, maintainable code, and meaningful functionality. Beyond traditional web development, I'm interested in AI integrations, context-aware AI solutions, and workflow automation.",
  focus: [
    'Responsive websites and modern web applications',
    'Business websites with clear, usable interfaces',
    'Full-stack web applications',
    'AI integrations, context-aware solutions, and workflow automation',
  ],
};

export const skills = [
  {
    group: 'Frontend Development',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Next.js'],
  },
  {
    group: 'Backend & Database',
    items: ['Node.js', 'REST APIs', 'PostgreSQL', 'Supabase'],
  },
  {
    group: 'Mobile Development',
    items: ['Flutter'],
  },
  {
    group: 'AI & Automation',
    items: ['AI Integrations', 'Context-Based AI', 'n8n'],
  },
  {
    group: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'Vercel', 'Netlify', 'Linux'],
  },
];

export const projectFilters = [
  'All Projects',
  'Frontend Development',
  'Business Websites',
  'Educational Websites',
  'Healthcare',
  'Full-Stack Development',
  'AI & Automation',
  'Mobile Applications',
];

export const projects = [
  {
    slug: 'urban-american-development',
    title: 'Urban American Development',
    blurb:
      'A real estate and business website for Urban American Development, presenting the company and its work.',
    overview:
      'Urban American Development is a real estate and business website. The live site introduces the company and gives visitors a professional way to explore the business online.',
    category: 'Real Estate / Business Website',
    categories: ['Business Websites'],
    stack: [],
    repo: null,
    live: 'https://urban-american-development.vercel.app/',
    year: null,
    role: null,
    featured: true,
    image: '/projects/urban.jpg',
    imageAlt:
      'Homepage of Urban American Development, a real estate website with the headline Building Safe, Contemporary Homes.',
  },
  {
    slug: 'apollo-pharmacy',
    title: 'Apollo Pharmacy',
    blurb: 'A pharmacy website presenting Apollo Pharmacy through a public healthcare web experience.',
    overview:
      'Apollo Pharmacy is a healthcare website for a pharmacy. The live site presents the pharmacy to visitors as a public web project.',
    category: 'Healthcare / Pharmacy Website',
    categories: ['Healthcare'],
    stack: [],
    repo: null,
    live: 'https://apollopharmacy.vercel.app/',
    year: null,
    role: null,
    featured: true,
    image: '/projects/apollo.jpg',
    imageAlt:
      'Homepage of the Apollo Pharmacy website, showing a pharmacy storefront and the Apollo Pharmacy name.',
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
    stack: [],
    repo: null,
    live: 'https://jaskm-madrasa-website.vercel.app/',
    year: null,
    role: null,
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
      'This site — a React and Vite portfolio with route-based project pages, a dark visual system, and a contact flow.',
    overview:
      'This portfolio is a React and Vite site with a dark visual system, amber accents, and route-based project pages. It presents selected work, an about page, academics, and a contact form that opens the visitor’s email client.',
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
  status: 'Undergraduate student',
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
      title: 'Shipping web projects',
      detail: 'Websites and interfaces built with the tools I use in public projects.',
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
