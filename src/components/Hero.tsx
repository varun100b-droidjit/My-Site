import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative w-full bg-gradient-to-br from-[#002e7e] via-[#0047BB] to-[#005ce6] text-white overflow-hidden rounded-b-[30px] md:rounded-b-[40px] shadow-lg py-16 sm:py-20 md:py-24">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col items-center text-center">
        
        {/* Heading & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center z-10 w-full"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
            Welcome to <br className="sm:hidden" />
            <span className="text-blue-100">
              Haier Support
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-100/90 max-w-2xl font-normal leading-relaxed">
            All your product information and support, in one place.
          </p>
        </motion.div>
        
      </div>
    </section>
  );
}


