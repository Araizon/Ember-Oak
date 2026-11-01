import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#0c0a09] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
            05 · Critical Acclaim
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#faf7f2] tracking-tight">
            Words from the Hearthside
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 font-light">
            Editorial reviews and patron reactions from our dining rooms.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-[#14110f] border border-stone-800/80 flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              <Quote className="w-8 h-8 text-[#c27847]/30 absolute top-6 right-6" />

              <div className="space-y-4">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#c27847] bg-[#c27847]/10 px-2 py-0.5 rounded border border-[#c27847]/20">
                  {t.badge}
                </span>
                <p className="font-serif text-base sm:text-lg text-stone-200 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-stone-800 flex flex-col">
                <span className="font-bold text-sm text-white">{t.critic}</span>
                <span className="text-xs text-stone-500 font-mono mt-0.5">{t.author}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Notice */}
        <div className="text-center">
          <span className="text-[11px] font-mono text-stone-500 tracking-wider">
            DEMONSTRATION NOTE: All critic quotes and reviewer names are creative demonstration examples.
          </span>
        </div>
      </div>
    </section>
  );
};
