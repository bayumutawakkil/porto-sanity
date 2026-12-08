export const siteSettingsInitial = {
  displayName: 'Bayu Mutawakkil',
  givenName: 'Bayu',
  familyName: 'Mutawakkil',
  role: 'Full-stack Developer & Business Analyst',
  organization: 'Universitas Andalas',
  mark: 'BM',
  brandLabel: 'bayumutawakkil.dev',
  email: 'mutawakkilbayu@gmail.com',
  location: 'Sawahlunto, Sumatera Barat, Indonesia',
  availability: 'open',
  availabilityLabel: 'Open to internship, scholarship, and freelance work',
  siteUrl: 'https://bayumutawakkil.vercel.app',
  seo: {
    _type: 'seo',
    title: 'Bayu Mutawakkil | Full-stack Developer & Business Analyst',
    description:
      'Mahasiswa Sistem Informasi Universitas Andalas yang fokus menghubungkan analisis kebutuhan bisnis dengan pengembangan web full-stack.',
  },
  keywords: [
    'Bayu Mutawakkil',
    'Full-stack Developer',
    'Business Analyst',
    'Sistem Informasi',
    'Universitas Andalas',
    'Web Developer',
    'React',
    'Next.js',
    'Indonesia',
    'Sawahlunto',
    'magang',
  ],
  socialLinks: [
    {
      _type: 'socialLink',
      _key: 'github',
      network: 'github',
      label: 'GitHub',
      url: 'https://github.com/bayumutawakkil',
    },
    {
      _type: 'socialLink',
      _key: 'linkedin',
      network: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/bayumutawakkil',
    },
    {
      _type: 'socialLink',
      _key: 'twitter',
      network: 'twitter',
      label: 'Twitter',
      url: 'https://twitter.com/bayumutawakkil',
    },
    {
      _type: 'socialLink',
      _key: 'instagram',
      network: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com/bayumutawakkil',
    },
    {
      _type: 'socialLink',
      _key: 'facebook',
      network: 'facebook',
      label: 'Facebook',
      url: 'https://facebook.com/bayumutawakkil',
    },
    {
      _type: 'socialLink',
      _key: 'email',
      network: 'email',
      label: 'Email',
      url: 'mailto:mutawakkilbayu@gmail.com',
    },
  ],
  standardNav: [
    {_type: 'navLink', _key: 'home', href: '#hero', label: 'Home', shortLabel: 'Home'},
    {_type: 'navLink', _key: 'work', href: '#projects', label: 'Work', shortLabel: 'Work'},
    {_type: 'navLink', _key: 'about', href: '#about', label: 'About', shortLabel: 'About'},
    {_type: 'navLink', _key: 'skills', href: '#skills', label: 'Skills', shortLabel: 'Skills'},
    {_type: 'navLink', _key: 'experience', href: '#experience', label: 'Experience', shortLabel: 'Exp'},
    {_type: 'navLink', _key: 'education', href: '#education', label: 'Education', shortLabel: 'Edu'},
    {_type: 'navLink', _key: 'contact', href: '#contact', label: 'Contact', shortLabel: 'Contact'},
  ],
  creativeNav: [
    {_type: 'navLink', _key: 'home', href: '#hero', label: 'Home', indexLabel: '01'},
    {_type: 'navLink', _key: 'projects', href: '#projects', label: 'Projects', indexLabel: '02'},
    {_type: 'navLink', _key: 'skills', href: '#skills', label: 'Skills', indexLabel: '03'},
    {_type: 'navLink', _key: 'contact', href: '#contact', label: 'Contact', indexLabel: '04'},
  ],
}

export const standardHomeInitial = {
  heroHeadline: 'Bayu Mutawakkil',
  heroRole: 'Full-stack Web Developer & Business Analyst | Information Systems · Universitas Andalas',
  heroIntro:
    'I turn messy campus and business processes into clear requirements and working web apps — from research to interface to data.',
  primaryCta: {_type: 'cta', label: 'View selected work', href: '#projects'},
  secondaryCta: {_type: 'cta', label: 'Download CV', href: '/cv.pdf'},
  workIntro: {
    _type: 'sectionIntro',
    heading: 'Selected Work',
    body: 'Outcomes first — problem, my role, and the stack behind each project.',
  },
  featuredProjects: [
    {_type: 'reference', _key: 'p1', _ref: 'project-personal-portfolio'},
    {_type: 'reference', _key: 'p2', _ref: 'project-static-landing-page'},
    {_type: 'reference', _key: 'p3', _ref: 'project-task-manager'},
  ],
  aboutIntro: {
    _type: 'sectionIntro',
    heading: 'About Me',
    body: 'Business analysis and full-stack delivery — from process to product.',
  },
  aboutBody: [
    {
      _type: 'block',
      _key: 'about-1',
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: 'about-1-span',
          marks: [],
          text: "I'm Bayu Mutawakkil, an Information Systems student at Universitas Andalas. I work across discovery and delivery: mapping how a process actually runs, writing requirements, then implementing them as web apps.",
        },
      ],
    },
    {
      _type: 'block',
      _key: 'about-2',
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: 'about-2-span',
          marks: [],
          text: 'On the analysis side I focus on users, flows, and priorities. On the engineering side I build with React, Next.js, and SQL so the interface and the data stay aligned. I look for internships and freelance work where I can own a small product slice end to end.',
        },
      ],
    },
  ],
  highlights: [
    {_type: 'statItem', _key: 'projects', value: '5+ Projects', label: 'Completed'},
    {_type: 'statItem', _key: 'years', value: '3+ Years', label: 'Learning'},
    {_type: 'statItem', _key: 'oss', value: 'Open Source', label: 'Contributor'},
  ],
  facts: [
    {_type: 'factItem', _key: 'location', title: 'Location', body: 'Sawahlunto, Indonesia'},
    {_type: 'factItem', _key: 'study', title: 'Study', body: 'Universitas Andalas, 2024'},
    {_type: 'factItem', _key: 'focus', title: 'Focus', body: 'Full-stack web & business analysis'},
    {_type: 'factItem', _key: 'hobbies', title: 'Hobbies', body: 'Reading, coding, movies'},
  ],
  skillsIntro: {
    _type: 'sectionIntro',
    heading: 'Skills',
    body: 'Stack I use in shipped work, plus analysis skills I apply before writing code.',
  },
  experienceIntro: {
    _type: 'sectionIntro',
    heading: 'Experience',
    body: 'Early-stage involvements and self-driven work that are shaping my path as a developer.',
  },
  educationIntro: {
    _type: 'sectionIntro',
    heading: 'Education',
    body: 'Formal path that supports how I analyse systems and build for the web.',
  },
  contactIntro: {
    _type: 'sectionIntro',
    heading: 'Contact',
    body: 'Have a project, internship lead, or question? Send a message or email me directly.',
  },
  footerNote: 'Built with Next.js, TypeScript & Tailwind CSS',
}

export const creativeHomeInitial = {
  greeting: '< Hello, World! />',
  heroHeadline: 'Bayu Mutawakkil',
  heroRole: 'Full-stack Developer & Business Analyst',
  heroIntro:
    'Crafting performant web apps from messy campus and business processes — where clear requirements meet working interfaces.',
  primaryCta: {_type: 'cta', label: 'View Projects', href: '#projects'},
  secondaryCta: {_type: 'cta', label: 'Get in Touch', href: '#contact'},
  scrollHint: 'Scroll',
  workIntro: {
    _type: 'sectionIntro',
    eyebrow: '02 / Projects',
    heading: 'Featured Work',
    body: 'A curated selection of projects — each one a different challenge, solved with analysis and delivery.',
  },
  featuredProjects: [
    {_type: 'reference', _key: 'p1', _ref: 'project-personal-portfolio'},
    {_type: 'reference', _key: 'p2', _ref: 'project-static-landing-page'},
    {_type: 'reference', _key: 'p3', _ref: 'project-task-manager'},
  ],
  allProjectsCta: {_type: 'cta', label: 'View All Projects', href: '#projects'},
  skillsIntro: {
    _type: 'sectionIntro',
    eyebrow: '03 / Skills',
    heading: 'Tech Stack',
    body: 'Technologies and tools I use in shipped work — from interface to data, plus the analysis layer before code.',
  },
  learningHeading: 'Always Learning',
  learningBody: 'Currently exploring: system analysis, stronger TypeScript, and shipping smaller product slices end to end.',
  learningCta: {_type: 'cta', label: "Let's Build Together", href: '#contact'},
  seo: {
    _type: 'seo',
    title: 'Bayu Mutawakkil — Creative Frontend & Full-stack',
    description:
      'Portofolio creative Bayu Mutawakkil: pengalaman web yang performant, dengan fokus analisis kebutuhan dan delivery full-stack.',
  },
}
