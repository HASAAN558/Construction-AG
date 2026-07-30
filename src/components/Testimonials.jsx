import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % siteData.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + siteData.testimonials.length) % siteData.testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-24 bg-[#12141C] overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono uppercase tracking-widest text-red-400">
            <span>Client Feedback & Reputation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Trusted by Midwest Producers
          </h2>
          <p className="text-gray-400 text-base">
            Here is what agricultural operators and business owners in Northwest Iowa say about working with Pitchfork AG.
          </p>
        </div>

        {/* Testimonials Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="p-8 sm:p-12 rounded-3xl bg-[#161920] border border-white/10 shadow-2xl relative overflow-hidden"
            >
              <Quote className="absolute top-6 right-6 w-20 h-20 text-white/5 pointer-events-none" />

              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(siteData.testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-lg sm:text-2xl text-gray-100 font-medium italic leading-relaxed mb-8">
                "{siteData.testimonials[currentIndex].quote}"
              </p>

              {/* Client Info Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div>
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    {siteData.testimonials[currentIndex].name}
                    <CheckCircle className="w-4 h-4 text-red-400" />
                  </h4>
                  <p className="text-xs text-red-400 font-mono">
                    {siteData.testimonials[currentIndex].role} • {siteData.testimonials[currentIndex].location}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Project: {siteData.testimonials[currentIndex].project}
                  </p>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#AD2624] text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#AD2624] text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {siteData.testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === i ? 'w-8 bg-[#AD2624]' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
