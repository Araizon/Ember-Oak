import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu as MenuIcon, X } from 'lucide-react';
import { fireplaceSound } from '../utils/audioCrackle';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    if (isPlayingAudio) {
      fireplaceSound.stop();
      setIsPlayingAudio(false);
    } else {
      fireplaceSound.start();
      setIsPlayingAudio(true);
    }
  };

  const navLinks = [
    { label: 'Our Story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Experience', href: '#experience' },
    { label: 'Chef', href: '#chef' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0c0a09]/95 backdrop-blur-md border-b border-stone-800/80 py-3 shadow-xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-12">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#"
            className="flex items-center gap-2 text-xl sm:text-2xl font-serif font-bold tracking-wider text-[#faf7f2] whitespace-nowrap shrink-0 hover:text-[#c27847] transition-colors"
          >
            EMBER <span className="text-[#c27847] font-light">&amp;</span> OAK
          </a>

          {/* Zone 2: 5 clean text navigation links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-stone-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#c27847] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#c27847] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA action + audio toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={isPlayingAudio ? 'Mute wood-fire ambiance' : 'Play wood-fire hearth soundscape'}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isPlayingAudio
                  ? 'bg-[#c27847]/20 border-[#c27847] text-[#c27847]'
                  : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
              }`}
            >
              {isPlayingAudio ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* Primary Reservation CTA */}
            <button
              onClick={onOpenReservation}
              className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-lg shadow-[#c27847]/20 active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span className="hidden sm:inline">Reserve a Table</span>
              <span className="sm:hidden">Reserve</span>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg bg-stone-900/80 border border-stone-800 text-stone-300 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0a09]/98 border-b border-stone-800 px-6 py-6 space-y-5 animate-fade-in shadow-2xl">
          <nav className="flex flex-col gap-3 text-sm uppercase tracking-widest font-semibold text-stone-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-stone-900/80 hover:text-[#c27847] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 rounded-xl text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-lg shadow-[#c27847]/20 active:scale-98 cursor-pointer flex items-center justify-center gap-2"
            >
              Reserve a Table
            </button>
          </div>

          <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
            <span className="text-xs text-stone-400">Hearth Ambiance:</span>
            <button
              onClick={toggleSound}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border border-stone-700 text-stone-300 hover:border-[#c27847] transition-colors cursor-pointer"
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4 text-[#c27847]" /> : <VolumeX className="w-4 h-4" />}
              {isPlayingAudio ? 'Sound Playing' : 'Enable Sound'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
