import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Layers, Calendar, ChevronRight, Check, X, Shield, Star, Leaf } from 'lucide-react';
import { ServiceItem } from '../types';

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'design',
      title: 'Custom Garden Design',
      description: 'Elegantly engineered horticultural plans custom tailored to your home’s native soil, privacy needs, shade profile, and family lifestyle.',
      iconName: 'Palette',
      longDescription: 'Our signature Bespoke Garden Design is a comprehensive service that merges artistic vision with scientific horticulture. We examine your property’s soil composition, microclimate conditions, drainage paths, and architectural style to devise custom planting maps, stone structures, and cohesive botanical combinations.',
      features: [
        'Personalised botanical & native plant selection',
        'Custom hardscaping (timber, flagstone, gravel layout)',
        'Earthy native micro-climate zoning',
        'Detailed planting calendars & spatial guides',
        'Rainwater harvesting & drainage optimization'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: '3d-render',
      title: '3D Architectural Landscape Visualization',
      description: 'Stunning scale renderings, accurate solar casting projections, and realistic video flythroughs before any stone is laid.',
      iconName: 'Layers',
      longDescription: 'Never guess how your garden will mature. Using state-of-the-art 3D landscape rendering technology, we create high-definition, physics-accurate architectural replicas of your structural layout. This allows you to witness the visual hierarchy, test various wood types, and preview seasonal growth in a sandbox environment.',
      features: [
        'To-scale 3D models with true architectural contours',
        'Accurate solar casting (shading at morning, midday, afternoon)',
        'Material selector tests (slate, limestone, cedar timber)',
        'Proportional tree maturity forecast models',
        '4K cinematic video walkthrough packages'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'maintenance',
      title: 'Complete Garden Maintenance',
      description: 'Elite, detailed seasonal stewardship of your green investment. Keep hedges sharp, lawn rich, and flowers thriving all year.',
      iconName: 'Calendar',
      longDescription: 'A gorgeous garden is a living, breathing artwork that matures. Our maintenance programs are led by experienced horticultural technicians (not just leaf-blowers). We look after high-precision shrub shaping, organic soil mineral infusions, premium automatic irrigation calibration, and deep seasonal winterizations.',
      features: [
        'Precision topiary & ornamental hedge shaping',
        'Organic mineral soil balancing & compost feeding',
        'Smart irrigation system tuning & winter care',
        'Eco-friendly deep mulch & soil structure shielding',
        'Lawn aeration & organic top-tier turf health care'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1534710961226-440cf4b430e2?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-5 h-5 text-forest-900" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-forest-900" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-forest-900" />;
      default:
        return <Leaf className="w-5 h-5 text-forest-900" />;
    }
  };

  const selectedService = services.find(s => s.id === activeServiceId);

  return (
    <section id="services" className="py-24 bg-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-wood-500 uppercase bg-wood-100 px-4 py-1.5 rounded border border-wood-200">
            What We Offer
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
            Comprehensive Landscaping Services
          </h2>
          <p className="text-stone-700 font-normal leading-relaxed text-sm sm:text-base mt-4">
            From the initial blueprint sketch to year-round botanical preservation, Medamidula Gardening provides premium craftsmanship for discerning property owners.
          </p>
        </div>

        {/* 3-Column Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => setActiveServiceId(service.id)}
              className="bg-stone-50 rounded-sm p-8 border border-stone-200 hover:border-forest-400 group flex flex-col justify-between transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Icon wrapper with Clean Minimalism style */}
                <div className="w-10 h-10 bg-forest-50 rounded flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  {getIconComponent(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="font-sans text-lg font-bold text-forest-900 group-hover:text-forest-400 transition-colors mb-3 leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-stone-700 text-[13.5px] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Action / Trigger indicator */}
              <div className="flex items-center justify-between pt-4 border-t border-stone-200 mt-2 text-xs font-bold text-forest-900 group-hover:text-forest-500 transition-colors">
                <span>Explore Technical Steps</span>
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Service details drawer - Client side overlay for extreme UX polish */}
        <AnimatePresence>
          {activeServiceId && selectedService && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveServiceId(null)}
                className="fixed inset-0 bg-stone-900 z-50 pointer-events-auto"
                id="service-modal-backdrop"
              />

              {/* Modal Card Content (Centered overlay with standard scale) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25 }}
                className="fixed inset-x-4 bottom-4 md:inset-auto md:top-[12%] md:left-[50%] md:-translate-x-[50%] md:w-full md:max-w-2xl bg-stone-50 rounded-sm overflow-hidden shadow-2xl z-51 border border-stone-200 pointer-events-auto max-h-[80vh] overflow-y-auto"
                id="service-modal"
              >
                {/* Modal main banner photo */}
                <div className="relative h-44 sm:h-56 bg-forest-950 overflow-hidden">
                  <img
                    src={selectedService.imageSrc}
                    alt={selectedService.title}
                    className="w-full h-full object-cover opacity-80 filter saturate-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-50 to-transparent" />
                  
                  {/* Close btn */}
                  <button
                    onClick={() => setActiveServiceId(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-stone-950/40 hover:bg-stone-950/60 text-stone-50 backdrop-blur-xs transition-colors shadow-lg pointer-events-auto cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Icon floating */}
                  <div className="absolute bottom-4 left-6 w-12 h-12 rounded-sm bg-stone-50 flex items-center justify-center shadow-lg border border-stone-100">
                    {getIconComponent(selectedService.iconName)}
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold tracking-widest text-[#967259] uppercase">Horticultural Standard</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-900" />
                    <span className="text-[10px] font-bold tracking-widest text-stone-500 uppercase">Medamidula Quality Guarantee</span>
                  </div>
                  
                  <h3 className="font-sans text-2xl font-black text-forest-950 mt-1 mb-4 leading-tight">
                    {selectedService.title}
                  </h3>

                  <p className="text-stone-700 text-sm leading-relaxed mb-6">
                    {selectedService.longDescription}
                  </p>

                  <h4 className="font-bold text-sm text-forest-900 mb-3 border-b border-stone-200 pb-1 uppercase tracking-wide">
                    What we accomplish:
                  </h4>

                  {/* Feature Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {selectedService.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5">
                        <div className="w-5 h-5 rounded-full bg-forest-50 flex items-center justify-center flex-shrink-0 mt-0.5 border border-forest-100">
                          <Check className="w-3 h-3 text-forest-900" />
                        </div>
                        <span className="text-[13px] text-stone-700 leading-tight">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer highlights */}
                  <div className="flex items-center justify-between p-4 bg-forest-50 rounded-sm border border-forest-100">
                    <div className="flex items-center space-x-2.5">
                      <Shield className="w-5 h-5 text-forest-900 flex-shrink-0" />
                      <div>
                        <h5 className="font-bold text-xs text-forest-950 leading-none">All-Inclusive Delivery</h5>
                        <p className="text-[10.5px] text-stone-500 mt-0.5 leading-none">Fully transparent milestones & licensed technicians.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setActiveServiceId(null);
                        const contactSec = document.getElementById('contact');
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-[11.5px] font-bold bg-forest-900 hover:bg-forest-600 text-stone-50 px-4 py-2 rounded-sm transition-colors pointer-events-auto cursor-pointer"
                    >
                      Inquire Custom Work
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
