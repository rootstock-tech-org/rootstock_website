export type Testimonial = {
  name: string;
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
    role: 'Professor of Computer Engineering',
    company: 'University of Calabria',
    quote:
      'RootStock brings together advanced AI research and practical innovation to address meaningful real-world challenges.',
  },
  {
    name: 'Dr. Arvind Kumar',
    image: '/team/arvind-kumar.jpg',
    role: 'Architecture',
    company: '',
    quote:
      'RootStock’s approach to technology reflects a strong focus on intelligent architecture, scalability and thoughtful engineering.',
  },
  {
    name: 'Namerita Khanna',
    image: '/team/namerita-khanna.jpg',
    role: 'Industry Advisor',
    company: '',
    quote:
      'RootStock demonstrates a strong understanding of industry needs, translating emerging technologies into practical and impactful solutions.',
  },
];