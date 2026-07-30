import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FamilyStorySection from './components/FamilyStorySection';
import ServiceCardsSection from './components/ServiceCardsSection';
import ProjectGallery from './components/ProjectGallery';
import EPSPartnership from './components/EPSPartnership';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothTouch: false
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-[#0F1115] text-white selection:bg-[#AD2624] selection:text-white">
      {/* 1. Preloader Screen */}
      <Preloader onComplete={() => setLoading(false)} />

      {/* Main Website View */}
      {!loading && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <FamilyStorySection />
            <ServiceCardsSection />
            <ProjectGallery />
            <EPSPartnership />
            <Testimonials />
            <FAQSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
