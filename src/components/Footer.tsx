import { Sprout, Instagram, Facebook, Globe, MessageSquare, ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const socialLinks = [
    { icon: <Instagram className="w-5.5 h-5.5" />, href: '#instagram', label: 'Instagram' },
    { icon: <Facebook className="w-5.5 h-5.5" />, href: '#facebook', label: 'Facebook' },
    { icon: <Globe className="w-5.5 h-5.5" />, href: '#pinterest', label: 'Pinterest' },
    { icon: <MessageSquare className="w-5.5 h-5.5" />, href: '#houzz', label: 'Houzz Profile' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-stone-200 border-t border-forest-900/50 relative">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Column (Col span 5) */}
          <div className="col-span-12 md:col-span-5 space-y-5 text-left">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-sm bg-stone-50 flex items-center justify-center text-forest-900 shadow-sm border border-stone-200">
                <Sprout className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-lg text-stone-50 tracking-tight leading-none">
                  Medamidula
                </span>
                <span className="text-xs font-bold tracking-widest text-[#cf9c82] uppercase leading-tight mt-0.5">
                  Gardening
                </span>
              </div>
            </div>

            <p className="text-stone-300 text-xs sm:text-sm max-w-sm leading-relaxed font-normal">
              Elegantly engineered horticultural designs and precise landscape care. Merging rigorous botanical sciences with photorealistic 3D visualization, we construct enduring exterior sanctuaries.
            </p>

            {/* Social icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-sm bg-forest-900 hover:bg-forest-850 hover:text-wood-300 text-stone-300 flex items-center justify-center border border-forest-800 transition-colors shadow-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links List (Col span 3) */}
          <div className="col-span-12 sm:col-span-6 md:col-span-3 space-y-4 text-left">
            <h4 className="font-bold text-xs font-sans text-stone-100 uppercase tracking-widest border-b border-forest-800 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <a href="#services" className="hover:text-wood-300 transition-colors flex items-center justify-between">
                  <span>Custom Garden Design</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-forest-500 opacity-60" />
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-wood-300 transition-colors flex items-center justify-between">
                  <span>3D Architectural Visualization</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-forest-500 opacity-60" />
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-wood-300 transition-colors flex items-center justify-between">
                  <span>Complete Garden Maintenance</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-forest-500 opacity-60" />
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-wood-300 transition-colors flex items-center justify-between">
                  <span>Hardscape Construction</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-forest-500 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Environmental Mission Info (Col span 4) */}
          <div className="col-span-12 sm:col-span-6 md:col-span-4 space-y-4 text-left">
            <h4 className="font-bold text-xs font-sans text-stone-100 uppercase tracking-widest border-b border-forest-800 pb-2">
              Eco Stewardship Statement
            </h4>
            <p className="text-stone-300 text-xs leading-relaxed">
              We operate under an eco-conscious philosophy. Our designs prefer native bee-friendly botanical species, implement smart water conservation guidelines, and use organic, non-toxic mineral formulas to secure healthy urban biology.
            </p>
            <div className="p-3.5 bg-forest-900 rounded-sm border border-forest-800 flex items-center space-x-2.5 text-[10px] text-wood-400 uppercase tracking-wider font-extrabold">
              <span className="w-2 h-2 rounded-full bg-wood-500 animate-pulse" />
              <span>Certified Carbon-Balanced Design Practices</span>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright layout and scroll top button */}
      <div className="border-t border-forest-900/60 bg-forest-950/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="text-center sm:text-left text-xs text-stone-400">
            &copy; {currentYear} Medamidula Gardening Ltd. All material designs copyrighted.
          </div>

          <div className="flex items-center space-x-6">
            <a href="#privacy" className="text-xs text-stone-400 hover:text-stone-100 transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-xs text-stone-400 hover:text-stone-100 transition-colors">Terms of Work</a>
            <button
              onClick={handleScrollTop}
              className="p-2 rounded-full bg-forest-900 hover:bg-forest-800 text-stone-100 transition-colors"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
