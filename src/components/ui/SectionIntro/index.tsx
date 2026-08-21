import { ReactNode } from 'react';

interface Props {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Reversed onto the accent-900 field — kicker and lead switch to paper. */
  onDark?: boolean;
  className?: string;
}

/** Section header: eyebrow and condensed title, with the lead set beside it. */
export default function SectionIntro({ kicker, title, lead, onDark, className = '' }: Props) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-6 ${className}`}>
      <div>
        <p className={`u-kicker mb-3.5 ${onDark ? 'u-kicker-paper' : ''}`}>{kicker}</p>
        <h2 className={`u-h2 ${onDark ? 'text-neutral-100' : ''}`}>{title}</h2>
      </div>
      {lead ? (
        <p className={`max-w-[42ch] text-[15px] leading-[1.6] ${onDark ? 'paper-72' : 'ink-68'}`}>{lead}</p>
      ) : null}
    </div>
  );
}
