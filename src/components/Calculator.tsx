import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Sparkles, Sprout, ArrowDown, ClipboardCheck, Calculator as CalcIcon } from 'lucide-react';

interface CalculatorProps {
  onApplyEstimate: (data: {
    messageText: string;
    projectType: string;
  }) => void;
}

interface AddonFeature {
  id: string;
  name: string;
  description: string;
  costPerSqFt: number;
  baseCost: number;
}

export default function Calculator({ onApplyEstimate }: CalculatorProps) {
  const [gardenSize, setGardenSize] = useState<number>(1500);
  const [serviceType, setServiceType] = useState<string>('design'); // 'design' | '3d-visualization' | 'stewardship'
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['lighting', 'walkway']);

  const addons: AddonFeature[] = [
    {
      id: 'walkway',
      name: 'Custom Flagstone Walkway',
      description: 'Hand-sourced limestone or slate pathways.',
      costPerSqFt: 3.5,
      baseCost: 800
    },
    {
      id: 'deck',
      name: 'Premium Cedar Decking',
      description: 'Precision timber patios and cedar borders.',
      costPerSqFt: 6.0,
      baseCost: 1500
    },
    {
      id: 'lighting',
      name: 'Warm LED Accent Lighting',
      description: 'Landscape uplighting and smart security fixtures.',
      costPerSqFt: 0,
      baseCost: 1200
    },
    {
      id: 'water',
      name: 'Modern Pond / Natural Stream',
      description: 'Secluded solar-fed water features and cascades.',
      costPerSqFt: 0,
      baseCost: 3500
    },
    {
      id: 'native-plants',
      name: 'Subtropical & Native Specimen Plants',
      description: 'Lush mature maples, shade-loving perennials.',
      costPerSqFt: 1.5,
      baseCost: 900
    }
  ];

  const handleToggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter(id => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  // Safe side effects calculating estimation brackets
  const [estLow, setEstLow] = useState(0);
  const [estHigh, setEstHigh] = useState(0);

  useEffect(() => {
    let baseRate = 2.5; // cost per sq ft
    let initialFlat = 1000;

    if (serviceType === '3d-visualization') {
      baseRate = 1.2;
      initialFlat = 800;
    } else if (serviceType === 'stewardship') {
      baseRate = 0.8;
      initialFlat = 400;
    }

    let calculatedCost = initialFlat + (gardenSize * baseRate);

    // Sum details from selected options
    addons.forEach(addon => {
      if (selectedAddons.includes(addon.id)) {
        calculatedCost += addon.baseCost + (gardenSize * addon.costPerSqFt);
      }
    });

    setEstLow(Math.round(calculatedCost * 0.9));
    setEstHigh(Math.round(calculatedCost * 1.15));
  }, [gardenSize, serviceType, selectedAddons]);

  const handleSaveToForm = () => {
    const selectedText = selectedAddons
      .map(id => addons.find(a => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const projectText = serviceType === 'design' 
      ? 'Custom Garden Design & Hardscaping' 
      : serviceType === '3d-visualization' 
      ? '3D Architectural Landscape Model' 
      : 'Complete Season stewardship';

    const prepMessage = `I used the Garden Cost Estimator.
Project Details:
- Garden Size: Approx. ${gardenSize.toLocaleString()} sq ft
- Service Intent: ${projectText}
- Selected Add-ons: ${selectedText || 'None selected'}
- Estimated Guide Range: $${estLow.toLocaleString()} - $${estHigh.toLocaleString()}

Please send me a detailed formal landscape proposal!`;

    // Trigger parent hook
    onApplyEstimate({
      messageText: prepMessage,
      projectType: serviceType === 'design' 
        ? 'Custom Garden Design' 
        : serviceType === '3d-visualization' 
        ? '3D Architectural Landscape Visualization' 
        : 'Complete Garden Maintenance'
    });

    // Smooth scroll down to form
    const formSection = document.getElementById('contact');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getComplexityLabel = () => {
    if (gardenSize < 1200) return 'Urban Courtyard / Patio';
    if (gardenSize < 4500) return 'Medium Residential Backyard';
    if (gardenSize < 9000) return 'Large Estate Landscaping';
    return 'Stately Multi-Zone Acreage';
  };

  return (
    <section id="estimator" className="py-24 bg-stone-100 relative">
      <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] rounded-full bg-forest-400/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-xs font-bold tracking-widest text-[#967259] uppercase bg-stone-50 px-4 py-1.5 rounded border border-stone-200">
            Interactive tool
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-forest-950 mt-5 tracking-tight">
            Garden Vision Scope Estimator
          </h2>
          <p className="text-stone-750 text-sm sm:text-base mt-4">
            Tune the sizing slider, select primary objectives, and add bespoke structures to outline your custom scope of work in real-time.
          </p>
        </div>

        {/* Dynamic Calculator interface grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Sizing Controller (Left Column - 7 cols) */}
          <div className="lg:col-span-7 bg-stone-50 rounded-sm p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between space-y-8">
            
            {/* 1. Size Slider */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <label className="text-sm font-bold text-forest-950 uppercase tracking-wider flex items-center">
                  <Sprout className="w-4 h-4 mr-1.5 text-forest-900" />
                  Your Garden Area Sizing
                </label>
                <div className="bg-forest-50 px-3.5 py-1 rounded-sm border border-forest-100 text-forest-950 font-sans font-bold text-sm">
                  {gardenSize.toLocaleString()} <span className="text-xs font-semibold text-stone-500">SQ FT</span>
                </div>
              </div>
              
              <div className="pt-2">
                <input
                  type="range"
                  min="500"
                  max="15000"
                  step="250"
                  value={gardenSize}
                  onChange={(e) => setGardenSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-stone-200 rounded-sm appearance-none cursor-pointer accent-forest-900"
                />
                <div className="flex justify-between text-[11px] text-stone-500 font-semibold pt-2">
                  <span>500 sq ft (Compact Patio)</span>
                  <span>7,500 sq ft</span>
                  <span>15,000+ sq ft (Estate)</span>
                </div>
              </div>
            </div>

            {/* 2. Primary Intent Selection */}
            <div className="space-y-4 pt-2">
              <label className="text-sm font-bold text-forest-950 uppercase tracking-wider block border-b border-stone-200 pb-2">
                Primary Goal
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'design', label: 'Bespoke Design', costLabel: 'From $2.50/sqft' },
                  { id: '3d-visualization', label: '3D Render Modeling', costLabel: 'From $1.20/sqft' },
                  { id: 'stewardship', label: 'Regular Maintenance', costLabel: 'From $0.80/sqft' }
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setServiceType(type.id)}
                    className={`p-4 rounded-sm border text-left transition-all duration-205 ${
                      serviceType === type.id
                        ? 'bg-forest-900 border-forest-900 text-stone-50 shadow-sm'
                        : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div className="font-bold text-xs leading-tight">{type.label}</div>
                    <div className={`text-[10px] uppercase tracking-wide mt-1 font-medium ${
                      serviceType === type.id ? 'text-forest-200' : 'text-stone-550'
                    }`}>
                      {type.costLabel}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Add-on structures Checklist */}
            <div className="space-y-4 pt-2">
              <label className="text-sm font-bold text-forest-950 uppercase tracking-wider block border-b border-stone-200 pb-2">
                Bespoke Structural Additions (Optional)
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {addons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => handleToggleAddon(addon.id)}
                      className={`p-3 rounded-sm border cursor-pointer select-none transition-all flex items-start space-x-3 ${
                        isChecked
                          ? 'bg-wood-100/40 border-wood-400 text-wood-950'
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        readOnly
                        className="mt-1 h-3.5 w-3.5 rounded-sm text-forest-900 focus:ring-forest-905"
                      />
                      <div>
                        <div className="font-bold text-xs leading-none">{addon.name}</div>
                        <p className="text-[10px] leading-tight text-stone-550 mt-1">{addon.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Pricing Panel Output (Right Column - 5 cols) */}
          <div className="lg:col-span-5 bg-forest-900 text-stone-100 rounded-sm p-6 sm:p-8 border border-forest-900 shadow-lg flex flex-col justify-between text-left">
            <div>
              {/* Box Header */}
              <div className="flex items-center justify-between pb-4 border-b border-forest-800/80 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-sm bg-forest-850 flex items-center justify-center text-wood-400">
                    <CalcIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs tracking-wider uppercase text-stone-105">Project Estimates</h3>
                    <p className="text-[9.5px] text-stone-400 leading-none">Non-binding reference price</p>
                  </div>
                </div>
                <span className="text-[9.5px] font-bold text-wood-400 uppercase tracking-widest bg-forest-950 px-2.5 py-1 rounded-sm border border-forest-800">
                  ESTIMATE RANGE
                </span>
              </div>

              {/* Estimate Large Number display */}
              <div className="space-y-1 mb-8">
                <span className="text-[10px] uppercase font-bold tracking-widest text-wood-400 block">Estimated Range Bracket</span>
                <div className="font-sans text-3xl sm:text-4xl font-extrabold text-stone-50 tracking-tight flex items-baseline">
                  ${estLow.toLocaleString()} - ${estHigh.toLocaleString()}
                  <span className="text-xs text-stone-450 font-semibold ml-2 uppercase">USD *</span>
                </div>
                <p className="text-[10px] leading-tight text-stone-400 mt-2">
                  * Dynamic estimates based on standard regional material & botanical sourcing logs.
                </p>
              </div>

              {/* Technical Breakdown Bullet log */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start justify-between text-xs pb-2 border-b border-forest-800/40">
                  <span className="text-stone-400">Project Profile Category</span>
                  <span className="font-bold text-stone-50 text-right">{getComplexityLabel()}</span>
                </div>

                <div className="flex items-start justify-between text-xs pb-2 border-b border-forest-800/40">
                  <span className="text-stone-400">Primary Objective Selected</span>
                  <span className="font-bold text-stone-50 uppercase tracking-wider text-right text-[10.5px]">
                    {serviceType === 'design' 
                      ? 'Garden Design' 
                      : serviceType === '3d-visualization' 
                      ? '3D Visualisation' 
                      : 'Seasonal Care'}
                  </span>
                </div>

                <div className="flex items-start justify-between text-xs pb-2 border-b border-forest-800/40">
                  <span className="text-stone-400">Selected Specialty Features</span>
                  <span className="font-bold text-stone-50 text-right">{selectedAddons.length} Applied</span>
                </div>

                <div className="flex items-start justify-between text-xs">
                  <span className="text-stone-400">Site Assessment Timeline</span>
                  <span className="font-bold text-wood-400 text-right">3 to 5 Days</span>
                </div>
              </div>

              {/* Info Notification Tips */}
              <div className="p-3 bg-forest-950/60 rounded-sm border border-forest-800/50 flex items-start space-x-2.5 mb-8 text-[11px] text-stone-300 leading-normal">
                <HelpCircle className="w-4 h-4 text-wood-400 flex-shrink-0 mt-0.5" />
                <p>
                  Apply this scope estimate to our inquiry database. We will automatically attach these specifics to your contact file and prepare drawings!
                </p>
              </div>
            </div>

            {/* Action Trigger Button to scroll down */}
            <button
              onClick={handleSaveToForm}
              className="w-full flex items-center justify-center space-x-2 bg-[#967259] hover:bg-[#7c422c] text-stone-50 font-bold text-xs tracking-wider py-4 rounded-sm shadow-md transition-all active:translate-y-0"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Apply scope to quote request</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
