export const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/Karim-Chammout',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/karim-chammout/',
  },
  {
    name: 'X',
    href: 'https://x.com/karim_chammout',
  },
] as const;

// --- Site metadata ---
export const site = {
  name: 'Karim Chammout',
  role: 'Full-stack Developer',
  email: 'chammout.karim@gmail.com',
  location: {
    city: 'Berlin',
    timeZone: 'Europe/Berlin',
  },
  socialLinks,
} as const;

// --- Navigation ---
export const nav = {
  posts: { label: 'Posts', href: '/posts' },
} as const;

// --- Home ---
export const home = {
  title: "Hey, I'm Karim.",
  intro:
    "I'm a full-stack developer based in Berlin. I currently work at Kiron Education, building software for digital education.",
  body: 'I work across the stack: TypeScript, React, Node.js, GraphQL, PostgreSQL, PHP, Laravel, and Docker. I like turning complicated problems into simple, reliable products.',
  note: 'This is my corner of the internet, where I write about software development and the things I learn along the way.',
  portraitAlt: 'Portrait of Karim Chammout',
  building: {
    label: 'Currently building',
    name: 'Educatefy',
    description:
      'An online learning platform, built end to end with React, Node.js, GraphQL, PostgreSQL, and TypeScript.',
    links: {
      live: { label: 'Live site', href: 'https://educatefy.karim-dev.com' },
      frontend: {
        label: 'Frontend repo',
        href: 'https://github.com/Karim-Chammout/educatefy-frontend',
      },
      backend: {
        label: 'Backend repo',
        href: 'https://github.com/Karim-Chammout/educatefy-backend',
      },
    },
  },
  postsCta: { label: 'Read the posts', href: '/posts' },
  contact: {
    title: 'Contact',
    text: 'Feel free to reach me at',
  },
} as const;

// --- Posts list ---
export const posts = {
  title: 'Posts',
  description:
    'Notes on software development: JavaScript, TypeScript, React, Node.js, GraphQL, PostgreSQL, PHP, Laravel, Docker, and the web.',
  searchLabel: 'Search posts',
  searchPlaceholder: 'Search posts…',
  filterLabel: 'Filter by tag',
  allTags: 'All',
  filterTagAria: (tag: string) => `Filter posts by ${tag}`,
  emptyState: 'No posts found.',
} as const;

// --- Post detail ---
export const post = {
  publishedLabel: 'Published',
  updatedLabel: 'Updated',
  comments: {
    heading: 'Leave a comment',
    intro: 'Did you find this useful? I would love to hear from you.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    commentLabel: 'Comment',
    commentPlaceholder: 'Your comment',
    submit: 'Post comment',
    submitting: 'Posting…',
    successTitle: 'Thanks for commenting',
    successText: 'Your comment will appear once it has been approved.',
    emptyError: 'Please add your name and a comment.',
    emailError: 'Please add a valid email address.',
    genericError: 'Something went wrong. Please try again.',
    successToast: 'Thanks! Your comment will appear once it has been approved.',
  },
} as const;

// --- Loading state ---
export const loader = {
  windowTitle: '~/portfolio',
  command: 'npm run build',
  status: 'compiling',
  label: 'Loading',
} as const;

// --- Footer ---
export const footer = {
  copyright: (year: number) => `© ${year} ${site.name}`,
} as const;

// --- SEO defaults ---
export const seo = {
  defaultTitle: 'Karim Chammout · Full-stack Developer',
  defaultDescription:
    "I'm a full-stack developer based in Berlin. I write about TypeScript, React, Node.js, GraphQL, PostgreSQL, PHP, Laravel, Docker, and building software from database to UI.",
  defaultImage: 'https://karim-dev.com/favicon/android-chrome-512x512.png',
  siteUrl: 'https://karim-dev.com/',
  twitterHandle: '@karim_chammout',
} as const;

// --- Error boundary ---
export const errorPage = {
  label: 'Error',
  title: 'Something went wrong.',
  description: 'This page failed to load. Reloading usually fixes it.',
  reload: 'Reload',
  home: 'Go home',
} as const;

// --- NotFound page ---
export const notFound = {
  title: 'Page not found',
  description: 'Sorry, this page does not exist, or it moved somewhere else.',
  cta: { label: 'Go home', href: '/' },
} as const;
