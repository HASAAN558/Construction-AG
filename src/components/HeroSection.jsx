import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck, Building2, Award, Clock, PhoneCall } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const iconMap = {
    Building2: <Building2 className="w-5 h-5 text-red-400" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-red-400" />,
    Award: <Award className="w-5 h-5 text-red-400" />,
    Clock: <Clock className="w-5 h-5 text-red-400" />
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0F1115]">
      
      {/* Background Image with Slow Zoom Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="w-full h-full bg-cover bg-center opacity-30 filter brightness-75 contrast-125"
          style={{
            backgroundImage: `url('https://pitchforkag.com/wp-content/uploads/2024/10/GALLERY-NEW-CONSTRUCTION-20-1024x768.jpg')`
          }}
        />
        {/* Dark Radial Overlays & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1115] via-[#0F1115]/50 to-[#0F1115]" />
        <div className="absolute inset-0 bg-blueprint opacity-20" />
      </div>

      {/* Parallax Floating Blueprint Elements */}
      <motion.div
        style={{ x: mousePos.x * 1.5, y: mousePos.y * 1.5 }}
        className="absolute top-1/4 left-10 hidden xl:block z-10 pointer-events-none"
      >
        <div className="p-4 rounded-2xl glass-panel border border-white/10 text-xs font-mono space-y-1">
          <div className="text-red-400 font-bold">EPS PANEL SPECIFICATION</div>
          <div className="text-gray-400">R-Value: R-30 Insulated</div>
          <div className="text-gray-400">Wind Rating: 115 MPH</div>
        </div>
      </motion.div>

      <motion.div
        style={{ x: -mousePos.x * 1.2, y: -mousePos.y * 1.2 }}
        className="absolute bottom-1/3 right-10 hidden xl:block z-10 pointer-events-none"
      >
        <div className="p-4 rounded-2xl glass-panel border border-white/10 text-xs font-mono space-y-1">
          <div className="text-red-400 font-bold">2,400 HEAD SWINE FINISHER</div>
          <div className="text-gray-400">Deep Pit Concrete Framing</div>
          <div className="text-gray-400">Positive Air Bio-Security</div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-red-500/30 text-xs font-semibold uppercase tracking-widest text-red-400 mb-6 shadow-xl"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          {siteData.hero.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1] mb-6"
        >
          Building Modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-red-400">Agricultural & Commercial</span> Excellence
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed mb-10"
        >
          {siteData.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16"
        >
          <a
            href="#contact"
            className="group w-full sm:w-auto relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-[#AD2624] via-red-700 to-[#801B1A] border border-red-500/40 shadow-2xl shadow-red-950/60 hover:shadow-red-700/50 hover:scale-105 transition-all duration-300"
          >
            <span>Get a Free Construction Quote</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-gray-200 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300"
          >
            <span>Explore Services & Projects</span>
          </a>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
        >
          {siteData.hero.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl glass-panel border border-white/10 flex flex-col items-center text-center hover:border-red-500/40 transition-colors"
            >
              <div className="mb-2 p-2 rounded-xl bg-red-950/40 border border-red-500/20">
                {iconMap[stat.icon]}
              </div>
              <span className="text-3xl font-black text-white font-mono">{stat.value}</span>
              <span className="text-xs text-gray-400 font-medium mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
      >
        <span className="font-mono tracking-widest text-[10px] uppercase">Scroll Down</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-red-400" />
      </a>
    </section>
  );
}
