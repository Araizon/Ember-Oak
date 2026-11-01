import React, { useState } from 'react';
import { Users, Sparkles, GlassWater, Flame, Check } from 'lucide-react';
import { DINING_SPACES, DiningSpace } from '../data/restaurantData';

interface ExperienceSectionProps {
  onOpenReservation: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenReservation }) => {
  const [activeSpace, setActiveSpace] = useState<DiningSpace>(DINING_SPACES[0]);

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#0c0a09] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
            03 · The Spaces &amp; Atmosphere
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight">
            Crafted for Intimacy, <br />
            <span className="italic text-[#c27847] font-normal">Designed for Revelry.</span>
          </h2>
          <p className="text-stone-300 font-light text-sm sm:text-base leading-relaxed">
            Whether experiencing the theatrical energy of our open-hearth kitchen or celebrating behind the acoustic oak walls of our private salon, every seat is calibrated for sensory immersion.
          </p>
        </div>

        {/* Space Selector Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 border-b border-stone-800">
          {DINING_SPACES.map((space) => {
            const isSelected = activeSpace.id === space.id;
            return (
              <button
                key={space.id}
                onClick={() => setActiveSpace(space)}
                className={`py-2 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#c27847] text-[#0c0a09] font-bold shadow-md shadow-[#c27847]/20'
                    : 'text-stone-400 hover:text-white hover:bg-stone-900/60'
                }`}
              >
                {space.name}
              </button>
            );
          })}
        </div>

        {/* Space Detailed Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Media view */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-stone-800 shadow-2xl aspect-[16/10] bg-stone-950">
            <img
              src={activeSpace.image}
              alt={activeSpace.name}
              className="w-full h-full object-cover transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-300">
              <span className="font-mono text-[#c27847] uppercase tracking-wider">{activeSpace.name}</span>
              <span className="flex items-center gap-1.5 font-mono bg-black/60 px-2.5 py-1 rounded-md border border-stone-800">
                <Users className="w-3.5 h-3.5 text-[#c27847]" />
                {activeSpace.capacity}
              </span>
            </div>
          </div>

          {/* Text and features */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Atmosphere &amp; Hospitality
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#faf7f2] leading-tight">
                {activeSpace.headline}
              </h3>
            </div>

            <p className="text-sm text-stone-300 font-light leading-relaxed">
              {activeSpace.description}
            </p>

            {/* Feature Checklist */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Space Highlights
              </div>
              <div className="grid grid-cols-1 gap-2">
                {activeSpace.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-stone-300">
                    <span className="w-4 h-4 rounded-full bg-[#c27847]/20 border border-[#c27847]/40 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-[#c27847]" />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-800">
              <button
                onClick={onOpenReservation}
                className="w-full sm:w-auto px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-md cursor-pointer"
              >
                Inquire or Reserve Space
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
