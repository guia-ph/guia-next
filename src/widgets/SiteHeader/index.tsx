'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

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
    /* The bar floats rather than spanning: three pills over the page, with the
       grain and content scrolling beneath them. */
    <header className="sticky top-0 z-50 pt-[clamp(12px,1.6vw,20px)]">
      <div className="u-wrap flex items-center gap-3">
        <Link
          href="/"
          aria-label="Guia — home"
          className="flex flex-none items-center gap-3 rounded-pill border-2 border-edge bg-bg px-4 py-2.5 shadow-hard transition-[transform,box-shadow] duration-150 ease-ease hover:translate-y-[2px] hover:shadow-hard-sm"
        >
          <Image
            src="/guia-logo.png"
            alt="Guia"
            width={120}
            height={19}
            priority
            className="logo-mark h-[17px] w-auto"
          />
          <span className="u-mono hidden whitespace-nowrap border-l border-divider pl-3 text-[10.5px] uppercase tracking-[0.1em] text-muted tag:inline-block">
            Philippines
          </span>
        </Link>

        {!minimal && (
          <nav className="mx-auto hidden items-center rounded-pill border-2 border-edge bg-bg px-1.5 py-1.5 shadow-hard nav:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.link}
                href={item.link}
                className="rounded-pill px-3.5 py-2 text-[14px] font-medium text-muted transition-colors duration-150 ease-ease hover:bg-surface hover:text-ink"
              >
                {item.title}
              </a>
            ))}
          </nav>
        )}

        <div
          className={`flex flex-none items-center gap-2 ${minimal ? 'ml-auto' : 'nav:ml-0'} ${minimal ? '' : 'ml-auto'}`}
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
            className="btn btn-secondary btn-icon"
          >
            {mounted && theme === 'dark' ? <Sun size={17} strokeWidth={2} /> : <Moon size={17} strokeWidth={2} />}
          </button>

          {minimal ? (
            <Link
              href="/"
              className="btn btn-secondary btn-mark hidden whitespace-nowrap py-2.5 text-[14px] nav:inline-flex"
            >
              Back to site
            </Link>
          ) : (
            <a
              href="#contact"
              className="btn btn-primary btn-mark hidden whitespace-nowrap py-2.5 text-[14px] nav:inline-flex"
            >
              Book a call
            </a>
          )}

          {!minimal && (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="btn btn-secondary btn-icon nav:hidden"
            >
              {open ? <X size={17} strokeWidth={2} /> : <Menu size={17} strokeWidth={2} />}
            </button>
          )}
        </div>
      </div>

      {!minimal && open && (
        <div className="u-wrap mt-2.5 nav:hidden">
          <nav className="rounded-lg border-2 border-edge bg-bg p-2 shadow-hard">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.link}
                href={item.link}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3.5 py-3 text-[15px] font-medium text-muted hover:bg-surface hover:text-ink"
              >
                {item.title}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary btn-mark mt-2 w-full py-3 text-[15px]"
            >
              Book a call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
