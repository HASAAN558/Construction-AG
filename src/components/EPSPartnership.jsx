import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, Zap, Award, Layers } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function EPSPartnership() {
  return (
    <section id="eps" className="relative py-24 bg-[#0F1115] overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-96 bg-red-950/20 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Header */}
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-red-500/30 mb-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-red-600/20 to-transparent pointer-events-none rounded-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/50 text-red-300 font-mono text-xs uppercase tracking-widest border border-red-500/30">
                <ShieldCheck className="w-4 h-4 text-red-400" />
                <span>Authorized EPS Dealer • Employee Owned Company</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Energy Panel Structures (EPS) Partner Facilities
              </h2>
              
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                As an authorized dealer for Energy Panel Structures Inc. (EPS), Pitchfork AG offers industry-leading engineered panel systems (SIPs) and post-frame designs. EPS buildings feature unmatched thermal insulation, pre-engineered structural warranties, and rapid construction timelines.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                  <Zap className="w-4 h-4 text-red-400" />
                  <span>R-30 Thermal Efficiency</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                  <Award className="w-4 h-4 text-red-400" />
                  <span>Factory Precision Engineering</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                  <Layers className="w-4 h-4 text-red-400" />
                  <span>50-Year Structural Integrity</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <a
                href="https://epsbuildings.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#AD2624] to-[#801B1A] text-white font-bold text-sm shadow-xl hover:scale-105 transition-all"
              >
                <span>Visit Official EPS Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="text-[10px] text-gray-400 font-mono mt-2 text-center lg:text-right">
                EPS Main Office: 712.859.3219
              </span>
            </div>

          </div>
        </div>

        {/* EPS Category Quick Links */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-white">Explore EPS Product Lines</h3>
          <p className="text-xs text-gray-400 font-mono mt-1">Select a category to view specialized building specifications on the EPS site</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteData.epsLinks.map((eps, idx) => (
            <motion.a
              key={eps.name}
              href={eps.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative h-48 rounded-2xl overflow-hidden bg-[#161920] border border-white/10 hover:border-red-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1.5"
            >
              <img
                src={eps.img}
                alt={eps.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/50 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">EPS System</span>
                  <h4 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">{eps.name}</h4>
                </div>
                <div className="p-2 rounded-xl bg-white/10 group-hover:bg-[#AD2624] text-white transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
