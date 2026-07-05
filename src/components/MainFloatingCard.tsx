import React from 'react';
import { Wifi, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface MainFloatingCardProps {
  onOpenWifiGuide: () => void;
  onOpenDownloadModal: () => void;
}

export default function MainFloatingCard({ onOpenWifiGuide, onOpenDownloadModal }: MainFloatingCardProps) {
  return (
    <div id="wifi-card" className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-8 -mt-12 sm:-mt-16 md:-mt-20 z-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-[22px] shadow-[0_20px_50px_rgba(0,71,187,0.12)] border border-slate-100 p-6 sm:p-8 md:p-10 transition-all duration-300 hover:shadow-[0_22px_60px_rgba(0,71,187,0.16)]"
      >
        
        {/* APP INFO SECTION */}
        <div className="flex flex-col items-center pb-6 border-b border-slate-100 w-full">
          <div className="flex items-center space-x-4 justify-center">
            {/* HaiSmart App Logo */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0047BB] to-[#0066FF] flex items-center justify-center shadow-lg shadow-blue-500/20 text-white flex-shrink-0 relative overflow-hidden">
              <span className="absolute -inset-1 bg-gradient-to-br from-white/20 to-transparent rotate-45" />
              <Wifi className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div className="text-left">
              <div className="flex items-center space-x-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">HaiSmart</h2>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full font-bold">Free</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-md">
                Control your Haier AC smartly, anytime, anywhere.
              </p>
            </div>
          </div>

          {/* Google Play & App Store Badge Buttons - Positioned in the Middle (Centered) */}
          <div className="flex flex-row items-center justify-center gap-3 mt-5 flex-shrink-0 w-full">
            {/* App Store */}
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center bg-black text-white px-3.5 py-1.5 rounded-lg hover:bg-slate-900 transition-all border border-slate-800 shadow-sm hover:shadow active:scale-98"
              style={{ minWidth: '135px' }}
            >
              <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 24 24">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
              </svg>
              <div className="text-left leading-none">
                <p className="text-[7px] text-slate-300 font-medium uppercase tracking-tight mb-0.5">Download on the</p>
                <p className="text-xs font-bold text-white tracking-wide">App Store</p>
              </div>
            </a>

            {/* Google Play */}
            <a
              href="https://play.google.com/store/apps/details?id=com.haier.uhome.uplus.seasia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-black text-white px-3.5 py-1.5 rounded-lg hover:bg-slate-900 transition-all border border-slate-800 shadow-sm hover:shadow active:scale-98"
              style={{ minWidth: '135px' }}
            >
              <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 24 24">
                <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.17L5.87,19L17.87,11.33M17.87,12.67L5.87,5L19.5,11.83L17.87,12.67M20.5,11.33V12.67L19.5,12.17L20.5,11.33Z" />
              </svg>
              <div className="text-left leading-none">
                <p className="text-[7px] text-slate-300 font-medium uppercase tracking-tight mb-0.5">GET IT ON</p>
                <p className="text-xs font-bold text-white tracking-wide">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* WIFI NOTICE */}
        <div className="flex items-center justify-center space-x-2 py-4 bg-blue-50/40 rounded-xl border border-blue-100/40 my-6">
          <Wifi className="w-4 h-4 text-haier-blue" />
          <span className="text-xs text-haier-blue font-semibold">
            This app is only for WiFi AC models.
          </span>
        </div>

        {/* DUAL INTERACTIVE ACTION BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Filled Blue Button (Download HaiSmart App) */}
          <a
            href="https://play.google.com/store/apps/details?id=com.haier.uhome.uplus.seasia"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 h-12 bg-[#0047BB] hover:bg-[#003694] text-white font-semibold text-sm rounded-xl transition-all shadow-md active:scale-[0.98] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download HaiSmart App</span>
          </a>

          {/* White Outlined Button (How to Connect WiFi) */}
          <a
            href="https://youtu.be/496AgUha_kc?si=YpYjQC9wcf2O9kVh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 h-12 bg-white border-2 border-[#0047BB] text-[#0047BB] hover:bg-haier-blue-light/50 font-semibold text-sm rounded-xl transition-all active:scale-[0.98] cursor-pointer"
          >
            <Wifi className="w-4 h-4" />
            <span>How to Connect WiFi</span>
          </a>
        </div>

      </motion.div>
    </div>
  );
}
