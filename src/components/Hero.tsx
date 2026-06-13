import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Building2, MapPin, Layers } from 'lucide-react';

interface HeroProps {
  onViewPortfolio: () => void;
  onBookConsultation: () => void;
}

export default function Hero({ onViewPortfolio, onBookConsultation }: HeroProps) {
  // Safe state to toggle or drag before/after
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isSliding) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pb-24 bg-stone-100 flex items-center overflow-hidden">
      {/* Decorative earthy ambient blur elements */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-forest-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-wood-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Brand copy copy space (Left column - 7 columns wide on big screens) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Tag/Badge line */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center self-start bg-forest-50 text-forest-900 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-forest-100"
            >
              <Sparkles className="w-3.5 h-3.5 mr-2 text-forest-400" />
              <span>Premium 3D Landscape Visualization & Design</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-forest-950 tracking-tight leading-[1.1]"
            >
              Transform Your <br />
              <span className="text-forest-400">Outdoor Space</span> <br />
              Into Art
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-stone-700 text-base sm:text-lg max-w-xl font-normal leading-relaxed"
            >
              Bespoke landscape design and precision 3D architectural visualizations. We bridge the gap between imagination and earth.
            </motion.p>

            {/* Key benefits list (Horizontal/Grid bullet proof points) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-y-3.5 gap-x-4 pt-2 border-t border-stone-200 pb-4 max-w-lg text-sm text-stone-700"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-wood-500" />
                <span>Bespoke 3D Architectural Plans</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-forest-900" />
                <span>Professional Plant Curation</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-forest-900" />
                <span>Expert All-Season Maintenance</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-wood-500" />
                <span>Fully Insured & Certified</span>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-1"
            >
              <button
                onClick={onBookConsultation}
                className="flex items-center justify-center space-x-2 font-bold text-sm text-stone-50 bg-forest-900 hover:bg-forest-600 px-8 py-4 rounded-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onViewPortfolio}
                className="flex items-center justify-center space-x-1.5 font-bold text-sm text-forest-900 bg-transparent hover:bg-forest-950/5 border-2 border-forest-900 px-8 py-4 rounded-sm transition-all"
              >
                <span>View Portfolio Gallery</span>
              </button>
            </motion.div>
          </div>

          {/* Interactive visual slider representation (Right column - 5 columns wide) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 w-full flex flex-col items-center"
          >
            <div className="w-full max-w-md bg-stone-50 shadow-2xl rounded-3xl p-4 border border-stone-200/75 relative">
              
              {/* Top info badge */}
              <div className="flex items-center justify-between mb-3 px-2">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">Live Design Concept</span>
                </div>
                <div className="flex items-center space-x-1 text-xs text-forest-900 bg-forest-50 px-2.5 py-1 rounded-full border border-forest-100">
                  <Layers className="w-3.5 h-3.5 text-[#b57452]" />
                  <span className="font-extrabold text-[10px]">BLUEPRINT INTERACTIVE SLIDER</span>
                </div>
              </div>

              {/* Slider Wrap */}
              <div
                className="relative overflow-hidden w-full h-[280px] sm:h-[340px] rounded-2xl select-none cursor-ew-resize group/slider border border-stone-300 shadow-inner"
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                onMouseDown={() => { setIsSliding(true); }}
                onMouseUp={() => { setIsSliding(false); }}
                onMouseLeave={() => { setIsSliding(false); }}
                onMouseDownCapture={() => { setIsSliding(true); }}
                onTouchStart={() => { setIsSliding(true); }}
                onTouchEnd={() => { setIsSliding(false); }}
              >
                {/* Underlay Image: After (Finished luxury beautiful landscaped sanctuary) */}
                <img
                  src="https://images.unsplash.com/photo-1558904541-efa8c1a68fc6?auto=format&fit=crop&w=800&q=80"
                  alt="After Beautiful Medamidula Landscape Design"
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating after label */}
                <div className="absolute right-4 bottom-4 bg-stone-900/70 text-stone-50 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider select-none z-10 pointer-events-none border border-stone-500/20 backdrop-blur-xs">
                  Finished Oasis
                </div>

                {/* Overlay Image: Before / Custom 3D wireframe render styled drawing (Simulated using elegant blue overlay and sketch architecture) */}
                <div
                  className="absolute inset-0 w-full h-full object-cover transition-all"
                  style={{
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                    alt="Before State 3D Plan Blueprint Drawing"
                    className="absolute inset-0 w-full h-full object-cover filter contrast-125 saturate-50"
                    referrerPolicy="no-referrer"
                  />
                  {/* Styled Architectural Blue Grid Overlay block */}
                  <div className="absolute inset-0 bg-blue-900/30 mix-blend-color animate-pulse pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#142a20]/40 to-blue-900/40 pointer-events-none" />
                  
                  {/* 3D Blueprint technical coordinates or blueprint lines drawing */}
                  <div className="absolute top-4 left-4 border-l border-t border-sky-400/40 w-12 h-12 pointer-events-none" />
                  <div className="absolute bottom-4 left-4 border-l border-b border-sky-400/40 w-12 h-12 pointer-events-none" />
                  
                  {/* Blueprint label */}
                  <div className="absolute left-4 bottom-4 bg-[#23354b]/95 text-sky-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider select-none border border-sky-400/30">
                    3D Visual Outline
                  </div>
                </div>

                {/* The central slider split line handle bar */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-stone-50 cursor-ew-resize flex items-center justify-center"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Floating badge anchor */}
                  <div className="w-8 h-8 rounded-full bg-forest-900 text-wood-300 shadow-xl border-2 border-stone-50 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 9l-4 4 4 4m8 0l4-4-4-4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Prompt helper line */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-stone-500">
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-[#b57452]" />
                  <span>Interactive design comparison</span>
                </span>
                <span className="font-semibold italic">Drag handle to compare</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
