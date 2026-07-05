import React from 'react';
import { Headphones, Mail, Clock, Shield, ChevronRight, MessageSquare, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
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
    <footer className="bg-[#00205B] text-slate-100 border-t border-blue-950">
      
      {/* Top Banner: Help Desk Fast Info */}
      <div className="bg-[#001743] border-b border-blue-950/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Need Immediate Assistance?</p>
              <p className="text-sm font-bold text-white">Call 24/7 Toll-Free Support: <a href="tel:18001029999" className="hover:text-blue-400 transition-colors">1800-102-9999</a></p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:customercare@haier.com" className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 transition-all">
              <Mail className="w-3.5 h-3.5" />
              <span>Email Support</span>
            </a>
            <button 
              onClick={() => handleScrollTo('customer-care-card')}
              className="inline-flex items-center space-x-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Submit Ticket</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <span className="text-2xl font-bold tracking-tight text-white flex items-center">
            Haier
            <span className="ml-1 px-1.5 py-0.5 text-[9px] font-semibold bg-blue-500/20 text-blue-300 rounded-md tracking-wider">
              PORTAL
            </span>
          </span>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">
            Haier smart appliance portal brings high-end smart internet connectivity and intuitive support to your household, making life simpler and modern.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-semibold bg-white/5 py-1.5 px-3 rounded-lg border border-white/10 w-fit">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>Operational Hours: 24/7 Service</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 pb-1 border-b border-white/10 w-1/2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { label: 'WiFi Connection Guide', targetId: 'wifi-card' },
              { label: 'User Manual & Guides', targetId: 'user-manual' },
              { label: 'E-Waste Recycling', targetId: 'e-waste' },
              { label: 'Installation Videos', targetId: 'installation-video' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleScrollTo(link.targetId)}
                  className="group flex items-center text-slate-300 hover:text-white transition-colors cursor-pointer text-left py-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all mr-1" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Support Documents */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 pb-1 border-b border-white/10 w-1/2">
            Support Info
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { label: 'Warranty Terms & Conditions', targetId: 'warranty-info' },
              { label: 'Customer Helpline Details', targetId: 'customer-care' },
              { label: 'Troubleshooting AC FAQs', targetId: 'video-guide' },
              { label: 'Download HaiSmart App', targetId: 'wifi-card' },
            ].map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleScrollTo(link.targetId)}
                  className="group flex items-center text-slate-300 hover:text-white transition-colors cursor-pointer text-left py-1"
                >
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all mr-1" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Corporate Info / Legal */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 pb-1 border-b border-white/10 w-1/2">
            Corporate
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>
              <a href="https://www.haier.com" target="_blank" rel="noopener noreferrer" className="group flex items-center hover:text-white py-1">
                <span>Haier Global Website</span>
                <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-white ml-1.5" />
              </a>
            </li>
            <li>
              <span className="cursor-not-allowed text-slate-400 hover:text-slate-400 flex items-center py-1">
                <span>Privacy Policy</span>
                <Shield className="w-3 h-3 text-slate-500 ml-1.5" />
              </span>
            </li>
            <li>
              <span className="cursor-not-allowed text-slate-400 hover:text-slate-400 flex items-center py-1">
                <span>Terms & Conditions</span>
              </span>
            </li>
            <li>
              <span className="cursor-not-allowed text-slate-400 hover:text-slate-400 flex items-center py-1">
                <span>Contact Corporate Office</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Block */}
      <div className="bg-[#001743] border-t border-blue-950/40 py-6 text-center text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {currentYear} Haier Electronics Group Co., Ltd. All rights reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 transition-colors cursor-not-allowed">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors cursor-not-allowed">Terms & Conditions</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors cursor-not-allowed">Sitemap</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
