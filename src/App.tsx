import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MainFloatingCard from './components/MainFloatingCard';
import ProductSupport from './components/ProductSupport';
import VideoGuide from './components/VideoGuide';
import CustomerCareCard from './components/CustomerCareCard';
import PremiumCareCard from './components/PremiumCareCard';
import Footer from './components/Footer';

// Modals
import WifiGuideModal from './components/WifiGuideModal';
import VideoPlayerModal from './components/VideoPlayerModal';
import DocViewerModal from './components/DocViewerModal';
import DownloadAppModal from './components/DownloadAppModal';
import CareGuidePage from './components/CareGuidePage';

// Types & Icons
import { VideoCard } from './types';
import { ArrowUp, Eye, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Modal visibility states
  const [isWifiGuideOpen, setIsWifiGuideOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [activePdfId, setActivePdfId] = useState<string | null>(null);
  const [activePdfTitle, setActivePdfTitle] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoCard | null>(null);
  const [isCareGuidePageActive, setIsCareGuidePageActive] = useState(false);

  // Scroll to top visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      // Simple intersection fade-up activator
      const fadeElements = document.querySelectorAll('.fade-up');
      fadeElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.88) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans selection:bg-haier-blue-light selection:text-haier-blue antialiased">
      {/* HEADER Component */}
      <Header />

      <AnimatePresence mode="wait">
        {isCareGuidePageActive ? (
          <motion.div
            key="care-guide-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <CareGuidePage onBack={() => setIsCareGuidePageActive(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="home-page"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* HERO Section */}
            <Hero />

            {/* FLOATING CARD Component: WiFi actions */}
            <MainFloatingCard 
              onOpenWifiGuide={() => setIsWifiGuideOpen(true)}
              onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
            />

            {/* PRODUCT SUPPORT CARDS Grid with scroll fade-up */}
            <div className="fade-up">
              <ProductSupport 
                onViewPdf={(id, title) => {
                  setActivePdfId(id);
                  setActivePdfTitle(title);
                }}
                onDownloadPdf={(id, title) => {
                  setActivePdfId(id);
                  setActivePdfTitle(title);
                }}
              />
            </div>

            {/* PREMIUM CARE CARD SECTION */}
            <div className="fade-up">
              <PremiumCareCard 
                onOpenGuide={() => {
                  setIsCareGuidePageActive(true);
                  window.scrollTo({ top: 0, behavior: 'instant' as any });
                }}
              />
            </div>

            {/* VIDEO TUTORIALS Grid with scroll fade-up */}
            <div className="fade-up">
              <VideoGuide 
                onPlayVideo={(video) => setActiveVideo(video)}
              />
            </div>

            {/* CUSTOMER CARE Details Section */}
            <div className="fade-up">
              <CustomerCareCard />
            </div>

            {/* Interactive FAQ / Safety Notice Banner before footer */}
            <section className="bg-white border-t border-b border-slate-100 py-12 px-4 sm:px-6 md:px-8">
              <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-haier-blue-light/50 to-blue-50/30 p-6 sm:p-8 rounded-2xl border border-haier-blue-light/50 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-haier-blue text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                    <ShieldCheck className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-800 flex items-center">
                      Haier Certified Safety Assurance
                      <span className="ml-2 text-[9px] font-extrabold bg-blue-500/10 text-haier-blue px-1.5 py-0.5 rounded uppercase">Verified</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                      Our operations conform to standard refrigeration certifications. Our technicians use sterilized vacuum pumps and genuine copper replacement rods for all smart split AC installation work.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setActivePdfId('safety-standards');
                    setActivePdfTitle('Safety & Standard Regulatory Act');
                  }}
                  className="flex-shrink-0 inline-flex items-center space-x-1.5 px-4.5 py-2.5 bg-haier-blue hover:bg-haier-blue-dark text-white text-xs font-semibold rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Review Standards</span>
                </button>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER Component */}
      <Footer />

      {/* INTERACTIVE MODALS */}
      
      {/* 1. WiFi Connection slideshow modal */}
      <WifiGuideModal 
        isOpen={isWifiGuideOpen} 
        onClose={() => setIsWifiGuideOpen(false)} 
      />

      {/* 2. Custom Video Player overlay stream */}
      <VideoPlayerModal 
        video={activeVideo} 
        onClose={() => setActiveVideo(null)} 
        onSelectVideo={(video) => setActiveVideo(video)}
      />

      {/* 3. Simulated Document Reader (PDF view) */}
      <DocViewerModal 
        id={activePdfId} 
        title={activePdfTitle} 
        onClose={() => {
          setActivePdfId(null);
          setActivePdfTitle(null);
        }} 
      />

      {/* 4. Download App Modal */}
      <DownloadAppModal 
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

      {/* SCROLL TO TOP FLOATING NAV */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-haier-blue text-white flex items-center justify-center shadow-lg hover:bg-haier-blue-dark hover:scale-110 active:scale-95 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
