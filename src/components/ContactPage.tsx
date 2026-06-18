import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Phone, 
  Globe, 
  Linkedin, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube, 
  Check, 
  MapPin, 
  Building2, 
  Mail, 
  Sparkles, 
  AlertCircle,
  Sun,
  Moon
} from "lucide-react";
import { IrisLogo } from "./IrisLogo";

interface ContactPageProps {
  onBack: () => void;
  preFilledDesignation?: string | null;
  clearPreFilledDesignation?: () => void;
}

interface ContactFormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  institution: string;
  designation: string;
  message: string;
  consent: boolean;
}

interface ValidationErrors {
  firstName?: boolean;
  lastName?: boolean;
  phone?: boolean;
  email?: boolean;
  institution?: boolean;
  designation?: boolean;
  message?: boolean;
}

export default function ContactPage({ 
  onBack, 
  preFilledDesignation, 
  clearPreFilledDesignation 
}: ContactPageProps) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  // Form fields
  const [form, setForm] = useState<ContactFormState>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    institution: "",
    designation: "",
    message: "",
    consent: false,
  });

  // Apply pre-filled designation from parent state if any
  useEffect(() => {
    if (preFilledDesignation) {
      setForm(prev => ({ ...prev, designation: preFilledDesignation }));
      if (clearPreFilledDesignation) {
        clearPreFilledDesignation();
      }
    }
  }, [preFilledDesignation, clearPreFilledDesignation]);

  // Red error ring triggers
  const [errors, setErrors] = useState<ValidationErrors>({});
  
  // Submit state: 'idle' | 'sending' | 'success'
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success">("idle");
  const [showToast, setShowToast] = useState(false);

  // Specialties
  const specialties = [
    "Technology", 
    "Education", 
    "AI & Machine Learning", 
    "Events & Workshops", 
    "Innovation", 
    "Networking", 
    "Management", 
    "Seminars", 
    "Consultancy", 
    "Information Technology"
  ];

  // Form validation & submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitStatus !== "idle") return;

    const newErrors: ValidationErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = true;
    if (!form.lastName.trim()) newErrors.lastName = true;
    if (!form.phone.trim()) newErrors.phone = true;
    if (!form.email.trim()) newErrors.email = true;
    if (!form.institution.trim()) newErrors.institution = true;
    if (!form.designation.trim()) newErrors.designation = true;
    if (!form.message.trim()) newErrors.message = true;

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Trigger sending simulation
    setSubmitStatus("sending");

    setTimeout(() => {
      setSubmitStatus("success");
      setShowToast(true);

      // Reset form variables
      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        institution: "",
        designation: "",
        message: "",
        consent: false,
      });

      // Reset submit state back after visual feedback
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 4000);

      // Toast auto dismisses after 4 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }, 1500);
  };

  const handleInputChange = (key: keyof ContactFormState, value: any) => {
    setForm(prev => ({ ...prev, [key]: value }));
    // Real-time: clear error when user acts
    if (errors[key as keyof ValidationErrors]) {
      setErrors(prev => ({ ...prev, [key]: false }));
    }
  };

  // Pre-fill Designation and Scroll
  const handleRequestDemoClick = () => {
    const parentContainer = document.getElementById("contact-form-card");
    if (parentContainer) {
      parentContainer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setForm(prev => ({ ...prev, designation: "Director" }));
    if (errors.designation) {
      setErrors(prev => ({ ...prev, designation: false }));
    }
  };

  return (
    <div className={`relative min-h-screen w-full transition-colors duration-500 flex flex-col font-sans select-none overflow-x-hidden selection:bg-purple-600/40 pb-16 pt-[110px] ${
      isDarkMode ? "bg-[#050510] text-white" : "bg-[#f8fafc] text-indigo-950"
    }`}>
      {/* PAGE HERO HEADER WITH SCROLL ANIMATION (Triggered on mount) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-[1100px] mx-auto text-center px-6 pt-6 pb-8 relative z-10"
      >
        <div className="inline-flex items-center justify-center gap-2.5 mb-3.5 bg-white/3 border border-white/8 p-1.5 px-3 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-orbitron font-semibold text-white/50">
            Get In Touch
          </span>
        </div>
        <h1 className="font-orbitron font-black text-4xl md:text-5xl text-white tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="font-sans font-normal text-sm md:text-base text-white/55 max-w-[500px] mx-auto leading-relaxed">
          Have a question about IRIS 365? Want to see it live at your institution? Our team is ready to help.
        </p>
      </motion.div>

      {/* MAIN TWO COLUMN LAYOUT */}
      <div className="w-full max-w-[1100px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: CONTACT FORM (58%) */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          id="contact-form-card"
          className="md:col-span-7 bg-white/5 border border-white/12 backdrop-blur-xl rounded-[16px] p-6 md:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="font-orbitron font-bold text-xl text-white mb-1">
              Send Us a Message
            </h2>
            <p className="font-sans font-light text-xs text-white/50 mb-7 leading-relaxed">
              Complete the form and our team will get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    First Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.firstName}
                    placeholder="Enter first name"
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none ${
                      errors.firstName 
                        ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                        : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                    }`}
                  />
                  {errors.firstName && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    Last Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    placeholder="Enter last name"
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none ${
                      errors.lastName 
                        ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                        : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                    }`}
                  />
                  {errors.lastName && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>
              </div>

              {/* Row 2: Contact Number & Email ID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    Contact Number <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    placeholder="e.g. +91 99999 99999"
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none ${
                      errors.phone 
                        ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                        : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                    }`}
                  />
                  {errors.phone && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    Email ID <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    placeholder="e.g. administrator@college.edu"
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none ${
                      errors.email 
                        ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                        : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                    }`}
                  />
                  {errors.email && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>
              </div>

              {/* Row 3: Institution Name & Designation Dropdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    Institution Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.institution}
                    placeholder="e.g. Imperial Institute of Science"
                    onChange={(e) => handleInputChange("institution", e.target.value)}
                    className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none ${
                      errors.institution 
                        ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                        : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                    }`}
                  />
                  {errors.institution && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                    Designation <span className="text-purple-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.designation}
                      onChange={(e) => handleInputChange("designation", e.target.value)}
                      className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm focus:border-[#8A2BE2] transition-all duration-300 outline-none appearance-none cursor-pointer ${
                        errors.designation 
                          ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                          : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                      }`}
                    >
                      <option className="bg-[#0D0020] text-white/40" value="">
                        Select Designation
                      </option>
                      <option className="bg-[#0D0020] text-white" value="Director">Director</option>
                      <option className="bg-[#0D0020] text-white" value="Principal">Principal</option>
                      <option className="bg-[#0D0020] text-white" value="Administrator">Administrator</option>
                      <option className="bg-[#0D0020] text-white" value="Faculty">Faculty</option>
                      <option className="bg-[#0D0020] text-white" value="Student">Student</option>
                      <option className="bg-[#0D0020] text-white" value="IT Manager">IT Manager</option>
                      <option className="bg-[#0D0020] text-white" value="Other">Other</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-white/50">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                  {errors.designation && (
                    <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> This field is required
                    </span>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="font-sans font-medium text-[0.75rem] text-white/70 uppercase tracking-widest mb-1.5 block">
                  Message <span className="text-purple-400">*</span>
                </label>
                <textarea
                  value={form.message}
                  rows={4}
                  placeholder="Tell us about your institution and what you're looking for..."
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className={`w-full bg-white/4 border rounded-[10px] p-3 px-4 text-white font-sans text-sm placeholder:text-white/25 transition-all duration-300 outline-none resize-none h-[100px] ${
                    errors.message 
                      ? "border-[#EF4444] focus:ring-3 focus:ring-[#EF4444]/15" 
                      : "border-white/12 focus:border-[#8A2BE2] focus:ring-3 focus:ring-[#8A2BE2]/15"
                  }`}
                />
                {errors.message && (
                  <span className="font-sans font-light text-[0.7rem] text-[#EF4444] mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> This field is required
                  </span>
                )}
              </div>

              {/* Custom glass styled Consent Checkbox */}
              <div className="flex items-start gap-3 mt-2 pr-2">
                <label className="relative flex items-center rounded-sm cursor-pointer mt-0.5">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => handleInputChange("consent", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-4 h-4 rounded border border-white/20 bg-white/5 transition-all peer-checked:bg-[#8A2BE2] peer-checked:border-[#8A2BE2] flex items-center justify-center">
                    <Check className="w-3 h-3 text-white scale-0 transition-transform peer-checked:scale-100" />
                  </div>
                </label>
                <span className="font-sans font-light text-[0.76rem] md:text-[0.78rem] text-white/55 leading-relaxed">
                  I agree to receive updates and communications from SIN Education and Technology Pvt. Ltd.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitStatus !== "idle"}
                className={`w-full rounded-[12px] p-3.5 cursor-pointer font-orbitron font-bold text-sm uppercase tracking-widest transition-all duration-300 border border-white/5 relative z-10 select-none ${
                  submitStatus === "idle"
                    ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-115 hover:scale-[1.01] active:scale-[0.99] text-white cursor-pointer"
                    : submitStatus === "sending"
                    ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white opacity-90 animate-pulse cursor-not-allowed"
                    : "bg-[#10B981] text-white cursor-default"
                }`}
              >
                {submitStatus === "idle" && (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
                    <span>Send Message</span>
                  </span>
                )}
                {submitStatus === "sending" && "Sending..."}
                {submitStatus === "success" && "✓ Message Sent!"}
              </button>
            </form>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CONTACT INFORMATION (38%) */}
        <div className="md:col-span-5 flex flex-col gap-4">
          
          {/* CARD 1 — REACH US (Left boundary purple styling) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="bg-white/5 border border-white/12 border-l-[3px] border-l-[#5B14B7] backdrop-blur-xl rounded-[16px] p-6 shadow-2xl relative overflow-hidden"
          >
            <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-white/40 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B14B7]" /> Reach Us
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#5B14B7]/20 border border-white/8 text-purple-300 mt-1">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-medium text-sm text-white/95 leading-none mb-1">Phone</h4>
                  <a href="tel:+917357288703" className="font-sans font-semibold text-base text-white hover:text-[#8A2BE2] transition-colors leading-normal block">
                    +91 73572 88703
                  </a>
                  <span className="font-sans font-light text-[0.72rem] text-white/45">
                    Mon–Sat, 10AM–6PM IST
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#8A2BE2]/20 border border-white/8 text-purple-200 mt-1">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-medium text-sm text-white/95 leading-none mb-1">Corporate Website</h4>
                  <a 
                    href="https://sintechnologies.in" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-sans font-semibold text-base text-[#8A2BE2] hover:underline transition-all leading-normal block"
                  >
                    sintechnologies.in
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 2 — REQUEST A DEMO (Box shadow glow with gradient border simulation) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: "easeOut" }}
            className="bg-white/5 border border-purple-500/15 backdrop-blur-xl rounded-[16px] p-6 shadow-[inset_0_0_12px_rgba(138,43,226,0.18)] border-r-[3.5px] border-r-[#8A2BE2] relative overflow-hidden"
          >
            <h3 className="font-orbitron font-semibold text-xs tracking-wider text-purple-300 mb-2">
              Request a Personalised Demo
            </h3>
            <p className="font-sans font-light text-xs text-white/50 leading-relaxed mb-5">
              See IRIS 365 live at your institution — zero commitment.
            </p>
            <button
              onClick={handleRequestDemoClick}
              className="w-full bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-110 active:scale-[0.98] transition-all font-orbitron font-semibold text-xs text-white py-3 px-4 rounded-[10px] uppercase tracking-wider cursor-pointer border border-white/5 shadow-md shadow-[#5B14B7]/25"
            >
              Get Custom Demo Setup
            </button>
          </motion.div>

          {/* CARD 3 — ABOUT SIN TECHNOLOGIES (Left border teal styling) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: "easeOut" }}
            className="bg-white/5 border border-white/12 border-l-[3px] border-l-[#0F766E] backdrop-blur-xl rounded-[16px] p-6 shadow-2xl relative overflow-hidden"
          >
            <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-white/40 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]" /> About SIN Education & Technology
            </h3>
            <p className="font-sans font-light text-xs text-white/65 leading-relaxed mb-4">
              Founded in 2024 and DPIIT registered, SIN Education & Technology Pvt. Ltd. bridges the gaps in traditional education by leveraging AI, machine learning, and data analytics to deliver intelligent campus solutions across India.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <div className="bg-white/3 border border-white/8 text-[0.7rem] font-sans font-normal text-white/70 rounded-full px-2.5 py-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-red-400" /> Jodhpur, Rajasthan
              </div>
              <div className="bg-white/3 border border-white/8 text-[0.7rem] font-sans font-normal text-white/70 rounded-full px-2.5 py-0.5 flex items-center gap-1 animate-none">
                <Building2 className="w-3 h-3 text-emerald-400" /> 51–200 Employees
              </div>
              <div className="bg-white/3 border border-white/8 text-[0.7rem] font-sans font-normal text-white/70 rounded-full px-2.5 py-0.5 flex items-center gap-1 select-none">
                <Check className="w-3 h-3 text-indigo-400" /> ISO 9001:2015 Certified
              </div>
            </div>
          </motion.div>

          {/* CARD 4 — SOCIAL CHANNELS */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: "easeOut" }}
            className="bg-white/5 border border-white/12 backdrop-blur-xl rounded-[16px] p-5 px-6 shadow-2xl relative overflow-hidden"
          >
            <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-white/40 mb-3">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <a 
                href="https://www.linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/12 text-white/60 hover:text-white transition-all bg-white/3 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/15 shadow-sm"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a 
                href="#" 
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/12 text-white/60 hover:text-white transition-all bg-white/3 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/15 shadow-sm"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a 
                href="#" 
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/12 text-white/60 hover:text-white transition-all bg-white/3 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/15 shadow-sm font-sans font-bold text-sm"
              >
                𝕏
              </a>
              <a 
                href="#" 
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/12 text-white/60 hover:text-white transition-all bg-white/3 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/15 shadow-sm"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a 
                href="#" 
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/12 text-white/60 hover:text-white transition-all bg-white/3 hover:border-[#8A2BE2] hover:bg-[#8A2BE2]/15 shadow-sm"
              >
                <Youtube className="w-4.5 h-4.5" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>



      {/* TOAST PANEL (BOTTOM-RIGHT SUCCESS NOTIFICATION) */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[99999] bg-[#10B981] border border-emerald-400/20 text-white p-4 rounded-xl shadow-2xl max-w-[325px] flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div className="font-sans">
              <p className="text-xs font-semibold leading-tight">Message Received!</p>
              <p className="text-[10px] text-white/85 leading-normal mt-0.5">We'll get back to you within 24 hours v</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
