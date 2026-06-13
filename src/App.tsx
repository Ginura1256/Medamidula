import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Calculator from './components/Calculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { Quote, Sparkles, Award, Star, Compass, Paintbrush, Hammer } from 'lucide-react';
import { Testimonial } from './types';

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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              
              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  12+
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Years of Landscape Mastery
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  320+
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Bespoke Gardens Built
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-wood-400 block tracking-tight">
                  100%
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  3D Render Scale Accuracy
                </span>
              </div>

              <div className="space-y-1">
                <span className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 block tracking-tight">
                  4.9★
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest block">
                  Average Client rating
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* Services grid Section */}
        <Services />

        {/* 3 Step Interactive Work Process */}
        <section className="py-24 bg-stone-50 border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-[#faf0e5] px-4 py-1.5 rounded border border-[#f1dbcd]">
                How We Deliver
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
                Our Seamless Landscaping Process
              </h2>
              <p className="text-stone-750 mt-4 text-sm sm:text-base">
                We eliminate the uncertainty from landscape overhauls with meticulous engineering steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connecting line on desktop */}
              <div className="hidden md:block absolute top-[28%] left-[15%] right-[15%] h-[1px] bg-stone-200 -z-10" />

              {/* Step 1 */}
              <div className="bg-stone-50 p-6 rounded-sm border border-stone-200 text-left space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300">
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
              <div className="bg-stone-50 p-6 rounded-sm border border-stone-200 text-left space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300">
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
              <div className="bg-stone-50 p-6 rounded-sm border border-stone-200 text-left space-y-4 shadow-sm hover:shadow-md transition-shadow duration-300">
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

            </div>
          </div>
        </section>

        {/* Detailed Portfolio Gallery Section */}
        <Portfolio />

        {/* Interactive Estimator Layout */}
        <Calculator onApplyEstimate={handleApplyEstimate} />

        {/* Testimonials Review Quote Board Section */}
        <section className="py-24 bg-stone-50 border-t border-stone-200 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Testimonials Intro Left (5 cols) */}
              <div className="lg:col-span-5 text-left space-y-4">
                <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-[#faf0e5] px-4 py-1.5 rounded border border-[#f1dbcd] inline-block">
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
                    className="bg-stone-50 rounded-sm p-6 border border-stone-200 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative"
                  >
                    <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-205" />
                    
                    <p className="text-stone-750 italic text-xs sm:text-sm leading-relaxed relative z-10">
                      "{test.quote}"
                    </p>

                    <div className="flex items-center space-x-3">
                      <img
                        src={test.avatarSrc}
                        alt={test.author}
                        className="w-10 h-10 rounded-full object-cover border border-stone-300"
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

            </div>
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
