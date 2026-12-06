'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import SectionIntro from '@/components/ui/SectionIntro';
import { FAQ_ITEMS } from '@/data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-divider">
      <div className="u-wrap py-[clamp(52px,6.5vw,96px)]">
        <SectionIntro
          className="mb-[clamp(30px,4vw,52px)]"
          kicker="questions"
          title="Asked before the call"
          lead="The four numbers most teams want confirmed before they book: cost, timeline, terms and hours."
        />

        <div className="grid gap-2.5">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;

            return (
              <div
                key={item.question}
                className={`rounded-lg border transition-colors duration-200 ease-ease ${
                  open ? 'border-accent-300 bg-surface' : 'border-divider bg-bg hover:border-neutral-400'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center gap-4 bg-transparent p-[clamp(18px,2vw,24px)] text-left"
                >
                  <span className="u-num flex-none">{String(i + 1).padStart(2, '0')}</span>
                  <span className="u-heading flex-1 text-[clamp(17px,1.7vw,23px)] leading-tight">{item.question}</span>
                  {/* One icon rotated rather than two swapped, so the state
                      change animates instead of popping. */}
                  <span
                    className={`flex h-8 w-8 flex-none items-center justify-center rounded-pill border border-divider transition-transform duration-200 ease-ease ${
                      open ? 'rotate-45 border-accent bg-accent text-white' : 'text-muted'
                    }`}
                  >
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[68ch] px-[clamp(18px,2vw,24px)] pb-[clamp(20px,2.2vw,26px)] pl-[clamp(46px,5vw,60px)] text-[15px] leading-[1.7] text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
