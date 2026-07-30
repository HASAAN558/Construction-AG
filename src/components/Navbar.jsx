import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronDown, Menu, X, Hammer, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Navbar({ activeSection = "new-construction" }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About Us", href: "#about" },
    { label: "New Construction", href: "#services", active: true },
    { label: "Gallery", href: "#gallery" },
    { label: "EPS Buildings", href: "#eps", hasDropdown: true },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 glass-nav shadow-2xl'
          : 'py-5 bg-gradient-to-b from-[#0F1115]/90 via-[#0F1115]/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#AD2624] to-[#801B1A] flex items-center justify-center text-white shadow-lg shadow-red-950/50 group-hover:scale-105 transition-transform">
            <Hammer className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-white group-hover:text-red-400 transition-colors">
              PITCHFORK <span className="text-[#AD2624]">AG</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
              New Construction
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#161920]/70 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <div key={link.label} className="relative group">
              {link.hasDropdown ? (
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onMouseEnter={() => setDropdownOpen(true)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-full transition-colors"
                >
                  {link.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-red-400' : ''}`} />
                </button>
              ) : (
                <a
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                    link.active
                      ? 'text-white font-semibold'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.active && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-[#AD2624] rounded-full -z-10 shadow-lg shadow-red-900/40"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              )}

              {/* EPS Dropdown Menu */}
              {link.hasDropdown && (
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      onMouseLeave={() => setDropdownOpen(false)}
                      className="absolute top-full left-0 mt-2 w-64 p-2 bg-[#161920] border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl z-50"
                    >
                      <div className="text-[10px] font-mono text-red-400 px-3 py-1 uppercase tracking-wider">
                        EPS Authorized Products
                      </div>
                      {siteData.epsLinks.map((eps) => (
                        <a
                          key={eps.name}
                          href={eps.link}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between px-3 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                        >
                          <span>{eps.name}</span>
                          <ExternalLink className="w-3 h-3 text-gray-500" />
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Phone Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
            className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#AD2624] to-[#801B1A] border border-red-500/30 shadow-lg shadow-red-950/50 hover:shadow-red-700/40 hover:scale-105 transition-all duration-200"
          >
            <Phone className="w-3.5 h-3.5 text-white animate-bounce" />
            <span>Call {siteData.company.phone}</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-red-400" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0F1115]/95 border-b border-white/10 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    link.active
                      ? 'bg-[#AD2624] text-white shadow-lg'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Direct Line
                </div>
                <a
                  href={`tel:${siteData.company.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#AD2624] text-white font-bold text-sm shadow-xl"
                >
                  <Phone className="w-4 h-4" />
                  Call {siteData.company.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
