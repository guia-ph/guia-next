import { ReactNode } from 'react';

interface Props {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Reversed onto the ink field — kicker and lead switch to paper. */
  onDark?: boolean;
  className?: string;
}

/** Section header: a mono chip, the display title, and the lead beside it. */
export default function SectionIntro({ kicker, title, lead, onDark, className = '' }: Props) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-10 gap-y-5 ${className}`}>
      <div>
        <p className={`u-kicker mb-4 ${onDark ? 'u-kicker-paper' : ''}`}>{kicker}</p>
        <h2 className={`u-h2 ${onDark ? 'text-field-text' : ''}`}>{title}</h2>
      </div>
      {lead ? (
        <p className={`max-w-[44ch] text-[15.5px] leading-[1.65] ${onDark ? 'paper-72' : 'text-muted'}`}>{lead}</p>
      ) : null}
    </div>
  );
}
