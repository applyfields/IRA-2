/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { GALLERY_UPDATES } from '../data/companyData';
import { AnimatedSection } from './AnimatedSection';
import { Calendar, MapPin } from 'lucide-react';

interface GalleryCardProps {
  item: (typeof GALLERY_UPDATES)[number];
  index: number;
  progress: MotionValue<number>;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ item, index, progress }) => {
  const last = GALLERY_UPDATES.length - 1;
  const arrives = index / last;
  // Once covered by the next card, a card shrinks back and dims; its photo settles as it arrives.
  // Passed as CSS variables so only phones without reduced-motion apply them.
  const scale = useTransform(progress, [arrives, 1.001], [1, 1 - (last - index) * 0.04]);
  const dim = useTransform(progress, [arrives, arrives + 1 / last], [0, index === last ? 0 : 0.45]);
  const zoom = useTransform(progress, [arrives - 1 / last, arrives], [1.3, 1]);

  return (
    <motion.div
      className="max-sm:sticky max-sm:origin-top motion-safe:max-sm:[scale:var(--card-scale)]"
      style={{ top: 92 + index * 12, '--card-scale': scale, '--card-dim': dim, '--card-zoom': zoom } as React.ComponentProps<typeof motion.div>['style']}
    >
      <AnimatedSection delay={index * 100} className="h-full max-sm:opacity-100! max-sm:translate-y-0!">
        <div className="relative bg-white border border-[#D9D2C6] hover:border-[#C59B4E] transition-colors group overflow-hidden flex flex-col justify-between h-full shadow-xs max-sm:shadow-xl rounded-lg max-sm:rounded-2xl">
          <div className="relative h-[46svh] sm:h-auto sm:aspect-[4/3] overflow-hidden bg-[#14263D]">
            <div className="w-full h-full motion-safe:max-sm:[scale:var(--card-zoom)]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute top-2.5 left-2.5 bg-[#14263D]/90 text-white px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider border border-[#C59B4E]/40">
              {item.category}
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-1 text-[11px] font-mono text-[#77736C] mb-1">
                <MapPin className="w-3 h-3 text-[#C59B4E]" />
                <span className="truncate">{item.location}</span>
              </div>
              <h4 className="font-serif-arch text-lg sm:text-base text-[#14263D] font-normal leading-snug">
                {item.title}
              </h4>
            </div>

            <div className="pt-3 mt-3 border-t border-[#D9D2C6]/50 flex items-center justify-between text-[11px] text-[#77736C] font-mono">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3 h-3 text-[#C59B4E]" />
                <span>{item.date}</span>
              </span>
              <span className="text-[#C59B4E] font-medium">Verified Ground Work</span>
            </div>
          </div>

          <div className="sm:hidden motion-reduce:hidden absolute inset-0 bg-[#14263D] opacity-(--card-dim) pointer-events-none" />
        </div>
      </AnimatedSection>
    </motion.div>
  );
};

export const GallerySection: React.FC = () => {
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deckRef, offset: ['start 92px', 'end end'] });

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#FDFBF7] border-b border-[#D9D2C6]">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-16">
        <AnimatedSection>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#D9D2C6] pb-8 mb-16">
            <div className="flex items-start space-x-5">
              <span className="chapter-numeral text-[#C59B4E] select-none">04</span>
              <div>
                <span className="label-caps text-[#77736C]">SITE UPDATES &bull; TRANSPARENCY IN ACTION</span>
                <h2 className="font-serif-arch text-3xl sm:text-5xl text-[#0A192F] mt-1 font-bold">
                  Gallery &amp; Ground Progress.
                </h2>
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-left md:text-right">
              <span className="label-caps text-[#C59B4E] block">GROUND REALITY</span>
              <span className="text-xs font-mono text-[#77736C]">GENUINE SITE WORK &amp; REGULAR DISPATCHES</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Phones: cards pin and stack as you scroll. Larger screens: grid. */}
        <div ref={deckRef} className="flex flex-col gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_UPDATES.map((item, index) => (
            <GalleryCard key={item.title} item={item} index={index} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
};
