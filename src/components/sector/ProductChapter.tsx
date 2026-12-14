import Image from 'next/image';
import type { Chapter } from '@/data/sectors';
import { ActionButton, InternalLink, PilotAction } from './Actions';
import AutoVideo from './AutoVideo';
import Frame from './Frame';
import ScreenshotGallery from './ScreenshotGallery';

function ChapterMedia({ media }: { media: Chapter['media'] }) {
  if (media.type === 'video') {
    return (
      <Frame label={media.label}>
        <AutoVideo src={media.video.src} alt={media.video.alt} />
      </Frame>
    );
  }

  if (media.type === 'image') {
    return (
      <Frame label={media.label}>
        <Image
          src={media.image.src}
          alt={media.image.alt}
          width={media.image.width}
          height={media.image.height}
          sizes="(max-width: 980px) 100vw, 58vw"
        />
      </Frame>
    );
  }

  return <ScreenshotGallery shots={media.shots} label={media.label} />;
}

export default function ProductChapter({
  chapter,
  flip,
}: {
  chapter: Chapter;
  flip?: boolean;
}) {
  const { primary } = chapter;

  return (
    <article
      id={chapter.id}
      className={`sp-chap${flip ? ' sp-flip' : ''}`}
      data-reveal="up"
    >
      <div className="sp-media">
        <ChapterMedia media={chapter.media} />
      </div>

      <div>
        <p className="sp-eyebrow">{chapter.kicker}</p>
        <h3>{chapter.title}</h3>

        {chapter.tagline && (
          <p className="sp-chap-sum sp-chap-tl">{chapter.tagline}</p>
        )}

        <p className="sp-chap-sum">{chapter.summary}</p>

        {chapter.tags && chapter.tags.length > 0 && (
          <div className="sp-tags">
            {chapter.tags.map((tag) => (
              <span className="sp-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="sp-acts">
          {primary && <ActionButton action={primary} />}

          {chapter.productHref && (
            <InternalLink href={chapter.productHref} style="dark">
              View product
            </InternalLink>
          )}

          {chapter.caseStudyHref && (
            <InternalLink href={chapter.caseStudyHref}>
              Read the case study
            </InternalLink>
          )}

          {primary?.href && (
            <PilotAction>Request a demo →</PilotAction>
          )}
        </div>
      </div>
    </article>
  );
}
