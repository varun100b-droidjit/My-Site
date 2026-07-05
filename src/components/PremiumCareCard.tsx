import React from 'react';
import { Wrench, ArrowRight, Leaf, Snowflake, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface PremiumCareCardProps {
  onOpenGuide: () => void;
}

export default function PremiumCareCard({ onOpenGuide }: PremiumCareCardProps) {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-2 pb-2 md:pt-4 md:pb-3">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full bg-gradient-to-br from-white via-[#F5FCF8] to-[#E6F7ED] border border-[#D1F2DD] rounded-[20px] shadow-[0_10px_30px_rgba(46,125,50,0.06)] overflow-hidden p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:h-[340px] gap-6 lg:gap-8"
        id="premium-care-card"
      >
        {/* Ambient Premium Healthy Glows */}
        <div className="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-emerald-200/30 blur-3xl pointer-events-none z-0" />
        <div className="absolute left-1/4 top-0 w-60 h-60 rounded-full bg-teal-100/40 blur-3xl pointer-events-none z-0" />
        <div className="absolute left-10 bottom-5 w-44 h-44 rounded-full bg-cyan-100/30 blur-2xl pointer-events-none z-0" />

        {/* Dynamic Floating Leaves & Air Wave Particles (Healthy GIF Effect) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {/* Wave/Glow lines pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.06] text-emerald-600" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>

          {/* Leaf 1 */}
          <motion.div
            className="absolute text-emerald-500/25 text-emerald-400"
            initial={{ x: '10%', y: '110%', rotate: 0, scale: 0.8 }}
            animate={{
              y: '-20%',
              x: ['10%', '15%', '8%'],
              rotate: 360,
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ left: '5%' }}
          >
            <Leaf className="w-5 h-5 fill-current" />
          </motion.div>

          {/* Leaf 2 */}
          <motion.div
            className="absolute text-emerald-500/20"
            initial={{ x: '80%', y: '110%', rotate: 45, scale: 0.6 }}
            animate={{
              y: '-20%',
              x: ['80%', '72%', '85%'],
              rotate: -360,
              scale: [0.6, 0.9, 0.6],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
              delay: 3
            }}
            style={{ left: '10%' }}
          >
            <Leaf className="w-4 h-4 fill-current" />
          </motion.div>

          {/* Leaf 3 */}
          <motion.div
            className="absolute text-teal-500/15"
            initial={{ x: '45%', y: '110%', rotate: -20, scale: 0.7 }}
            animate={{
              y: '-20%',
              x: ['45%', '50%', '42%'],
              rotate: 180,
              scale: [0.7, 1.1, 0.7],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
              delay: 7
            }}
            style={{ left: '25%' }}
          >
            <Leaf className="w-4.5 h-4.5 fill-current" />
          </motion.div>

          {/* Sparkly pure air nodes */}
          <motion.div 
            className="absolute w-2 h-2 bg-emerald-400/40 rounded-full"
            animate={{ y: [300, -20], x: [200, 220, 190], scale: [0.5, 1.2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeOut" }}
            style={{ left: '40%', bottom: 0 }}
          />
          <motion.div 
            className="absolute w-1.5 h-1.5 bg-cyan-300/50 rounded-full"
            animate={{ y: [320, -20], x: [500, 480, 520], scale: [0.5, 1, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeOut", delay: 2 }}
            style={{ left: '30%', bottom: 0 }}
          />
        </div>

        {/* Left/Main Side - Content & Features */}
        <div className="flex-1 flex flex-col justify-between h-full z-10">
          {/* Main Top Header Block */}
          <div>
            {/* Heading - 42px Bold on Desktop */}
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[42px] font-bold text-[#1F2937] leading-none tracking-tight">
              How to Care Your AC
            </h2>

            {/* Description - 18px Medium on Desktop */}
            <p className="text-xs sm:text-sm lg:text-[15px] xl:text-[18px] text-[#6B7280] font-medium mt-2 lg:mt-3 max-w-3xl leading-relaxed">
              Keep your Haier Air Conditioner clean and properly maintained for healthier air, better cooling performance, lower electricity bills, and a longer product lifespan.
            </p>
          </div>

          {/* Premium Feature Rows */}
          <div className="grid grid-cols-2 gap-3 mt-4 lg:mt-6">
            <div className="flex items-center space-x-2 p-2.5 rounded-[10px] bg-white/60 border border-slate-100/50 backdrop-blur-sm shadow-sm h-16">
              <div className="w-7 h-7 rounded-full bg-[#EAF4FF] flex items-center justify-center flex-shrink-0">
                <Leaf className="w-4 h-4 text-[#3CB371]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1F2937]">Clean Air</h4>
                <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">Ensures pure airflow</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 p-2.5 rounded-[10px] bg-white/60 border border-slate-100/50 backdrop-blur-sm shadow-sm h-16">
              <div className="w-7 h-7 rounded-full bg-[#EAF4FF] flex items-center justify-center flex-shrink-0">
                <Snowflake className="w-4 h-4 text-[#005BFF]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1F2937]">Better Cooling</h4>
                <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">Optimizes dispersion</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 p-2.5 rounded-[10px] bg-white/60 border border-slate-100/50 backdrop-blur-sm shadow-sm h-16">
              <div className="w-7 h-7 rounded-full bg-[#EAF4FF] flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1F2937]">Energy Efficient</h4>
                <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">Cuts electricity bills</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 p-2.5 rounded-[10px] bg-white/60 border border-slate-100/50 backdrop-blur-sm shadow-sm h-16">
              <div className="w-7 h-7 rounded-full bg-[#EAF4FF] flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#3CB371]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1F2937]">Longer Life</h4>
                <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">Protects compressor</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Guide Button - BG #005BFF, Typography 18px Semi-Bold */}
        <div className="flex-shrink-0 w-full lg:w-auto lg:self-center z-10">
          <motion.button
            onClick={onOpenGuide}
            whileHover={{ scale: 1.04, backgroundColor: '#0047CC' }}
            whileTap={{ scale: 0.96 }}
            animate={{ 
              boxShadow: [
                "0 4px 10px rgba(0, 91, 255, 0.2)",
                "0 4px 20px rgba(0, 91, 255, 0.45)",
                "0 4px 10px rgba(0, 91, 255, 0.2)"
              ]
            }}
            transition={{
              boxShadow: {
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              },
              scale: { duration: 0.2 },
              backgroundColor: { duration: 0.2 }
            }}
            className="group inline-flex items-center justify-between w-full lg:min-w-[210px] h-[52px] bg-[#005BFF] text-white text-[18px] font-semibold rounded-[8px] px-6 transition-colors duration-300 active:scale-95 cursor-pointer gap-3"
          >
            <span>Check Guidelines</span>
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-300 flex-shrink-0" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
