import type { Metadata } from 'next';

import { GridBackground } from '@/components/ui/GridBackground';
import SiteHeader from '@/widgets/SiteHeader';
import BookForm from '@/widgets/BookForm';
import SiteFooter from '@/widgets/SiteFooter';

export const metadata: Metadata = {
  title: 'Book a strategy call',
  description:
    'Tell us about the seat you are staffing — role, hours, sector and timeline. We come back with a slate of pre-vetted Philippine-based candidates and a number.',
  alternates: { canonical: '/book' },
};

export default function Book() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GridBackground />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader minimal />
        <main className="flex-1">
          <BookForm />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
