import React, { useState } from 'react';
import { X, ChevronRight, ChevronLeft, Wifi, CheckCircle2, AlertCircle } from 'lucide-react';
import { WIFI_STEPS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface WifiGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WifiGuideModal({ isOpen, onClose }: WifiGuideModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSimulatingPairing, setIsSimulatingPairing] = useState(false);
  const [pairingProgress, setPairingProgress] = useState(0);
  const [pairingComplete, setPairingComplete] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < WIFI_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Start pairing simulation
      setCurrentStep((prev) => prev + 1);
      startPairingSimulation();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setPairingComplete(false);
      setPairingProgress(0);
    }
  };

  const startPairingSimulation = () => {
    setIsSimulatingPairing(true);
    setPairingProgress(0);
    setPairingComplete(false);

    const interval = setInterval(() => {
      setPairingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSimulatingPairing(false);
          setPairingComplete(true);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const resetModal = () => {
    setCurrentStep(0);
    setIsSimulatingPairing(false);
    setPairingProgress(0);
    setPairingComplete(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={resetModal}
          className="fixed inset-0 bg-black"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden z-10 border border-slate-100 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-haier-blue-light text-haier-blue flex items-center justify-center">
                <Wifi className="w-4.5 h-4.5" />
              </div>
              <span className="font-bold text-slate-800 text-sm sm:text-base">WiFi Connection Assistant</span>
            </div>
            <button
              onClick={resetModal}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 flex-1 min-h-[280px] flex flex-col justify-center">
            {currentStep < WIFI_STEPS.length ? (
              /* Normal Step slideshow */
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Step Pill */}
                <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold bg-haier-blue-light text-haier-blue rounded-full">
                  STEP {WIFI_STEPS[currentStep].step} OF {WIFI_STEPS.length}
                </span>

                <h3 className="text-lg font-bold text-slate-800">
                  {WIFI_STEPS[currentStep].title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                  {WIFI_STEPS[currentStep].description}
                </p>

                {/* Illustrated Guidance Layout */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-center space-x-4 min-h-[100px] mt-2">
                  {currentStep === 0 && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-emerald-500">📥 APP STORE / GOOGLE PLAY</span>
                      <p className="text-xs text-slate-400 font-medium">Search: "HaiSmart"</p>
                    </div>
                  )}
                  {currentStep === 1 && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-amber-500">🎮 REMOTE COMBINATION</span>
                      <p className="text-xs text-slate-400 font-medium">COOL + WIND keys simultaneously for 5 seconds</p>
                    </div>
                  )}
                  {currentStep === 2 && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-haier-blue">➕ DEVICE REGISTER</span>
                      <p className="text-xs text-slate-400 font-medium">Tap upper-right plus (+) &gt; Smart Air Conditioner</p>
                    </div>
                  )}
                  {currentStep === 3 && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-blue-500">📶 CONNECTION HOTSPOT</span>
                      <p className="text-xs text-slate-400 font-medium">Connect to network starting with "HAIER-XXXX"</p>
                    </div>
                  )}
                  {currentStep === 4 && (
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-bold text-violet-500">🔒 HOME ROUTER PAIRING</span>
                      <p className="text-xs text-slate-400 font-medium">Use 2.4GHz WiFi only. (5GHz routers not supported)</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              /* Pairing & Success State */
              <div className="text-center space-y-6 py-4">
                {isSimulatingPairing && (
                  <div className="space-y-4">
                    <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                      <div className="absolute inset-0 rounded-full border-4 border-haier-blue border-t-transparent animate-spin" />
                      <Wifi className="w-8 h-8 text-haier-blue animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800">Pairing with Air Conditioner...</h4>
                      <p className="text-xs text-slate-400 font-semibold">Please wait near the device</p>
                    </div>
                    <div className="max-w-xs mx-auto">
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-haier-blue transition-all duration-150" 
                          style={{ width: `${pairingProgress}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 mt-1 block">{pairingProgress}% Completed</span>
                    </div>
                  </div>
                )}

                {pairingComplete && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800 text-base">WiFi Successfully Connected!</h4>
                      <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto">
                        Your Haier Smart AC is now ready for mobile monitoring, smart schedules, and remote operation.
                      </p>
                    </div>
                    
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 border border-amber-100 rounded-lg text-amber-600 text-[10px] font-bold max-w-xs text-left mx-auto">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Always keep your home Wi-Fi router active to maintain connection.</span>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center space-x-1 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            {/* Stepper Dots Indicator */}
            <div className="flex items-center space-x-1.5">
              {WIFI_STEPS.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentStep === idx 
                      ? 'w-4 bg-haier-blue' 
                      : currentStep > idx 
                        ? 'w-1.5 bg-haier-blue/50' 
                        : 'w-1.5 bg-slate-200'
                  }`}
                />
              ))}
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentStep >= WIFI_STEPS.length ? 'w-4 bg-emerald-500' : 'w-1.5 bg-slate-200'
                }`}
              />
            </div>

            {/* Next / Close Button */}
            {pairingComplete ? (
              <button
                onClick={resetModal}
                className="px-5 py-2 text-xs font-semibold bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-sm cursor-pointer"
              >
                Done
              </button>
            ) : isSimulatingPairing ? (
              <button
                disabled
                className="px-5 py-2 text-xs font-semibold bg-slate-200 text-slate-400 rounded-lg cursor-not-allowed"
              >
                Linking...
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex items-center space-x-1 px-4 py-2 text-xs font-semibold rounded-lg bg-haier-blue text-white hover:bg-haier-blue-dark shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>{currentStep === WIFI_STEPS.length - 1 ? 'Pair Device' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
