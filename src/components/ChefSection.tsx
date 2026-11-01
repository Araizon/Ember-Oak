import React from 'react';
import { Flame, Compass, HeartHandshake, Award } from 'lucide-react';

export const ChefSection: React.FC = () => {
  return (
    <section id="chef" className="py-24 sm:py-32 bg-[#120e0c] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Chef Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 shadow-2xl aspect-[3/4] bg-stone-950 max-w-md mx-auto">
              <img
                src="/src/assets/images/chef_marcus_portrait_1793550877143.jpg"
                alt="Executive Chef Marcus Vance in front of the wood-fired hearth"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-center sm:text-left">
                <div className="text-xl font-serif font-bold text-[#faf7f2]">Marcus Vance</div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
                  Executive Chef &amp; Culinary Director
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
              04 · The Hearthmaster&apos;s Philosophy
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight leading-[1.15]">
              &ldquo;The fire doesn&apos;t forgive shortcuts, and it rewards patience.&rdquo;
            </h2>

            <p className="text-stone-300 font-light text-base leading-relaxed">
              Growing up between coastal smokehouses and highland pastures, Chef Marcus Vance developed a devotion to elemental cooking. Rather than relying on modern chemical gastronomy or sterile water baths, Vance treats the open flame as a dynamic living ingredient.
            </p>

            <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
              &ldquo;Every morning we read the coals. The humidity of the morning, the density of the oak logs, the draft of the chimney—all of it informs when a cut of dry-aged beef touches the iron grill. Our guests taste that discipline in every single bite.&rdquo;
            </p>

            {/* Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-800">
              <div className="p-4 rounded-xl bg-[#0c0a09] border border-stone-800/90 space-y-1">
                <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#c27847]" />
                  Whole-Animal Butchery
                </div>
                <p className="text-xs text-stone-400">Honoring every cut through custom dry-aging and curing.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#0c0a09] border border-stone-800/90 space-y-1">
                <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#c27847]" />
                  Native Hardwood Sourcing
                </div>
                <p className="text-xs text-stone-400">Sustainably harvested New York oak, hickory, and applewood.</p>
              </div>
            </div>

            {/* Demo Notice */}
            <div className="text-[11px] font-mono text-stone-500 italic">
              * Chef profile and culinary narrative are fictional demonstration creative content.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
