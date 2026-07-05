import React from 'react';
import { Headphones } from 'lucide-react';
import { SUPPORT_CARDS } from '../data';
import { motion } from 'motion/react';

export default function CustomerCareCard() {
  const card = SUPPORT_CARDS.find((c) => c.id === 'customer-care');

  if (!card) return null;

  return (
    <section id="customer-care-section" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 md:pb-24">
      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          id="customer-care-card"
          className="flex flex-col justify-between bg-white rounded-[22px] border border-slate-100 p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(0,71,187,0.06)] hover:shadow-[0_20px_40px_-10px_rgba(0,71,187,0.12)] hover:-translate-y-1 transition-all duration-300 w-full max-w-2xl"
        >
          {/* Header Content */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-5 border-b border-slate-100">
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shadow-inner">
                <Headphones className="w-6 h-6" />
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 leading-relaxed">
                {card.description}
              </p>
            </div>
          </div>

          {/* Helpline Numbers & Support Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Phone Contacts */}
            <div className="space-y-3">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Helpline Numbers</span>
              <div className="flex flex-col gap-2.5">
                {card.phoneNumbers?.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="flex items-center justify-between px-4 h-11 bg-blue-50/50 hover:bg-blue-100/50 text-haier-blue font-bold text-xs sm:text-sm rounded-[10px] transition-all cursor-pointer border border-blue-100/30 group"
                  >
                    <span>{phone}</span>
                    <span className="text-[10px] bg-haier-blue/10 text-haier-blue px-2 py-0.5 rounded font-bold uppercase group-hover:bg-haier-blue group-hover:text-white transition-colors">Call</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Email & Timings */}
            <div className="flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1.5">Email Support</span>
                <a
                  href={`mailto:${card.email}`}
                  className="inline-flex items-center text-sm sm:text-base font-bold text-haier-blue hover:underline break-all"
                >
                  {card.email}
                </a>
              </div>
              
              <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-0.5">Availability</span>
                <span className="text-xs sm:text-sm font-bold text-slate-700">
                  {card.timings}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
