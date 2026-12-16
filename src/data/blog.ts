// Posts shown on /blog.
// To add a post, add an entry to this array. No component code needs to change.
// Newest first: put new posts at the top.
//
// - title, author, href: required. href is the full article URL (e.g. Medium).
// - source:      where the article lives; shown on the card ("on Medium ↗").
// - date:        optional, 'YYYY-MM-DD'.
// - readTime:    optional, e.g. '8 min'.
// - topic:       optional, e.g. 'LLMs'. Topic filters appear once posts have 2+ topics.
// - excerpt:     optional, one or two sentences.
// - image:       optional cover under /public, e.g. '/blog/my-post.jpg'.
//                Without one, the card shows a branded cover.
// - imageFit:    optional. 'contain' shows the whole image (for wide screenshots)
//                instead of cropping it to fill the card.
// - imageBg:     optional background colour behind a 'contain' image, e.g. '#191919'.
// - authorImage: optional photo under /public, e.g. '/team/name.jpg'.
//                Without one, the author's initials are shown.

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  href: string;
  source: string;
  date?: string;
  readTime?: string;
  topic?: string;
  excerpt?: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  authorImage?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'scaling-llm-calls',
    title: 'Scaling LLM Calls: Strategies to Handle Hundreds of Requests',
    author: 'Abhijeet Jha',
    href: 'https://medium.com/@abhijeet179346/scaling-llm-calls-strategies-to-handle-hundreds-of-requests-8677b3785650',
    source: 'Medium',
    date: '2025-09-26',
    readTime: '3 min',
    image: '/blog/scaling-llm-calls.png',
    imageFit: 'contain',
    imageBg: '#191919',
  },
];
