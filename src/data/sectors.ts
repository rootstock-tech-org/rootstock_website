// Content for the three sector pages. Products, work items, product sheets and
// button labels/links are REFERENCED from the existing data modules; only the
// sector-level copy (hero, group headings and intros, CTA text, short blurbs)
// lives here.
import { projects } from './projects';
import { getWorkItem, type Shot, type WorkItem } from './work';
import { getProductBySlug } from './products';
import { industryDetails, productActions } from './industry';

export type ActionSpec = { label: string; href?: string };
export type ImageSpec = { src: string; alt: string; width: number; height: number };
export type VideoSpec = { src: string; alt: string };

export type Media =
  | { type: 'video'; video: VideoSpec; label: string }
  | { type: 'image'; image: ImageSpec; label: string }
  | { type: 'gallery'; shots: Shot[]; label: string };

export type Chapter = {
  id: string;
  title: string;
  tagline?: string;
  summary: string;
  tags?: string[];
  kicker: string;
  media: Media;
  primary?: ActionSpec;
  productHref?: string;
  caseStudyHref?: string;
};

export type SectorBase = {
  slug: string;
  label: string;
  title: string;
  emphasis: string;
  description: string;
  cta: { title: string; lead: string };
};

// ---------- helpers ----------

function project(id: string) {
  const found = projects.find((p) => p.id === id);
  if (!found) throw new Error(`Missing project: ${id}`);
  return found;
}

function projectProduct(projectId: string, productId: string) {
  const found = project(projectId).products.find((p) => p.id === productId);
  if (!found) throw new Error(`Missing product: ${productId}`);
  return found;
}

function work(slug: string): WorkItem {
  const found = getWorkItem(slug);
  if (!found) throw new Error(`Missing work item: ${slug}`);
  return found;
}

function product(slug: string) {
  const found = getProductBySlug(slug);
  if (!found) throw new Error(`Missing product sheet: ${slug}`);
  return found;
}

function pick<T>(list: T[], indexes: number[]): T[] {
  return indexes.map((i) => list[i]).filter((x): x is T => x !== undefined);
}

const hostOf = (href: string) => {
  try {
    return new URL(href).host;
  } catch {
    return href;
  }
};

const base = (
  key: string,
  slug: string,
  label: string,
  emphasis: string,
  cta: { title: string; lead: string }
): SectorBase => ({
  slug,
  label,
  title: industryDetails[key].title,
  emphasis,
  description: industryDetails[key].description,
  cta,
});

// =====================================================================
// 1 · EduTech  →  /solutions/education
// =====================================================================

const edProject = (id: string) => projectProduct('edtech', id);

function imageOf(p: ReturnType<typeof edProject>, alt: string, width: number, height: number): ImageSpec {
  return { src: p.media.src, alt, width, height };
}

const avsar = edProject('avsar');
const aeris = edProject('aeris');
const iris = edProject('iris');
const circuit = edProject('circuit-studio');
const smartseg = edProject('smartseg');
const knowledgeMap = edProject('knowledge-map');

const avsarVideo: VideoSpec = { src: avsar.media.src, alt: 'AVSAR product demonstration' };
const aerisImage = imageOf(aeris, 'AERIS learning platform interface', 1894, 937);
const irisImage = imageOf(iris, 'IRIS learning platform interface', 1912, 898);
const circuitImage = imageOf(circuit, 'Circuit Studio interactive circuit board', 1918, 1158);
const smartsegImage = imageOf(smartseg, 'SmartSeg interactive lab interface', 1600, 767);
const knowledgeMapImage = imageOf(knowledgeMap, 'Knowledge and competency mapping', 1428, 667);

const platformChapters: Chapter[] = [
  {
    id: 'ed-avsar',
    title: avsar.title,
    summary: avsar.summary,
    kicker: 'Learning platform',
    media: { type: 'video', video: avsarVideo, label: hostOf(productActions.avsar.href!) },
    primary: productActions.avsar,
  },
  {
    id: 'ed-aeris',
    title: aeris.title,
    summary: aeris.summary,
    kicker: 'Learning platform',
    media: { type: 'image', image: aerisImage, label: aeris.title },
    primary: productActions.aeris,
  },
  {
    id: 'ed-iris',
    title: iris.title,
    summary: iris.summary,
    kicker: 'Learning platform',
    media: { type: 'image', image: irisImage, label: hostOf(productActions.iris.href!) },
    primary: productActions.iris,
  },
];

const labChapters: Chapter[] = [
  {
    id: 'ed-circuit',
    title: circuit.title,
    summary: circuit.summary,
    kicker: 'Virtual lab',
    media: { type: 'image', image: circuitImage, label: circuit.title },
    primary: productActions['circuit-studio'],
  },
  {
    id: 'ed-smartseg',
    title: smartseg.title,
    summary: smartseg.summary,
    kicker: 'Interactive lab',
    media: { type: 'image', image: smartsegImage, label: smartseg.title },
    primary: productActions.smartseg,
  },
];

const allEdChapters = [...platformChapters, ...labChapters];

export const edtech = {
  ...base('edtech', 'education', 'EduTech', 'classroom.', {
    title: 'Bring these learning tools to your institution.',
    lead: 'Tell us about your learners, courses and training goals. We’ll show you which products fit and how a pilot would work.',
  }),
  mosaic: {
    video: avsarVideo,
    videoLabel: avsar.title,
    images: [
      { image: circuitImage, label: circuit.title },
      { image: aerisImage, label: aeris.title },
    ],
  },
  stats: [
    { figure: allEdChapters.length + 1, label: 'learning products' },
    { figure: 3, label: 'learning tracks' },
  ],
  tracks: [
    {
      id: 'ed-platforms',
      number: '01',
      title: 'Learning platforms',
      intro: 'Guided, personalised learning experiences for learners and institutions.',
      chapters: platformChapters,
    },
    {
      id: 'ed-labs',
      number: '02',
      title: 'Interactive labs',
      intro: 'Hands-on virtual environments where learners experiment, build and see concepts work.',
      chapters: labChapters,
      tinted: true,
    },
  ],
  knowledgeMap: {
    id: 'ed-km',
    eyebrow: '03 · Competency',
    title: knowledgeMap.title,
    summary: knowledgeMap.summary,
    audiences: ['Universities', 'Skilling organisations', 'Industry leaders'],
    action: productActions['knowledge-map'],
    image: knowledgeMapImage,
  },
  index: [] as { id: string; label: string }[],
};

// Keep the index in page order: platforms, labs, then Knowledge Map.
edtech.index = [
  ...platformChapters.map((c) => ({ id: c.id, label: c.title })),
  ...labChapters.map((c) => ({ id: c.id, label: c.title })),
  { id: 'ed-km', label: knowledgeMap.title },
];

// =====================================================================
// 2 · Industry 5.0  →  /solutions/manufacturing
// =====================================================================

const safesee = projectProduct('industry-5', 'safesee');
const vision = work('vision-ai');

export const industry5 = {
  ...base('industry-5', 'manufacturing', 'Industry 5.0', 'industrial', {
    title: 'See what this looks like on your floor.',
    lead: 'Tell us where your teams rely on people watching camera feeds. We’ll tell you honestly whether AI is the right fit.',
  }),
  safesee: {
    id: 'in-safesee',
    title: safesee.title,
    summary: safesee.summary,
    capabilities: ['PPE violations', 'Face recognition', 'Restricted zones', 'Box counting', 'Number plate reading', 'Stock tracking'],
    video: { src: safesee.media.src, alt: 'SafeSee camera intelligence and PPE detection demonstration' } as VideoSpec,
    action: productActions.safesee,
    caseStudyHref: `/work/${vision.slug}`,
    proof: {
      title: vision.title,
      summary: vision.summary,
      shots: vision.shots,
    },
  },
  index: [{ id: 'in-safesee', label: safesee.title }],
};

// =====================================================================
// 3 · Finance for Business  →  /solutions/financial-services
// =====================================================================

const researchAssistant = work('research-assistant');
const chartAnalysis = work('chart-analysis');
const strategyCopilot = work('strategy-copilot');
const investingCopilot = work('investing-copilot');
const logAnalyzer = work('strategy-log-analyzer');
const finsight = product('finsight');

const copilotKicker: Record<string, string> = {
  'defi-pro': 'Platform',
  'defi-on-momentify': 'Integration',
  'defi-on-algostra': 'Integration',
};

export type FinanceCard = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  tags: string[];
  kicker: string;
  live?: string;
  shots: Shot[];
  caseStudyHref: string;
};

function financeCard(item: WorkItem, kicker: string, shotIndexes: number[]): FinanceCard {
  return {
    id: `fi-${item.slug}`,
    title: item.title,
    tagline: item.tagline,
    summary: item.summary,
    tags: item.tags,
    kicker,
    live: item.status,
    shots: pick(item.shots, shotIndexes),
    caseStudyHref: `/work/${item.slug}`,
  };
}

const splitLabel = (line: string) => {
  const i = line.indexOf(':');
  return i === -1
    ? { label: '', text: line }
    : { label: line.slice(0, i), text: line.slice(i + 1).trim() };
};

export const finance = {
  ...base('fintech', 'financial-services', 'Finance for Business', 'financial', {
    title: 'Put grounded financial intelligence to work.',
    lead: 'Tell us where your team spends time searching, checking or interpreting financial information. We’ll tell you honestly whether AI is the right fit.',
  }),
  heroAction: productActions['defi-pro'],
  copilots: project('fintech').products.map((p) => ({
    id: p.id,
    kicker: copilotKicker[p.id] ?? 'Platform',
    title: p.title,
    summary: p.summary,
    video: p.media as { type: 'video'; src: string; alt: string },
    action: productActions[p.id] ?? { label: 'Request a demo' },
  })),
  guardrails: {
    eyebrow: 'Built with guardrails',
    title: 'Answers you can check, actions you control.',
    tiles: [
      { title: 'Source citations', source: researchAssistant.title },
      { title: 'Read only by design', source: strategyCopilot.title },
      { title: 'Stops before money moves', source: investingCopilot.title },
      { title: 'SEBI-compliant by design', source: investingCopilot.title },
    ],
  },
  research: {
    eyebrow: '01 · Research & analysis',
    title: 'Make sense of reports, charts and markets.',
    lead: 'Tools that read financial material and turn it into answers and insights you can trace back to the source.',
    assistant: financeCard(researchAssistant, 'Research', [0, 1, 3]),
    finsight: {
      id: 'fi-finsight',
      kicker: 'Document analysis',
      title: finsight.title,
      tagline: finsight.tagline,
      description: finsight.description,
      bullets: [
        splitLabel(finsight.useCases[0]),
        splitLabel(finsight.useCases[1]),
        splitLabel(finsight.useCases[2]),
        splitLabel(finsight.features[2]),
      ],
      href: '/finsight',
    },
    chart: financeCard(chartAnalysis, 'Charting', [0, 1, 2]),
  },
  trading: {
    eyebrow: '02 · Strategy & trading',
    title: 'Assistants that sit inside the platforms traders use.',
    lead: 'Copilots and tools that explain strategies, guide users and investigate trades, within clear limits.',
    strategy: financeCard(strategyCopilot, 'Trading platform', [0]),
    investing: financeCard(investingCopilot, 'Investing platform', [0, 1, 3]),
    logs: financeCard(logAnalyzer, 'Trade forensics', [1, 2, 0]),
  },
  index: [
    { id: 'fi-copilot', label: 'Finance Copilot' },
    { id: 'fi-research-assistant', label: 'Research Assistant' },
    { id: 'fi-finsight', label: finsight.title },
    { id: 'fi-chart-analysis', label: chartAnalysis.title },
    { id: 'fi-strategy-copilot', label: strategyCopilot.title },
    { id: 'fi-investing-copilot', label: investingCopilot.title },
    { id: 'fi-strategy-log-analyzer', label: logAnalyzer.title },
  ],
};

// ---------- routing ----------

export const sectorBySlug = {
  [edtech.slug]: edtech,
  [industry5.slug]: industry5,
  [finance.slug]: finance,
} as const;

export type SectorSlug = keyof typeof sectorBySlug;

export const sectorSlugs = Object.keys(sectorBySlug);

export function getSector(slug: string): SectorBase | undefined {
  return (sectorBySlug as Record<string, SectorBase>)[slug];
}

// Old project ids that now permanently redirect to the sector pages.
export const sectorRedirects: Record<string, string> = {
  edtech: `/solutions/${edtech.slug}`,
  'industry-5': `/solutions/${industry5.slug}`,
  fintech: `/solutions/${finance.slug}`,
};
