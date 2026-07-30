import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, MapPin, Award, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FamilyStorySection() {
  return (
    <section id="about" className="relative py-24 bg-[#12141C] overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Card with Badges */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
              <img
                src={siteData.familySection.image}
                alt="Pitchfork AG Family and Construction Crew"
                className="w-full h-[450px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-transparent to-transparent opacity-80" />

              {/* Floating Badge on Image */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-white/15 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#AD2624] flex items-center justify-center text-white shrink-0 shadow-lg">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Family-Owned & Operated</h4>
                    <p className="text-xs text-gray-300">Based in Le Mars, IA • Serving Midwest Agriculture</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent Location Tag */}
            <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#AD2624] text-white font-bold text-xs shadow-xl border border-red-400/30">
              <MapPin className="w-4 h-4" />
              <span>16506 Mahogany Ave, Le Mars, IA</span>
            </div>
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono uppercase tracking-widest text-red-400">
              <span>Our Story & Expertise</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {siteData.familySection.title}
            </h2>

            <p className="text-lg font-medium text-red-400">
              {siteData.familySection.subtitle}
            </p>

            <div className="space-y-4 text-gray-300 text-base leading-relaxed">
              {siteData.familySection.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Key Value Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Turnkey Blueprint-to-Pig Delivery",
                "EPS Authorized Building Partner",
                "Proven Storm Damage Rebuild Team",
                "Transparent Local Iowa Pricing"
              ].map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-white font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* Call Owner Action */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#AD2624] to-[#801B1A] text-white font-bold text-sm shadow-xl hover:scale-105 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Speak with Mike: {siteData.company.phone}</span>
              </a>
              <span className="text-xs text-gray-400 font-mono">
                Direct Line • No Hold Times
              </span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
