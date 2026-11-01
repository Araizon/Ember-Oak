import React, { useState, useEffect } from 'react';
import { Wine, Sparkles, X, Flame } from 'lucide-react';
import { MENU_ITEMS, Dish } from '../data/restaurantData';

interface MenuSectionProps {
  onOpenReservation: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onOpenReservation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeDish, setActiveDish] = useState<Dish | null>(null);

  // Lock background scroll when modal is open and handle Escape key
  useEffect(() => {
    if (activeDish) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setActiveDish(null);
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [activeDish]);

  const categories = [
    'All',
    'Prime Cuts',
    'Wood-Fired Mains',
    'Starters & Raw',
    'Sides',
    'Pastry & Sweets',
  ];

  const filteredDishes =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 sm:py-32 bg-[#120e0c] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c27847] mb-2 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              <span>02 · Curated Offerings</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight">
              The Hearth Menu
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
            All steaks are USDA Prime or Snake River Farms Wagyu, aged in-house for a minimum of 45 days and seared over natural oak coals.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#c27847] text-[#0c0a09] shadow-md shadow-[#c27847]/20 font-bold'
                  : 'bg-stone-900/60 text-stone-400 hover:text-[#faf7f2] border border-stone-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              onClick={() => setActiveDish(dish)}
              className="group flex flex-col justify-between rounded-2xl bg-[#0c0a09]/90 border border-stone-800/90 hover:border-stone-700 transition-all duration-300 overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-[#c27847]/10"
            >
              {/* Dish Media */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-transparent opacity-80" />

                {/* Dietary or signature label */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {dish.dietary?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0c0a09]/80 backdrop-blur-md text-[#c27847] border border-stone-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-3 left-3 text-xs font-mono uppercase tracking-wider text-stone-400">
                  {dish.category}
                </div>
              </div>

              {/* Dish Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-serif font-bold text-[#faf7f2] group-hover:text-[#c27847] transition-colors leading-snug">
                      {dish.name}
                    </h3>
                    <span className="font-mono text-base font-bold text-[#c27847] shrink-0">
                      ${dish.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-stone-400 font-light leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                {dish.winePairing && (
                  <div className="pt-3 border-t border-stone-800/80 flex items-center gap-2 text-xs text-stone-400">
                    <Wine className="w-3.5 h-3.5 text-[#c27847] shrink-0" />
                    <span className="truncate italic font-light">{dish.winePairing}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Menu Footer CTA */}
        <div className="p-8 rounded-2xl bg-[#0c0a09] border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="text-xl font-serif font-bold text-[#faf7f2]">
              Looking for our Reserve Cellar List or Tasting Menu?
            </h4>
            <p className="text-xs sm:text-sm text-stone-400 mt-1">
              Our master sommelier curates over 1,400 vintages from Bordeaux, Piedmont, and Napa Valley.
            </p>
          </div>
          <button
            onClick={onOpenReservation}
            className="px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-md shrink-0 cursor-pointer"
          >
            Reserve Your Experience
          </button>
        </div>
      </div>

      {/* Dish Detail Modal with Seamless Scrollable Container (Image + Content scroll together) */}
      {activeDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overscroll-contain"
          onClick={() => setActiveDish(null)}
        >
          {/* Entire modal container is scrollable, allowing both image and text to scroll together naturally */}
          <div
            className="relative w-full max-w-xl max-h-[90vh] bg-[#0c0a09] border border-stone-700/80 rounded-2xl shadow-2xl text-stone-200 overflow-y-auto flex flex-col overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Sticky Close Button (stays accessible at top right as user scrolls) */}
            <button
              onClick={() => setActiveDish(null)}
              aria-label="Close dish preview"
              className="sticky top-3 right-3 self-end -mb-10 z-30 mr-3 p-2 rounded-full bg-black/80 hover:bg-[#c27847] text-white hover:text-black border border-stone-700/80 transition-all shadow-lg backdrop-blur-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Food Image Container at Top of Scrollable Card */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full shrink-0 bg-stone-950 overflow-hidden">
              <img
                src={activeDish.image}
                alt={activeDish.name}
                className="w-full h-full object-cover select-none pointer-events-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-transparent opacity-80" />
            </div>

            {/* Dish Description & Details */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
                    {activeDish.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#faf7f2] mt-0.5 leading-tight">
                    {activeDish.name}
                  </h3>
                </div>
                <span className="text-xl sm:text-2xl font-mono font-bold text-[#c27847] shrink-0">
                  ${activeDish.price}
                </span>
              </div>

              <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
                {activeDish.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2.5">
                  Artisanal Ingredients &amp; Preparation
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDish.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="px-3 py-1 rounded-md bg-stone-900 text-xs text-stone-300 border border-stone-800"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {activeDish.winePairing && (
                <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 flex items-start gap-3">
                  <Wine className="w-5 h-5 text-[#c27847] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Sommelier Cellar Recommendation
                    </div>
                    <div className="text-xs sm:text-sm text-stone-200 mt-0.5 italic">
                      {activeDish.winePairing}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-stone-800/80 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveDish(null)}
                  className="px-5 py-3 rounded-xl text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 transition-colors"
                >
                  Back to Menu
                </button>
                <button
                  onClick={() => {
                    setActiveDish(null);
                    onOpenReservation();
                  }}
                  className="flex-1 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-lg shadow-[#c27847]/20 cursor-pointer"
                >
                  Reserve Table to Savor This Dish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
