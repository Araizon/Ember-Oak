import React from 'react';
import { ArrowUp, Flame, Instagram, ExternalLink, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080706] border-t border-stone-900 py-16 text-stone-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-stone-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#"
              className="text-2xl font-serif font-bold tracking-wider text-[#faf7f2] hover:text-[#c27847] transition-colors inline-block"
            >
              EMBER <span className="text-[#c27847] font-light">&amp;</span> OAK
            </a>
            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              Contemporary wood-fired steaks, artisan charcuterie, and curated cellar reserves. Celebrating the primal craft of open flame dining.
            </p>
            <div className="space-y-1 text-[11px] font-mono text-stone-400">
              <div>40 No. North Patenga Ward · Chattogram, Bangladesh</div>
              <div>
                <a href="tel:+8801704743309" className="hover:text-[#c27847] transition-colors">
                  +880 1704-743309
                </a>
                {' · '}
                <a href="mailto:simo9696969696@gmail.com" className="hover:text-[#c27847] transition-colors">
                  simo9696969696@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-200">
              Navigation
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#story" className="hover:text-[#c27847] transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#c27847] transition-colors">Hearth Menu</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#c27847] transition-colors">Dining Spaces</a>
              </li>
              <li>
                <a href="#chef" className="hover:text-[#c27847] transition-colors">Chef&apos;s Counter</a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-[#c27847] transition-colors">Reservations</a>
              </li>
            </ul>
          </div>

          {/* Hours & Inquiries */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-200">
              Service Schedule
            </div>
            <div className="space-y-1.5 text-xs text-stone-400">
              <div>Tue – Thu: 5:00 PM – 10:30 PM</div>
              <div>Fri – Sat: 5:00 PM – 11:30 PM</div>
              <div>Sun Supper: 4:30 PM – 10:00 PM</div>
              <div className="text-stone-500 italic pt-1">Monday: Closed for Whole-Animal Prep</div>
            </div>
          </div>

          {/* Social & Booking Channels */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-200">
              Connections
            </div>
            <div className="space-y-2 text-xs">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#c27847] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href="https://resy.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#c27847] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Resy Prime</span>
              </a>
              <a
                href="https://opentable.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#c27847] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>OpenTable Select</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} EMBER &amp; OAK Hospitality Group. All rights reserved.
          </div>

          <div className="text-center sm:text-right">
            <span>Demonstration Website · Professional Commercial Quality Standard</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white transition-colors cursor-pointer border border-stone-800"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
