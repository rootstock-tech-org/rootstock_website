import Link from 'next/link';
import PilotButton from '@/components/PilotButton';
import type { ActionSpec } from '@/data/sectors';

type Style = 'dark' | 'line' | 'lime' | 'ghost' | 'link';

const cls = (style: Style) =>
  style === 'link' ? 'sp-lnk' : `sp-btn sp-btn-${style}`;

/** External link (new tab) when href exists, otherwise opens the pilot modal. */
export function ActionButton({
  action,
  style = 'dark',
}: {
  action: ActionSpec;
  style?: Style;
}) {
  if (action.href) {
    return (
      <a
        className={cls(style)}
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {action.label} <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <PilotButton className={cls(style)}>
      {action.label} <span aria-hidden="true">→</span>
    </PilotButton>
  );
}

export function PilotAction({
  style = 'link',
  children,
}: {
  style?: Style;
  children: React.ReactNode;
}) {
  return <PilotButton className={cls(style)}>{children}</PilotButton>;
}

export function InternalLink({
  href,
  style = 'link',
  children,
}: {
  href: string;
  style?: Style;
  children: React.ReactNode;
}) {
  return (
    <Link className={cls(style)} href={href}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}
