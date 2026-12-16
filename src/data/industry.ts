// Sector-level copy and product button labels/links shared by IndustryProducts and the sector pages.

// =========================================
// INDUSTRY CONTENT
// =========================================

export const industryDetails: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
  }
> = {
  fintech: {
    eyebrow: 'FINTECH',
    title: 'Intelligence for financial decisions.',
    description:
      'Explore conversational financial intelligence across trading, investing and business finance. Our platforms help users understand complex financial information through natural interactions.',
  },

  'industry-5': {
    eyebrow: 'INDUSTRY 5.0',
    title: 'Intelligence for the industrial world.',
    description:
      'Bring intelligence to existing industrial infrastructure with computer vision, workplace safety monitoring and operational visibility.',
  },

  edtech: {
    eyebrow: 'EDUTECH',
    title: 'Learning beyond the classroom.',
    description:
      'Explore interactive learning environments, virtual laboratories and competency-based platforms designed to connect theoretical knowledge with practical experience.',
  },

  medtech: {
    eyebrow: 'MEDTECH',
    title: 'Intelligence for healthcare.',
    description:
      'Explore our work in AI-powered healthcare applications through TARA.',
  },
};


// =========================================
// PRODUCT CTA CONFIGURATION
// =========================================

export const productActions: Record<
  string,
  {
    label: string;
    href?: string;
  }
> = {
  'defi-pro': {
    label: 'Explore platform',
    href: 'https://defi.rootstocktech.co.in/',
  },

  'defi-on-momentify': {
    label: 'Request a demo',
  },

  'defi-on-algostra': {
    label: 'Request a demo',
  },

  safesee: {
    label: 'Request a demo',
  },

  avsar: {
    label: 'Start learning',
    href: 'https://avsar.rootstocktech.co.in/',
  },

  aeris: {
    label: 'Explore AERIS',
  },

  iris: {
    label: 'Explore platform',
    href: 'https://iris.rootstocktech.co.in/',
  },

  'circuit-studio': {
    label: 'Explore interactive lab',
  },

  smartseg: {
    label: 'Explore interactive lab',
  },

  'knowledge-map': {
    label: 'Discover Knowledge Map',
  },

  tara: {
    label: 'Explore TARA',
    href: 'https://tara.rootstocktech.co.in/',
  },
};
