import React from 'react';
import { Flame, Trees, Sparkles, Award } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section id="story" className="py-24 sm:py-32 bg-[#0c0a09] relative overflow-hidden border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#c27847]">
              <span>01 · Our Culinary Heritage</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight leading-[1.15]">
              Shaped by White Oak, <br />
              <span className="italic text-[#c27847] font-normal">Tempered by the Flame.</span>
            </h2>

            <p className="text-stone-300 font-light text-base leading-relaxed">
              At EMBER &amp; OAK, we believe that open fire is not merely a cooking method—it is an ancient dialogue between ancient hardwood, high-temperature iron, and pristine raw ingredients. We bypass modern electric convection ovens in favor of our custom-fabricated 12-foot dual hearth.
            </p>

            <p className="text-stone-400 font-light text-sm sm:text-base leading-relaxed">
              Our hearth is stoked daily with seasoned American white oak and split applewood, generating dry radiant heat exceeding 1,200°F. This caramelizes the exterior of dry-aged steaks in seconds while locking in delicate juices, imbuing each dish with a whisper of smoke that cannot be replicated.
            </p>

            {/* 3 Heritage Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-800/80">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#c27847] flex items-center gap-1.5">
                  <Trees className="w-3.5 h-3.5" />
                  White Oak
                </div>
                <div className="text-sm font-bold text-white">Kiln-Dried Hardwood</div>
                <p className="text-xs text-stone-400">Selected for neutral, clean-burning aromatics.</p>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#c27847] flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  1,200°F Sear
                </div>
                <div className="text-sm font-bold text-white">Primal Radiance</div>
                <p className="text-xs text-stone-400">Crisp mahogany crust with tender marbled center.</p>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-[#c27847] flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  45-Day Aging
                </div>
                <div className="text-sm font-bold text-white">In-House Cellar</div>
                <p className="text-xs text-stone-400">USDA Prime beef aged under controlled humidity.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
              <img
                src="/src/assets/images/ember_restaurant_interior_1793550876304.jpg"
                alt="The exhibition hearth kitchen and dining room at Ember & Oak"
                className="w-full h-[460px] sm:h-[540px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              {/* Quote caption overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-[#0c0a09]/85 backdrop-blur-md border border-stone-800 text-stone-200">
                <p className="font-serif italic text-base sm:text-lg text-[#faf7f2] leading-snug">
                  &ldquo;Fire strips away pretense. When there are no sauces to hide behind, every cut of meat and pinch of sea salt must be exceptional.&rdquo;
                </p>
                <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#c27847]">
                  Marcus Vance — Executive Chef &amp; Hearthmaster
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
