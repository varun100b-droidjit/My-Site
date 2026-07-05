import React from 'react';
import { BookOpen, Recycle, Video, ShieldAlert, Headphones, Eye, FileDown } from 'lucide-react';
import { SupportCard } from '../types';
import { SUPPORT_CARDS } from '../data';
import { motion } from 'motion/react';

interface ProductSupportProps {
  onViewPdf: (id: string, title: string) => void;
  onDownloadPdf: (id: string, title: string) => void;
}

export default function ProductSupport({ onViewPdf, onDownloadPdf }: ProductSupportProps) {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'blue-circular':
        return (
          <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-haier-blue shadow-inner">
            <BookOpen className="w-6 h-6" />
          </div>
        );
      case 'green-circular':
        return (
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
            <Recycle className="w-6 h-6" />
          </div>
        );
      case 'purple-circular':
        return (
          <div className="w-14 h-14 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shadow-inner">
            <Video className="w-6 h-6" />
          </div>
        );
      case 'orange-shield':
        return (
          <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-inner">
            <ShieldAlert className="w-6 h-6" />
          </div>
        );
      case 'blue-headphone':
        return (
          <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shadow-inner">
            <Headphones className="w-6 h-6" />
          </div>
        );
      default:
        return null;
    }
  };

  const horizontalCards = SUPPORT_CARDS.filter(c => c.id !== 'customer-care');

  return (
    <section id="product-support" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-2">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-3.5 sm:mb-4.5">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-800">
          Product Support
        </h2>
        <div className="w-16 h-1 bg-haier-blue mx-auto mt-2 rounded-full" />
      </div>

      {/* Horizontal Cards (User Manual, E-Waste, Installation Video & Warranty) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8 mb-2 sm:mb-3">
        {horizontalCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between bg-white rounded-[20px] sm:rounded-[22px] border border-slate-100 p-3 sm:p-5 md:p-6 shadow-[0_4px_20px_-4px_rgba(0,71,187,0.04)] hover:shadow-[0_12px_30px_-8px_rgba(0,71,187,0.08)] hover:-translate-y-1 transition-all duration-300 w-full gap-4 sm:gap-5"
          >
            {/* Left/Main Side: Icon & Details */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-3 sm:gap-5 flex-1 min-w-0">
              {/* Icon */}
              <div className="flex-shrink-0 scale-90 sm:scale-100 origin-left">
                {getIcon(card.iconType)}
              </div>

              {/* Text info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-800 tracking-tight leading-snug">
                  {card.title}
                </h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-500 font-medium mt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {card.description}
                </p>
              </div>
            </div>

            {/* Right Side: Action Buttons */}
            <div className="flex flex-col gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 w-full lg:w-[150px] xl:w-[180px] flex-shrink-0">
              {/* Download Button (Filled #0047BB) */}
              <button
                onClick={() => onDownloadPdf(card.id, card.title)}
                className="flex items-center justify-center space-x-1 sm:space-x-1.5 h-8 sm:h-11 bg-haier-blue text-white font-semibold text-[10px] sm:text-xs md:text-sm rounded-[8px] sm:rounded-[10px] hover:bg-haier-blue-dark active:scale-[0.98] transition-all shadow-sm cursor-pointer w-full"
              >
                <FileDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">Download PDF</span>
              </button>

              {/* View Button (Outlined #0047BB / White BG) */}
              <button
                onClick={() => onViewPdf(card.id, card.title)}
                className="flex items-center justify-center space-x-1 sm:space-x-1.5 h-8 sm:h-11 bg-white border border-haier-blue text-haier-blue font-semibold text-[10px] sm:text-xs md:text-sm rounded-[8px] sm:rounded-[10px] hover:bg-haier-blue hover:text-white active:scale-[0.98] transition-all cursor-pointer w-full"
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">View PDF</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
