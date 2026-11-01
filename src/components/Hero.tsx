import React from 'react';
import { ArrowDown, Flame, Calendar } from 'lucide-react';
import { EmberCanvas } from './EmberCanvas';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0c0a09]">
      {/* Background Image Container with Measured Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_wood_fire_steak_1793550875391.jpg"
          alt="Ember & Oak prime ribeye searing over glowing white oak coals"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Measured multi-stop radial & directional gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/75 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0c0a09_85%)]" />
      </div>

      {/* Floating Ember Particle Physics */}
      <EmberCanvas />

      {/* Editorial Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16 flex flex-col items-center">
        {/* Editorial Kicker */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-stone-700/60 text-xs uppercase tracking-widest text-[#c27847] mb-6 backdrop-blur-md">
          <Flame className="w-3.5 h-3.5 text-[#c27847]" />
          <span>Patenga · Chattogram</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-[#faf7f2] tracking-tight leading-[1.08] max-w-4xl text-balance">
          Where Fire Meets <span className="italic font-normal text-[#c27847]">Fine Dining.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
          An intimate dining experience shaped by fire, flavor, and craftsmanship. Dry-aged prime cuts, charred seasonal harvests, and cellar reserves.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-xl shadow-[#c27847]/25 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Reserve a Table
          </button>

          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg text-xs font-bold tracking-widest uppercase bg-stone-900/80 hover:bg-stone-800 text-[#faf7f2] border border-stone-700/80 transition-all backdrop-blur-sm flex items-center justify-center gap-2"
          >
            Explore Menu
          </a>
        </div>

        {/* Operating hours pill */}
        <div className="mt-12 text-xs font-mono text-stone-400 tracking-wider">
          DINNER SERVICE TUESDAY – SUNDAY · 5:00 PM – 11:00 PM
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#story"
        aria-label="Scroll to Brand Story"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-stone-400 hover:text-[#c27847] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-widest font-mono">Discover</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
