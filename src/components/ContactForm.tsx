import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Sparkles, Building2 } from 'lucide-react';
import { InquiryForm } from '../types';

interface ContactFormProps {
  prefilledScope: {
    messageText: string;
    projectType: string;
  } | null;
  onClearPrefilled: () => void;
}

export default function ContactForm({ prefilledScope, onClearPrefilled }: ContactFormProps) {
  const [formData, setFormData] = useState<InquiryForm>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Custom Garden Design',
    message: ''
  });

  const [hasLoadedEstimate, setHasLoadedEstimate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Capture estimator input
  useEffect(() => {
    if (prefilledScope) {
      setFormData(prev => ({
        ...prev,
        projectType: prefilledScope.projectType,
        message: prefilledScope.messageText
      }));
      setHasLoadedEstimate(true);
      
      // Auto-clear notification alert after 5s
      const timer = setTimeout(() => {
        setHasLoadedEstimate(false);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [prefilledScope]);

  const validate = () => {
    const errors: string[] = [];
    if (!formData.name.trim()) errors.push('Please enter your full name.');
    if (!formData.email.trim() || !formData.email.includes('@')) errors.push('Please enter a valid email address.');
    if (!formData.message.trim()) errors.push('Please enter a message or description of your garden.');
    return errors;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validate();
    if (errors.length > 0) {
      setValidationErrors(errors);
      setSubmitStatus('error');
      return;
    }

    setValidationErrors([]);
    setIsSubmitting(true);

    // Simulate reliable API post
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset details except name for comfortable user continuation
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'Custom Garden Design',
        message: ''
      });
      onClearPrefilled();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-stone-100 relative overflow-hidden">
      <div className="absolute bottom-[5%] left-[-5%] w-[350px] h-[350px] rounded-full bg-wood-400/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-bold tracking-widest text-wood-500 uppercase bg-wood-100 px-4 py-1.5 rounded border border-wood-200">
            Connect With Us
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
            Book a Personal Garden Consultation
          </h2>
          <p className="text-stone-750 text-sm sm:text-base max-w-2xl leading-relaxed mt-4">
            Ready to ground your landscape vision? Give us a outline of your project, size, and timeline. Our architectural designers will get in touch with you within 24 hours.
          </p>
        </div>

        {/* Dynamic Pre-fill Notification Banner */}
        <AnimatePresence>
          {hasLoadedEstimate && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-forest-900 text-stone-50 p-4 rounded-sm mb-8 flex items-center justify-between shadow-md border border-forest-950 overflow-hidden"
              id="pref-notification"
            >
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-wood-300 animate-spin" />
                <div className="text-xs">
                  <span className="font-bold text-wood-100">Scope Loaded Successfully!</span> We have calculated your dimensions and filled in the message box below with project estimations.
                </div>
              </div>
              <button
                onClick={() => setHasLoadedEstimate(false)}
                className="text-stone-300 hover:text-stone-50 font-bold text-xs underline uppercase ml-4 cursor-pointer"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Main Inquiry Form Panel (Left Column - 7 cols) */}
          <div className="lg:col-span-7 bg-stone-50 rounded-sm p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  id="submit-success-block"
                >
                  <div className="w-16 h-16 rounded-full bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-900 shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold text-forest-950">
                    Thank You, Landscape Outline Received!
                  </h3>
                  <p className="text-sm text-stone-700 max-w-md leading-relaxed">
                    Our lead landscape designer is reviewing your garden footprint and budget estimate. We will contact you shortly to schedule an on-site consultation.
                  </p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="mt-4 bg-forest-900 hover:bg-forest-600 text-stone-50 font-bold text-xs px-6 py-2.5 rounded-sm transition-colors cursor-pointer"
                  >
                    Send Another Question
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Validation errors summary */}
                  {submitStatus === 'error' && validationErrors.length > 0 && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-sm border border-red-100 flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider mb-1">Verify input fields:</div>
                        <ul className="text-[11px] list-disc list-inside space-y-0.5">
                          {validationErrors.map((err, idx) => (
                            <li key={idx}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Input Block Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="name" className="text-xs font-bold text-forest-900 uppercase tracking-widest block">
                        Full Name <span className="text-wood-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Liam Sterling"
                        className="w-full text-sm bg-stone-100/40 border border-stone-200 rounded-sm px-4 py-3 text-stone-900 focus:bg-stone-50 focus:border-forest-400 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Email Profile */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="email" className="text-xs font-bold text-forest-900 uppercase tracking-widest block">
                        Email Address <span className="text-wood-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. liam@example.com"
                        className="w-full text-sm bg-stone-100/40 border border-stone-200 rounded-sm px-4 py-3 text-stone-900 focus:bg-stone-50 focus:border-forest-400 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Phone (Optional) */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="phone" className="text-xs font-bold text-forest-900 uppercase tracking-widest block">
                        Telephone (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +1 (555) 345-6789"
                        className="w-full text-sm bg-stone-100/40 border border-stone-200 rounded-sm px-4 py-3 text-stone-900 focus:bg-stone-50 focus:border-forest-400 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Project Option Dropdown */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="projectType" className="text-xs font-bold text-forest-900 uppercase tracking-widest block">
                        Scope Service Category
                      </label>
                      <select
                        name="projectType"
                        id="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full text-sm bg-stone-100/40 border border-stone-200 rounded-sm px-4 py-3 text-stone-900 focus:bg-stone-50 focus:border-forest-400 focus:outline-none transition-all cursor-pointer"
                      >
                        <option value="Custom Garden Design">Custom Garden Design</option>
                        <option value="3D Architectural Landscape Visualization">3D Architectural Landscape Visualization</option>
                        <option value="Complete Garden Maintenance">Complete Garden Maintenance</option>
                        <option value="Hardscape Masonry & Structures">Hardscape Masonry & Structures</option>
                        <option value="Hourly Professional Horticulture Consulting">Hourly Consulting Advice</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Input Box */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="message" className="text-xs font-bold text-forest-900 uppercase tracking-widest block">
                      Describe your outdoor plan <span className="text-wood-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Outline any key constraints such as garden sizing (sq ft), shade coverage, layout desires, or design elements..."
                      className="w-full text-sm bg-stone-100/40 border border-stone-200 rounded-sm px-4 py-3 text-stone-900 focus:bg-stone-50 focus:border-forest-400 focus:outline-none transition-all leading-relaxed"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex items-center justify-between">
                    <p className="text-[10.5px] text-stone-550 font-semibold select-none flex items-center">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-wood-500" />
                      <span>Data protected with 256-bit protocol</span>
                    </p>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center space-x-2 font-bold text-xs text-stone-50 bg-forest-900 hover:bg-forest-600 px-7 py-3 rounded-sm shadow-md transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-stone-50" />
                          <span>Dispatching...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Request</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </AnimatePresence>

          </div>

          {/* Business Hours & Contact Details Card (Right Column - 5 cols) */}
          <div className="lg:col-span-12 xl:col-span-5 lg:flex lg:flex-row xl:flex-col lg:gap-8 bg-forest-900 text-stone-200 rounded-sm p-6 sm:p-8 border border-forest-950 shadow-lg flex flex-col justify-between text-left h-full">
            
            <div className="w-full">
              {/* Heading */}
              <div className="pb-4 border-b border-forest-850/60 mb-6">
                <h3 className="font-sans text-lg font-bold text-stone-50">Studio Information</h3>
                <p className="text-[11px] text-stone-400">Medamidula Gardening HQ & Design Lab</p>
              </div>

              {/* Contact Icons Items */}
              <div className="space-y-5 mb-8">
                
                {/* Phone */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-sm bg-forest-850 flex items-center justify-center text-wood-400 shadow-inner flex-shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Horticultural Helpline</span>
                    <a href="tel:5551234455" className="font-bold text-stone-100 hover:text-wood-300 transition-colors text-sm">
                      (555) 123-4455
                    </a>
                  </div>
                </div>

                {/* Email address */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-sm bg-forest-850 flex items-center justify-center text-wood-400 shadow-inner flex-shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">General Inquiries</span>
                    <a href="mailto:design@medamidulagardening.com" className="font-bold text-stone-100 hover:text-wood-300 transition-colors text-sm underline break-all">
                      design@medamidulagardening.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-sm bg-forest-850 flex items-center justify-center text-wood-400 shadow-inner flex-shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Design Studio Address</span>
                    <span className="font-bold text-stone-100 text-sm">
                      480 Pine Valley Drive, Suite C<br />
                      North Vancouver, BC V7G 1L9
                    </span>
                  </div>
                </div>

              </div>
            </div>

            <div className="w-full pt-6 lg:pt-0 xl:pt-6 border-t lg:border-t-0 xl:border-t border-forest-850/60">
              {/* Working Hours list */}
              <div className="flex items-center space-x-2.5 mb-4 text-stone-300 font-bold uppercase text-[11px] tracking-widest">
                <Clock className="w-4 h-4 text-wood-400" />
                <span>Operating hours</span>
              </div>

              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs text-stone-300 font-medium font-sans">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-stone-400 font-semibold tracking-wider">Monday – Friday</span>
                  <span className="font-bold text-stone-50 mt-0.5">8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase text-stone-400 font-semibold tracking-wider">Saturday</span>
                  <span className="font-bold text-stone-50 mt-0.5">9:00 AM – 4:00 PM</span>
                </div>
                <div className="flex flex-col col-span-2 pt-1">
                  <span className="text-[10px] uppercase text-stone-400 font-semibold tracking-wider">Sunday / Holidays</span>
                  <span className="font-bold text-wood-300 mt-0.5">On-site Consultation ONLY</span>
                </div>
              </div>

              {/* Licensing badge */}
              <div className="mt-6 flex items-center space-x-2 bg-forest-950/40 p-3 rounded-sm border border-forest-850/50">
                <div className="w-2h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold text-stone-300 uppercase tracking-wider">
                  Licensed Custom Landscape Builder
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
