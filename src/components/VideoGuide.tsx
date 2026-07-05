import React, { useState } from 'react';
import { Play, Clock, Eye, Sparkles, ArrowRight } from 'lucide-react';
import { VIDEO_CARDS } from '../data';
import { VideoCard } from '../types';
import { motion } from 'motion/react';

interface VideoGuideProps {
  onPlayVideo: (video: VideoCard) => void;
}

export default function VideoGuide({ onPlayVideo }: VideoGuideProps) {
  const [filter, setFilter] = useState<'all' | 'primary' | 'smart'>('all');

  const filteredVideos = VIDEO_CARDS.filter((video) => {
    if (filter === 'all') return true;
    if (filter === 'primary') {
      return ['power-btn', 'cool-mode', 'temp-up', 'temp-down', 'fan-speed', 'vertical-swing', 'horizontal-swing', 'dry-mode'].includes(video.id);
    }
    if (filter === 'smart') {
      return ['self-clean', 'eco-mode', 'sleep-mode', 'extra-function', 'health-mode', 'turbo-quiet'].includes(video.id);
    }
    return true;
  });

  // A helper function to assign unique, beautiful AC remote photos to every single button
  const getRemoteThumbnail = (id: string, index: number) => {
    if (id === 'power-btn') {
      return 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=400&auto=format&fit=crop';
    }
    // Array of high quality AC Remote Control related Unsplash URLs
    const remoteImages = [
      'https://images.unsplash.com/photo-1585338107529-13afc5f02586?q=80&w=400&auto=format&fit=crop', // White sleek AC remote
      'https://images.unsplash.com/photo-1621905252507-b354bc25edac?q=80&w=400&auto=format&fit=crop', // Hand operating AC remote
      'https://images.unsplash.com/photo-1591181520189-abbe073ffaa1?q=80&w=400&auto=format&fit=crop', // AC with controller setup
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop', // Air conditioning controller panel
      'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=400&auto=format&fit=crop', // Smart temperature control remote
    ];
    
    // Cycle through images and append a signature unique to the button's ID for smooth rendering
    const baseImg = remoteImages[index % remoteImages.length];
    return `${baseImg}&sig=remote_btn_${id}`;
  };

  return (
    <section id="video-guide" className="w-full bg-slate-50 pt-4 sm:pt-5 md:pt-6 pb-16 sm:pb-20 border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#0066FF]/10 text-[#0066FF] text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>Interactive AC Buttons Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-800">
              AC Remote functions
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5 font-medium">
              Explore and master every function of your Air Conditioner controller easily.
            </p>
          </div>
        </div>

        {/* Filter Pill Tabs */}
        <div className="flex items-center space-x-2.5 mb-8 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: 'All Buttons (19)' },
            { id: 'primary', label: 'Primary Controls' },
            { id: 'smart', label: 'Smart Functions' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#0066FF] text-white shadow-md shadow-[#0066FF]/15'
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Responsive Left-Right Grid (Styled elegantly like Product Support's manual & guidelines) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">
          {filteredVideos.map((video, index) => {
            const thumbnailSrc = getRemoteThumbnail(video.id, index);
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.35), ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between bg-white rounded-[20px] sm:rounded-[24px] border border-slate-100 p-4 sm:p-5 md:p-6 shadow-[0_4px_20px_-4px_rgba(0,102,255,0.03)] hover:shadow-[0_16px_36px_rgba(0,102,255,0.08)] hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 w-full"
              >
                {/* Top Section: Elegant Rounded Square Thumbnail & Text */}
                <div className="flex flex-col items-start w-full">
                  
                  {/* Square with Rounded Corners AC Remote Image Thumbnail */}
                  <div className="relative w-full sm:w-[168px] h-[95px] sm:h-[125px] rounded-[14px] sm:rounded-[16px] overflow-hidden border border-slate-100 bg-slate-50 shadow-inner flex-shrink-0 mb-3 sm:mb-4">
                    <img
                      src={thumbnailSrc}
                      alt={video.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Micro overlay with white mini play triangle */}
                    <div className="absolute inset-0 bg-slate-950/15 flex items-center justify-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 text-[#0066FF] flex items-center justify-center shadow-md">
                        <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current translate-x-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Text details */}
                  <div className="w-full">
                    <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-extrabold text-slate-800 tracking-tight leading-snug line-clamp-1">
                      {video.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] md:text-xs text-slate-450 font-medium mt-1 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {video.subtitle}
                    </p>
                  </div>
                </div>

                {/* Spacing Divider line exactly like support */}
                <div className="border-t border-slate-100/70 my-3 sm:my-4 w-full" />

                {/* Bottom Section: Single Action Button */}
                <div className="w-full mt-auto">
                  
                  {/* Primary Watch Video Button (Filled Blue) */}
                  <button
                    onClick={() => onPlayVideo(video)}
                    className="flex items-center justify-center space-x-1 sm:space-x-1.5 h-8 sm:h-10.5 bg-[#0066FF] text-white font-bold text-[10px] sm:text-xs md:text-sm rounded-[10px] sm:rounded-[12px] hover:bg-[#0052CC] active:scale-[0.98] transition-all shadow-sm cursor-pointer w-full"
                  >
                    <Play className="w-3.5 h-3.5 fill-current flex-shrink-0" />
                    <span className="truncate">Watch Video</span>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
