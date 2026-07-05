import React from 'react';
import { X, Smartphone, Download, Check, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadAppModal({ isOpen, onClose }: DownloadAppModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative bg-white w-full max-w-md rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden z-10"
          >
            {/* Header / Brand Cover */}
            <div className="bg-gradient-to-tr from-[#0047BB] to-[#0066FF] p-6 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-3.5 mt-2">
                <div className="w-12 h-12 rounded-xl bg-white text-[#0047BB] flex items-center justify-center shadow-lg font-bold text-xl relative overflow-hidden">
                  <Smartphone className="w-6 h-6 text-[#0047BB]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight">HaiSmart App</h3>
                  <p className="text-xs text-blue-100 font-medium">Smart Comfort in Your Hands</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-slate-600 leading-relaxed mb-5 font-medium">
                Scan the QR code below or use the store links to download the official **HaiSmart** app on your device.
              </p>

              {/* QR Code section */}
              <div className="flex items-center justify-between bg-slate-50 border border-slate-100 p-4 rounded-2xl mb-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Scan to Download</h4>
                  <ul className="space-y-1">
                    <li className="flex items-center text-[11px] text-slate-500 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-500 mr-1.5 flex-shrink-0" />
                      iOS 12.0 & Above
                    </li>
                    <li className="flex items-center text-[11px] text-slate-500 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-500 mr-1.5 flex-shrink-0" />
                      Android 8.0 & Above
                    </li>
                  </ul>
                </div>

                {/* Stylish QR Code mock */}
                <div className="w-24 h-24 bg-white p-2 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-center relative group">
                  <div className="absolute inset-0 bg-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Real pixel-perfect grid SVG QR mock */}
                  <svg className="w-full h-full text-slate-800" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M5,5 h30 v30 h-30 z M15,15 h10 v10 h-10 z" />
                    <path d="M65,5 h30 v30 h-30 z M75,15 h10 v10 h-10 z" />
                    <path d="M5,65 h30 v30 h-30 z M15,75 h10 v10 h-10 z" />
                    <circle cx="50" cy="50" r="10" className="text-[#0047BB]" />
                    <path d="M45,15 h10 v5 h-10 z M45,25 h5 v5 h-5 z M55,25 h5 v5 h-5 z" />
                    <path d="M40,40 h10 v5 h-10 z M15,45 h10 v5 h-10 z M25,50 h5 v5 h-5 z" />
                    <path d="M40,60 h5 v10 h-5 z M50,70 h10 v5 h-10 z M65,45 h15 v5 h-15 z M80,50 h10 v10 h-10 z" />
                    <path d="M70,70 h5 v5 h-5 z M80,80 h15 v15 h-15 z" />
                  </svg>
                </div>
              </div>

              {/* Badges */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* App Store */}
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-850 text-white py-2 px-3 rounded-lg transition-all shadow-sm hover:shadow active:scale-98"
                >
                  <svg className="w-5 h-5 fill-current flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                  </svg>
                  <div className="text-left leading-none">
                    <p className="text-[6px] text-slate-400 font-medium uppercase tracking-tight mb-0.5">Download on the</p>
                    <p className="text-[11px] font-bold text-white tracking-wide">App Store</p>
                  </div>
                </a>

                {/* Google Play */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.haier.uhome.uplus.seasia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-850 text-white py-2 px-3 rounded-lg transition-all shadow-sm hover:shadow active:scale-98"
                >
                  <svg className="w-5 h-5 fill-current flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.17L5.87,19L17.87,11.33M17.87,12.67L5.87,5L19.5,11.83L17.87,12.67M20.5,11.33V12.67L19.5,12.17L20.5,11.33Z" />
                  </svg>
                  <div className="text-left leading-none">
                    <p className="text-[6px] text-slate-400 font-medium uppercase tracking-tight mb-0.5">GET IT ON</p>
                    <p className="text-[11px] font-bold text-white tracking-wide">Google Play</p>
                  </div>
                </a>
              </div>

              {/* Security Footer */}
              <div className="flex items-center justify-center space-x-1.5 text-slate-400 mt-4 pt-4 border-t border-slate-100">
                <ShieldCheck className="w-4 h-4 text-slate-400" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">Secure Official Download</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
