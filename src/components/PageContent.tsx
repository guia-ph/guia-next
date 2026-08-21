import { GridBackground } from '@/components/ui/GridBackground';
import SiteHeader from '@/widgets/SiteHeader';
import Ledger from '@/widgets/Ledger';
import Services from '@/widgets/Services';
import Standard from '@/widgets/Standard';
import Process from '@/widgets/Process';
import Sectors from '@/widgets/Sectors';
import ClientNote from '@/widgets/ClientNote';
import FAQ from '@/widgets/FAQ';
import Contact from '@/widgets/Contact';
import SiteFooter from '@/widgets/SiteFooter';

export function PageContent() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GridBackground />
      <div className="relative z-10">
        <SiteHeader />
        <main>
          <Ledger />
          <Services />
          <Standard />
          <Process />
          <Sectors />
          <ClientNote />
          <FAQ />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
