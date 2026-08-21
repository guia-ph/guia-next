'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

import Marks from '@/components/ui/Marks';
import { useTheme } from '@/contexts/ThemeContext';
import { NAV_ITEMS } from '@/data';

interface Props {
  /** Off the landing page the section anchors don't resolve, so the bar drops
   *  to brand, a way back, and the theme switch. */
  minimal?: boolean;
}

export default function SiteHeader({ minimal = false }: Props) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-bg">
      <div className="u-wrap flex items-center gap-3 py-[13px] tag:gap-9">
        <Link href="/" aria-label="Guia — home" className="flex-none">
          <Image
            src="/guia-logo.png"
            alt="Guia"
            width={120}
            height={19}
            priority
            className="logo-mark h-[19px] w-auto"
          />
        </Link>

        <span className="u-heading ink-55 hidden whitespace-nowrap border-l border-divider pl-9 text-[11px] uppercase tracking-[0.2em] tag:inline-block">
          Remote staffing · Philippines
        </span>

        {!minimal && (
          <nav className="u-heading ml-auto hidden items-center gap-[clamp(11px,1.7vw,28px)] whitespace-nowrap text-[12px] uppercase tracking-[0.12em] nav:flex">
            {NAV_ITEMS.map((item) => (
              <a key={item.link} href={item.link} className="u-link">
                {item.title}
              </a>
            ))}
          </nav>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className={`btn btn-secondary u-heading flex-none whitespace-nowrap px-3 py-[9px] text-[11px] uppercase tracking-[0.14em] ${
            minimal ? 'ml-auto' : 'ml-auto nav:ml-0'
          }`}
        >
          {mounted && theme === 'dark' ? 'Light' : 'Dark'}
        </button>

        {minimal ? (
          <Link
            href="/"
            className="btn btn-secondary btn-mark hidden flex-none whitespace-nowrap px-4 py-[9px] text-[12px] nav:inline-flex"
          >
            Back to site
          </Link>
        ) : (
          <a
            href="#contact"
            className="btn btn-primary btn-mark blueprint hidden flex-none whitespace-nowrap px-4 py-[9px] text-[12px] nav:inline-flex"
          >
            Book a call
            <Marks />
          </a>
        )}

        {!minimal && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="btn btn-secondary btn-icon flex-none nav:hidden"
          >
            {open ? <X size={17} strokeWidth={1.5} /> : <Menu size={17} strokeWidth={1.5} />}
          </button>
        )}
      </div>

      {!minimal && open && (
        <nav className="border-t border-divider nav:hidden">
          <div className="u-wrap py-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.link}
                href={item.link}
                onClick={() => setOpen(false)}
                className="u-heading block border-b border-divider py-3 text-[13px] uppercase tracking-[0.16em] last:border-b-0"
              >
                {item.title}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary btn-mark blueprint mb-2 mt-4 w-full px-4 py-3 text-[12px]"
            >
              Book a call
              <Marks />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
