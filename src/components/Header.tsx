import React, { useState } from 'react';
import { Menu, X, Headphones, Video, BookOpen, ShieldCheck, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'WiFi Connection', icon: Wifi, targetId: 'wifi-card' },
    { label: 'Product Support', icon: BookOpen, targetId: 'product-support' },
    { label: 'Video Guides', icon: Video, targetId: 'video-guide' },
    { label: 'Warranty & Care', icon: ShieldCheck, targetId: 'customer-care-card' },
  ];

  const handleScrollTo = (targetId: string) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for sticky header
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[70px] bg-white/80 backdrop-blur-md border-b border-slate-100/80 px-4 sm:px-6 md:px-8 flex items-center justify-between shadow-sm transition-all">
        {/* Left Side: Logo & Tagline */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tight text-haier-blue flex items-center">
              Haier
            </span>
            <span className="text-[10px] font-semibold text-haier-blue tracking-wide mt-0.5">
              more creations & more possibilities
            </span>
          </div>
        </div>

        {/* Right Side: Desktop Nav & Mobile Menu Button */}
        <div className="flex items-center space-x-6">
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleScrollTo(item.targetId)}
                className="hover:text-haier-blue transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => handleScrollTo('customer-care-card')}
            className="hidden sm:flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold bg-haier-blue text-white rounded-full hover:bg-haier-blue-dark transition-all shadow-sm hover:shadow-md cursor-pointer"
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>24/7 Care</span>
          </button>

          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg hover:bg-slate-50 transition-colors md:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-slate-600" /> : <Menu className="w-6 h-6 text-slate-600" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />

            {/* Sidebar drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-[70px] bottom-0 w-4/5 max-w-[340px] bg-white border-l border-slate-100 shadow-2xl z-40 flex flex-col justify-between p-6 md:hidden"
            >
              <div className="space-y-6">
                <div className="pb-4 border-b border-slate-100">
                  <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
                    Navigation Menu
                  </span>
                </div>
                <div className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleScrollTo(item.targetId)}
                      className="flex items-center space-x-3 py-2 px-3 text-base font-medium text-slate-700 rounded-xl hover:bg-slate-50 active:bg-slate-100 hover:text-haier-blue transition-all text-left"
                    >
                      <item.icon className="w-5 h-5 text-slate-400" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Drawer Branding & Fast Call */}
              <div className="space-y-4">
                <button
                  onClick={() => handleScrollTo('customer-care-card')}
                  className="flex items-center justify-center space-x-2 w-full py-3 bg-haier-blue text-white rounded-xl font-semibold hover:bg-haier-blue-dark active:scale-[0.98] transition-all shadow-md"
                >
                  <Headphones className="w-4 h-4" />
                  <span>Contact Customer Care</span>
                </button>
                <div className="text-center">
                  <p className="text-[10px] text-haier-blue font-semibold">
                    more creations & more possibilities
                  </p>
                  <p className="text-[9px] text-slate-300">
                    © {new Date().getFullYear()} Haier Electronics Group
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
