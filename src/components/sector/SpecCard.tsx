import { InternalLink, PilotAction } from './Actions';
import type { industry5 } from '@/data/sectors';

type Spec = (typeof industry5)['specs'][number];

/** Product sheet card: identity | how it works | business impact. */
export default function SpecCard({ spec }: { spec: Spec }) {
  return (
    <article className="sp-spec" id={spec.id} data-reveal="up">
      <div className="sp-spec-id">
        <small>
          {spec.stage} · {spec.industry}
        </small>
        <h3>{spec.title}</h3>
        <p className="sp-spec-tl">{spec.tagline}</p>
        <p className="sp-spec-desc">{spec.description}</p>
        <div className="sp-acts">
          <InternalLink href={spec.href} style="dark">
            View product
          </InternalLink>
          <PilotAction>Book a discovery call →</PilotAction>
        </div>
      </div>

      <div className="sp-spec-how">
        <h4>How it works</h4>
        <ol className="sp-steps">
          {spec.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="sp-spec-impact">
        <h4>Business impact</h4>
        <p className="sp-big">{spec.big}</p>
        <p>{spec.bigLabel}</p>
        <ul>
          {spec.impact.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
