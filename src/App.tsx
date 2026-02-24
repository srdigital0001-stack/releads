/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { supabase } from './lib/supabase';
import { 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  Monitor, 
  Tablet, 
  Smartphone, 
  ArrowRight, 
  MapPin, 
  Home, 
  Building2, 
  Briefcase, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  Globe,
  Clock,
  Star,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';

// --- Types ---

type DeviceType = 'desktop' | 'tablet' | 'mobile';

// --- Components ---

const WhatsAppIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  disabled = false
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp'; 
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";
  const variants = {
    primary: "bg-primary text-white btn-glow-primary hover:bg-primary/90",
    secondary: "bg-accent text-white btn-glow-accent hover:bg-accent/90",
    outline: "border-2 border-accent text-accent btn-glow-accent hover:bg-accent/5",
    ghost: "text-primary hover:bg-primary/5",
    whatsapp: "bg-whatsapp text-white btn-glow-whatsapp hover:bg-whatsapp/90"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string; key?: React.Key }) => (
  <div className={`glass rounded-[20px] p-6 ${className}`}>
    {children}
  </div>
);

const DeviceShowcase = () => {
  const [device, setDevice] = useState<DeviceType>('desktop');

  const containerStyles = {
    desktop: "w-[98%] md:w-full aspect-video max-w-4xl",
    tablet: "w-[90%] md:w-[60%] aspect-[3/4] max-w-md",
    mobile: "w-[85%] md:w-[35%] aspect-[9/19.5] max-w-[280px]"
  };

  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 w-full px-2">
      <div className="flex p-1 bg-slate-100 rounded-full border border-slate-200 overflow-x-auto max-w-full no-scrollbar">
        {(['desktop', 'tablet', 'mobile'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setDevice(type)}
            className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
              device === type 
                ? "bg-primary text-white shadow-lg" 
                : "text-slate-500 hover:text-primary"
            }`}
          >
            {type === 'desktop' && <Monitor size={16} />}
            {type === 'tablet' && <Tablet size={16} />}
            {type === 'mobile' && <Smartphone size={16} />}
            <span className="capitalize">{type}</span>
          </button>
        ))}
      </div>

      <div className="relative w-full flex flex-col justify-center items-center perspective-1000">
        <motion.div 
          layout
          className={`relative bg-white device-border transition-all duration-500 ease-in-out animate-border-glow ${containerStyles[device]} ${device === 'desktop' ? '!rounded-xl md:!rounded-2xl !border-[6px] md:!border-[10px]' : ''}`}
        >
          {device !== 'desktop' && <div className="device-notch" />}
          {/* Device Content - Realistic Realtor Website Preview */}
          <div className="w-full h-full overflow-y-auto bg-slate-50 animate-bg-glow-morph">
            {/* Nav */}
            <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-slate-100 px-4 py-3 flex justify-between items-center z-10">
              <div className="font-bold text-primary text-lg">SR Digital</div>
              <div className="hidden md:flex gap-4 text-xs font-medium text-slate-600">
                <span>Home</span>
                <span>Projects</span>
                <span>About</span>
                <span>Contact</span>
              </div>
              <Menu size={18} className="md:hidden text-slate-600" />
            </div>

            {/* Hero */}
            <div className="relative h-48 md:h-64 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/luxury-apt/1200/800" 
                alt="Luxury Apartment" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 text-white">
                <h3 className="text-lg md:text-2xl font-bold leading-tight">Luxury 3BHK Apartments in Noida Extension</h3>
                <p className="text-[10px] md:text-sm mt-2 opacity-90">Starting from ₹85L* onwards</p>
                <button className="mt-4 bg-accent text-white text-[10px] md:text-xs font-bold px-4 py-2 rounded-md w-fit">
                  Book Site Visit
                </button>
              </div>
            </div>

            {/* Property Details */}
            <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <MapPin size={14} className="text-accent" />
                  Sector 150, Noida
                </div>
                <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded w-fit border border-emerald-100">
                  RERA ID: UPRERAPRJ12345
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-2 rounded border border-slate-100 text-center">
                    <div className="text-[10px] text-slate-400">Area</div>
                    <div className="text-xs font-bold">1850 Sq.Ft.</div>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-100 text-center">
                    <div className="text-[10px] text-slate-400">Status</div>
                    <div className="text-xs font-bold">Under Const.</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Amenities</h4>
                <div className="grid grid-cols-4 gap-2">
                  {[Home, ShieldCheck, Zap, Briefcase].map((Icon, i) => (
                    <div key={i} className="aspect-square bg-white rounded border border-slate-100 flex items-center justify-center">
                      <Icon size={16} className="text-primary" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="bg-primary/5 p-4 md:p-6 border-t border-primary/10">
              <h4 className="text-sm font-bold text-primary mb-4">Request Project Details</h4>
              <div className="space-y-3">
                <input type="text" placeholder="Full Name" className="w-full bg-white border border-slate-200 rounded p-2 text-xs" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-white border border-slate-200 rounded p-2 text-xs" />
                <button className="w-full bg-primary text-white font-bold py-2 rounded text-xs">Submit Inquiry</button>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Laptop Base Simulation */}
        {device === 'desktop' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-[105%] md:w-[110%] h-2 md:h-4 bg-slate-800 rounded-b-xl mt-[-2px] relative z-10 shadow-xl"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 h-1 md:h-2 bg-slate-700 rounded-b-lg" />
          </motion.div>
        )}
        
        {/* Subtle shadow under device */}
        <div className="absolute -bottom-10 w-[80%] h-10 bg-black/10 blur-2xl rounded-full -z-10" />
      </div>
    </div>
  );
};

const Input = ({ 
  label, 
  icon: Icon, 
  ...props 
}: { 
  label: string; 
  icon: React.ElementType; 
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="space-y-1.5 group">
    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors">
      {label} {props.required && '*'}
    </label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
        <Icon size={18} />
      </div>
      <input 
        {...props}
        className={cn(
          "w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm text-sm font-medium",
          props.className
        )}
      />
    </div>
  </div>
);

const Select = ({ 
  label, 
  icon: Icon, 
  children, 
  ...props 
}: { 
  label: string; 
  icon: React.ElementType; 
  children: React.ReactNode; 
} & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="space-y-1.5 group">
    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors">
      {label} {props.required && '*'}
    </label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors pointer-events-none">
        <Icon size={18} />
      </div>
      <select 
        {...props}
        className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm text-sm font-medium appearance-none"
      >
        {children}
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
        <ChevronRight size={16} className="rotate-90" />
      </div>
    </div>
  </div>
);

const ApplicationForm = ({ onSuccess }: { onSuccess?: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    company: '',
    city: '',
    type: 'Realtor',
    projects: '',
    budget: '',
    timeline: '',
    seo: 'No'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.whatsapp.length !== 10) {
      alert("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    // Trigger success UI immediately
    if (onSuccess) onSuccess(formData);

    // Save to Supabase in background
    supabase
      .from('leads')
      .insert([
        { 
          name: formData.name,
          whatsapp: formData.whatsapp,
          company: formData.company,
          city: formData.city,
          type: formData.type,
          projects: formData.projects,
          budget: formData.budget,
          timeline: formData.timeline,
          seo: formData.seo,
          created_at: new Date().toISOString()
        }
      ])
      .then(({ error }) => {
        if (error) console.error('Error saving lead:', error.message);
      });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <Input 
          label="Full Name"
          icon={Star}
          required
          placeholder="John Doe"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        <div className="space-y-1.5 group">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors">
            WhatsApp Number *
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors flex items-center gap-1.5">
              <Phone size={18} />
              <span className="text-xs font-bold border-r border-slate-200 pr-2">+91</span>
            </div>
            <input 
              required
              type="tel" 
              maxLength={10}
              pattern="[0-9]{10}"
              className="w-full pl-24 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm text-sm font-medium"
              placeholder="98765 43210"
              value={formData.whatsapp}
              onChange={e => setFormData({...formData, whatsapp: e.target.value.replace(/\D/g, '')})}
            />
          </div>
        </div>
        <Input 
          label="Company Name"
          icon={Building2}
          required
          placeholder="Skyline Realty"
          value={formData.company}
          onChange={e => setFormData({...formData, company: e.target.value})}
        />
        <Input 
          label="City"
          icon={MapPin}
          required
          placeholder="Noida / Gurgaon"
          value={formData.city}
          onChange={e => setFormData({...formData, city: e.target.value})}
        />
        <Select 
          label="I am a..."
          icon={Briefcase}
          required
          value={formData.type}
          onChange={e => setFormData({...formData, type: e.target.value})}
        >
          <option>Realtor</option>
          <option>Builder</option>
          <option>Property Consultant</option>
        </Select>
        <Input 
          label="Active Projects"
          icon={Home}
          required
          placeholder="e.g. 5-10"
          value={formData.projects}
          onChange={e => setFormData({...formData, projects: e.target.value})}
        />
        <Select 
          label="Monthly Budget"
          icon={BarChart3}
          required
          value={formData.budget}
          onChange={e => setFormData({...formData, budget: e.target.value})}
        >
          <option value="">Select Budget</option>
          <option>₹25k - ₹50k</option>
          <option>₹50k - ₹1L</option>
          <option>₹1L+</option>
        </Select>
        <Select 
          label="Launch Timeline"
          icon={Clock}
          required
          value={formData.timeline}
          onChange={e => setFormData({...formData, timeline: e.target.value})}
        >
          <option value="">Select Timeline</option>
          <option>ASAP</option>
          <option>Within 2 Weeks</option>
          <option>Within 1 Month</option>
        </Select>
        
        <div className="md:col-span-2 flex flex-col gap-3 py-4 px-5 bg-slate-50 rounded-2xl border border-slate-100">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Need SEO & Google Ads?</span>
          <div className="flex gap-6">
            {['Yes', 'No'].map(opt => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    required
                    type="radio" 
                    name="seo" 
                    checked={formData.seo === opt} 
                    onChange={() => setFormData({...formData, seo: opt})}
                    className="peer sr-only"
                  />
                  <div className="w-5 h-5 border-2 border-slate-300 rounded-full peer-checked:border-primary transition-all" />
                  <div className="absolute w-2.5 h-2.5 bg-primary rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                </div>
                <span className="text-sm font-semibold text-slate-600 group-hover:text-primary transition-colors">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 pt-4">
          <Button 
            variant="secondary" 
            className="w-full py-4 text-base font-black tracking-wide animate-shimmer rounded-2xl shadow-xl shadow-accent/20"
          >
            Request Custom Proposal <ArrowRight size={20} />
          </Button>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
              <ShieldCheck size={12} className="text-emerald-500" />
              100% Secure
            </div>
            <div className="w-1 h-1 bg-slate-200 rounded-full" />
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
              <Zap size={12} className="text-amber-500" />
              Fast Response
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

const CompactForm = ({ onSuccess }: { onSuccess?: (data: any) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    type: 'Realtor'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.whatsapp.length !== 10) {
      alert("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    // Trigger success UI immediately
    if (onSuccess) onSuccess(formData);

    // Save to Supabase in background
    supabase
      .from('leads')
      .insert([
        { 
          name: formData.name,
          whatsapp: formData.whatsapp,
          type: formData.type,
          is_compact: true,
          created_at: new Date().toISOString()
        }
      ])
      .then(({ error }) => {
        if (error) console.error('Error saving lead:', error.message);
      });
  };

  return (
    <GlassCard className="p-6 md:p-8 border-primary/10 shadow-2xl hover:shadow-primary/10 transition-all duration-500 rounded-[2.5rem]">
      <div className="mb-6 md:mb-8 text-center">
        <h4 className="text-xl md:text-2xl font-black text-primary tracking-tight">Get a Quote</h4>
        <p className="text-slate-500 text-xs md:text-sm mt-1">Response time: &lt; 2 hours</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input 
          label="Full Name"
          icon={Star}
          required
          placeholder="John Doe"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        <div className="space-y-1.5 group">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 group-focus-within:text-primary transition-colors">
            WhatsApp Number *
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors flex items-center gap-1.5">
              <Phone size={18} />
              <span className="text-xs font-bold border-r border-slate-200 pr-2">+91</span>
            </div>
            <input 
              required
              type="tel" 
              maxLength={10}
              pattern="[0-9]{10}"
              className="w-full pl-24 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm text-sm font-medium"
              placeholder="98765 43210"
              value={formData.whatsapp}
              onChange={e => setFormData({...formData, whatsapp: e.target.value.replace(/\D/g, '')})}
            />
          </div>
        </div>
        <Select 
          label="I am a..."
          icon={Briefcase}
          required
          value={formData.type}
          onChange={e => setFormData({...formData, type: e.target.value})}
        >
          <option>Realtor</option>
          <option>Builder</option>
          <option>Consultant</option>
        </Select>
        <Button 
          variant="secondary" 
          className="w-full py-4 text-base font-bold animate-shimmer rounded-2xl mt-4"
        >
          Request Free Proposal <ArrowRight size={18} />
        </Button>
      </form>
    </GlassCard>
  );
};


const ThankYou = ({ data, onComplete }: { data: any, onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleWhatsApp = () => {
    const agencyNumber = "919211841593";
    const message = data.isQuickChat 
      ? `Hi SR Digital, I'm interested in a custom website.`
      : `Hi SR Digital, I'm interested in a custom website.\n\nName: ${data.name}\nWhatsApp: ${data.whatsapp}\nCompany: ${data.company || 'N/A'}\nCity: ${data.city || 'N/A'}\nType: ${data.type}\nProjects: ${data.projects || 'N/A'}\nBudget: ${data.budget || 'N/A'}\nTimeline: ${data.timeline || 'N/A'}\nSEO: ${data.seo || 'N/A'}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${agencyNumber}?text=${encoded}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center text-center p-6"
    >
      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-8 animate-bounce">
        <CheckCircle2 size={48} />
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Application Received!</h2>
      <p className="text-xl text-slate-600 max-w-md mx-auto mb-8">
        Thank you for your interest in SR Digital. We've received your details and our team will review them shortly.
      </p>
      
      <div className="space-y-4 w-full max-w-sm">
        <Button variant="whatsapp" className="w-full py-4 text-lg shadow-xl shadow-whatsapp/20 animate-shimmer" onClick={handleWhatsApp}>
          <WhatsAppIcon size={24} />
          Chat with us on WhatsApp
        </Button>
        
        <button 
          onClick={onComplete}
          className="text-slate-400 hover:text-primary transition-colors text-sm font-medium flex items-center justify-center gap-2 mx-auto"
        >
          <span>Redirecting to home in 5s...</span>
        </button>
      </div>

      <div className="mt-12 w-64 h-1 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 5, ease: "linear" }}
          className="h-full bg-primary"
        />
      </div>

      <div className="mt-8 flex items-center gap-2 text-slate-300">
        <Clock size={16} />
        <span className="text-xs uppercase tracking-widest font-bold">Average response time: 2 hours</span>
      </div>
    </motion.div>
  );
};

const WhatsAppPopup = ({ isOpen, onClose, onSuccess }: { isOpen: boolean, onClose: () => void, onSuccess: (data: any) => void }) => {
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) return;
    onSuccess({ whatsapp: phone, isQuickChat: true });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="relative bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-primary">
              <X size={24} />
            </button>
            <div className="text-center space-y-4 mb-8">
              <div className="w-16 h-16 bg-whatsapp/10 rounded-2xl flex items-center justify-center text-whatsapp mx-auto">
                <WhatsAppIcon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary">Chat on WhatsApp</h3>
              <p className="text-slate-500 text-sm">Enter your number to start a direct conversation with our experts.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">+91</span>
                <input 
                  required
                  autoFocus
                  type="tel" 
                  maxLength={10}
                  pattern="[0-9]{10}"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                />
              </div>
              <Button variant="whatsapp" className="w-full py-4 animate-shimmer">
                Start Chat Now
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 24, seconds: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-2 sm:gap-4 md:gap-6 justify-center">
      {[
        { val: timeLeft.hours, label: 'Hours' },
        { val: timeLeft.minutes, label: 'Minutes' },
        { val: timeLeft.seconds, label: 'Seconds' }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center group">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 blur-xl rounded-2xl group-hover:bg-accent/40 transition-all duration-500" />
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-black shadow-2xl">
              <span className="tabular-nums drop-shadow-lg">
                {String(item.val).padStart(2, '0')}
              </span>
            </div>
          </div>
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mt-3 text-white/60 group-hover:text-white transition-colors">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [submissionData, setSubmissionData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Simple reveal logic
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (submissionData) {
    return <ThankYou data={submissionData} onComplete={() => setSubmissionData(null)} />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <WhatsAppPopup 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={(data) => setSubmissionData(data)}
      />
      <div className="grain-overlay" />
      
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.open('https://wa.me/919211841593?text=Hi SR Digital, I want to discuss a custom website project.', '_blank')}
          className="w-14 h-14 bg-whatsapp text-white rounded-full shadow-2xl flex items-center justify-center btn-glow-whatsapp animate-float"
        >
          <WhatsAppIcon size={28} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.location.href = 'tel:+919211841593'}
          className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center btn-glow-primary"
        >
          <Phone size={24} />
        </motion.button>
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="https://lengthy-silver-enmyf91qfx.edgeone.app/IMG_1404-removebg-preview.png" 
              alt="SR Digital Logo" 
              className="h-12 sm:h-16 md:h-24 w-auto object-contain animate-logo"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Button variant="secondary" className="px-8 py-3 text-base shadow-lg shadow-accent/20 animate-shimmer" onClick={() => window.location.href = 'tel:+919211841593'}>
              Book Strategy Call <ArrowRight size={18} />
            </Button>
          </div>
          <button 
            className="md:hidden text-primary p-2 hover:bg-primary/5 rounded-xl transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-50 md:hidden"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-[60] shadow-2xl md:hidden p-8 flex flex-col"
              >
                <div className="flex justify-between items-center mb-12">
                  <img 
                    src="https://lengthy-silver-enmyf91qfx.edgeone.app/IMG_1404-removebg-preview.png" 
                    alt="Logo" 
                    className="h-12 w-auto"
                  />
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-slate-400 hover:text-primary transition-colors"
                  >
                    <X size={28} />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {[
                    { label: 'Features', href: '#features' },
                    { label: 'Showcase', href: '#showcase' },
                    { label: 'Testimonials', href: '#testimonials' },
                    { label: 'Apply Now', href: '#apply' }
                  ].map((link) => (
                    <a 
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-2xl font-bold text-primary hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-auto space-y-4">
                  <Button 
                    variant="secondary" 
                    className="w-full py-4 text-lg"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.location.href = 'tel:+919211841593';
                    }}
                  >
                    Book Call <ArrowRight size={20} />
                  </Button>
                  <Button 
                    variant="whatsapp" 
                    className="w-full py-4 text-lg"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.open('https://wa.me/919211841593', '_blank');
                    }}
                  >
                    <WhatsAppIcon size={20} />
                    WhatsApp
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-40 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-primary leading-[1.1] tracking-tight animate-text-glow"
            >
              Your Real Estate Website Should <span className="text-accent animate-highlight-glow">Generate Site Visits</span> Not Just Look Good.
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-5 flex flex-col items-center lg:items-start"
            >
              {[
                "Advanced Property Listing System",
                "WhatsApp Direct Inquiry Integration",
                "Site Visit Booking Funnel",
                "Google Map & Location Highlight",
                "Mobile-Optimized Lead Capture"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-slate-700 font-semibold text-lg text-left w-full max-w-md lg:max-w-none">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-emerald-600" />
                  </div>
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex justify-center lg:justify-end relative"
          >
            <div className="relative w-full max-w-[380px] h-[600px] sm:h-[700px] device-border bg-white shadow-[0_0_60px_rgba(10,61,145,0.2)] group animate-border-glow">
              <div className="device-notch" />
              <div className="w-full h-full overflow-y-auto bg-gradient-to-b from-white to-slate-50 p-4 sm:p-6 pt-12 custom-scrollbar">
                <div className="mb-6 sm:mb-8 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 sm:mb-4">
                    <Zap size={12} className="fill-primary" />
                    Limited Availability
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-primary tracking-tight leading-tight">Apply for Your Custom Realtor Website</h3>
                  <p className="text-slate-400 text-[10px] sm:text-xs mt-2 font-medium">Get a response within 2 hours</p>
                </div>
                <ApplicationForm onSuccess={(data) => setSubmissionData(data)} />
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 blur-3xl rounded-full -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 blur-3xl rounded-full -z-10 animate-pulse" />
          </motion.div>
        </div>
      </section>

      {/* Device Showcase Section */}
      <section id="showcase" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">See How Your Website Looks on Every Device</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Our websites are engineered to provide a seamless experience whether your clients are browsing on a desktop or on the go.</p>
          </div>
          
          <div className="scroll-reveal">
            <DeviceShowcase />
          </div>
        </div>
      </section>

      {/* Project Showcase Section */}
      <section className="py-24 px-6 overflow-hidden bg-slate-50/30">
        <div className="max-w-7xl mx-auto space-y-32">
          <div className="text-center space-y-4 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Our Recent Project Showcase</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A side-by-side look at how our custom designs adapt perfectly to every screen.</p>
          </div>

          {[
            {
              desktop: "https://xeric-yellow-kdhvp8bpbx.edgeone.app/Image%2023-02-26%20at%202.14 PM.jpg",
              tablet: "https://breakable-tan-prfidxp9kt.edgeone.app/IMG_4469.png",
              mobile: "https://breakable-tan-prfidxp9kt.edgeone.app/IMG_4469.png",
            },
            {
              desktop: "https://anonymous-apricot-2lvcmknexz.edgeone.app/Image%2023-02-26%20at%202.07 PM.jpg",
              tablet: "https://dizzy-amethyst-uhtrbx4j3q.edgeone.app/IMG_4468.png",
              mobile: "https://dizzy-amethyst-uhtrbx4j3q.edgeone.app/IMG_4468.png",
            }
          ].map((project, idx) => (
            <div key={idx} className="scroll-reveal">
              <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-12 md:gap-8 lg:gap-16">
                {/* Desktop View */}
                <div className="w-full md:flex-1 max-w-2xl group">
                  <div className="relative bg-slate-900 rounded-2xl p-1.5 shadow-2xl border border-slate-800 transition-transform duration-500 group-hover:-translate-y-2 animate-border-glow">
                    <div className="bg-white rounded-xl overflow-hidden aspect-video">
                      <img src={project.desktop} alt="Desktop View" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-[0.2em]">Desktop View</p>
                </div>

                {/* Tablet View */}
                <div className="w-[70%] md:w-[25%] lg:w-[20%] group">
                  <div className="relative bg-slate-900 rounded-2xl p-1.5 shadow-2xl border border-slate-800 transition-transform duration-500 group-hover:-translate-y-2 animate-border-glow">
                    <div className="bg-white rounded-xl overflow-hidden aspect-[3/4]">
                      <img src={project.tablet} alt="Tablet View" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-[0.2em]">Tablet View</p>
                </div>

                {/* Mobile View */}
                <div className="w-[50%] md:w-[15%] lg:w-[12%] group">
                  <div className="relative bg-slate-900 rounded-[2.5rem] p-1.5 shadow-2xl border border-slate-800 transition-transform duration-500 group-hover:-translate-y-2 animate-border-glow">
                    <div className="bg-white rounded-[2rem] overflow-hidden aspect-[9/19.5]">
                      <img src={project.mobile} alt="Mobile View" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <p className="text-center text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-[0.2em]">Mobile View</p>
                </div>
              </div>
              
              {idx === 0 && <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent pt-24" />}
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="py-20 md:py-32 px-6 relative">
        <div className="absolute inset-0 bg-primary/[0.02] -z-10" />
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-6 md:p-12 border-primary/10 scroll-reveal hover:shadow-primary/5 transition-all duration-700">
            <div className="text-center space-y-4 mb-8 md:mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Apply for Your Custom Realtor Website</h2>
              <p className="text-slate-500 text-sm md:text-base">We only work with professionals serious about scaling their real estate business.</p>
            </div>
            <ApplicationForm onSuccess={(data) => setSubmissionData(data)} />
          </GlassCard>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(10,61,145,0.03)_0%,transparent_70%)] -z-10" />
        
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-6 scroll-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
              <Zap size={14} className="fill-primary" />
              Conversion Focused
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-primary tracking-tight">
              Designed for <span className="text-accent">Lead Generation</span> — Not Just Design
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Every pixel is engineered for one goal: converting casual visitors into high-intent site visits and inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Mobile First Layout", desc: "90% of your buyers are on mobile. We build for them first, ensuring a flawless thumb-friendly experience.", icon: Smartphone, color: "bg-blue-500" },
              { title: "Fast Loading (90+ Score)", desc: "Speed kills bounce rates. Our sites load in under 2 seconds, keeping users engaged and ready to browse.", icon: Zap, color: "bg-amber-500" },
              { title: "WhatsApp Auto Capture", desc: "One-click WhatsApp chat integration to capture leads instantly without them filling long forms.", icon: WhatsAppIcon, color: "bg-whatsapp" },
              { title: "Lead Filtering Forms", desc: "Pre-qualify buyers before they even call you. Save time by focusing only on serious property seekers.", icon: ShieldCheck, color: "bg-indigo-500" },
              { title: "Google Maps Integration", desc: "Interactive location highlights for every project. Let buyers visualize their future neighborhood.", icon: MapPin, color: "bg-rose-500" },
              { title: "SEO-Optimized Pages", desc: "Rank for 'Luxury 3BHK in [Your City]' keywords and get organic traffic without spending on ads.", icon: Globe, color: "bg-cyan-500" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/30 hover:shadow-primary/5 transition-all duration-500 flex flex-col gap-6"
              >
                <div className={`w-14 h-14 ${feature.color}/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon size={28} className={feature.color.replace('bg-', 'text-').replace('-500', '-600')} />
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300">{feature.title}</h4>
                  <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center scroll-reveal pt-8">
            <Button variant="primary" className="mx-auto px-12 py-5 text-lg shadow-2xl shadow-primary/20">
              Transform Your Digital Presence
            </Button>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto bg-primary rounded-[32px] md:rounded-[48px] p-8 md:p-24 text-center text-white relative overflow-hidden scroll-reveal shadow-[0_40px_100px_-20px_rgba(10,61,145,0.4)]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#0E4BB1] to-blue-900 -z-10" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />
          
          <div className="relative z-10 space-y-8 md:space-y-10">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-accent">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Limited Availability
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-7xl font-black leading-[1.1] tracking-tight">
              We Take Only <span className="text-accent underline decoration-white/20 underline-offset-8">4 Realtor Projects</span> Per Month
            </h2>
            <p className="text-white/80 text-base md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
              To maintain our signature design quality & lead performance, we strictly limit our monthly intake. Secure your slot for next month today.
            </p>
            
            <div className="py-4 md:py-8">
              <CountdownTimer />
            </div>

            <Button 
              variant="secondary" 
              className="mx-auto px-8 md:px-12 py-4 md:py-6 text-xl md:text-2xl font-black rounded-2xl shadow-2xl shadow-accent/20 hover:shadow-accent/40 transition-all duration-500 transform hover:scale-105"
              onClick={() => {
                const element = document.getElementById('apply');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Secure Your Slot Now <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 scroll-reveal">
            <h2 className="text-4xl font-bold text-primary">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Within 45 days, our website started generating daily inquiries. The WhatsApp integration is a game-changer.", author: "Realtor, Noida", rating: 5 },
              { text: "Professional layout helped us close premium buyers for our luxury villa project in Gurgaon. Highly recommended.", author: "Builder, Gurgaon", rating: 5 },
              { text: "The best investment we've made for our digital presence. The lead quality has improved significantly.", author: "Consultant, Mumbai", rating: 5 }
            ].map((t, i) => (
              <GlassCard key={i} className="scroll-reveal flex flex-col justify-between border-slate-100">
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="fill-accent text-accent" />)}
                  </div>
                  <p className="text-slate-600 italic leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <div className="font-bold text-primary">{t.author}</div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-12 scroll-reveal">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-primary tracking-tight">Ready to Turn Your Website Into a Lead Machine?</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Button variant="primary" className="px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl w-full sm:w-auto" onClick={() => window.location.href = 'tel:+919211841593'}>
              Schedule Free Strategy Call
            </Button>
            <Button variant="whatsapp" className="px-8 md:px-10 py-4 md:py-5 text-lg md:text-xl w-full sm:w-auto shadow-xl shadow-whatsapp/20" onClick={() => window.open('https://wa.me/919211841593?text=Hi SR Digital, I want to discuss a custom website project.', '_blank')}>
              <WhatsAppIcon size={24} />
              WhatsApp Now
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 pt-8">
            {[
              { icon: ShieldCheck, label: "NDA Available" },
              { icon: Home, label: "Custom Design" },
              { icon: Zap, label: "Ongoing Support" },
              { icon: Globe, label: "SEO Ready" }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-400 font-medium">
                <badge.icon size={18} />
                <span className="text-sm">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-100 bg-slate-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2 space-y-6">
              <img 
                src="https://lengthy-silver-enmyf91qfx.edgeone.app/IMG_1404-removebg-preview.png" 
                alt="SR Digital Logo" 
                className="h-20 w-auto object-contain animate-logo"
                referrerPolicy="no-referrer"
              />
              <p className="text-slate-500 max-w-sm leading-relaxed">
                SR Digital is a premium real estate web agency dedicated to helping Indian Realtors and Builders scale their business through high-converting digital solutions.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#showcase" className="hover:text-primary transition-colors">Project Showcase</a></li>
                <li><a href="#apply" className="hover:text-primary transition-colors">Apply Now</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-400 text-xs font-medium">
              © 2026 SR Digital Agency. All rights reserved. Crafted for Excellence.
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
