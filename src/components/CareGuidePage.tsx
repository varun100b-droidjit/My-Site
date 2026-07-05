import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Wind, 
  Sparkles, 
  Settings, 
  Wrench, 
  ChevronDown, 
  Flame, 
  Power, 
  Thermometer, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

interface CareGuidePageProps {
  onBack: () => void;
}

export default function CareGuidePage({ onBack }: CareGuidePageProps) {
  const [openCardId, setOpenCardId] = useState<number | null>(1); // Start with Card 1 open by default for rich content presentation

  const toggleCard = (id: number) => {
    setOpenCardId(openCardId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F5FCF9] to-[#EAF4FF] font-sans antialiased pb-20">
      {/* Premium Sub-Header Navigation */}
      <div className="sticky top-0 z-30 backdrop-blur-md bg-white/80 border-b border-[#DCE8F7] px-4 py-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-[#0066FF] hover:text-[#0047BB] transition-colors focus:outline-none group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Back to Support Home</span>
          </button>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded">
            Interactive Guide
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-8">
        {/* Header Block */}
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight leading-none"
          >
            How to Care Your AC
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm sm:text-base text-slate-600 mt-3 max-w-2xl mx-auto font-medium"
          >
            Follow these simple maintenance tips to improve cooling, save electricity and increase AC life.
          </motion.p>
          
          {/* Premium Indoor Split AC Showcase Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 relative rounded-[20px] overflow-hidden border border-[#DCE8F7] shadow-md bg-white p-4 max-w-xl mx-auto"
          >
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop" 
              alt="Haier Premium Split AC" 
              className="w-full h-auto object-cover rounded-[12px] brightness-105"
            />
            <div className="absolute top-4 left-4 bg-[#0066FF] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm">
              Smart Clean Series
            </div>
          </motion.div>
        </div>

        {/* Accordion Layout Grid */}
        <div className="space-y-4 max-w-3xl mx-auto">
          
          {/* CARD 1: Air Filter Clean */}
          <div className="border border-[#DCE8F7] rounded-[20px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header Trigger */}
            <button
              onClick={() => toggleCard(1)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between focus:outline-none cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF4FF] text-[#0066FF] flex items-center justify-center flex-shrink-0">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#0066FF] transition-colors">
                    Air Filter Clean
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    Clean your air filter regularly for better cooling and fresh air.
                  </p>
                </div>
              </div>
              <ChevronDown 
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openCardId === 1 ? 'rotate-180 text-[#0066FF]' : ''}`} 
              />
            </button>

            {/* Expandable Content Area */}
            <AnimatePresence initial={false}>
              {openCardId === 1 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-[#DCE8F7] bg-[#F9FBFE]"
                >
                  <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Left Column: Instructions */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-bold text-[#1F2937]">Air Filter Cleaning</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">
                          Accumulated dust blocks the normal airflow and strains your AC motor. Clean filters allow unobstructed circulation, pure air quality, and maximum efficiency.
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-[#0066FF] uppercase tracking-wider block">How to clean?</span>
                        <ol className="space-y-2 text-xs text-[#1F2937] font-medium">
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">1</span>
                            <span>Switch <strong className="text-[#0066FF]">OFF</strong> the main power to the AC.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">2</span>
                            <span>Lift the front panel of the indoor unit gently.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">3</span>
                            <span>Grasp the filter handles and slide them downward to remove.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">4</span>
                            <span>Wash under running water or clean with a soft vacuum brush.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">5</span>
                            <span>Dry the filters completely in a shaded area (avoid hot sun).</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">6</span>
                            <span>Slide them back into position and click the cover shut.</span>
                          </li>
                        </ol>
                      </div>

                      {/* Info Box */}
                      <div className="p-3.5 bg-[#EAF4FF] border border-[#0066FF]/20 rounded-xl flex items-start space-x-2.5">
                        <span className="text-base flex-shrink-0 mt-0.5">💡</span>
                        <p className="text-xs text-[#0066FF] font-semibold leading-relaxed">
                          Clean every 15 days for better cooling and optimal energy efficiency.
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative rounded-2xl overflow-hidden border border-[#DCE8F7] shadow-sm bg-white">
                      <img 
                        src="https://images.unsplash.com/photo-1581094288338-2314dddb7eed?q=80&w=600&auto=format&fit=crop" 
                        alt="Cleaning AC Air Filter" 
                        className="w-full h-auto aspect-video md:aspect-square object-cover"
                      />
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm border border-slate-100 rounded-lg px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-sm">
                        Step 3: Removing Filters
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CARD 2: AC Run at 24°C */}
          <div className="border border-[#DCE8F7] rounded-[20px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header Trigger */}
            <button
              onClick={() => toggleCard(2)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between focus:outline-none cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF4FF] text-[#0066FF] flex items-center justify-center flex-shrink-0 text-sm font-black">
                  24°
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#0066FF] transition-colors">
                    AC Run at 24°C
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    Maintain 24°C for comfort and energy saving.
                  </p>
                </div>
              </div>
              <ChevronDown 
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openCardId === 2 ? 'rotate-180 text-[#0066FF]' : ''}`} 
              />
            </button>

            {/* Expandable Content Area */}
            <AnimatePresence initial={false}>
              {openCardId === 2 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-[#DCE8F7] bg-[#F9FBFE]"
                >
                  <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Left Column: Benefits */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-bold text-[#1F2937]">Why use 24°C?</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">
                          Setting your thermostat to 24°C instead of lower modes relieves pressure on the compressor, keeps electricity bills controlled, and keeps the ambient humidity beautifully comfortable.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-[#0066FF] uppercase tracking-wider block">Benefits</span>
                        <ul className="space-y-2 text-xs text-[#1F2937] font-semibold">
                          <li className="flex items-center space-x-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                            <span><strong>Lower electricity bill</strong>: Saves 6% energy per increased degree</span>
                          </li>
                          <li className="flex items-center space-x-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                            <span><strong>Better cooling stability</strong>: Keeps compressor speed moderate</span>
                          </li>
                          <li className="flex items-center space-x-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                            <span><strong>Compressor protection</strong>: Prevents rapid cycling and wear</span>
                          </li>
                          <li className="flex items-center space-x-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                            <span><strong>Comfortable temperature</strong>: Fits human metabolic standards ideally</span>
                          </li>
                        </ul>
                      </div>

                      {/* Info Box */}
                      <div className="p-3.5 bg-[#EAF4FF] border border-[#0066FF]/20 rounded-xl flex items-start space-x-2.5">
                        <span className="text-base flex-shrink-0 mt-0.5">💡</span>
                        <p className="text-xs text-[#0066FF] font-semibold leading-relaxed">
                          Standard regulations recommend 24°C as the default, optimal cooling baseline.
                        </p>
                      </div>
                    </div>

                    {/* Right Column: HTML/CSS Illustration of Premium Remote Control */}
                    <div className="flex justify-center p-4">
                      <div className="w-[170px] bg-gradient-to-b from-[#FFFFFF] to-[#EAECEF] border-2 border-slate-300/80 rounded-[32px] p-4 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.1),0_5px_15px_-3px_rgba(0,0,0,0.05)] relative overflow-hidden">
                        {/* Remote Display */}
                        <div className="bg-[#DFEBE2] border border-[#BACCC0] rounded-[16px] p-2.5 text-center shadow-inner relative overflow-hidden">
                          {/* Fine matrix texture */}
                          <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#D2E0D6] opacity-30 pointer-events-none" />
                          
                          {/* LCD Status line */}
                          <div className="flex items-center justify-between text-[7px] text-[#2B3E32] font-black tracking-wider uppercase mb-1">
                            <span>Cool Mode</span>
                            <span className="text-emerald-700 font-extrabold flex items-center gap-0.5">
                              <span className="w-1 h-1 bg-emerald-600 rounded-full animate-ping" />
                              Active
                            </span>
                          </div>

                          {/* LCD Main Temp */}
                          <div className="text-[34px] font-black text-[#1F2C24] font-mono tracking-tighter leading-none my-1 flex items-start justify-center">
                            <span>24</span>
                            <span className="text-base font-extrabold mt-1">°C</span>
                          </div>

                          {/* LCD Indicators */}
                          <div className="flex justify-around text-[6.5px] text-[#4A6352] font-bold mt-1">
                            <span>❄️ COOL</span>
                            <span>🍃 ECO</span>
                            <span>⚡ AUTO</span>
                          </div>
                        </div>

                        {/* Button Deck Grid */}
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {/* Power Button */}
                          <div className="col-span-2 bg-red-500 hover:bg-red-600 active:scale-95 transition-all text-white h-7 rounded-xl flex items-center justify-center shadow-md cursor-pointer">
                            <Power className="w-3.5 h-3.5" />
                          </div>

                          {/* Temp buttons */}
                          <div className="bg-slate-200 hover:bg-slate-300 active:scale-95 transition-all h-6 rounded-lg text-[10px] font-extrabold text-slate-700 flex items-center justify-center cursor-pointer">
                            ▲ TEMP
                          </div>
                          <div className="bg-slate-200 hover:bg-slate-300 active:scale-95 transition-all h-6 rounded-lg text-[10px] font-extrabold text-slate-700 flex items-center justify-center cursor-pointer">
                            ▼ TEMP
                          </div>

                          {/* Mode and fan buttons */}
                          <div className="bg-slate-200 hover:bg-slate-300 active:scale-95 transition-all h-5 rounded-lg text-[7px] font-bold text-slate-600 flex items-center justify-center cursor-pointer">
                            MODE
                          </div>
                          <div className="bg-slate-200 hover:bg-slate-300 active:scale-95 transition-all h-5 rounded-lg text-[7px] font-bold text-slate-600 flex items-center justify-center cursor-pointer">
                            FAN
                          </div>

                          {/* Interactive LED indicator */}
                          <div className="col-span-2 flex items-center justify-center mt-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981] animate-pulse" />
                            <span className="text-[6px] text-slate-400 font-bold ml-1 tracking-wider uppercase">Signal Sent</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CARD 3: Self Clean Every 10 Days */}
          <div className="border border-[#DCE8F7] rounded-[20px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header Trigger */}
            <button
              onClick={() => toggleCard(3)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between focus:outline-none cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF4FF] text-[#0066FF] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#0066FF] transition-colors">
                    Self Clean Every 10 Days
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    Use Self Clean mode to remove moisture and bacteria.
                  </p>
                </div>
              </div>
              <ChevronDown 
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openCardId === 3 ? 'rotate-180 text-[#0066FF]' : ''}`} 
              />
            </button>

            {/* Expandable Content Area */}
            <AnimatePresence initial={false}>
              {openCardId === 3 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-[#DCE8F7] bg-[#F9FBFE]"
                >
                  <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Left Column: Explanation */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-bold text-[#1F2937]">Self Clean Feature</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">
                          Haier's advanced patented Self-Clean technology freezes moisture on the evaporator coils, locking in dirt and micro-pollutants. Then, it melts the ice, washing away bacteria cleanly through the drain pipes.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-[#0066FF] uppercase tracking-wider block">Instructions</span>
                        <ol className="space-y-2 text-xs text-[#1F2937] font-medium">
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">1</span>
                            <span>Press the <strong>Self Clean</strong> button on your remote control.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">2</span>
                            <span>The unit automatically stops normal air blowing and displays <strong>"CL"</strong>.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">3</span>
                            <span>Wait 20-30 minutes for the deep frosting, melting, and sanitizing to complete.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">4</span>
                            <span>The unit will sound a beep confirmation and go back to standby automatically.</span>
                          </li>
                        </ol>
                      </div>

                      {/* Info Box */}
                      <div className="p-3.5 bg-[#EAF4FF] border border-[#0066FF]/20 rounded-xl flex items-start space-x-2.5">
                        <span className="text-base flex-shrink-0 mt-0.5">💡</span>
                        <p className="text-xs text-[#0066FF] font-semibold leading-relaxed">
                          Running Self Clean twice a month avoids damp mildew odors completely.
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative rounded-2xl overflow-hidden border border-[#DCE8F7] shadow-sm bg-white">
                      <img 
                        src="https://images.unsplash.com/photo-1563161402-8411cf22c400?q=80&w=600&auto=format&fit=crop" 
                        alt="AC Self Clean coil frost cycle" 
                        className="w-full h-auto aspect-video md:aspect-square object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                        <div className="text-white">
                          <span className="text-[9px] font-extrabold uppercase bg-[#0066FF] px-2 py-0.5 rounded tracking-wider">Patented Frost Tech</span>
                          <p className="text-[11px] font-bold mt-1 text-white/95">Cleans dust at a micro level</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CARD 4: Outdoor Condenser Clean */}
          <div className="border border-[#DCE8F7] rounded-[20px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300">
            {/* Header Trigger */}
            <button
              onClick={() => toggleCard(4)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between focus:outline-none cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF4FF] text-[#0066FF] flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#0066FF] transition-colors">
                    Outdoor Condenser Clean
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    Keep the outdoor condenser free from dust and leaves.
                  </p>
                </div>
              </div>
              <ChevronDown 
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openCardId === 4 ? 'rotate-180 text-[#0066FF]' : ''}`} 
              />
            </button>

            {/* Expandable Content Area */}
            <AnimatePresence initial={false}>
              {openCardId === 4 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden border-t border-[#DCE8F7] bg-[#F9FBFE]"
                >
                  <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    {/* Left Column: Safety & Care */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-bold text-[#1F2937]">Outdoor Unit Care</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">
                          The outdoor unit releases heat extracted from your room. Dust build-up on the condenser fins blocks air exchange, forcing the compressor to consume high power.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-[#0066FF] uppercase tracking-wider block">Instructions & Safety</span>
                        <ol className="space-y-2 text-xs text-[#1F2937] font-medium">
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">⚠️</span>
                            <span><strong>Power Off</strong>: Disconnect the power circuit completely.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">2</span>
                            <span>Clear dry grass, twigs, or bags from around the unit.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-[#EAF4FF] text-[#0066FF] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">3</span>
                            <span>Spray water gently onto the metal grids (condenser fins) to rinse dust.</span>
                          </li>
                          <li className="flex items-start">
                            <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mr-2.5 mt-0.5">⚠️</span>
                            <span><strong>Avoid</strong> high-pressure washers, which can bend the thin fins.</span>
                          </li>
                        </ol>
                      </div>

                      {/* Info Box */}
                      <div className="p-3.5 bg-[#EAF4FF] border border-[#0066FF]/20 rounded-xl flex items-start space-x-2.5">
                        <span className="text-base flex-shrink-0 mt-0.5">💡</span>
                        <p className="text-xs text-[#0066FF] font-semibold leading-relaxed">
                          Clean outdoor units lead to faster cooling and prevent overheat shut-offs.
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative rounded-2xl overflow-hidden border border-[#DCE8F7] shadow-sm bg-white">
                      <img 
                        src="https://images.unsplash.com/photo-1621905252507-b354bc25edac?q=80&w=600&auto=format&fit=crop" 
                        alt="Technician cleaning outdoor AC unit" 
                        className="w-full h-auto aspect-video md:aspect-square object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-red-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
                        Turn Off Power First
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Brand Assurance Section */}
        <div className="mt-12 text-center text-xs text-slate-400 font-medium">
          <p>Need deep maintenance? Our certified professionals are just a click away.</p>
          <button 
            onClick={onBack}
            className="mt-3 inline-flex items-center space-x-1 px-4 py-2 bg-[#EAF4FF] hover:bg-[#0066FF]/10 text-[#0066FF] font-bold rounded-full transition-all cursor-pointer"
          >
            <span>Book Certified Service</span>
          </button>
        </div>
      </div>
    </div>
  );
}
