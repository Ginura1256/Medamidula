import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, MapPin, Layers, Star, ShieldCheck, Award, CheckCircle } from 'lucide-react';

interface HeroProps {
  onViewPortfolio: () => void;
  onBookConsultation: () => void;
}

// Simple internal animated counter helper for stats
function AnimatedCounter({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 8);

    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function Hero({ onViewPortfolio, onBookConsultation }: HeroProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);

  const updatePosition = (clientX: number) => {
    const container = document.getElementById('image-slider-container');
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleStart = (clientX: number) => {
    setIsSliding(true);
    updatePosition(clientX);
  };

  useEffect(() => {
    if (!isSliding) return;

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX);
      }
    };

    const handleMouseUp = () => {
      setIsSliding(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isSliding]);

  return (
    <section
      className="relative min-h-[90vh] pt-20 pb-12 lg:pt-24 lg:pb-20 flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #F7FAF7 0%, #EEF5EF 100%)' }}
    >
      {/* Premium Topographical/Contour Lines Background Vectors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-30">
        <svg className="absolute top-0 right-0 w-[55%] h-[100%] text-forest-900/5" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M150 50 C 300 100, 250 350, 450 400" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M100 100 C 250 150, 200 400, 400 450" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 150 C 200 200, 150 450, 350 500" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-[45%] h-[80%] text-forest-900/5" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 350 C 150 300, 100 150, 300 100" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M100 400 C 200 350, 150 200, 350 150" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Decorative ambient blurs */}
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-forest-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-wood-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Brand copy copy space (Left column) */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            
            {/* Tag/Badge line */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center self-start bg-forest-50 text-forest-900 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-forest-100/60 shadow-[0_2px_10px_rgba(26,47,35,0.02)]"
            >
              <Sparkles className="w-3.5 h-3.5 mr-2 text-forest-400" />
              <span>Premium 3D Landscape Visualization & Design</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-4xl sm:text-6xl lg:text-[76px] font-black text-forest-950 tracking-tight leading-[1.05]"
            >
              Transform Your <br />
              <span className="text-forest-600">Outdoor Space</span> <br />
              Into Art
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-stone-700 text-sm sm:text-base max-w-xl font-normal leading-relaxed"
            >
              Bespoke landscape design and precision 3D architectural visualizations. We bridge the gap between imagination and earth.
            </motion.p>

            {/* Trust Building Grid Cards (Micro-cards with icons) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 max-w-xl border-t border-stone-200/50 pt-5"
            >
              {/* Trust Card 1 */}
              <div className="bg-white/40 backdrop-blur-xs border border-stone-200/50 rounded-2xl p-3 flex items-center space-x-3 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(20,40,30,0.05)] hover:bg-white/80 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
                  <Star className="w-5 h-5 fill-amber-500" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-forest-950 block leading-tight">4.9/5 Rating</span>
                  <span className="text-[10px] font-bold text-stone-500 block tracking-wide uppercase mt-0.5">Client Reviews</span>
                </div>
              </div>

              {/* Trust Card 2 */}
              <div className="bg-white/40 backdrop-blur-xs border border-stone-200/50 rounded-2xl p-3 flex items-center space-x-3 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(20,40,30,0.05)] hover:bg-white/80 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-forest-50 flex items-center justify-center text-forest-900 shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-forest-950 block leading-tight">
                    <AnimatedCounter value={500} />+ Projects
                  </span>
                  <span className="text-[10px] font-bold text-stone-500 block tracking-wide uppercase mt-0.5">Completed</span>
                </div>
              </div>

              {/* Trust Card 3 */}
              <div className="bg-white/40 backdrop-blur-xs border border-stone-200/50 rounded-2xl p-3 flex items-center space-x-3 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(20,40,30,0.05)] hover:bg-white/80 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-[#faf0e5] flex items-center justify-center text-[#967259] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-forest-950 block leading-tight">
                    <AnimatedCounter value={12} />+ Years Exp
                  </span>
                  <span className="text-[10px] font-bold text-stone-500 block tracking-wide uppercase mt-0.5">Landscape Craft</span>
                </div>
              </div>

              {/* Trust Card 4 */}
              <div className="bg-white/40 backdrop-blur-xs border border-stone-200/50 rounded-2xl p-3 flex items-center space-x-3 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(20,40,30,0.05)] hover:bg-white/80 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black text-forest-950 block leading-tight">100% Insured</span>
                  <span className="text-[10px] font-bold text-stone-500 block tracking-wide uppercase mt-0.5">Licensed & Bonded</span>
                </div>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-1"
            >
              <button
                onClick={onBookConsultation}
                className="group flex items-center justify-center space-x-2 font-bold text-sm text-stone-50 bg-forest-900 hover:bg-forest-800 px-8 py-4 rounded-xl shadow-[0_4px_14px_rgba(26,47,35,0.25)] hover:shadow-[0_6px_20px_rgba(26,47,35,0.35)] transition-all transform hover:-translate-y-0.5 duration-300 cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
              
              <button
                onClick={onViewPortfolio}
                className="flex items-center justify-center space-x-1.5 font-bold text-sm text-forest-900 bg-white/40 backdrop-blur-xs hover:bg-white/80 border border-forest-900/15 hover:border-forest-900 px-8 py-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <span>View Portfolio Gallery</span>
              </button>
            </motion.div>
          </div>

          {/* Interactive visual slider representation (Right column) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 w-full flex flex-col items-center relative"
          >
            {/* Soft blurred green accent glow behind card */}
            <div className="absolute -inset-6 bg-emerald-500/10 rounded-[36px] blur-3xl pointer-events-none -z-10" />

            <div className="w-full max-w-xl bg-white/40 backdrop-blur-md shadow-[0_30px_70px_rgba(20,40,30,0.12)] rounded-3xl p-5 border border-white/40 relative hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(20,40,30,0.18)] transition-all duration-500">
              
              {/* Floating Badges */}
              
              {/* Badge 1 - Top Left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-5 -left-6 z-25 bg-white/90 backdrop-blur-md border border-stone-200/50 shadow-[0_12px_32px_rgba(20,40,30,0.08)] rounded-2xl p-3 flex items-center space-x-2.5 hover:scale-105 transition-transform"
              >
                <div className="w-8 h-8 rounded-xl bg-forest-50 flex items-center justify-center text-forest-900">
                  <CheckCircle className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] text-stone-500 font-bold uppercase tracking-wider">Completed</span>
                  <span className="text-xs font-black text-forest-950">500+ Projects</span>
                </div>
              </motion.div>

              {/* Badge 2 - Bottom Right */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-5 -right-6 z-25 bg-white/90 backdrop-blur-md border border-stone-200/50 shadow-[0_12px_32px_rgba(20,40,30,0.08)] rounded-2xl p-3 flex items-center space-x-2.5 hover:scale-105 transition-transform"
              >
                <div className="w-8 h-8 rounded-xl bg-[#faf0e5] flex items-center justify-center text-[#967259]">
                  <Star className="w-4.5 h-4.5 fill-[#967259]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] text-stone-500 font-bold uppercase tracking-wider">Satisfaction</span>
                  <span className="text-xs font-black text-[#967259]">
                    <AnimatedCounter value={98} />% Clients
                  </span>
                </div>
              </motion.div>

              {/* Badge 3 - Middle Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 1 }}
                className="absolute top-[60%] -left-8 z-25 bg-white/90 backdrop-blur-md border border-stone-200/50 shadow-[0_12px_32px_rgba(20,40,30,0.08)] rounded-2xl p-3 flex items-center space-x-2.5 hover:scale-105 transition-transform"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-800">
                  <Award className="w-4.5 h-4.5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] text-stone-500 font-bold uppercase tracking-wider">Recognition</span>
                  <span className="text-xs font-black text-emerald-900">Award Winning</span>
                </div>
              </motion.div>

              {/* Top info badge */}
              <div className="flex items-center justify-between mb-3.5 px-1">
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
                id="image-slider-container"
                className="relative overflow-hidden w-full h-[300px] sm:h-[380px] rounded-2xl select-none cursor-ew-resize group/slider border border-stone-200 shadow-inner"
                onMouseDown={(e) => handleStart(e.clientX)}
                onTouchStart={(e) => {
                  if (e.touches.length > 0) {
                    handleStart(e.touches[0].clientX);
                  }
                }}
              >
                {/* Underlay Image: After */}
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="After Beautiful Medamidula Landscape Design"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                  draggable="false"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating after label */}
                <div className="absolute right-4 bottom-4 bg-stone-900/70 text-stone-50 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider select-none z-10 pointer-events-none border border-stone-500/20 backdrop-blur-xs">
                  Finished Oasis
                </div>

                {/* Overlay Image: Before */}
                <div
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                  style={{
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                    alt="Before State 3D Plan Blueprint Drawing"
                    className="absolute inset-0 w-full h-full object-cover filter contrast-125 saturate-50 pointer-events-none select-none"
                    draggable="false"
                    referrerPolicy="no-referrer"
                  />
                  {/* Styled Architectural Blue Grid Overlay block */}
                  <div className="absolute inset-0 bg-blue-900/30 mix-blend-color animate-pulse pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#142a20]/40 to-blue-900/40 pointer-events-none" />
                  
                  {/* 3D Blueprint technical coordinates */}
                  <div className="absolute top-4 left-4 border-l border-t border-sky-400/40 w-12 h-12 pointer-events-none" />
                  <div className="absolute bottom-4 left-4 border-l border-b border-sky-400/40 w-12 h-12 pointer-events-none" />
                  
                  {/* Blueprint label */}
                  <div className="absolute left-4 bottom-4 bg-[#23354b]/95 text-sky-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider select-none border border-sky-400/30">
                    3D Visual Outline
                  </div>
                </div>

                {/* The central slider split line handle bar */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-stone-50 cursor-ew-resize flex items-center justify-center pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="w-8 h-8 rounded-full bg-forest-900 text-wood-300 shadow-xl border-2 border-stone-50 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 9l-4 4 4 4m8 0l4-4-4-4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Prompt helper line */}
              <div className="mt-3.5 flex items-center justify-between text-[11px] text-stone-500 px-1">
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
