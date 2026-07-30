import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: 'Swine & Livestock Barns',
    headCount: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#12141C] overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-0 w-full max-w-4xl h-96 bg-red-950/20 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-500/30 text-xs font-mono uppercase tracking-widest text-red-400">
            <span>Direct Line & Quote Request</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Start Your New Construction Project
          </h2>
          <p className="text-gray-400 text-base">
            Get a comprehensive estimate for custom swine barns, commercial post-frame buildings, or EPS panel facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-3xl bg-[#161920] border border-white/10 shadow-2xl space-y-6">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              
              <div className="space-y-4">
                <a
                  href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/40 hover:bg-white/10 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-[#AD2624] text-white shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Direct Phone</span>
                    <h4 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
                      Mike: {siteData.company.phone}
                    </h4>
                    <p className="text-xs text-gray-400">EPS Office: {siteData.company.contacts.eps}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteData.company.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/40 hover:bg-white/10 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-[#AD2624] text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Email Inquiry</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">
                      {siteData.company.email}
                    </h4>
                    <p className="text-xs text-gray-400">Fast Email Response</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="p-3 rounded-xl bg-[#AD2624] text-white shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Main Headquarters</span>
                    <h4 className="text-sm font-bold text-white">{siteData.company.address}</h4>
                    <p className="text-xs text-gray-400">{siteData.company.cityStateZip}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-gray-400 font-mono">
                <Clock className="w-4 h-4 text-red-400 shrink-0" />
                <span>On-Call Support for Storm Rebuilds & Quotes</span>
              </div>
            </div>

            {/* Embedded Google Map Preview */}
            <div className="rounded-3xl overflow-hidden border border-white/10 h-64 shadow-2xl relative">
              <iframe
                title="Pitchfork AG Location Map"
                src="https://maps.google.com/maps?q=16506%20Mahogany%20Ave,%20Le%20Mars,%20IA%2051031&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) invert(0.9)' }}
                allowFullScreen=""
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[10px] font-mono text-white">
                Le Mars, Plymouth County, IA
              </div>
            </div>

          </div>

          {/* Right Column: Quote Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/15 shadow-2xl relative">
              
              <h3 className="text-2xl font-bold text-white mb-2">Request a New Construction Quote</h3>
              <p className="text-xs text-gray-400 font-mono mb-8">Fill out project specifications below for a direct price estimate from Mike & Jordan.</p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-red-950/40 border border-red-500/50 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-red-400 mx-auto" />
                  <h4 className="text-xl font-bold text-white">Quote Request Received!</h4>
                  <p className="text-sm text-gray-300">
                    Thank you, {formData.name || 'valued client'}. Pitchfork AG will review your build request and reach out to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="712-540-0000"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@farm.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Building Type</label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#161920] border border-white/10 text-white focus:outline-none focus:border-red-500 transition-colors text-sm"
                      >
                        <option value="Swine & Livestock Barns">Swine & Livestock Barns</option>
                        <option value="Commercial Post-Frame">Commercial Post-Frame</option>
                        <option value="Cold Storage & Processing">Cold Storage & Processing</option>
                        <option value="Machinery Shop & Storage">Machinery Shop & Storage</option>
                        <option value="Multi-Family & Components">Multi-Family & EPS Components</option>
                        <option value="Storm Damage Rebuild">Storm Damage Rebuild</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Target Head Count or Sq Ft</label>
                    <input
                      type="text"
                      value={formData.headCount}
                      onChange={(e) => setFormData({ ...formData, headCount: e.target.value })}
                      placeholder="e.g. 2,400 Head Finisher or 60' x 120' Shop"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 uppercase tracking-wider mb-2">Project Details & Location</label>
                    <textarea
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your timeline, site readiness, or specific vendor preferences..."
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#AD2624] via-red-700 to-[#801B1A] text-white font-bold text-sm uppercase tracking-wider shadow-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Construction Quote Request</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
