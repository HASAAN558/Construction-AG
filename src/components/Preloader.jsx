import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hammer } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F1115] text-white"
        >
          {/* Blueprint Grid background */}
          <div className="absolute inset-0 bg-blueprint opacity-30 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
            {/* Logo / Icon Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative mb-6 p-4 rounded-2xl bg-[#161920] border border-white/10 shadow-2xl shadow-red-900/30"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#AD2624] to-[#801B1A] flex items-center justify-center text-white">
                <Hammer className="w-8 h-8 animate-pulse" />
              </div>
              
              {/* Pulsing ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#AD2624] to-red-500 opacity-30 blur-md -z-10 animate-pulse" />
            </motion.div>

            {/* Title & Brand */}
            <h2 className="text-2xl font-bold tracking-tight text-white mb-1">
              PITCHFORK AG, LLC
            </h2>
            <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-6">
              New Construction Division
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-3 p-0.5 border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#AD2624] to-red-500 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Blueprint progress status */}
            <div className="flex items-center justify-between w-full text-xs font-mono text-gray-400">
              <span>INITIALIZING BLUEPRINTS...</span>
              <span className="text-red-400 font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
