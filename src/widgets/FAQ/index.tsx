'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import SectionIntro from '@/components/ui/SectionIntro';
import { FAQ_ITEMS } from '@/data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-divider">
      <div className="u-wrap py-[clamp(44px,5.5vw,80px)]">
        <SectionIntro
          className="mb-[clamp(26px,3.5vw,44px)]"
          kicker="questions"
          title="Asked before the call"
          lead="The four numbers most teams want confirmed before they book: cost, timeline, terms and hours."
        />

        <div className="border-t border-ink">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;

            return (
              <div key={item.question} className={i > 0 ? 'border-t border-divider' : ''}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="grid w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_28px] items-start gap-x-2 bg-transparent py-[22px] text-left lg:grid-cols-[76px_minmax(0,1fr)_28px]"
                >
                  <span className="u-num pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                  <span className="u-heading text-[clamp(19px,2vw,26px)] uppercase leading-[1.08]">
                    {item.question}
                  </span>
                  <span className="flex h-[26px] items-center justify-end text-accent-700">
                    {open ? <Minus size={18} strokeWidth={1.5} /> : <Plus size={18} strokeWidth={1.5} />}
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
                      <div className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-2 pb-[26px] lg:grid-cols-[76px_minmax(0,1fr)]">
                        <span />
                        <p className="ink-72 max-w-[62ch] text-[15px] leading-[1.65]">{item.answer}</p>
                      </div>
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
