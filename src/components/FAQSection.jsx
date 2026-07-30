import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-[#0F1115]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono uppercase tracking-widest text-red-400">
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            New Construction Answers
          </h2>
          <p className="text-gray-400 text-base">
            Have questions about blueprints, EPS building advantages, biosecurity airflow, or timeline expectations?
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {siteData.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#161920] border border-white/10 overflow-hidden shadow-lg transition-colors hover:border-red-500/30"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-lg text-white hover:text-red-400 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-red-400 shrink-0" />
                    <span>{faq.q}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-red-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Extra Question CTA */}
        <div className="mt-12 text-center p-8 rounded-2xl glass-panel border border-white/10">
          <h4 className="text-lg font-bold text-white mb-2">Have a specific custom project in mind?</h4>
          <p className="text-xs text-gray-400 mb-4 font-mono">Contact Mike directly to discuss site layouts, head counts, and EPS panel options.</p>
          <a
            href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#AD2624] text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
          >
            Call {siteData.company.phone} Now
          </a>
        </div>

      </div>
    </section>
  );
}
