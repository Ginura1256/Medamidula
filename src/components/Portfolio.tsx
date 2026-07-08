import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Eye, MapPin, Minimize2, ZoomIn, Ruler, Compass } from 'lucide-react';
import { PortfolioItem } from '../types';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<PortfolioItem | null>(null);

  const categories = ['All', 'Bespoke Design', '3D Architectural render', 'Complete Maintenance'];

  const portfolioItems: PortfolioItem[] = [
    {
      id: 'p1',
      title: 'Modern architectural terrace',
      category: '3D Architectural render',
      imageSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
      description: 'A scale 3D conceptualisation modeling cedar screen frames, limestone floor borders, concrete architectural fire pit, and geometric native grass margins.',
      tags: ['3D Modeling', 'Modern Hardscape', 'Firepit Lounge'],
      location: 'West Vancouver, BC',
      size: '2,400 sq ft'
    },
    {
      id: 'p2',
      title: 'Manicured limestone walkway',
      category: 'Bespoke Design',
      imageSrc: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80',
      description: 'Stately custom design blending limestone steps with native woodland shrubs, Japanese forest grass, and warm automated path uplighting.',
      tags: ['Native Shade Garden', 'Limestone Path', 'Accent Lighting'],
      location: 'Oakville, ON',
      size: '4,500 sq ft'
    },
    {
      id: 'p3',
      title: 'Minimalist wood sunset deck',
      category: 'Bespoke Design',
      imageSrc: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
      description: 'Sleek custom timber platform surrounded by structured structural planter boxes, featuring dwarf conifers and local ornamental ferns.',
      tags: ['Cedar Decking', 'Bespoke Planters', 'Zen Oasis'],
      location: 'Seattle, WA',
      size: '1,200 sq ft'
    },
    {
      id: 'p4',
      title: 'Pristine formal estate lawns',
      category: 'Complete Maintenance',
      imageSrc: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=900&q=80',
      description: 'Elite maintenance detailing for an English-style estate garden. Comprises precise topiary shearing, soil oxygen aeration, and perennial feeding cycles.',
      tags: ['Topiary Care', 'Sod Management', 'English Vibe'],
      location: 'Atherton, CA',
      size: '12,500 sq ft'
    },
    {
      id: 'p5',
      title: 'The cottage wildflower gravel trail',
      category: 'Bespoke Design',
      imageSrc: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80',
      description: 'Winding rustic cottage gravel pathway lined with fragrant lavender, white hydrangeas, purple salvia, and natural granite boulders.',
      tags: ['Cottage Path', 'Bee Friendly', 'Granite Rockery'],
      location: 'Portland, OR',
      size: '3,100 sq ft'
    },
    {
      id: 'p6',
      title: 'Dynamic architectural lighting model',
      category: '3D Architectural render',
      imageSrc: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80',
      description: 'Scale nighttime lighting path-trace modeling of custom pool reflection metrics, slate retaining walls, and structured boxwood borders.',
      tags: ['Light Modeling', 'Reflective Pool', 'Slate Walls'],
      location: 'Pasadena, CA',
      size: '5,800 sq ft'
    }
  ];

  const filteredItems = selectedCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-stone-50 text-stone-900 border-t border-stone-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-[#faf0e5] px-4 py-1.5 rounded border border-[#f1dbcd]">
              Visual Showcase
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
              Our Completed Sanctuary Portfolio
            </h2>
            <p className="text-stone-750 mt-4 text-sm sm:text-base leading-relaxed">
              Explore custom-curated residential gardens, exact 3D plan visualizations, and premium professional maintenance executions.
            </p>
          </div>

          {/* Icon indicator */}
          <div className="hidden lg:flex items-center space-x-2 text-stone-550 bg-stone-50 p-2.5 rounded border border-stone-200">
            <LayoutGrid className="w-5 h-5 text-forest-900" />
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-forest-900">High-Resolution Renders</span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-3 border-b border-stone-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-5 py-2.5 text-xs font-bold tracking-wide rounded-sm border transition-all duration-300 ${
                selectedCategory === cat
                  ? 'text-stone-50 bg-forest-900 border-forest-900 shadow-sm'
                  : 'text-stone-700 hover:text-forest-900 bg-stone-50 border-stone-200 hover:border-forest-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Dynamic Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                onClick={() => setActivePhoto(item)}
                className="group bg-stone-50 rounded-sm overflow-hidden border border-stone-200 hover:border-forest-400 shadow-sm hover:shadow-md transition-all duration-305 cursor-pointer flex flex-col h-full"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] w-full bg-stone-200 overflow-hidden border-b border-stone-200">
                  <img
                    src={item.imageSrc}
                    alt={`${item.title} - ${item.description}`}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 filter saturate-95"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark gradient mask on overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-6" />

                  {/* Central Quick Zoom Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-stone-50/95 backdrop-blur-xs shadow-md flex items-center justify-center text-forest-900 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Category Pill Tag floating */}
                  <span className="absolute top-4 left-4 text-[9.5px] font-bold uppercase tracking-wider text-forest-900 bg-stone-50/95 backdrop-blur-xs px-3 py-1.5 rounded-sm border border-stone-250/50 shadow-sm">
                    {item.category}
                  </span>
                </div>

                {/* Brief Info */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center text-stone-500 text-[11px] mb-2 font-medium">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-wood-550" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="font-sans text-base font-bold text-forest-950 group-hover:text-forest-400 transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    <p className="text-stone-650 text-[12.5px] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Lower Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone-200 mt-4">
                    {item.tags.map((tg) => (
                      <span
                        key={tg}
                        className="text-[9.5px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-sm border border-stone-200"
                      >
                        #{tg}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Premium Lightbox Modal overlay - Full screen dynamic view */}
        <AnimatePresence>
          {activePhoto && (
            <>
              {/* Backing shadow mask */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                exit={{ opacity: 0 }}
                onClick={() => setActivePhoto(null)}
                className="fixed inset-0 bg-stone-950/95 z-55 pointer-events-auto"
              />

              {/* Lightbox Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 28 }}
                className="fixed inset-4 md:inset-[10%] z-56 pointer-events-auto flex flex-col md:grid md:grid-cols-12 bg-stone-50 rounded-sm overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] md:max-h-[80vh]"
                id="portfolio-lightbox"
              >
                {/* Media frame - Left side (60% width on md screens) */}
                <div className="col-span-12 md:col-span-7 h-64 md:h-full relative bg-stone-900 flex items-center justify-center">
                  <img
                    src={activePhoto.imageSrc}
                    alt={activePhoto.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => setActivePhoto(null)}
                    className="absolute top-4 left-4 p-2 rounded-full bg-stone-950/50 hover:bg-stone-950/80 text-stone-50 backdrop-blur-xs md:hidden pointer-events-auto transition-colors"
                  >
                    <Minimize2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Details list - Right side (40% width on md screens) */}
                <div className="col-span-12 md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto h-auto md:h-full bg-stone-50">
                  <div>
                    {/* Header bar and Close */}
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-200">
                      <span className="text-[10px] font-bold text-[#967259] uppercase tracking-widest bg-stone-105 px-3 py-1 rounded-sm border border-stone-200">
                        {activePhoto.category}
                      </span>
                      <button
                        onClick={() => setActivePhoto(null)}
                        className="hidden md:flex p-2 rounded-full text-stone-500 hover:bg-stone-200 hover:text-stone-950 transition-colors pointer-events-auto"
                        aria-label="Close"
                      >
                        <Minimize2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Headline */}
                    <h3 className="font-sans text-xl font-bold text-forest-950 leading-tight mb-2">
                      {activePhoto.title}
                    </h3>

                    {/* Geography Location */}
                    <div className="flex items-center text-stone-600 text-[13px] font-semibold mb-4">
                      <MapPin className="w-4 h-4 mr-1.5 text-wood-500" />
                      <span>{activePhoto.location}</span>
                    </div>

                    {/* Description text */}
                    <p className="text-stone-700 text-sm leading-relaxed mb-6">
                      {activePhoto.description}
                    </p>

                    {/* Technical details Grid list */}
                    <div className="grid grid-cols-2 gap-4 bg-stone-100 p-4 rounded-sm border border-stone-200 mb-6 text-xs text-stone-700">
                      <div className="space-y-1">
                        <span className="text-stone-400 font-bold uppercase text-[9px] tracking-widest flex items-center">
                          <Ruler className="w-3.5 h-3.5 mr-1 text-wood-500" />
                          Treated Grass Area
                        </span>
                        <p className="font-bold text-forest-950">{activePhoto.size}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-stone-400 font-bold uppercase text-[9px] tracking-widest flex items-center">
                          <Compass className="w-3.5 h-3.5 mr-1 text-forest-400" />
                          Layout style
                        </span>
                        <p className="font-bold text-forest-950">Architectural Modern</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="space-y-2 pt-4 border-t border-stone-200">
                    <button
                      onClick={() => {
                        setActivePhoto(null);
                        const contactSec = document.getElementById('contact');
                        if (contactSec) {
                           contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full flex items-center justify-center space-x-2 bg-forest-900 hover:bg-forest-600 text-stone-50 font-bold text-xs py-3 rounded-sm transition-colors pointer-events-auto cursor-pointer"
                    >
                      <span>Inquire Design Pattern</span>
                    </button>
                    <button
                      onClick={() => setActivePhoto(null)}
                      className="w-full py-2.5 text-center text-stone-500 hover:text-stone-900 text-xs font-semibold uppercase tracking-wider transition-colors pointer-events-auto"
                    >
                      Back to Gallery
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
