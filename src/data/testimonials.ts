export type Testimonial = {
  name: string;
  tag?: string;
  role: string;
  company: string;
  quote: string;
  logoSrc?: string;
  logoAlt?: string;
  image?: string;
};

// Draft testimonials — subject to individual approval.
export const placeholderTestimonials: Testimonial[] = [
  {
    name: 'Prof. Giancarlo Fortino',
    image: '/team/giancarlo-fortino.jpg',
    tag: 'Mentor',
    role: 'Professor of Computer Engineering',
    company: 'University of Calabria',
    quote:
      'RootStock brings together advanced AI research and practical innovation to address meaningful real-world challenges.',
  },
  {
    name: 'Dr. Arvind Kumar',
    image: '/team/arvind-kumar.jpg',
    tag: 'Mentor',
    role: 'Architecture / Professor',
    company: 'KTH, Sweden',
    quote:
      'RootStock’s approach to technology reflects a strong focus on intelligent architecture, scalability and thoughtful engineering.',
  },
  {
    name: 'Namerita Khanna',
    image: '/team/namerita-khanna.jpg',
    tag: 'Industry Advisor',
    role: 'Director',
    company: 'NXP Semiconductors',
    quote:
      'RootStock demonstrates a strong understanding of industry needs, translating emerging technologies into practical and impactful solutions.',
  },
];