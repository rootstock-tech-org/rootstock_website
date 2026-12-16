import type { MetadataRoute } from 'next';
import { solutions } from '@/data/solutions';
import { sectorRedirects, sectorSlugs } from '@/data/sectors';
import { workItems } from '@/data/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.rootstocktech.co.in';
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    ...Array.from(new Set([...solutions.map((s) => s.slug), ...sectorSlugs, 'medtech'])).filter((slug) => !(slug in sectorRedirects)).map((slug) => ({ url: `${base}/solutions/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${base}/work`, changeFrequency: 'monthly', priority: 0.8 },
    ...workItems.map(({ slug }) => ({ url: `${base}/work/${slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    { url: `${base}/careers`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/events`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.5 },
  ];
}
