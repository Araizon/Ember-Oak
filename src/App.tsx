import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { MenuSection } from './components/MenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ChefSection } from './components/ChefSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#faf7f2] font-sans selection:bg-[#c27847] selection:text-[#0c0a09]">
      {/* Sticky Navigation */}
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* 4.2 Hero Section with Canvas Particle Physics & Procedural Audio */}
        <Hero onOpenReservation={() => setIsReservationOpen(true)} />

        {/* 4.3 Brand Story Section with Asymmetric Layout */}
        <BrandStory />

        {/* 4.4 Signature Menu Section with Category Filtering & Dish Modal */}
        <MenuSection onOpenReservation={() => setIsReservationOpen(true)} />

        {/* 4.5 Dining Experience Section with Space Atmosphere */}
        <ExperienceSection onOpenReservation={() => setIsReservationOpen(true)} />

        {/* 4.6 Chef's Philosophy Section */}
        <ChefSection />

        {/* 4.7 Testimonials & Critical Acclaim */}
        <TestimonialsSection />

        {/* 4.8 Reservation Engine Section */}
        <ReservationSection />

        {/* 4.9 Location & Contact with Interactive Map Card */}
        <LocationContact />
      </main>

      {/* 4.10 Editorial Footer */}
      <Footer />

      {/* Interactive Multi-Step Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
