export type Product = {
  id: string;
  title: string;
  summary: string;
  metric?: string;
  metricLabel?: string;
  client?: string;
  media: {
    type: 'image' | 'video';
    src: string;
    alt: string;
  };
};

export type Project = {
  id: string;
  category: string;
  products: Product[];
};

export const projects: Project[] = [
  // =========================================
  // 01 — FINTECH
  // =========================================

  {
    id: 'fintech',
    category: 'FinTech',
    products: [
      {
        id: 'defi-pro',
        title: 'Finance Copilot',
        summary:
          'An AI-powered finance copilot that helps users understand financial information, ask questions in natural language and make informed decisions across trading, investing and business finance.',
        media: {
          type: 'video',
          src: '/projects/defi-pro.mp4',
          alt: 'Finance Copilot product demonstration',
        },
      },
      {
        id: 'defi-on-momentify',
        title: 'Finance Copilot on Momentify',
        summary:
          'An AI-powered finance copilot integrated into the Momentify platform, providing conversational financial intelligence and decision support.',
        media: {
          type: 'video',
          src: '/projects/defi-on-momentify.mp4',
          alt: 'Finance Copilot on Momentify product demonstration',
        },
      },
      {
        id: 'defi-on-algostra',
        title: 'Finance Copilot on Algostra',
        summary:
          'An AI-powered finance copilot integrated into the Algostra platform, helping users interpret financial data, explore insights and make informed decisions.',
        media: {
          type: 'video',
          src: '/projects/defi-on-algostra.mp4',
          alt: 'Finance Copilot on Algostra product demonstration',
        },
      },
    ],
  },

  // =========================================
  // 02 — INDUSTRY 5.0
  // =========================================

  {
    id: 'industry-5',
    category: 'Industry 5.0',
    products: [
      {
        id: 'safesee',
        title: 'SafeSee',
        summary:
          'Camera intelligence on your existing CCTV infrastructure. Detect PPE violations, recognise faces, monitor restricted zones, count boxes, read number plates and track stock.',
        media: {
          type: 'video',
          src: '/projects/computer-vision-work.mp4',
          alt: 'SafeSee camera intelligence and PPE detection demonstration',
        },
      },
    ],
  },

  // =========================================
  // 03 — EDTECH
  // =========================================

  {
    id: 'edtech',
    category: 'EdTech',
    products: [
      {
        id: 'avsar',
        title: 'AVSAR',
        summary:
          'AI-powered tutoring for interactive, competency-based learning and skill development.',
        media: {
          type: 'video',
          src: '/projects/avsar.mp4',
          alt: 'AVSAR AI tutor demonstration',
        },
      },
      {
        id: 'aeris',
        title: 'AERIS',
        summary:
          'An AI-powered learning platform designed to support personalised education and skill development.',
        media: {
          type: 'image',
          src: '/projects/aeris.png',
          alt: 'AERIS AI tutor interface',
        },
      },
      {
        id: 'iris',
        title: 'IRIS',
        summary:
          'An interactive AI learning experience that helps learners understand concepts through guided instruction.',
        media: {
          type: 'image',
          src: '/projects/iris.png',
          alt: 'IRIS AI tutor interface',
        },
      },
      {
        id: 'circuit-studio',
        title: 'Circuit Studio',
        summary:
          'An interactive virtual lab for exploring electronic circuits through hands-on experimentation.',
        media: {
          type: 'image',
          src: '/projects/circuit-board.png',
          alt: 'Circuit Studio interactive circuit board',
        },
      },
      {
        id: 'smartseg',
        title: 'SmartSeg',
        summary:
          'An interactive lab that connects theoretical concepts with practical and visual learning.',
        media: {
          type: 'image',
          src: '/projects/smartseg.jpeg',
          alt: 'SmartSeg interactive lab interface',
        },
      },
      {
        id: 'knowledge-map',
        title: 'Knowledge Map',
        summary:
          'Competency mapping that helps universities, skilling organisations and industry leaders understand workforce readiness and training requirements.',
        media: {
          type: 'image',
          src: '/projects/knowledge-map.png',
          alt: 'Knowledge and competency mapping',
        },
      },
    ],
  },

  // =========================================
  // 04 — MEDTECH
  // =========================================

  {
    id: 'medtech',
    category: 'MedTech',
    products: [
      {
        id: 'tara',
        title: 'TARA',
        summary:
          'An AI-powered solution for healthcare applications.',
        media: {
          type: 'image',
          src: '/projects/tara.png',
          alt: 'TARA interface',
        },
      },
    ],
  },
];