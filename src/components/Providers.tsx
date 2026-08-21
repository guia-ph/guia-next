'use client';

import { ThemeProvider } from '@/contexts/ThemeContext';

/* Scrolling is native. A JS smooth-scroll layer (Lenis) used to sit here and
   lerp every wheel tick, which added input latency and repainted the document
   each frame — anchor links get their easing from CSS scroll-behavior instead. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
