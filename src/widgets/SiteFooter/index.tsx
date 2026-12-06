import Image from 'next/image';
import Link from 'next/link';

import { CONTACT_EMAIL } from '@/data';

/* Routed with the leading slash so the footer works on /book too. */
const FOOTER_LINKS = [
  { title: 'The math', href: '/#calculator' },
  { title: 'Process', href: '/#process' },
  { title: 'Questions', href: '/#faq' },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-divider">
      <div className="u-wrap flex flex-wrap items-center gap-x-6 gap-y-4 py-7">
        <Image src="/guia-logo.png" alt="Guia" width={100} height={16} className="logo-mark h-4 w-auto" />
        <span className="u-label">Remote staffing · Philippines</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium sm:ml-auto">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="u-link text-muted">
              {link.title}
            </Link>
          ))}
          <a href={`mailto:${CONTACT_EMAIL}`} className="u-link text-muted">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
