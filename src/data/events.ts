// Events shown on /events.
// To add or edit an event, change this array only. No component code needs to change.
//
// - date:   'YYYY-MM-DD'. "Upcoming" / "Past" is worked out from this automatically.
//           Optional: an event without a date is shown as past, after the dated ones,
//           with no date displayed.
// - venue:  optional. Leave it out if it isn't confirmed.
// - image:  path under /public, e.g. '/events/my-event.jpg'.
// - link:   optional registration or details page.

export interface EventLink {
  href: string;
  label: string;
}

export interface SiteEvent {
  id: string;
  title: string;
  date?: string;
  venue?: string;
  description: string;
  image: string;
  imageAlt: string;
  link?: EventLink;
}

// Used by the "No upcoming events" message on /events.
export const eventsFollowLink: EventLink = {
  href: 'https://www.linkedin.com/company/rootstock-tech/',
  label: 'Follow us on LinkedIn',
};

export const events: SiteEvent[] = [
  {
    id: 'symposium-embedded-intelligence',
    title: 'Symposium on Embedded Intelligence',
    date: '2026-12-11',
    description:
      'Guests from manufacturing, Industry 5.0 and EduTech joined us, with Prof. Giancarlo Fortino, Dr. Rashmi Chawla and Dr. Anuj Grover. We walked through our five products: Camera Intelligence, CostEngine, Digital Twins, AVSAR and skilling, and Copilots for business finance.',
    image: '/events/symposium-embedded-intelligence.jpg',
    imageAlt: 'Guests and the RootStock team at the Symposium on Embedded Intelligence',
    link: {
      href: 'https://www.linkedin.com/posts/rootstock-tech_embodiedai-physicalai-appliedai-activity-7537433260029689856-4mv5',
      label: 'Read on LinkedIn',
    },
  },
  {
    id: 'rnd-day',
    title: 'R&D Day at RootStock Technology',
    date: '2026-12-10',
    venue: 'RootStock Technology',
    description:
      'A full day of product development sessions, an R&D outlook from Prof. Giancarlo Fortino, and a deep dive into our Goal-Driven Digital Twin architecture by Dr. Rashmi Chawla.',
    image: '/events/rnd-day.jpg',
    imageAlt: 'Prof. Giancarlo Fortino with the RootStock team during R&D Day',
    link: {
      href: 'https://www.linkedin.com/posts/rootstock-tech_rndday-rootstocktechnology-digitaltwin-activity-7537025195925164032-2mR8',
      label: 'Read on LinkedIn',
    },
  },
  {
    id: 'svsu-mou',
    title: 'MoU with Shri Vishwakarma Skill University',
    date: '2026-11-19',
    venue: 'Central Auditorium, Vikramshila Bhawan, SVSU, Gurugram, Haryana',
    description:
      "Signed on the university's Foundation Day. The MoU covers industry-oriented internships for SVSU students, hands-on training in software, AI, embedded systems and computer vision, the Karigar Platform under GSKSY, and Campus Camera Intelligence.",
    image: '/events/svsu-mou.jpg',
    imageAlt: 'Partners on stage at the SVSU 8th Foundation Day celebration',
    link: {
      href: 'https://www.linkedin.com/posts/rootstock-tech_rootstocktechnology-svsu-skilldevelopment-activity-7534198610796642304-zjdF',
      label: 'Read on LinkedIn',
    },
  },
  {
    id: 'jiit-faculty-interaction',
    title: 'Faculty Interaction Programme at Jaypee Institute of Information Technology',
    venue: 'Jaypee Institute of Information Technology, Noida',
    description:
      'An exchange of ideas with JIIT faculty on applied AI and industry–academia collaboration.',
    image: '/events/jiit.jpeg',
    imageAlt: 'Memento from Jaypee Institute of Information Technology, Noida, at the faculty interaction programme',
  },
];
