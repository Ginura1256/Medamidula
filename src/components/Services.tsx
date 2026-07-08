import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Layers, Calendar, ChevronRight, Check, X, Shield, Star, Leaf, Hammer, Droplets, Flower2 } from 'lucide-react';
import { ServiceItem } from '../types';

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'hardscaping-art',
      title: 'Hardscaping & Art',
      description: 'Custom concrete planters, pebble work, and architectural wall installations.',
      iconName: 'Hammer',
      longDescription: 'Our stonemasonry and construction artists build durable features that anchor your landscape. From hand-poured custom concrete planters and mosaic pebble walkways to raw architectural accent walls, we balance durability with breathtaking organic design.',
      features: [
        'Bespoke hand-poured concrete planters',
        'Intricate hand-laid stone & pebble mosaics',
        'Architectural retaining & feature walls',
        'Sustainably sourced slate & timber accents',
        'Precision slope grading & structural drainage'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'water-features',
      title: 'Water Features',
      description: 'Bespoke artificial waterfalls designed for sensory tranquility.',
      iconName: 'Droplets',
      longDescription: 'Transform your outdoor space into an auditory sanctuary. We design and install custom biological waterfalls, recirculating streams, and modern sheet water cascades. Every system is custom engineered to create perfect acoustics, masking noise while promoting local wildlife.',
      features: [
        'Custom stone waterfall design & engineering',
        'Bio-filtration ecosystems with self-cleaning pumps',
        'Acoustic optimization for traffic noise masking',
        'Low-voltage LED aquatic uplighting',
        'Safe, child-friendly pondless reservoir designs'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1552083375-1447ce886485?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'botanical-vertical',
      title: 'Botanical & Vertical Gardens',
      description: 'Vibrant flower gardens, softscaping, and space-saving living walls.',
      iconName: 'Flower2',
      longDescription: 'Incorporate lush vertical dimensions and rich bio-diversity into compact spaces. We specialize in designing living vertical walls with integrated drip irrigation, vibrant seasonal flower beds, and custom softscaping that thrives in your local soil and light profile.',
      features: [
        'Space-saving living vertical green walls',
        'Automated micro-drip irrigation systems',
        'Curated seasonal flower rotations',
        'Native plant selection for minimal watering',
        'Pollinator-friendly botanical habitats'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'sanctuary-maintenance',
      title: 'Sanctuary Maintenance',
      description: 'Premium, ongoing landscape care and curation.',
      iconName: 'Calendar',
      longDescription: 'Protect and enhance your green investment with elite, ongoing horticultural stewardship. Led by professional botanists, our services go beyond basic mowing to include organic soil mineralization, precision hedge sculpting, smart irrigation calibration, and winterizations.',
      features: [
        'Precision topiary & ornamental hedge shaping',
        'Organic compost feeding & soil mineral balancing',
        'Smart irrigation system tuning & weather adjustments',
        'Mulching & seasonal winterization care',
        'Continuous garden health diagnostics & pruning'
      ],
      imageSrc: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Hammer':
        return <Hammer className="w-5 h-5 text-forest-900" />;
      case 'Droplets':
        return <Droplets className="w-5 h-5 text-forest-900" />;
      case 'Flower2':
        return <Flower2 className="w-5 h-5 text-forest-900" />;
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

        {/* 2x2 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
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
