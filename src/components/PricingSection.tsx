import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IrisLogo } from "./IrisLogo";
import { 
  GraduationCap, 
  Building2, 
  Award, 
  Settings, 
  Check, 
  Send, 
  Sparkles, 
  X, 
  ArrowLeft, 
  ArrowRight,
  Clock,
  ShieldCheck,
  Building,
  Mail,
  User,
  MessageSquare,
  HelpCircle,
  ThumbsUp,
  Bot,
  Sun,
  Moon
} from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  icon: React.ComponentType<any>;
  description: string;
  price: string;
  period: string;
  modules: string;
  setupFee: string;
  color: string;
  shadowColor: string;
}

interface PricingSectionProps {
  onBack: () => void;
  triggerToast: (msg: string) => void;
}

export default function PricingSection({ onBack, triggerToast }: PricingSectionProps) {
  const plans: PricingPlan[] = [
    {
      id: "seed",
      name: "IRIS Seed",
      icon: GraduationCap,
      description: "Schools (up to 500 students)",
      price: "₹4,999",
      period: "/ month",
      modules: "3 Modules",
      setupFee: "Setup: ₹15,000",
      color: "from-purple-900/40 to-indigo-900/40",
      shadowColor: "shadow-purple-500/5",
    },
    {
      id: "campus",
      name: "IRIS Campus",
      badge: "MOST POPULAR",
      icon: Building2,
      description: "Colleges (500–2000 students)",
      price: "₹12,999",
      period: "/ month",
      modules: "6 Modules",
      setupFee: "Setup: ₹35,000",
      color: "from-[#4B0082]/30 via-[#3D0080]/40 to-[#5F00B3]/20",
      shadowColor: "shadow-[#8A2BE2]/10",
    },
    {
      id: "university",
      name: "IRIS University",
      icon: Award,
      description: "Universities (2000+ students)",
      price: "₹29,999",
      period: "/ month",
      modules: "All 10 Modules",
      setupFee: "Setup: ₹60,000",
      color: "from-blue-900/40 to-purple-900/40",
      shadowColor: "shadow-blue-500/5",
    },
    {
      id: "enterprise",
      name: "IRIS Enterprise",
      icon: Settings,
      description: "Custom Build + White-Label",
      price: "₹75,000+",
      period: "/ project",
      modules: "Custom Modules",
      setupFee: "Custom SLA",
      color: "from-purple-950/40 to-slate-900/40",
      shadowColor: "shadow-indigo-500/5",
    },
  ];

  // Demo Submission Form State
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>("campus");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    triggerToast(`Selected ${plans.find(p => p.id === planId)?.name} plan! Fill in details below.`);
    
    // Smooth scroll down to the request form
    setTimeout(() => {
      document.getElementById("demo-request-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !institution.trim() || !phone.trim() || !role.trim()) {
      setFormError("Please fill out all required fields to register for demo sandbox access.");
      return;
    }

    setIsSubmitting(true);

    // Simulate sending details to our secure academic ecosystem portal
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      triggerToast("Demo sandbox credentials request successfully queued ✓");
    }, 1800);
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setInstitution("");
    setPhone("");
    setRole("");
    setNotes("");
    setIsSubmitted(false);
  };

  const fullName = `${firstName} ${lastName}`.trim();

  return (
    <div className={`w-full min-h-screen flex flex-col pt-[110px] pb-16 px-4 md:px-8 relative z-25 transition-colors duration-500 overflow-hidden ${
      isDarkMode ? "bg-transparent md:bg-[#070114]/25" : "bg-[#f8fafc] text-slate-800"
    }`}>
      {/* BACKGROUND PARTICLES EFFECT */}
      <div className="absolute inset-0 bg-radial-gradient from-purple-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="w-full max-w-full px-4 md:px-12 xl:px-20 mx-auto relative z-30 flex-1 flex flex-col justify-center mt-6">
        {/* HERO TITLE BLOCK */}
        <div className="text-center md:text-left mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-950/40 border border-purple-500/30 rounded-full font-mono text-[10px] tracking-wider text-purple-300 uppercase">
            <Sparkles className="w-3 h-3 text-purple-400 animate-pulse" /> Custom-Tailor Your Institution
          </div>
          <h1 className="text-3xl md:text-5xl font-black font-orbitron tracking-tight text-white uppercase drop-shadow-[0_2px_15px_rgba(138,43,226,0.15)]">
            Pricing Plans — <span className="bg-gradient-to-r from-purple-400 to-[#8A2BE2] bg-clip-text text-transparent">IRIS 365</span>
          </h1>
          <p className="text-sm text-gray-400 font-sans max-w-2xl font-light leading-relaxed">
            Affordable. Modular. Scalable. Built for institutions that demand secure automation, intelligent module interoperability, and beautiful visual clarity.
          </p>
        </div>

        {/* PRICING CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-16">
          {plans.map((plan) => {
            const IconComp = plan.icon;
            const isPopular = plan.badge !== undefined;
            const isSelected = selectedPlan === plan.id;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl border transition-all flex flex-col ${plan.shadowColor} ${
                  isSelected 
                    ? "bg-[#110129] border-[#8A2BE2] shadow-lg shadow-purple-900/30 ring-1 ring-purple-600/30" 
                    : "bg-[#090216]/65 border-white/6 hover:border-white/12"
                }`}
                id={`plan-card-${plan.id}`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-purple-600 to-[#8A2BE2] text-white text-[9px] font-bold font-orbitron tracking-widest px-4 py-1.5 rounded-full shadow-lg border border-purple-400/30 whitespace-nowrap block">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Inner padding container */}
                <div className="p-6 flex-1 flex flex-col items-center text-center">
                  {/* Option Icon Container */}
                  <div className="w-14 h-14 rounded-2xl bg-white/3 flex items-center justify-center mb-5 border border-white/8">
                    <IconComp className="w-7 h-7 text-purple-400" />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-xl font-bold font-orbitron text-white text-center tracking-tight mb-2">
                    {plan.name}
                  </h3>

                  {/* Plan Target */}
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#a6adb9] block mb-6">
                    {plan.description}
                  </span>

                  {/* Divider line */}
                  <div className="w-3/4 h-[1px] bg-white/6 mb-6" />

                  {/* Pricing Number */}
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-3xl md:text-4xl font-extrabold font-orbitron text-purple-300 tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs text-gray-400 font-mono ml-1.5 bg-white/2 px-1.5 py-0.5 rounded">
                      {plan.period}
                    </span>
                  </div>

                  {/* Modules detail */}
                  <span className="text-sm font-bold font-orbitron text-[#10B981] mb-2 tracking-wide block uppercase mt-2">
                    {plan.modules}
                  </span>

                  {/* Setup Fee detail */}
                  <span className="text-xs text-[#a6aebe] font-mono mb-8 block">
                    {plan.setupFee}
                  </span>

                  {/* CTA button inside card */}
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-bold mt-auto transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      isSelected 
                        ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] shadow-md shadow-purple-950/40 text-white" 
                        : "bg-white/4 border border-white/8 hover:bg-white/8 text-white/80 hover:text-white"
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DEMO REQUEST INTERACTIVE FORM SECTION */}
        <div className="w-full max-w-full border border-white/8 bg-[#090117]/75 backdrop-blur-md rounded-3xl p-6 md:p-10 relative overflow-hidden text-left" id="demo-request-form">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#8A2BE2]/5 rounded-full blur-3xl pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="request-form-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="text-left space-y-1">
                  <h2 className="text-2xl md:text-3xl font-bold font-orbitron text-white tracking-wide uppercase">
                    Request A Demo
                  </h2>
                  <p className="text-xs md:text-sm text-gray-400 font-light">
                    Complete the form below and our team will get you in touch shortly.
                  </p>
                </div>

                {formError && (
                  <div className="p-4 bg-rose-950/20 border border-rose-500/30 rounded-xl text-rose-300 font-sans text-xs flex items-center gap-2.5">
                    <X className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {/* Select System Target (License Level) */}
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-[#a1a1a1] font-bold block mb-2">
                      Selected License Level
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {plans.map(p => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedPlan(p.id)}
                          className={`p-3 rounded-xl font-mono text-xs uppercase border text-center transition-all cursor-pointer ${
                            selectedPlan === p.id 
                              ? "bg-purple-950/30 border-[#8A2BE2] text-purple-300 font-bold" 
                              : "bg-[#030107]/80 border-white/6 text-gray-400 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {p.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Form input fields mimicking the clean layout in mockup image */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        First Name <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        Last Name <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        Contact Number <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        Work Email <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. dean@institution.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        Institution Name <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Global STEM University"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-medium text-gray-300 block">
                        Designation <span className="text-purple-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Director, Principal, HOD"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  {/* Optional notes section */}
                  <div className="space-y-1.5 pt-1">
                    <label className="text-xs md:text-sm font-medium text-gray-300 block">
                      Specific Workloads or Notes (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Integrate biometric access, hostel security, bus fleet tracking..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#030107]/90 border border-white/10 rounded-xl px-4 py-3 text-white text-xs md:text-sm outline-none focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] transition-colors font-sans shadow-inner placeholder:text-gray-600"
                    />
                  </div>

                  {/* Clean CTA button left-aligned as in the mockup image */}
                  <div className="pt-4 flex justify-start">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-110 disabled:brightness-75 text-white font-orbitron text-xs uppercase tracking-wider font-extrabold transition-all cursor-pointer shadow-lg shadow-purple-950/40 relative overflow-hidden"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Requesting Demo...</span>
                        </span>
                      ) : (
                        <span>Request a Demo</span>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="request-form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 flex flex-col items-center text-center space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-indigo-950/60 border border-indigo-400/30 flex items-center justify-center text-[#10B981] shadow-2xl relative">
                  <Check className="w-10 h-10 animate-bounce" />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-purple-500 rounded-full animate-ping" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-orbitron text-white uppercase tracking-wider">
                    Ecosystem Sandbox Initialized!
                  </h3>
                  <p className="text-xs font-mono text-purple-300 uppercase tracking-widest mb-4">
                    Demands logged for {fullName} — {institution}
                  </p>
                  <p className="text-xs text-gray-400 max-w-lg mx-auto font-light leading-relaxed">
                    A personalized demonstration terminal environment for target plan <strong className="text-white font-mono uppercase bg-white/5 px-2 py-0.5 rounded">{selectedPlan}</strong> is being provisioned. Secure connection instructions have been piped to <strong className="text-white font-mono">{email}</strong>.
                  </p>
                </div>

                <div className="pt-4 flex gap-4 w-full max-w-sm">
                  <button
                    type="button"
                    onClick={onBack}
                    className="flex-1 py-3 border border-white/10 hover:bg-white/5 rounded-xl text-white font-mono text-xs uppercase cursor-pointer transition-all"
                  >
                    Exit Portal
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-800 to-indigo-800 hover:brightness-110 rounded-xl text-white font-mono text-xs uppercase cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> Another Request
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* COMPLIANCE SECURITY STRIP */}
        <div className="mt-12 max-w-full grid grid-cols-2 lg:grid-cols-4 gap-4 text-center text-gray-500 font-mono text-[9px] uppercase tracking-wider">
          <div className="flex items-center justify-center gap-1.5 p-3 rounded-lg bg-white/2 border border-white/4">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>ISO-27001 Certified</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 p-3 rounded-lg bg-white/2 border border-white/4">
            <Bot className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Sandbox Provisioning</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 p-3 rounded-lg bg-white/2 border border-white/4">
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            <span>Instant API Onboarding</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 p-3 rounded-lg bg-white/2 border border-white/4">
            <Check className="w-3.5 h-3.5 text-purple-400" />
            <span>Zero Lock-in Modular Setup</span>
          </div>
        </div>
      </div>
    </div>
  );
}
