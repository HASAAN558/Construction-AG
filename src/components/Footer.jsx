import React from 'react';
import { Hammer, Phone, Mail, MapPin, ArrowUp, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0C0F] text-gray-400 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#AD2624] to-[#801B1A] flex items-center justify-center text-white shadow-lg">
                <Hammer className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                PITCHFORK <span className="text-[#AD2624]">AG, LLC</span>
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-normal">
              Pitchfork AG, LLC is Northwest Iowa's leading agricultural and commercial new construction builder. Specializing in turnkey swine facilities, EPS post-frame buildings, cold storage, and storm rebuilds.
            </p>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 font-mono">
              Authorized Energy Panel Structures (EPS) Dealer
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-red-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-red-400 transition-colors">About Pitchfork AG</a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">New Construction Services</a></li>
              <li><a href="#gallery" className="hover:text-red-400 transition-colors">Project Photo Gallery</a></li>
              <li><a href="#eps" className="hover:text-red-400 transition-colors">EPS Buildings Dealer Links</a></li>
              <li><a href="#contact" className="hover:text-red-400 transition-colors">Get Free Quote</a></li>
            </ul>
          </div>

          {/* EPS Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">EPS Direct Links</h4>
            <ul className="space-y-2 text-xs">
              {siteData.epsLinks.slice(0, 5).map((eps) => (
                <li key={eps.name}>
                  <a href={eps.link} target="_blank" rel="noreferrer" className="hover:text-red-400 transition-colors inline-flex items-center gap-1">
                    <span>{eps.name}</span>
                    <ExternalLink className="w-3 h-3 text-gray-600" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white">Contact Info</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-2 text-white font-semibold">
                <Phone className="w-3.5 h-3.5 text-red-400" />
                <a href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}>{siteData.company.phone}</a>
              </p>
              <p className="flex items-center gap-2 text-gray-400">
                <Mail className="w-3.5 h-3.5 text-red-400" />
                <a href={`mailto:${siteData.company.email}`}>{siteData.company.email}</a>
              </p>
              <p className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <span>{siteData.company.address}, {siteData.company.cityStateZip}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} Pitchfork Ag, LLC. All Rights Reserved.</p>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#AD2624] text-white transition-colors flex items-center gap-2"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
