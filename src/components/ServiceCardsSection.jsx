import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building, Snowflake, Wrench, Layers, Shield, ArrowRight, X, Check, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function ServiceCardsSection() {
  const [selectedService, setSelectedService] = useState(null);

  const iconMap = {
    Home: <Home className="w-6 h-6 text-red-400" />,
    Building: <Building className="w-6 h-6 text-red-400" />,
    Snowflake: <Snowflake className="w-6 h-6 text-red-400" />,
    Wrench: <Wrench className="w-6 h-6 text-red-400" />,
    Layers: <Layers className="w-6 h-6 text-red-400" />,
    Shield: <Shield className="w-6 h-6 text-red-400" />
  };

  return (
    <section id="services" className="relative py-24 bg-[#0F1115]">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-blueprint opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono uppercase tracking-widest text-red-400">
            <span>Core Construction Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineered New Construction Solutions
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            From livestock barns with biosecurity airflow to commercial post-frame buildings, Pitchfork AG provides complete turnkey construction built with EPS insulated technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-3xl bg-[#161920] border border-white/10 hover:border-red-500/50 shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-red-950/40"
            >
              {/* Image Banner with Overlay & Zoom */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161920] via-[#161920]/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono font-semibold text-gray-300">
                  {service.category}
                </div>

                {/* Floating Icon */}
                <div className="absolute bottom-4 right-4 p-3 rounded-2xl bg-[#0F1115]/90 border border-white/10 shadow-xl group-hover:bg-[#AD2624] transition-colors duration-300">
                  {React.cloneElement(iconMap[service.icon], {
                    className: "w-6 h-6 text-red-400 group-hover:text-white transition-colors"
                  })}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Feature Tags */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Learn More Action Button */}
                <button
                  onClick={() => setSelectedService(service)}
                  className="w-full mt-4 py-3 px-4 rounded-xl bg-white/5 hover:bg-[#AD2624] text-white font-bold text-xs uppercase tracking-wider border border-white/10 hover:border-red-500/40 flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>Service Details & Specs</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Animated Gradient Border Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#161920] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#AD2624] text-white">
                  {iconMap[selectedService.icon]}
                </div>
                <div>
                  <span className="text-xs font-mono text-red-400 uppercase tracking-widest">{selectedService.category}</span>
                  <h3 className="text-2xl font-bold text-white">{selectedService.title}</h3>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden mb-6 h-56 border border-white/10">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {selectedService.description}
              </p>

              <h4 className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-3">Key Technical Features</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {selectedService.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-white">
                    <Check className="w-4 h-4 text-red-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#AD2624] text-white text-center font-bold text-sm shadow-xl hover:scale-105 transition-transform"
                >
                  Request Quote for this Build
                </a>
                <a
                  href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
                  title="Call Phone"
                >
                  <Phone className="w-5 h-5 text-red-400" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
