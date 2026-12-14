import type { ReactNode } from 'react';

/** Browser-style frame around a screenshot or demo video. */
export default function Frame({
  label,
  cover,
  children,
}: {
  label: ReactNode;
  cover?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`sp-shot${cover ? ' sp-shot-cover' : ''}`}>
      <div className="sp-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}
