import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Calculator from './components/Calculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { Quote, Sparkles, Award, Star, Compass, Paintbrush, Hammer } from 'lucide-react';
import { Testimonial } from './types';

function ScrollCounter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = value * Math.pow(10, decimals);
    const duration = 1200;
    const incrementTime = Math.max(Math.floor(duration / end), 8);

    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isVisible, value, decimals]);

  const displayValue = (count / Math.pow(10, decimals)).toFixed(decimals);

  return (
    <span ref={elementRef}>
      {displayValue}{suffix}
    </span>
  );
}

export default function App() {
  const [prefilledScope, setPrefilledScope] = useState<{
    messageText: string;
    projectType: string;
  } | null>(null);

  const handleApplyEstimate = (data: { messageText: string; projectType: string }) => {
    setPrefilledScope(data);
  };

  const handleClearPrefilled = () => {
    setPrefilledScope(null);
  };

  const handleNavigateToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToPortfolio = () => {
    const section = document.getElementById('portfolio');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Curated premium testimonials
  const testimonials: Testimonial[] = [
    {
      id: 't1',
      author: 'Claire Vance',
      role: 'Estate Owner',
      location: 'West Vancouver, BC',
      quote: "The 3D landscape visualization rendering was spot on. We walked through virtual pathways of our future backyard at sunset. Medamidula Gardening then built exactly what they showed us. Beyond thrilled!",
      rating: 5,
      avatarSrc: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
    },
    {
      id: 't2',
      author: 'Marcus Dubois',
      role: 'Villa Architect',
      location: 'Oakville, ON',
      quote: "As an architect, spatial accuracy is paramount. Their drawing precision and attention to botanical native groupings is top-tier. Highly recommended for premium designs.",
      rating: 5,
      avatarSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'
    }
  ];

  return (
    <div className="bg-stone-50 text-stone-900 selection:bg-forest-900 selection:text-stone-50 min-h-screen">
      
      {/* Sticky Premium Header navigation */}
      <Navbar onQuoteClick={handleNavigateToContact} />

      {/* Main Sections */}
      <main>
        
        {/* Hero Section */}
        <Hero
          onViewPortfolio={handleNavigateToPortfolio}
          onBookConsultation={handleNavigateToContact}
        />

        {/* Dynamic Trust / Stat Banner */}
        <section className="bg-forest-900 text-stone-50 py-12 border-y border-forest-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  <ScrollCounter value={12} suffix="+" />
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Years of Landscape Mastery
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  <ScrollCounter value={320} suffix="+" />
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Bespoke Gardens Built
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-wood-400 block tracking-tight">
                  <ScrollCounter value={100} suffix="%" />
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  3D Render Scale Accuracy
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  <ScrollCounter value={4.9} suffix="★" decimals={1} />
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Average Client rating
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services grid Section */}
        <Services />

        {/* 3 Step Interactive Work Process */}
        <section className="py-24 bg-stone-50 border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto mb-16"
            >
              <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-[#faf0e5] px-4 py-1.5 rounded-full border border-[#f1dbcd]">
                How We Deliver
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
                Our Seamless Landscaping Process
              </h2>
              <p className="text-stone-750 mt-4 text-sm sm:text-base">
                We eliminate the uncertainty from landscape overhauls with meticulous engineering steps.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
            >
              {/* Connecting line on desktop */}
              <div className="hidden md:block absolute top-[28%] left-[15%] right-[15%] h-[1px] bg-stone-200 -z-10" />

              {/* Step 1 */}
              <div className="bg-white p-8 rounded-[20px] border border-stone-200/60 text-left space-y-4 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_20px_50px_rgba(20,40,30,0.06)] hover:-translate-y-1 transition-all duration-350">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-stone-50 flex items-center justify-center font-bold text-sm shadow-sm">
                  01
                </div>
                <div className="flex items-center space-x-2 text-forest-950">
                  <Compass className="w-5 h-5 text-wood-500" />
                  <h3 className="font-bold text-base">Horticultural survey</h3>
                </div>
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                  We verify soil acidity, examine natural sunlight shadows across key seasons, and mark existing drainage parameters so plantings thrive.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-8 rounded-[20px] border border-stone-200/60 text-left space-y-4 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_20px_50px_rgba(20,40,30,0.06)] hover:-translate-y-1 transition-all duration-350">
                <div className="w-10 h-10 rounded-full bg-[#967259] text-stone-50 flex items-center justify-center font-bold text-sm shadow-sm">
                  02
                </div>
                <div className="flex items-center space-x-2 text-forest-950">
                  <Paintbrush className="w-5 h-5 text-forest-900" />
                  <h3 className="font-bold text-base">3D Design Sandboxing</h3>
                </div>
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                  We generate interactive models highlighting selected pathways and timbers so you can fine-tune choices before physical labor begins.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-8 rounded-[20px] border border-stone-200/60 text-left space-y-4 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_20px_50px_rgba(20,40,30,0.06)] hover:-translate-y-1 transition-all duration-350">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-stone-50 flex items-center justify-center font-bold text-sm shadow-sm">
                  03
                </div>
                <div className="flex items-center space-x-2 text-forest-950">
                  <Hammer className="w-5 h-5 text-wood-500" />
                  <h3 className="font-bold text-base">Elite Construction</h3>
                </div>
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                  Licensed technicians source local limestone, construct stable masonry bases, arrange premium flora, and implement year-round irrigation.
                </p>
              </div>

            </motion.div>
          </div>
        </section>

        {/* Detailed Portfolio Gallery Section */}
        <Portfolio />

        {/* Interactive Estimator Layout */}
        <Calculator onApplyEstimate={handleApplyEstimate} />

        {/* Testimonials Review Quote Board Section */}
        <section className="py-24 bg-stone-50 border-t border-stone-200 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Testimonials Intro Left (5 cols) */}
              <div className="lg:col-span-5 text-left space-y-4">
                <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-[#faf0e5] px-4 py-1.5 rounded-full border border-[#f1dbcd] inline-block">
                  Client Testimonials
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 tracking-tight leading-tight">
                  Trusted by Discerning Homeowners
                </h2>
                <p className="text-stone-750 text-sm leading-relaxed">
                  We believe that our clients’ testimonials are our absolute highest proof of visual craft. Hear from estate owners and modern architects alike.
                </p>
                <div className="flex items-center space-x-4 pt-2">
                  <div className="flex text-[#967259]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-stone-500 font-semibold uppercase">150+ Verified 5-Star Reviews</span>
                </div>
              </div>

              {/* Quotes Carousel Grid Right (7 cols) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                {testimonials.map((test) => (
                  <div
                    key={test.id}
                    className="bg-white rounded-[20px] p-6 border border-stone-200/60 flex flex-col justify-between space-y-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_20px_40px_rgba(20,40,30,0.05)] transition-all duration-350 relative"
                  >
                    <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-200/40" />
                    
                    <p className="text-stone-750 italic text-xs sm:text-sm leading-relaxed relative z-10">
                      "{test.quote}"
                    </p>

                    <div className="flex items-center space-x-3">
                      <img
                        src={test.avatarSrc}
                        alt={test.author}
                        className="w-10 h-10 rounded-full object-cover border border-stone-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-forest-950 leading-tight">{test.author}</h4>
                        <p className="text-[10px] text-stone-500">{test.role} &bull; {test.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>
        </section>

        {/* Lead Capture/Contact Section */}
        <ContactForm 
          prefilledScope={prefilledScope} 
          onClearPrefilled={handleClearPrefilled} 
        />

      </main>

      {/* Footer block info */}
      <Footer />

    </div>
  );
}
