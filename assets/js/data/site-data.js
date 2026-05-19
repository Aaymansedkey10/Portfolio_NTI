/**
 * Central site data — single source of truth
 */

/** Uploaded personal photo — used across hero, about, navbar */
export const PROFILE_IMAGE = 'assets/images/profile.png';

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';
const SI = 'https://cdn.simpleicons.org';

export const PROFILE = {
  src: PROFILE_IMAGE,
  alt: 'Portrait of Ayman Sedky, Front End Developer',
  width: 480,
  height: 600,
};

export const SITE = {
  name: 'Ayman Sedky',
  title: 'Front End Developer',
  tagline: 'Creative Front-End Developer building modern responsive web experiences.',
  email: 'aymansedkeu10@gmail.com',
  phone: '+201000607106',
  cvUrl: '#',
  canonicalUrl: 'https://yourdomain.com/',
  social: {
    linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/yourprofile',
    email: 'mailto:aymansedkeu10@gmail.com',
  },
};

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export const STATS = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Completed', value: '12+' },
  { label: 'Skills Mastered', value: '20+' },
];

export const EDUCATION = [
  {
    university: 'Faculty of Technology and Development – Zagazig University',
    period: '2022 – 2025',
    degree: 'Bachelor of Accounting',
    gpa: '3.3',
  },
];

export const EXPERIENCE = [
  {
    title: 'Front End Developer',
    company: 'Tech Solutions Inc.',
    duration: '2024 – Present',
    description:
      'Developed responsive web applications using React, Next.js, and TailwindCSS. Led UI performance optimization achieving 95+ Lighthouse scores across client projects.',
  },
  {
    title: 'Front End Developer',
    company: 'Digital Agency Co.',
    duration: '2023 – 2024',
    description:
      'Built premium landing pages and interactive dashboards. Integrated REST APIs, maintained Git workflows, and delivered pixel-perfect Figma implementations.',
  },
];

/** Skills grouped by category — official devicon / simpleicons logos */
export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: `${D}/html5/html5-original.svg` },
      { name: 'CSS3', icon: `${D}/css3/css3-original.svg` },
      { name: 'JavaScript', icon: `${D}/javascript/javascript-original.svg` },
      { name: 'TypeScript', icon: `${D}/typescript/typescript-original.svg` },
      { name: 'React', icon: `${D}/react/react-original.svg` },
      { name: 'Next.js', icon: `${D}/nextjs/nextjs-original.svg` },
      { name: 'TailwindCSS', icon: `${D}/tailwindcss/tailwindcss-original.svg` },
      { name: 'Bootstrap', icon: `${D}/bootstrap/bootstrap-original.svg` },
      { name: 'Sass', icon: `${D}/sass/sass-original.svg` },
      { name: 'Redux', icon: `${D}/redux/redux-original.svg` },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', icon: `${D}/git/git-original.svg` },
      { name: 'GitHub', icon: `${D}/github/github-original.svg` },
      { name: 'JSON', icon: `${SI}/json/5F9598` },
      { name: 'REST API', icon: `${SI}/openapiinitiative/5F9598` },
      { name: 'Responsive Design', icon: `${D}/chrome/chrome-original.svg` },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    skills: [
      { name: 'Vercel', icon: `${SI}/vercel/5F9598` },
      { name: 'Netlify', icon: `${D}/netlify/netlify-original.svg` },
      { name: 'Firebase', icon: `${D}/firebase/firebase-plain.svg` },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    skills: [{ name: 'Figma', icon: `${D}/figma/figma-original.svg` }],
  },
  {
    id: 'backend',
    title: 'Backend Basics',
    skills: [{ name: 'Node.js', icon: `${D}/nodejs/nodejs-original.svg` }],
  },
];

export const PROJECTS = [
  {
    title: 'E-Commerce Dashboard',
    description:
      'A futuristic admin dashboard with real-time analytics, glass UI panels, and responsive data visualization built for scale.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'REST API'],
    github: 'https://github.com/yourprofile',
    demo: 'https://example.com',
  },
  {
    title: 'Portfolio Showcase',
    description:
      'Award-style personal portfolio featuring dark mode, scroll-driven animations, magnetic interactions, and SEO-first architecture.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80&auto=format&fit=crop',
    tech: ['Next.js', 'TailwindCSS', 'JavaScript'],
    github: 'https://github.com/yourprofile',
    demo: 'https://example.com',
  },
  {
    title: 'SaaS Landing Page',
    description:
      'High-converting SaaS landing with gradient meshes, glassmorphism, micro-interactions, and mobile-first responsive layouts.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80&auto=format&fit=crop',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/yourprofile',
    demo: 'https://example.com',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Product Manager',
    avatar: 'assets/images/avatars/avatar-1.svg',
    rating: 5,
    text: 'Great work, professional implementation and excellent UI quality. The animations and attention to detail exceeded our expectations.',
  },
  {
    name: 'James Carter',
    role: 'Startup Founder',
    avatar: 'assets/images/avatars/avatar-2.svg',
    rating: 5,
    text: 'Delivered a stunning portfolio and landing page on time. Responsive, fast, and visually premium — exactly what we needed.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Design Lead',
    avatar: 'assets/images/avatars/avatar-3.svg',
    rating: 5,
    text: 'Pixel-perfect Figma translation with smooth interactions. Ayman brings creative front-end craft that elevates every project.',
  },
  {
    name: 'David Kim',
    role: 'Tech Director',
    avatar: 'assets/images/avatars/avatar-4.svg',
    rating: 5,
    text: 'Outstanding developer — clean code, modern stack, and Lighthouse scores above 95. Highly recommend for premium web work.',
  },
];

export const SERVICES = [
  {
    title: 'Frontend Development',
    description: 'Building fast, accessible interfaces with React, Next.js, and modern CSS — engineered for performance.',
    icon: 'code',
  },
  {
    title: 'Responsive Web Design',
    description: 'Mobile-first layouts with fluid typography and adaptive components across every screen size.',
    icon: 'device',
  },
  {
    title: 'Landing Pages',
    description: 'High-impact, conversion-focused pages with glass UI, motion design, and bold visual storytelling.',
    icon: 'rocket',
  },
  {
    title: 'UI Implementation',
    description: 'Figma-to-code with pixel precision, design tokens, and interactive micro-animations.',
    icon: 'palette',
  },
  {
    title: 'Website Optimization',
    description: 'Core Web Vitals tuning, SEO enhancements, and Lighthouse optimization above 95.',
    icon: 'speed',
  },
];
