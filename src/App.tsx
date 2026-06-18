import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Student, ClassSchedule, MenuItem, CanteenOrder, FitnessSession, GymBooking, CampusEvent, EventTicket, HostelRoom, MaintenanceRequest, Book, LibraryBarrow, BusRoute, GatePass, GateActivityLog } from "./types";

// Component imports
import CampusCore from "./components/CampusCore";
import Canteen from "./components/Canteen";
import FitZone from "./components/FitZone";
import Events from "./components/Events";
import Hostel from "./components/Hostel";
import Library from "./components/Library";
import Transport from "./components/Transport";
import Gate from "./components/Gate";
import DirectorDashboard from "./components/DirectorDashboard";
import AIChatbot from "./components/AIChatbot";
import { IrisLogo } from "./components/IrisLogo";
import CollegeMaintenance, { MaintenanceComplaint } from "./components/CollegeMaintenance";
import FacultyDashboard from "./components/FacultyDashboard";
import CanteenStaffDashboard from "./components/CanteenStaffDashboard";
import BusDriverDashboard from "./components/BusDriverDashboard";
import WardenDashboard from "./components/WardenDashboard";
import LibrarianDashboard from "./components/LibrarianDashboard";
import ParentDashboard from "./components/ParentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import SuperAdminDashboard from "./components/SuperAdminDashboard";
import PricingSection from "./components/PricingSection";
import { ModuleDetailPage, getModuleDataById } from "./components/ModuleDetailPage";
import ContactPage from "./components/ContactPage";

// Icons
import {
  GraduationCap, Coffee, Dumbbell, Ticket, Home, BookOpen, Truck, ShieldCheck, BarChart, Bot,
  Award, ShieldAlert, Network, LogOut, ArrowLeft, Clock, Grid, Compass, Wifi, Sun, Moon,
  Fingerprint, Check, Sparkles, ArrowRight, CornerDownLeft, Command, Lock, Layers, Play, Laptop,
  HelpCircle, Terminal, Send, Shield, Zap, CircleDot, ChevronUp, ChevronDown, Github, Heart, Globe, Cpu, SlidersHorizontal, Settings, Star,
  Search, ChevronRight, ClipboardList, Users, Menu, X, Plus, Volume2, Megaphone, Trash, Building2, Bell, User
} from "lucide-react";

// Shared Primitives for Cinematic Landing Page Design
const AppleLogo = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 384 512" fill="currentColor" className={className}>
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const LogoMark = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 256 256" fill="currentColor" className={className}>
    <path d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
  </svg>
);

interface AppleButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
}

const AppleButton = ({ label = "Download Aura", onClick, className = "" }: AppleButtonProps) => (
  <button
    onClick={onClick}
    className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-sm px-5 py-3 transition-all hover:bg-white/90 active:scale-[0.98] cursor-pointer ${className}`}
  >
    <AppleLogo className="w-3.5 h-3.5 fill-black text-black" />
    <span>{label}</span>
    <span className="transform transition-transform duration-300 group-hover:translate-x-0.5">
      →
    </span>
  </button>
);

interface SectionEyebrowProps {
  label: string;
  tag?: string;
}

const SectionEyebrow = ({ label, tag }: SectionEyebrowProps) => (
  <span className="inline-flex items-center gap-2.5">
    <span className="w-1.5 h-1.5 rounded-full bg-white" />
    <span className="text-xs uppercase tracking-widest text-white/50">{label}</span>
    {tag && (
      <span className="px-2 py-0.5 rounded-full border border-white/10 text-[10px] text-white/50 font-mono">
        {tag}
      </span>
    )}
  </span>
);

const gradientStyle: React.CSSProperties = {
  backgroundImage: 'linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)',
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
  filter: 'url(#c3-noise)',
};

/* GLOBAL UTILITY FOR SMOOTH SCROLLING */
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/* DEMO ACCOUNT PRESETS MAP */
const rolePresetMapping: Record<string, { role: string; email: string }> = {
  "Student": { role: "student", email: "student@iris365.edu" },
  "Faculty": { role: "faculty", email: "faculty@iris365.edu" },
  "Admin": { role: "admin", email: "admin@iris365.edu" },
  "Director": { role: "director", email: "director@iris365.edu" },
  "Canteen Staff": { role: "staff", email: "canteen@iris365.edu" },
  "Bus Driver": { role: "staff", email: "driver@iris365.edu" },
  "Warden": { role: "staff", email: "warden@iris365.edu" },
  "Librarian": { role: "staff", email: "librarian@iris365.edu" },
  "Event Coordinator": { role: "staff", email: "events@iris365.edu" },
  "Parent": { role: "parent", email: "parent@iris365.edu" },
  "Super Admin": { role: "superadmin", email: "siddharth@sin.education" }
};

/* INTERACTIVE COUNT-UP LOGIC ON VIEWPORT VISIBILITY */
const CountUp: React.FC<{ to: number; prefix?: string; suffix?: string }> = ({ to, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const duration = 2000; // Count over 2 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const val = Math.floor(easeProgress * to);
      setCount(val);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [hasStarted, to]);

  return (
    <div 
      ref={elementRef} 
      className="text-[2rem] md:text-[2.5rem] font-bold font-orbitron text-[#8A2BE2] transition-transform inline-block"
    >
      {prefix}{count}{suffix}
    </div>
  );
};

/* COMPONENT 1: NAVBAR */
interface NavbarProps {
  onLoginClick: () => void;
  onModulesClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  onHomeClick: () => void;
  onRequestDemoClick?: () => void;
  onContactClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, onModulesClick, onNavigateSection, onHomeClick, onRequestDemoClick, onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 80) {
            setScrolled(true);
          } else {
            setScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      id="navbar"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full h-[80px] flex items-center justify-between z-[100] transition-all duration-300 px-6 md:px-10 bg-[#05050f]/70 border-b border-white/[0.08] backdrop-blur-[16px] ${
        scrolled ? "shadow-lg shadow-purple-950/15" : ""
      }`}
    >
      <div className="w-full max-w-full mx-auto flex items-center justify-between h-full">
        <button 
          onClick={onHomeClick} 
          className="flex items-center gap-3 active:scale-[0.98] transition-transform bg-transparent border-none outline-none cursor-pointer text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-full bg-[#8c52ff]/5 shadow-[0_0_30px_rgba(140,82,255,0.25)] flex items-center justify-center shrink-0">
              <IrisLogo className="h-[44px] w-auto shrink-0" />
            </div>
            <span className="font-orbitron font-extrabold text-2xl md:text-3xl tracking-wider bg-gradient-to-r from-purple-400 via-white to-purple-300 bg-clip-text text-transparent font-black drop-shadow-[0_2px_12px_rgba(138,43,226,0.35)]">
              IRIS 365
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-[36px]">
          {[
            { label: "Features", target: "why-iris" },
            { label: "Modules", target: "modules" },
            { label: "About", target: "testimonials", href: "about.html" },
            { label: "Contact", target: "contact" }
          ].map((item) => {
            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative text-white/70 text-[15px] font-semibold tracking-[0.3px] hover:text-white transition-colors duration-205 group font-sans cursor-pointer pb-1"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8A2BE2] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-250" />
                </a>
              );
            }
            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.target === "contact") {
                    if (onContactClick) {
                      onContactClick();
                    } else {
                      onLoginClick();
                    }
                  } else if (item.target === "demo") {
                    if (onRequestDemoClick) {
                      onRequestDemoClick();
                    } else {
                      onLoginClick();
                    }
                  } else if (item.target === "login") {
                    onLoginClick();
                  } else if (item.target === "modules") {
                    onModulesClick();
                  } else {
                    onNavigateSection(item.target);
                  }
                }}
                className="relative text-white/70 text-[15px] font-semibold tracking-[0.3px] hover:text-white transition-colors duration-205 group font-sans cursor-pointer pb-1"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8A2BE2] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-250" />
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onLoginClick}
            className="h-[44px] px-6 border border-white/20 hover:bg-white/10 active:scale-[0.98] text-white font-semibold text-[14px] rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center tracking-[0.3px]"
          >
            Login
          </button>

          <button
            onClick={onRequestDemoClick || onLoginClick}
            className="h-[44px] px-6 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-110 active:scale-[0.98] text-white font-semibold text-[12px] tracking-[0.05em] uppercase rounded-full transition-all duration-200 shadow-md shadow-purple-950/20 font-orbitron cursor-pointer flex items-center justify-center"
          >
            Request a Demo
          </button>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:bg-white/5 rounded-full border border-white/10 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4.5 flex flex-col justify-between items-center pr-[1px]">
              <span className={`w-4.5 h-[2px] bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`w-4.5 h-[2px] bg-white rounded-full transition-all duration-200 ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-4.5 h-[2px] bg-white rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="absolute top-[80px] left-0 w-full bg-[#0D0020]/95 backdrop-blur-[20px] border-b border-white/10 p-6 flex flex-col gap-4 z-50 text-center shadow-2xl"
          >
            {[
              { label: "Features", target: "why-iris" },
              { label: "Modules", target: "modules" },
              { label: "About", target: "testimonials", href: "about.html" },
              { label: "Contact", target: "contact" }
            ].map((item) => {
              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-white/80 py-2.5 text-base hover:text-white font-medium border-b border-white/5 last:border-0 cursor-pointer block"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (item.target === "contact") {
                      if (onContactClick) {
                        onContactClick();
                      } else {
                        onLoginClick();
                      }
                    } else if (item.target === "demo") {
                      if (onRequestDemoClick) {
                        onRequestDemoClick();
                      } else {
                        onLoginClick();
                      }
                    } else if (item.target === "login") {
                      onLoginClick();
                    } else if (item.target === "modules") {
                      onModulesClick();
                    } else {
                      onNavigateSection(item.target);
                    }
                  }}
                  className="text-white/80 py-2.5 text-base hover:text-white font-medium border-b border-white/5 last:border-0 cursor-pointer"
                >
                  {item.label}
                </button>
              );
            })}
            <div className="flex flex-col gap-3 mt-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onLoginClick(); }}
                className="w-full py-3 border border-white/25 rounded-full text-white font-medium text-sm hover:bg-white/5 cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); if (onRequestDemoClick) { onRequestDemoClick(); } else { onLoginClick(); } }}
                className="w-full py-3 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white font-extrabold text-sm tracking-wider uppercase rounded-full shadow-lg shadow-purple-950/30 font-orbitron cursor-pointer"
              >
                Request a Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

/* COMPONENT 2: HERO */
interface HeroProps {
  onExploreClick: () => void;
  onSeeModulesClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExploreClick, onSeeModulesClick }) => {
  const line1 = "One Ecosystem.";

  const splitLine1 = line1.split("").map((char, index) => (
    <span 
      key={index}
      className="inline-block"
      style={{
        animation: `dropInLetter 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
        animationDelay: `${index * 40}ms`,
        opacity: 0,
        transform: "translateY(-60px) scale(0.3)",
      }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 text-center select-none z-10 overflow-hidden">
      <div className="max-w-[800px] flex flex-col items-center justify-center">
        <h1 className="text-[2.2rem] sm:text-[3.5rem] md:text-[4rem] font-black font-orbitron leading-[1.05] tracking-tight text-white flex flex-col items-center uppercase">
          <span>{splitLine1}</span>
          <motion.span 
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="animate-shiny mt-2 md:mt-3 bg-clip-text select-text block" 
            style={{
              backgroundImage: "linear-gradient(to right, #1A004B 0%, #3D0080 15%, #A4F4FD 35%, #8A2BE2 50%, #3D0080 65%, #1A004B 85%, #1A004B 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              filter: "url(#iris-noise)",
            }}
          >
            Fully Intelligent.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-white/55 max-w-[480px] text-sm md:text-base leading-relaxed font-sans font-light"
        >
          IRIS 365 is the complete digital operating system for educational institutions —
          managing academics, canteen, fitness, transport, events, hostel, library, and more
          in one unified platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white font-bold text-sm tracking-wider uppercase px-7 py-3.5 rounded-full transition-all duration-200 hover:brightness-110 hover:-translate-y-[1px] active:scale-[0.98] shadow-lg shadow-purple-950/20 font-orbitron cursor-pointer"
          >
            Explore Platform
          </button>
          <button
            onClick={onSeeModulesClick}
            className="w-full sm:w-auto border border-[#8A2BE2]/40 hover:bg-[#8A2BE2]/10 text-white font-medium text-sm px-7 py-3.5 rounded-full transition-all duration-200 active:scale-[0.98] font-sans cursor-pointer"
          >
            See All Modules
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 text-xs font-light text-white/35 italic tracking-wider font-sans"
        >
          10 Integrated Modules  ·  Role-based Access  ·  365 Days Uptime
        </motion.p>
      </div>


    </section>
  );
};

/* COMPONENT 3: STATS STRIP */
const StatsStrip: React.FC = () => {
  return (
    <section className="w-full bg-[#000000]/40 backdrop-blur-[20px] border-t border-b border-white/8 py-5 md:py-0 h-auto md:h-[80px] flex items-center justify-center relative z-20">
      <div className="w-full max-w-[1200px] mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 items-center justify-center">
        {[
          { to: 10, suffix: "+", label: "Integrated Modules" },
          { to: 7, suffix: "", label: "User Roles" },
          { to: 365, suffix: "", label: "Days Uptime" },
          { to: 1000, suffix: "+", label: "Institutions Ready" }
        ].map((stat, idx) => (
          <div 
            key={stat.label} 
            className={`flex flex-col items-center justify-center ${
              idx > 0 ? "md:border-l md:border-white/10" : ""
            }`}
          >
            <CountUp to={stat.to} suffix={stat.suffix} />
            <div className="text-[10px] md:text-[11px] font-sans font-light tracking-widest leading-none text-white/45 uppercase mt-1.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* COMPONENT 4: MODULES GRID */
const HexBadge = ({ gradientId, colorFrom, colorTo, icon: Icon }: any) => {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <svg className="absolute inset-0 w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorFrom} />
            <stop offset="100%" stopColor={colorTo} />
          </linearGradient>
        </defs>
        <polygon 
          points="50,5 93.3,30 93.3,80 50,105 6.7,80 6.7,30" 
          fill={`url(#${gradientId})`}
        />
      </svg>
      <Icon className="relative z-10 w-5 h-5 text-white" />
    </div>
  );
};

interface ModulesGridProps {
  modulesGrid: any[];
  onCardClick: (modId: string) => void;
}

const ModulesGrid: React.FC<ModulesGridProps> = ({ modulesGrid, onCardClick }) => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Helper to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="modules" ref={sectionRef} className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 py-20 relative z-20 overflow-hidden">
      {/* Background Rotating SVG Rings */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <svg className="absolute w-[600px] h-[600px] opacity-[0.06] animate-spin-slow-cw text-purple-500" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5, 10" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1, 8" />
        </svg>
        <svg className="absolute w-[800px] h-[800px] opacity-[0.04] animate-spin-slow-ccw text-indigo-500" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8, 20" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3, 5" />
        </svg>
      </div>

      <div className="text-left mb-12 relative z-10">
        <div className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-xs uppercase tracking-[0.15em] text-white/40 font-medium font-sans">
            Platform Modules
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-orbitron mt-3 uppercase tracking-tight">
          Everything your institution needs.
        </h2>
        <p className="text-white/50 text-sm md:text-base font-sans font-light mt-3 max-w-[500px] leading-relaxed">
          Ten purpose-built modules. One login. Zero friction.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
        {modulesGrid.map((mod, idx) => {
          const IconComp = mod.icon;
          let colorFrom = "#5B14B7";
          let colorTo = "#8A2BE2";
          let labelText = "Academic ERP";
          
          if (mod.id === "core") { labelText = "Academic ERP"; colorFrom = "#5B14B7"; colorTo = "#8A2BE2"; }
          else if (mod.id === "canteen") { labelText = "Smart Food ERP"; colorFrom = "#4B0082"; colorTo = "#5F00B3"; }
          else if (mod.id === "fity") { labelText = "Wellness & Fitness"; colorFrom = "#E31837"; colorTo = "#EF4444"; }
          else if (mod.id === "events") { labelText = "Event Management"; colorFrom = "#FF8C00"; colorTo = "#F59E0B"; }
          else if (mod.id === "hostel") { labelText = "Hostel Management"; colorFrom = "#0F766E"; colorTo = "#10B981"; }
          else if (mod.id === "library") { labelText = "Smart Library"; colorFrom = "#1D4ED8"; colorTo = "#3B82F6"; }
          else if (mod.id === "transport") { labelText = "Transport Intelligence"; colorFrom = "#0033A0"; colorTo = "#004BDB"; }
          else if (mod.id === "gate") { labelText = "Entry & Security"; colorFrom = "#059669"; colorTo = "#10B981"; }
          else if (mod.id === "dash") { labelText = "Analytics & Control"; colorFrom = "#7C3AED"; colorTo = "#A78BFA"; }
          else if (mod.id === "ai") { labelText = "AI Assistant"; colorFrom = "#8A2BE2"; colorTo = "#C084FC"; }

          const isOdd = idx % 2 === 0;

          return (
            <div
              key={mod.id}
              onClick={() => onCardClick(mod.id)}
              style={{ 
                willChange: "transform, opacity",
                transitionDelay: `${idx * 80}ms`,
                ['--card-accent-to' as any]: colorTo,
                ['--card-accent-from' as any]: colorFrom,
                ['--card-shadow-color' as any]: hexToRgba(colorTo, 0.35),
              }}
              className={`scroll-reveal ${
                isOdd ? "module-card-odd" : "module-card-even"
              } custom-module-card liquid-glass rounded-2xl p-6 flex flex-col justify-between cursor-pointer border border-white/8 shadow-[0_10px_30px_rgba(0,0,0,0.5)] h-[230px] relative overflow-hidden`}
            >
              <div>
                <div className="hex-badge-wrap inline-block origin-center mb-1">
                  <HexBadge 
                    gradientId={`grad-${mod.id}`}
                    colorFrom={colorFrom}
                    colorTo={colorTo}
                    icon={IconComp}
                  />
                </div>

                <h3 className="font-orbitron font-semibold text-[0.98rem] text-white mt-4 tracking-wide group-hover:text-purple-300 transition-colors">
                  {mod.title}
                </h3>

                <span 
                  className="text-[0.7rem] uppercase tracking-wider font-light font-sans block mt-1.5"
                  style={{ color: colorTo }}
                >
                  {labelText}
                </span>

                <p className="font-sans font-light text-[0.78rem] text-white/50 leading-relaxed mt-2 line-clamp-2">
                  {mod.text}
                </p>
              </div>

              <div 
                style={{
                  background: `linear-gradient(to right, ${colorFrom}, ${colorTo})`
                }}
                className="custom-bottom-line absolute bottom-0 left-0 h-[3px] rounded-b-2xl"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* COMPONENT 5: FEATURE HIGHLIGHTS */
const FeatureHighlights: React.FC<{ fontMono: string }> = ({ fontMono }) => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    
    const tiltX = -(y - midY) / 18;
    const tiltY = (x - midX) / 18;
    
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = "none";
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "none";
  };

  return (
    <section id="why-iris" className="w-full max-w-[1240px] mx-auto px-6 sm:px-8 py-20 relative z-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-[60px] items-center">
        <div className="text-left flex flex-col items-start scroll-reveal slide-from-left">
          <div className="flex items-center gap-2 px-3.5 py-1 text-xs font-medium bg-[#8A2BE2]/10 text-white rounded-full border border-[#8A2BE2]/25">
            <span className="w-2 h-2 rounded-full bg-[#8A2BE2] animate-pulse" />
            <span className="text-[10px] sm:text-xs text-white/80 uppercase font-sans tracking-wide">Why IRIS 365</span>
            <span className="text-[8px] font-mono tracking-widest bg-white/10 px-1.5 py-0.5 rounded-full ml-1">AI-native</span>
          </div>

          <h2 className="text-3xl sm:text-[2.2rem] font-bold text-white font-orbitron mt-5 leading-[1.1] uppercase tracking-tight">
            One platform. <br /> Every operation.
          </h2>

          <p className="text-white/55 text-sm md:text-base font-sans font-light leading-relaxed mt-5 max-w-[520px]">
            From the moment a student walks through the gate to the time they graduate,
            IRIS 365 connects every operation — academic, physical, social, and logistical —
            into a single intelligent system.
          </p>

          {/* Structured Feature List */}
          <div className="flex flex-col mt-6 w-full max-w-[550px]">
            {[
              {
                label: "Smart Attendance",
                desc: "QR and biometric auto-marking, no manual registers ever."
              },
              {
                label: "AI Room and Resource Allocation",
                desc: "Hostel rooms, library seats, gym slots — all auto-assigned by AI."
              },
              {
                label: "Live Campus Tracking",
                desc: "Bus GPS, gate entry logs, canteen orders — all real-time."
              },
              {
                label: "Role-Based Access",
                desc: "11 different dashboards for every role from student to director."
              },
              {
                label: "Unified Wallet and Payments",
                desc: "One wallet for canteen, library fines, fees and gym across all modules."
              }
            ].map((row, idx, arr) => (
              <div key={idx} className="w-full">
                <div className="flex items-center gap-3 py-2">
                  <div className="w-2 h-2 rounded-full bg-[#8A2BE2] shrink-0" />
                  <div className="font-sans text-[0.875rem] text-white leading-normal">
                    <span className="font-semibold">{row.label}</span>
                    <span className="font-light text-[0.78rem] text-white/55"> — {row.desc}</span>
                  </div>
                </div>
                {idx !== arr.length - 1 && (
                  <div className="border-t border-white/8 my-2" />
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-7 max-w-[550px]">
            {[
              "Role-based Access",
              "Real-time Analytics",
              "QR Everywhere",
              "AI-powered",
              "PWA Ready",
              "Offline Support"
            ].map((chip) => (
              <span
                key={chip}
                className="text-[0.78rem] text-white/70 font-sans border border-white/10 bg-white/2 rounded-full px-4 py-1.5 hover:bg-white/5 hover:border-white/20 transition-all duration-200"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          className="scroll-reveal slide-from-right liquid-glass rounded-3xl p-6 sm:p-7 border border-white/8 shadow-2xl relative w-full"
        >
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
            <div>
              <h3 className="font-sans font-semibold text-sm sm:text-base text-white">
                Today's Campus Overview
              </h3>
              <p className="text-xs text-white/45 font-light mt-0.5 font-sans">
                {currentDate}
              </p>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          </div>

          <div className="space-y-3">
            {[
              { title: "🎓 Academic", stat: "23 classes today · 4 exams upcoming", dotColor: "#5B14B7" },
              { title: "🍽 Canteen", stat: "847 orders · ₹24,350 revenue today", dotColor: "#4B0082" },
              { title: "🚌 Transport", stat: "12 buses active · 3 routes on time", dotColor: "#0033A0" },
              { title: "🤖 AI Chatbot", stat: "142 queries resolved today", dotColor: "#8A2BE2" }
            ].map((card) => (
              <div
                key={card.title}
                className="liquid-glass rounded-xl p-4 flex items-center justify-between hover:bg-white/4 transition-colors duration-200 border border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div 
                    style={{ backgroundColor: card.dotColor }}
                    className="w-[10px] h-[10px] rounded-full shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                  />
                  <span className="font-sans font-semibold text-[0.82rem] sm:text-sm text-white">
                    {card.title}
                  </span>
                </div>
                <span className="font-sans font-light text-[0.75rem] text-white/50 text-right">
                  {card.stat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* COMPONENT 6: TESTIMONIALS */
const Testimonials: React.FC = () => {
  const eyebrowText = "Trusted by institutions across India";
  const splitEyebrow = eyebrowText.split("").map((char, index) => (
    <span
      key={index}
      className="animate-wave-letter"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));

  return (
    <section id="testimonials" className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 py-20 relative z-20 border-t border-white/8">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-[0.12em] text-[#8A2BE2] font-semibold font-orbitron inline-block">
          {splitEyebrow}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 testimonial-card-container">
        {[
          {
            quote: "IRIS 365 replaced five separate software tools we were running. The unified dashboard alone saved our admin team 3 hours every single day.",
            name: "Rajesh Sharma",
            role: "Dean of Academics",
            inst: "JIET JODHPUR"
          },
          {
            quote: "The canteen QR system and transport tracking changed how our students experience campus life. Complaints dropped by 70% in the first month.",
            name: "Priya Mehta",
            role: "Student Welfare Officer",
            inst: "MITS GWALIOR"
          },
          {
            quote: "The director dashboard gives me a real-time view of the entire institution. I can make decisions in minutes that used to take days.",
            name: "Dr. Anil Kumar",
            role: "Director",
            inst: "NIT RAJASTHAN"
          }
        ].map((t, idx) => {
          let cardClass = "";
          if (idx === 0) cardClass = "testimonial-left";
          else if (idx === 1) cardClass = "testimonial-center";
          else if (idx === 2) cardClass = "testimonial-right";

          return (
            <div
              key={t.name}
              className={`scroll-reveal ${cardClass} liquid-glass rounded-2xl p-6 flex flex-col justify-between border border-white/8 hover:border-[#8A2BE2]/40 transition-colors duration-300`}
            >
              <p className="font-sans font-light text-sm text-white/75 leading-relaxed italic">
                "{t.quote}"
              </p>
              
              <div className="border-t border-white/8 mt-5 pt-4">
                <h4 className="font-sans font-semibold text-xs sm:text-sm text-white">
                  {t.name}
                </h4>
                <p className="font-sans font-light text-[0.75rem] text-white/45 mt-0.5">
                  {t.role}
                </p>
                <p className="font-orbitron font-extrabold text-[0.7rem] text-[#8A2BE2] uppercase tracking-wider mt-1.5">
                  {t.inst}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* COMPONENT 6.5: FAQ SECTION */
interface FAQItem {
  question: string;
  answer: string;
}

const FAQSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      question: "What is IRIS 365?",
      answer: "IRIS 365 is a fully integrated, cloud-based digital operating system (ERP & AI) designed to unify and automate all operations of an educational institution—from smart academic systems and contactless canteens to biometric secure gates, hostel rooms, transit tracking, and real-time strategic deans boards."
    },
    {
      question: "How does the role-based access control work?",
      answer: "IRIS 365 provides tailored, secure portals for every major campus role: Students, Parents, Faculty, Wardens, Librarians, Canteen Staff, Drivers, Admins, and Directors. Each user logs in securely to access only the tools and dashboards relevant to their day-to-day operations."
    },
    {
      question: "Is student data secure and private?",
      answer: "Absolutely. Student privacy and data safety are our top priorities. IRIS 365 utilizes industry-standard end-to-end encryption, secures all sensitive personal information, and conforms with strict regulatory compliance protocols so that only authorized campus stakeholders can access permitted metrics."
    },
    {
      question: "Can canteens and hostels operate offline?",
      answer: "Yes. Both our smart canteen scanner and secure gates support local verification and temporary offline ledgers. When internet connectivity is temporarily interrupted or slow, transactions and biometrics are saved locally and synced back up to the cloud servers once connection is restored."
    },
    {
      question: "How can our campus schedule a customized demo?",
      answer: "You can schedule a session instantly! Click the 'Request a Demo' button on the navbar or go to the pricing grid, select a plan tailored for your campus capacity, and our solutions group will connect with your management team to walk through a customized staging environment."
    }
  ]);

  return (
    <section id="faq" className="w-full max-w-[1000px] mx-auto px-6 sm:px-8 py-20 relative z-20 border-t border-white/8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A2BE2] animate-pulse" />
          <span className="text-xs uppercase tracking-[0.15em] text-white/40 font-medium font-sans">
            Frequently Asked Questions
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-orbitron uppercase tracking-tight">
          Got Questions? We Have Answers.
        </h2>
        <p className="text-white/50 text-sm md:text-base font-sans font-light mt-3 max-w-[500px] mx-auto leading-relaxed">
          Learn how IRIS 365 transforms modern campuses into intelligent ecosystems.
        </p>
      </div>

      <div className="space-y-4 max-w-[800px] mx-auto">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={idx}
              className="liquid-glass rounded-2xl border border-white/8 overflow-hidden transition-all duration-300 hover:border-[#8A2BE2]/40"
            >
              <button
                onClick={() => setActiveIndex(isOpen ? null : idx)}
                className="w-full text-left p-6 sm:px-8 flex items-center justify-between gap-4 cursor-pointer focus:outline-none bg-transparent hover:bg-white/1"
              >
                <span className="font-sans font-semibold text-sm sm:text-base text-white/95">
                  {faq.question}
                </span>
                <span className={`text-[#8A2BE2] transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                  <ChevronDown className="w-5 h-5" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 sm:px-8 sm:pb-8 border-t border-white/5 flex flex-col items-start gap-4">
                      <p className="font-sans font-light text-sm text-white/60 leading-relaxed pt-4">
                        {faq.answer}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setFaqs(faqs.filter((_, i) => i !== idx));
                          setActiveIndex(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/20 hover:border-red-500/50 bg-red-500/5 hover:bg-red-500/15 text-xs text-red-400 font-mono tracking-wide transition-all cursor-pointer mt-2"
                      >
                        <Trash className="w-3.5 h-3.5" />
                        <span>Remove this question from the FAQ</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* COMPONENT 7: LOGIN / CTA */
interface LoginSectionProps {
  activePillRole: string;
  setActivePillRole: (role: string) => void;
  loginEmail: string;
  setLoginEmail: (email: string) => void;
  loginPassword: string;
  setLoginPassword: (password: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  loginStatus: string;
  onLoginSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}

const GoogleIcon = () => (
  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

const AppleIcon = () => (
  <svg className="w-4 h-4 mr-2 fill-current" viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94 1.07.08 2.15-.52 2.81-1.33z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-4 h-4 mr-2 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LoginSection: React.FC<LoginSectionProps> = ({
  activePillRole,
  setActivePillRole,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  showPassword,
  setShowPassword,
  loginStatus,
  onLoginSubmit,
  onBack
}) => {
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [userName, setUserName] = React.useState("");
  
  const [selectedCollege, setSelectedCollege] = React.useState("IRIS University");
  const [collegeSearch, setCollegeSearch] = React.useState("");
  const [isCollegeOpen, setIsCollegeOpen] = React.useState(false);

  const collegesList = [
    "JIET JODHPUR",
    "MITS GWALIOR",
    "NIT RAJASTHAN",
    "IIT DELHI",
    "IIT BOMBAY",
    "BITS PILANI",
    "VIT VELLORE",
    "SRM CHENNAI",
    "MIT MANIPAL",
    "DTU DELHI",
    "COEP PUNE",
    "IIT MADRAS",
    "IIT KHARAGPUR",
    "IIT KANPUR",
    "IIT ROORKEE",
    "IISc BANGALORE",
    "Delhi University (DU)",
    "LPU PUNJAB",
    "Jawaharlal Nehru University (JNU)",
    "RV College of Engineering (RVCE)"
  ];

  const filteredColleges = React.useMemo(() => {
    const trimmed = collegeSearch.trim().toLowerCase();
    if (trimmed.length === 0) {
      return collegesList;
    }
    return collegesList
      .filter((c) => c.toLowerCase().includes(trimmed))
      .sort((a, b) => {
        const aLower = a.toLowerCase();
        const bLower = b.toLowerCase();
        
        const aIndex = aLower.indexOf(trimmed);
        const bIndex = bLower.indexOf(trimmed);
        
        if (aIndex === 0 && bIndex !== 0) return -1;
        if (bIndex === 0 && aIndex !== 0) return 1;
        if (aIndex !== bIndex) return aIndex - bIndex;
        
        return a.localeCompare(b);
      });
  }, [collegeSearch]);

  const roles = [
    "Student",
    "Faculty",
    "Admin",
    "Director",
    "Canteen Staff",
    "Bus Driver",
    "Warden",
    "Librarian",
    "Event Coordinator",
    "Parent",
    "Super Admin"
  ];

  return (
    <div className={`w-full min-h-screen flex flex-col justify-between font-sans transition-colors duration-500 selection:bg-purple-500/20 selection:text-purple-300 relative overflow-hidden p-4 sm:p-6 md:p-8 pt-[110px] bg-transparent ${
      isDarkMode ? "text-slate-100" : "text-slate-800"
    }`}>
      {/* Immersive background glows similar to landing page */}
      {isDarkMode ? (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen select-none">
          <div className="w-[350px] h-[350px] rounded-full bg-purple-900/15 blur-[100px] absolute top-[-10%] left-[-10%]" />
          <div className="w-[350px] h-[350px] rounded-full bg-[#8A2BE2]/10 blur-[100px] absolute bottom-[-10%] right-[-10%]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-35" />
        </div>
      ) : (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
          <div className="w-[350px] h-[350px] rounded-full bg-purple-200/40 blur-[100px] absolute top-[-10%] left-[-10%]" />
          <div className="w-[350px] h-[350px] rounded-full bg-blue-100/30 blur-[100px] absolute bottom-[-10%] right-[-10%]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(138,43,226,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(138,43,226,0.03)_1px,transparent_1px)] bg-[size:42px_42px] opacity-25" />
        </div>
      )}

      {/* TOP HEADER: Clean Navigation Bar (Premium Glassmorphism layout matching Landing Page) */}
      <header className="fixed top-0 left-0 w-full h-[80px] flex items-center justify-between z-[100] px-6 md:px-10 bg-[#05050f]/70 border-b border-white/[0.08] backdrop-blur-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
        <div className="w-full max-w-full mx-auto flex items-center justify-between h-full">
          <div 
            onClick={onBack}
            className="flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="p-1.5 rounded-full bg-[#8c52ff]/5 shadow-[0_0_30px_rgba(140,82,255,0.25)] flex items-center justify-center shrink-0">
              <IrisLogo className="h-[44px] w-auto shrink-0" theme={isDarkMode ? "dark" : "light"} />
            </div>
            <span className="font-orbitron font-extrabold text-2xl md:text-3xl tracking-wider bg-gradient-to-r from-purple-400 via-white to-purple-300 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(138,43,226,0.35)]">
              IRIS 365
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Light/Dark Switcher */}
            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border transition-all duration-300 text-xs font-semibold cursor-pointer shadow-sm ${
                isDarkMode 
                  ? "bg-white/5 border-white/10 text-white hover:bg-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.1)]" 
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
              }`}
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500/15" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>

            {/* Back Button */}
            <button
              type="button"
              onClick={onBack}
              className={`h-[44px] px-6 flex items-center gap-1.5 font-sans text-[14px] font-semibold tracking-[0.3px] cursor-pointer transition-all border border-white/20 rounded-full hover:bg-white/10 active:scale-[0.98] ${
                isDarkMode ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-slate-950 border-slate-300 hover:bg-slate-50"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* CENTERED BODY: Premium Centered glassmorphic container utilizing screen space */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center py-6 md:py-10 selection:bg-purple-500/30">
        <div className={`w-full max-w-[480px] p-6 sm:p-10 rounded-3xl backdrop-blur-xl border relative transition-all duration-500 ${
          isDarkMode 
            ? "bg-black/45 border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.85)] shadow-purple-950/20" 
            : "bg-white/90 border-slate-200 shadow-[0_16px_50px_rgba(138,43,226,0.08)]"
        }`}>
          {/* Subtle pulsating focus aura in the background */}
          <div className="absolute inset-0 -z-10 bg-radial-glow opacity-40 animate-pulse rounded-3xl" />

          {/* Header Title Inside the Login Card */}
          <div className="text-center mb-8">
            <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-sans ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}>
              Welcome to IRIS
            </h1>
            <p className={`text-xs sm:text-sm mt-1.5 font-sans font-normal leading-relaxed ${
              isDarkMode ? "text-white/60" : "text-slate-500"
            }`}>
              Access your college ecosystem from one unified portal.
            </p>
          </div>

          {/* Form fields */}
          <form onSubmit={onLoginSubmit} className="space-y-4 font-sans text-left">
            {/* Role select */}
            <div>
              <label htmlFor="role-select" className={`text-xs font-bold tracking-wider uppercase block mb-1.5 ${
                isDarkMode ? "text-white/50" : "text-slate-400"
              }`}>
                Select Role
              </label>
              <div className="relative">
                <select
                  id="role-select"
                  value={activePillRole || ""}
                  onChange={(e) => setActivePillRole(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 appearance-none cursor-pointer pr-10 font-sans ${
                    isDarkMode 
                      ? "bg-white/5 border-white/10 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/20 text-white" 
                      : "bg-white border-slate-200 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/15 text-slate-900"
                  }`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${isDarkMode ? "%2394a3b8" : "%2364748b"}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '1.2em'
                  }}
                  required
                >
                  <option value="" disabled className={isDarkMode ? "bg-[#050010] text-white/40" : "bg-white text-slate-400"}>
                    -- Choose your role --
                  </option>
                  {roles.map((r) => (
                    <option key={r} value={r} className={isDarkMode ? "bg-[#050010] text-slate-200" : "bg-white text-slate-800"}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Name Field */}
            <div>
              <label htmlFor="name-field" className={`text-xs font-bold tracking-wider uppercase block mb-1.5 ${
                isDarkMode ? "text-white/50" : "text-slate-400"
              }`}>
                Full Name
              </label>
              <input
                id="name-field"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className={`w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 ${
                  isDarkMode 
                    ? "bg-white/5 border-white/10 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/20 text-white placeholder-white/20" 
                    : "bg-white border-slate-200 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/15 text-slate-900 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email-field" className={`text-xs font-bold tracking-wider uppercase block mb-1.5 ${
                isDarkMode ? "text-white/50" : "text-slate-400"
              }`}>
                Ecosystem Email
              </label>
              <input
                id="email-field"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="yourname@iris365.edu"
                className={`w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 ${
                  isDarkMode 
                    ? "bg-white/5 border-white/10 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/20 text-white placeholder-white/20" 
                    : "bg-white border-slate-200 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/15 text-slate-900 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Password input block */}
            <div>
              <label htmlFor="password-field" className={`text-xs font-bold tracking-wider uppercase block mb-1.5 ${
                isDarkMode ? "text-white/50" : "text-slate-400"
              }`}>
                Access Token / Password
              </label>
              <div className="relative">
                <input
                  id="password-field"
                  type={showPassword ? "text" : "password"}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full rounded-xl px-4 py-3 pr-11 text-sm transition-all outline-none border focus:ring-2 ${
                    isDarkMode 
                      ? "bg-white/5 border-white/10 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/20 text-white placeholder-white/20" 
                      : "bg-white border-slate-200 focus:border-[#8A2BE2] focus:ring-[#8A2BE2]/15 text-slate-900 placeholder-slate-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors p-1 cursor-pointer ${
                    isDarkMode ? "text-white/40 hover:text-white" : "text-slate-400 hover:text-slate-600"
                  }`}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember preferences */}
            <div className="flex items-center justify-between pt-1 pb-1">
              <label className={`flex items-center gap-2 cursor-pointer group text-xs transition-colors select-none ${
                isDarkMode ? "text-white/60 hover:text-white" : "text-slate-500 hover:text-slate-800"
              }`}>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-slate-300 text-[#8A2BE2] focus:ring-[#8A2BE2] bg-white cursor-pointer"
                />
                <span className="font-semibold">Remember Me</span>
              </label>
              <button
                type="button"
                onClick={() => alert("Please contact institutional admin or Registrar's office for password resets.")}
                className="text-xs font-semibold text-[#8A2BE2] hover:text-[#5B14B7] transition-colors cursor-pointer bg-transparent border-0 p-0"
              >
                Forgot Password?
              </button>
            </div>

            {/* Access ecosystem primary CTA */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-110 active:scale-[0.985] text-white py-3.5 rounded-xl font-bold font-orbitron tracking-wider text-xs uppercase transition-all duration-200 mt-2 cursor-pointer shadow-lg shadow-[#8A2BE2]/20"
            >
              {loginStatus}
            </button>
          </form>

          {/* Visual Divider with Centered Text */}
          <div className="relative flex items-center justify-center my-6">
            <div className="absolute inset-0 flex items-center">
              <div className={`w-full border-t ${isDarkMode ? "border-white/10" : "border-slate-200"}`}></div>
            </div>
            <span className={`relative px-3.5 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-full border ${
              isDarkMode 
                ? "text-white/40 bg-[#0c051f] border-white/5" 
                : "text-slate-400 bg-white border-slate-100"
            }`}>
              or continue with
            </span>
          </div>

          {/* Fast Social Sign-In buttons rendered below the form */}
          <div className="grid grid-cols-2 gap-3 w-full">
            {/* Google Button */}
            <button
              type="button"
              onClick={() => {
                alert("Google Authentication integration is ready for configuration. Please sign in above using your preset institutional email.");
              }}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 hover:scale-[1.01] border shadow-sm cursor-pointer ${
                isDarkMode 
                  ? "bg-white/5 hover:bg-white/10 text-white border-white/10" 
                  : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              <GoogleIcon />
              <span>Google</span>
            </button>

            {/* Apple Button */}
            <button
              type="button"
              onClick={() => {
                alert("Apple Sign-In integration is ready for configuration. Please sign in above using your preset institutional email.");
              }}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 hover:scale-[1.01] border shadow-sm cursor-pointer ${
                isDarkMode 
                  ? "bg-stone-900 border-stone-800 text-white hover:bg-stone-950" 
                  : "bg-slate-900 hover:bg-black text-white border-transparent"
              }`}
            >
              <AppleIcon />
              <span>Apple</span>
            </button>
          </div>
        </div>
      </main>

      {/* FOOTER credit and systems indicators */}
      <footer className="relative z-25 w-full max-w-[1200px] mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono gap-y-2">
        <div className={isDarkMode ? "text-white/30" : "text-slate-400"}>
          IRIS © 2026. All rights reserved. Campus Portal, Unified Core Systems.
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-0.5 rounded border ${
            isDarkMode 
              ? "bg-purple-950/45 border-purple-800/40 text-purple-400" 
              : "bg-purple-50 border-purple-200 text-purple-600 font-semibold"
          }`}>
            CONNECTED CAMPUS V.3.2
          </span>
          <span className={isDarkMode ? "text-white/30" : "text-slate-400"}>
            SECURE ACCESS
          </span>
        </div>
      </footer>
    </div>
  );
};

/* COMPONENT 8: FOOTER */
interface FooterProps {
  onLoginClick: () => void;
  onModulesClick: () => void;
  onNavigateSection: (sectionId: string) => void;
  onRequestDemoClick?: () => void;
  onContactClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onLoginClick, onModulesClick, onNavigateSection, onRequestDemoClick, onContactClick }) => {
  return (
    <footer className="w-full relative z-20 border-t border-white/8 mt-16 px-6 sm:px-8 pt-12 pb-8 bg-black/20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2.5">
            <IrisLogo className="h-[36px] w-auto shrink-0" />
            <span className="font-orbitron font-extrabold text-lg tracking-wider bg-gradient-to-r from-purple-400 via-white to-purple-300 bg-clip-text text-transparent font-black drop-shadow-[0_2px_10px_rgba(138,43,226,0.3)]">
              IRIS 365
            </span>
          </div>

          <p className="font-sans font-light text-sm text-white/40 leading-relaxed max-w-[280px]">
            One Ecosystem. Ten Modules. Endless Possibilities.
          </p>
          <p className="font-sans font-light text-xs text-white/35 mt-3">
            © 2025 IRIS 365. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-orbitron font-semibold text-xs text-white uppercase tracking-widest">
            Quick Links
          </h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "Features", target: "why-iris" },
              { label: "Modules", target: "modules" },
              { label: "About", target: "testimonials", href: "about.html" },
              { label: "Contact", target: "contact" }
            ].map((link) => {
              if (link.href) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-sans font-light text-sm text-white/50 hover:text-white transition-colors duration-200 text-left cursor-pointer"
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <button
                  key={link.label}
                  onClick={() => {
                    if (link.target === "contact") {
                      if (onContactClick) {
                        onContactClick();
                      } else {
                        onLoginClick();
                      }
                    } else if (link.target === "demo") {
                      if (onRequestDemoClick) {
                        onRequestDemoClick();
                      } else {
                        onLoginClick();
                      }
                    } else if (link.target === "login") {
                      onLoginClick();
                    } else if (link.target === "modules") {
                      onModulesClick();
                    } else {
                      onNavigateSection(link.target);
                    }
                  }}
                  className="font-sans font-light text-sm text-white/50 hover:text-white transition-colors duration-200 text-left cursor-pointer"
                >
                  {link.label}
                </button>
              );
            })}
            <button
              onClick={() => alert("Privacy policy conforms to ISO-27001 campus safety certifications.")}
              className="font-sans font-light text-sm text-white/50 hover:text-white transition-colors duration-200 text-left cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={onRequestDemoClick || onLoginClick}
              className="font-sans text-sm text-purple-400 hover:text-purple-300 font-bold transition-colors duration-200 text-left cursor-pointer mt-1"
            >
              Request a Demo →
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-orbitron font-semibold text-xs text-white uppercase tracking-widest">
            Modules
          </h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {[
              "Campus Core", "Canteen", "FitZone", "Events", "Hostel",
              "Library Plus", "Transport", "Gate", "Director", "AI Chatbot"
            ].map((m) => (
              <button
                key={m}
                onClick={onModulesClick}
                className="font-sans font-light text-xs text-white/50 hover:text-white transition-colors duration-200 text-left cursor-pointer"
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto border-t border-white/5 mt-10 pt-6 text-center select-none">
        <p className="font-sans font-light text-[0.78rem] text-white/33">
          Designed for institutions that move at the speed of tomorrow.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  // Login Gate States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginRole, setLoginRole] = useState("student");
  const [loginEmail, setLoginEmail] = useState("student@iris365.edu");
  const [loginPassword, setLoginPassword] = useState("••••••••");
  const [loginStatus, setLoginStatus] = useState("Access Ecosystem");
  const [showSeparateLoginPage, setShowSeparateLoginPage] = useState(false);
  const [showSeparateModulesPage, setShowSeparateModulesPage] = useState(false);
  const [showPricingPage, setShowPricingPage] = useState(false);
  const [showContactPage, setShowContactPage] = useState(false);
  const [preFilledDesignation, setPreFilledDesignation] = useState<string | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  // Cinematic landing page interactive states
  const [activePillRole, setActivePillRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [successToast, setSuccessToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });

  // Premium AuthKit interactive states
  const [activeDeckCard, setActiveDeckCard] = useState<number>(0);
  const [otpCode, setOtpCode] = useState<string[]>(["7", "3", "0", "1", "", ""]);
  const [mfaSuccess, setMfaSuccess] = useState(false);
  const [activeRoleTab, setActiveRoleTab] = useState<"student" | "faculty" | "director">("student");
  
  // Custom interactive fingerprint scanner states
  const [biometricScanProgress, setBiometricScanProgress] = useState(0);
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [biometricStatus, setBiometricStatus] = useState("System Standby - Hover or Tap to Scan");

  // Custom interactive mock simulation states for Gemini AI Concierge Card
  const [aiChatQuery, setAiChatQuery] = useState("");
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [aiHistory, setAiHistory] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "user", text: "How do I check in at the Main Gate?" },
    { sender: "ai", text: "Simply select the 'Institutional Gate' module inside your dashboard and click the Biometric Check-In link!" }
  ]);

  // Brand Personalization Customizer sandbox variables (matches AuthKit brand preview controls)
  const [customColor, setCustomColor] = useState<"purple" | "emerald" | "indigo" | "rose" | "amber">("purple");
  const [customRadius, setCustomRadius] = useState<"rounded-none" | "rounded-md" | "rounded-xl" | "rounded-full">("rounded-md");
  const [customButtonText, setCustomButtonText] = useState("Access Ecosystem");
  
  // Theme State (Dark / Light)
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("iris-theme") as "dark" | "light") || "dark";
  });

  // State for cinematic pricing standard standard yearly cycle
  const [yearly, setYearly] = useState(false);

  // Active Message state for mock inbox
  const [activeMessageId, setActiveMessageId] = useState("msg-1");

  // Mock messages for Aura / IRIS notification inbox module
  const mockMessages = [
    {
      id: "msg-1",
      sender: "Office of the Registrar",
      senderEmail: "registrar@iris365.edu",
      subject: "CS-402 Neural Networks Enrollment Verified",
      time: "2m ago",
      avatar: "R",
      avatarColor: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
      body: "Esteemed Scholar,\n\nWe are pleased to inform you that your fast-track biometric enrollment for CS-402: Advanced Neural Networks has been successfully verified. The course is fully integrated with your IRIS 365 student account and academic grid tracker.\n\nYour first session with Dr. Rachel Croft begins tomorrow at 09:30 AM in Auditorium 4. Please ensure your biometric ID card is fully synced prior to entry.\n\nSincerely,\nDirector of Registries"
    },
    {
      id: "msg-2",
      sender: "Library Concierge System",
      senderEmail: "concierge@library.iris365.edu",
      subject: "Notice: Book Return Pending",
      time: "1h ago",
      avatar: "L",
      avatarColor: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
      body: "Dear Student,\n\nOur database indicates that 'Principles of Quantum Computation' (ISBN: 978-0-521-63503-5) is currently checked out to your account. The designated return date is June 15.\n\nTo avoid any automated daily fine computation, you can drop off the copy at any instant RFID kiosk location across the Central Quad, or extend your rental term directly via the Library sub-module.\n\nRegards,\nIRIS Library Team"
    },
    {
      id: "msg-3",
      sender: "Main Campus Gate-4 Security",
      senderEmail: "security-gate4@iris365.edu",
      subject: "Automated Biometric Access Sync",
      time: "2h ago",
      avatar: "G",
      avatarColor: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",
      body: "Security Notification:\n\nYour facial/fingerprint identity trace has successfully requested entry checkpoint clearance at Main Campus Gate-4 at 08:12:44 AM.\n\nCredential Level: Student / Scholar (Cleared).\nVehicle/Pass Status: Active.\n\nHave a productive session inside the operating environment."
    },
    {
      id: "msg-4",
      sender: "IRIS Canteen Counter 4",
      senderEmail: "orders@canteen.iris365.edu",
      subject: "Salmon Bowl Prepared & Ready",
      time: "4h ago",
      avatar: "C",
      avatarColor: "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
      body: "Order ID: ORD-K592X\n\nYour High-Protein Salmon Bowl has been prepared by counter staff. Your biometric student wallet transaction of $12.50 was successfully cleared and processed.\n\nPlease scan your digital order receipt barcode at Counter 4 inside the main Dining Quad to retrieve your warm meal tray."
    }
  ];

  useEffect(() => {
    localStorage.setItem("iris-theme", theme);
    const root = document.documentElement;
    const body = document.body;
    if (isLoggedIn && theme === "light") {
      root.classList.add("theme-light");
      body.classList.add("theme-light");
    } else {
      root.classList.remove("theme-light");
      body.classList.remove("theme-light");
    }
  }, [theme, isLoggedIn]);

  // Read URL params on mount to enable navigation entries from other pages like about.html
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("contact") === "true") {
      setShowContactPage(true);
      setShowSeparateLoginPage(false);
      setShowSeparateModulesPage(false);
      setShowPricingPage(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (params.get("login") === "true") {
      setShowSeparateLoginPage(true);
      setShowContactPage(false);
      setShowSeparateModulesPage(false);
      setShowPricingPage(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (params.get("demo") === "true") {
      setShowPricingPage(true);
      setShowSeparateLoginPage(false);
      setShowContactPage(false);
      setShowSeparateModulesPage(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (params.get("modules") === "true") {
      setShowSeparateModulesPage(true);
      setShowPricingPage(false);
      setShowSeparateLoginPage(false);
      setShowContactPage(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);
  
  // College Cleanliness & Maintenance/Announcements primitives
  interface AdminAnnouncement {
    id: string;
    title: string;
    content: string;
    category: "Academic" | "Hostel" | "Canteen" | "Maintenance" | "General";
    urgency: "high" | "medium" | "low";
    date: string;
    senderName: string;
  }

  // State definitions
  const [collegeComplaints, setCollegeComplaints] = useState<MaintenanceComplaint[]>([
    {
      id: "CM-3904",
      category: "Cleanliness",
      location: "Block C Cafeteria (Behind Service Area)",
      description: "Organic food waste bags are bursting and overflowing behind the main service exit. Foul odor spreading into the dining space. Requires immediate janitorial garbage sweep.",
      urgency: "high",
      reportedBy: "student@iris365.edu",
      date: "Jun 14, 2026",
      status: "In Progress",
      upvotes: 4,
      upvotedBy: ["a.mehta@institution.edu", "v.sen@institution.edu"],
      feedback: ["Warden: Staff has been paged to clear this out.", "Student: Thank you, the smell is becoming unbearable."]
    },
    {
      id: "CM-2204",
      category: "Plumbing",
      location: "Library Level 1 (West Wing Restroom)",
      description: "Severe water leakage from the bottom seal of the disabled-access sink. Dirty/slippery puddle forming on floor and leaking into corridor walkway.",
      urgency: "medium",
      reportedBy: "a.mehta@institution.edu",
      date: "Jun 15, 2026",
      status: "Pending",
      upvotes: 2,
      upvotedBy: ["student@iris365.edu"],
      feedback: []
    }
  ]);

  const [adminAnnouncements, setAdminAnnouncements] = useState<AdminAnnouncement[]>([
    {
      id: "ANN-401",
      title: "End-Semester Examinations Agenda & Integrity Regulations",
      content: "All operational academic sectors have published formal schedules inside IRIS Campus Core. Students must present signed physical entry credentials. Electronic timers and standard smart accessories are forbidden in evaluation halls.",
      category: "Academic",
      urgency: "high",
      date: "Jun 14, 2026",
      senderName: "Registrar Operations"
    },
    {
      id: "ANN-104",
      title: "Consolidated College Hygiene Drive this Saturday",
      content: "Clean atmosphere creates clear minds! Student groups, faculty members, and operational facilities leaders are collaborating on the campus-wide Clean-Culture drive starting Saturday 08:00 AM. Breakfast coupons provided.",
      category: "General",
      urgency: "medium",
      date: "Jun 15, 2026",
      senderName: "Directorate Secretariat Office"
    },
    {
      id: "ANN-922",
      title: "Central Power System Substation Upkeep Schedule",
      content: "The main block electricity panels will go through routine load testing this Thursday between 06:15 PM and 06:45 PM. Emergency lights and generator backup will support primary learning spaces and hostel lobbies.",
      category: "Maintenance",
      urgency: "low",
      date: "Jun 14, 2026",
      senderName: "Facilities & Estates Maintenance"
    }
  ]);

  // Announcements form state variables
  const [newAnnTitle, setNewAnnTitle] = useState("");
  const [newAnnContent, setNewAnnContent] = useState("");
  const [newAnnCategory, setNewAnnCategory] = useState<"Academic" | "Hostel" | "Canteen" | "Maintenance" | "General">("General");
  const [newAnnUrgency, setNewAnnUrgency] = useState<"low" | "medium" | "high">("medium");
  const [showAnnForm, setShowAnnForm] = useState(false);

  // Navigation / Router State
  const [activeModule, setActiveModule] = useState<string | null>(null); // null represents main grid

  // Enforce Campus Core as the default landing / overview module for students
  useEffect(() => {
    if (isLoggedIn && loginRole === "student" && activeModule === null) {
      setActiveModule("core");
    }
  }, [isLoggedIn, loginRole, activeModule]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsSubPage, setSettingsSubPage] = useState<"menu" | "password">("menu");
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordChangeError, setPasswordChangeError] = useState("");
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState("");

  // Institutional Clock
  const [currentTime, setCurrentTime] = useState("");

  // Integrated Database (React Parent States)
  const [students, setStudents] = useState<Student[]>([
    { id: "ID-12405", name: "Aarav Sharma", role: "Student / Scholar", email: "student@iris365.edu", department: "Computer Science", gpa: 3.84, completedCredits: 78, checkedIn: true },
    { id: "ID-30948", name: "Aarushi Mehta", role: "Student", email: "a.mehta@institution.edu", department: "Business Administration", gpa: 3.42, completedCredits: 60, checkedIn: true },
    { id: "ID-40294", name: "Vikram Sen", role: "Scholar", email: "v.sen@institution.edu", department: "Computer Science", gpa: 1.85, completedCredits: 96, checkedIn: false },
    { id: "ID-11029", name: "David Miller", role: "Fellow", email: "d.miller@institution.edu", department: "Mechanical Engineering", gpa: 3.90, completedCredits: 110, checkedIn: true },
    { id: "ID-88204", name: "Elena Rostova", role: "Student", email: "e.rostov@institution.edu", department: "Fine Arts", gpa: 2.95, completedCredits: 42, checkedIn: false }
  ]);

  const [classes] = useState<ClassSchedule[]>([
    { id: "1", subject: "Advanced Neural Networks", room: "Auditorium 4", time: "09:30 AM - 11:00 AM", instructor: "Dr. Rachel Croft", day: "Mon, Wed" },
    { id: "2", subject: "Corporate Finance Modeling", room: "Block B Room 102", time: "11:30 AM - 01:00 PM", instructor: "Prof. Marcus Thorne", day: "Tue, Thu" },
    { id: "3", subject: "Fluid Thermodynamics", room: "Computer Lab 3", time: "02:00 PM - 03:30 PM", instructor: "Dr. Alistair Vance", day: "Mon, Wed" }
  ]);

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: "1", name: "High-Protein Salmon Bowl", price: 12.50, category: "Healthy", calories: 620, protein: 42, available: 15 },
    { id: "2", name: "Chili Beans Vegan Burger", price: 8.50, category: "Meals", calories: 510, protein: 18, available: 20 },
    { id: "3", name: "Iced Ceremonial Matcha", price: 4.50, category: "Beverages", calories: 90, protein: 3, available: 30 },
    { id: "4", name: "Spiced Beef Tacos (3x)", price: 9.00, category: "Snacks", calories: 450, protein: 24, available: 12 },
    { id: "5", name: "Organic Quinoa Avocado Salad", price: 7.50, category: "Healthy", calories: 320, protein: 10, available: 18 }
  ]);

  const [walletBalance, setWalletBalance] = useState<number>(150.00);

  const [canteenOrders, setCanteenOrders] = useState<CanteenOrder[]>([
    { id: "ORD-K592X", items: [{ name: "High-Protein Salmon Bowl", quantity: 1, price: 12.50 }], total: 12.50, timestamp: "08:15 AM", status: "Completed", orderNumber: "304" }
  ]);

  const [gymSessions, setGymSessions] = useState<FitnessSession[]>([
    { id: "1", activity: "Advanced Powerlifting Squats", time: "07:00 AM", slotsLeft: 6, trainer: "Coach Hector" },
    { id: "2", activity: "Zen Vinyasa Ashtanga Yoga", time: "10:00 AM", slotsLeft: 12, trainer: "Guru Anaya" },
    { id: "3", activity: "Extreme High Intensity HIIT", time: "05:00 PM", slotsLeft: 8, trainer: "Coach Elena" }
  ]);

  const [gymBookings, setGymBookings] = useState<GymBooking[]>([
    { id: "BK-402", activity: "Zen Vinyasa Ashtanga Yoga", time: "10:00 AM", trainer: "Guru Anaya", date: "Jun 9" }
  ]);

  const [campusEvents, setCampusEvents] = useState<CampusEvent[]>([
    { id: "1", title: "Global AI Frontiers Summit", category: "Tech", date: "June 12", time: "10:00 AM", location: "Auditorium 4", ticketsTotal: 150, ticketsSold: 124, price: 15.00, speakers: ["Sam Altman", "Dr. Rachel Croft"] },
    { id: "2", title: "Spring Symphony & Fine Arts Gala", category: "Cultural", date: "June 18", time: "06:30 PM", location: "Symphony Gardens", ticketsTotal: 200, ticketsSold: 182, price: 10.00, speakers: ["Elena Rostova", "Symphonic Ensemble"] },
    { id: "3", title: "Varsity Esports Championship", category: "Sports", date: "June 25", time: "02:00 PM", location: "Gaming Colosseum", ticketsTotal: 80, ticketsSold: 76, price: 5.00, speakers: ["Varsity Esports division"] }
  ]);

  const [hostelRooms, setHostelRooms] = useState<HostelRoom[]>([
    { roomNumber: "A-101", block: "Alpha", capacity: 2, occupants: ["David Miller", "Vikram Sen"], status: "Full" },
    { roomNumber: "A-102", block: "Alpha", capacity: 2, occupants: ["Aarushi Mehta"], status: "Available" },
    { roomNumber: "B-201", block: "Beta", capacity: 1, occupants: [], status: "Available" },
    { roomNumber: "B-202", block: "Beta", capacity: 2, occupants: ["Elena Rostova"], status: "Available" },
    { roomNumber: "D-301", block: "Delta", capacity: 2, occupants: [], status: "Maintenance" }
  ]);

  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([
    { id: "MNT-2041", roomNumber: "A-101", category: "Plumbing", description: "Leaky shower valve spraying bathroom door.", priority: "Medium", status: "Pending", date: "Jun 9" }
  ]);

  const [libraryBooks, setLibraryBooks] = useState<Book[]>([
    { id: "1", title: "Introduction to Neural Networks & Deep Learning", author: "Dr. Rachel Croft", isbn: "978-3-16-148410-0", category: "Tech", copiesTotal: 5, copiesAvailable: 3, location: "Aisle A4, Shelf C" },
    { id: "2", title: "Principles of Quantum Computation", author: "Prof. Michael Nielsen", isbn: "978-0-521-63503-5", category: "Science", copiesTotal: 3, copiesAvailable: 2, location: "Aisle B1, Shelf A" },
    { id: "3", title: "Corporate Fiscal Policies & Hedging", author: "Marcus Thorne", isbn: "978-1-118-20810-7", category: "Business", copiesTotal: 4, copiesAvailable: 1, location: "Aisle C2, Shelf B" },
    { id: "4", title: "Anthology of Modern Russian Poetry", author: "A. S. Pushkin", isbn: "978-0-14-118001-4", category: "Literature", copiesTotal: 2, copiesAvailable: 2, location: "Aisle D5, Shelf D" }
  ]);

  const [libraryBorrows, setLibraryBorrows] = useState<LibraryBarrow[]>([
    { id: "BRW-9092", bookTitle: "Principles of Quantum Computation", checkoutDate: "Jun 1", dueDate: "Jun 15", fine: 0 }
  ]);

  const [transportRoutes] = useState<BusRoute[]>([
    { id: "1", routeCode: "A", name: "Downtown Transit Shuttle", stops: ["Main Gate", "Downtown Station", "Financial District", "Academic Ring"], timing: "6:00 AM - 10:00 PM", driverName: "Arthur Curry", driverPhone: "+1 (555) 720-3041" },
    { id: "2", routeCode: "B", name: "Residential Suburbs Express", stops: ["Main Gate", "Lakeside Suburbs", "Pinecrest Blocks", "Hostel Alpha"], timing: "7:00 AM - 9:00 PM", driverName: "Selina Kyle", driverPhone: "+1 (555) 819-2041" },
    { id: "3", routeCode: "C", name: "Stadium & Recreation Loop", stops: ["Hostel Alpha", "Food Court", "Sports Colosseum", "Gym Zone"], timing: "8:00 AM - 11:00 PM", driverName: "Bruce Wayne", driverPhone: "+1 (555) 900-1939" }
  ]);

  const [gatePasses, setGatePasses] = useState<GatePass[]>([
    { id: "PASS-902", visitorName: "Amazon Courier Hub", purpose: "Package Drop-off", hostName: "Administration Hub", hostEmail: "admin@institution.edu", timeIn: "10:15 AM", status: "Active", passType: "Delivery" }
  ]);

  const [gateActivityLogs, setGateActivityLogs] = useState<GateActivityLog[]>([
    { id: "LOG-304", personName: "Aarav Sharma", type: "Student", direction: "IN", timestamp: "08:12:44 AM", authMethod: "Biometric" },
    { id: "LOG-305", personName: "Aarushi Mehta", type: "Student", direction: "IN", timestamp: "08:24:10 AM", authMethod: "Card Scan" }
  ]);

  // Particle Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize Canvas Particles Background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { 
      x: number; 
      y: number; 
      size: number; 
      speedY: number; 
      opacity: number; 
      pulseSpeed: number; 
      pulseDirection: number; 
      color: string 
    }[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // High-fidelity silver spectrum colors for twinkling stars (delicate slate-silvers, pure cosmic whites)
    const particleColors = [
      "#E2E8F0", // Light Slate Silver
      "#CBD5E1", // Muted Silver
      "#94A3B8", // Cool Star Gray
      "#FFFFFF", // Pure Shining White
    ];

    // Create initial floating stars nodes as tiny point-sized stars
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 0.9 + 0.3, // Tiny point size (0.3px to 1.2px) for star vibe
        speedY: -(Math.random() * 0.2 + 0.05), // Ultra slow upward drifting
        opacity: Math.random() * 0.4 + 0.1,
        pulseSpeed: Math.random() * 0.008 + 0.002,
        pulseDirection: Math.random() > 0.5 ? 1 : -1,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
      });
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Determine theme dynamically on each frame to be ultra-smooth
      const isLight = document.documentElement.classList.contains("theme-light");
      
      particles.forEach(p => {
        // Dynamic opacity limits depending on theme
        const maxOpacity = isLight ? 0.65 : 0.35; // Calmer in dark mode, beautifully visible in light mode
        const minOpacity = isLight ? 0.22 : 0.06;
        
        p.opacity += p.pulseSpeed * p.pulseDirection;
        if (p.opacity > maxOpacity) {
          p.opacity = maxOpacity;
          p.pulseDirection = -1;
        } else if (p.opacity < minOpacity) {
          p.opacity = minOpacity;
          p.pulseDirection = 1;
        }

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Custom soft halo glow for floating dots - calmer in dark mode, crisp in light mode to avoid smudge
        if (!isLight) {
          ctx.shadowBlur = 1.5; // Reduced from 4 for an extremely elegant, less flashy starry background
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0; // Crisp rendering in light mode
        }

        ctx.beginPath();
        // Slightly larger rendering multiplier in light mode for improved high-contrast visibility
        const renderSize = isLight ? p.size * 1.15 : p.size * 0.85;
        ctx.arc(p.x, p.y, renderSize, 0, Math.PI * 2);
        ctx.fill();

        // Reset shadow for performance
        ctx.shadowBlur = 0;

        p.y += p.speedY;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(animateParticles);
    };

    animateParticles();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Update Institutional Clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Advanced scroll progress and multi-layer parallax backdrop handler using a ticking animation frame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollBar = document.getElementById("scroll-progress-bar");
          const blobsLayer = document.getElementById("parallax-blobs");

          const scrollY = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          
          // Fills left to right as user scrolls the viewport
          const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
          if (scrollBar) {
            scrollBar.style.width = `${scrollPercent}%`;
          }

          // Parallax backdrop translation for ambient glowing shapes
          if (blobsLayer) blobsLayer.style.transform = `translateY(${scrollY * 0.18}px) translateZ(0)`;

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once at load
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showSeparateModulesPage, showSeparateLoginPage, showPricingPage, showContactPage, isLoggedIn]);

  // Viewport IntersectionObserver to reveal elements via CSS transition 'animate-in' state changes
  useEffect(() => {
    const reveals = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, [showSeparateModulesPage, showSeparateLoginPage, showPricingPage, showContactPage, isLoggedIn]);

  // Set logged-in student in the roster
  useEffect(() => {
    if (isLoggedIn) {
      // Look up or assign Aarav Sharma in roster based on login status
      const exists = students.some(s => s.email === loginEmail);
      if (!exists) {
        const matchingName = loginEmail.split("@")[0];
        const newScholar: Student = {
          id: "ID-" + Math.floor(Math.random() * 90000 + 10000),
          name: matchingName.charAt(0).toUpperCase() + matchingName.slice(1),
          role: loginRole.toUpperCase(),
          email: loginEmail,
          department: "Computer Science",
          gpa: 4.00,
          completedCredits: 120,
          checkedIn: true,
        };
        setStudents(prev => [newScholar, ...prev]);
      }
    }
  }, [isLoggedIn]);

  // Biometric scanner helper trigger
  const handleStartBiometricScan = () => {
    if (biometricScanning) return;
    setBiometricScanning(true);
    setBiometricScanProgress(0);
    setBiometricStatus("Initializing biometric sensors...");
    
    let current = 0;
    const interval = setInterval(() => {
      current += 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setBiometricScanProgress(100);
        setBiometricScanning(false);
        setBiometricStatus("Biometric Sync Approved! Access Clear.");
        setTimeout(() => {
          setIsLoggedIn(true);
          if (loginRole === "student") {
            setActiveModule("core");
          }
        }, 600);
      } else {
        setBiometricScanProgress(current);
        if (current > 80) setBiometricStatus("Parsing cryptographic hash keys...");
        else if (current > 50) setBiometricStatus("Synchronizing institutional database...");
        else if (current > 25) setBiometricStatus("Acquiring high-fidelity signature...");
      }
    }, 40);
  };

  // AI assistant responses simulation
  const handleSendAiPrompt = (customPrompt?: string) => {
    const textToSend = customPrompt || aiChatQuery;
    if (!textToSend.trim() || isAiResponding) return;

    setAiHistory(prev => [...prev, { sender: "user", text: textToSend }]);
    setAiChatQuery("");
    setIsAiResponding(true);

    setTimeout(() => {
      let reply = "I am processing your query with IRIS 365 Core registries. Please specify a modular request.";
      const promptLower = textToSend.toLowerCase();
      if (promptLower.includes("canteen") || promptLower.includes("order") || promptLower.includes("food")) {
        reply = "The Canteen portal has 5 delicious dishes online today! You have a balance of $150.00 to order instant salmon bowls.";
      } else if (promptLower.includes("fitness") || promptLower.includes("gym") || promptLower.includes("health")) {
        reply = "The FitZone currently features 3 workout programs of squats, yoga and extreme HIIT. Elite Pass unlocks in Module 3!";
      } else if (promptLower.includes("library") || promptLower.includes("book")) {
        reply = "There are 4 textbook categories available inside Module 5. Your borrowed copies are safe - no overdue fines computed.";
      } else if (promptLower.includes("transport") || promptLower.includes("bus") || promptLower.includes("shuttle")) {
        reply = "Route A (Downtown Transit Shuttle) and Route B are active today with buses departing every 15 minutes from the Main Gate.";
      } else if (promptLower.includes("role") || promptLower.includes("clearance") || promptLower.includes("student")) {
        reply = "Your credentials default to student level. If you require warden or director level access, edit your role in the login panel!";
      } else if (promptLower.includes("hello") || promptLower.includes("hi")) {
        reply = "Hello there! I am Iris AI, your server-authenticated campus system assistant. How can I help you navigate IRIS 365 today?";
      }

      setAiHistory(prev => [...prev, { sender: "ai", text: reply }]);
      setIsAiResponding(false);
    }, 850);
  };

  // Handle fake authenticating state on the Login screen
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;

    setLoginStatus("AUTHENTICATING REGISTRIES...");
    setTimeout(() => {
      const emailLower = loginEmail.toLowerCase().trim();
      
      // Restrict all non-enabled logins during design phase, but allow student, admin and director
      if (loginRole !== "student" && loginRole !== "admin" && loginRole !== "director") {
        const readableRole = loginRole === "faculty" 
          ? "Faculty Member" 
          : loginRole === "staff"
            ? "Administrative / Service Staff"
            : "Authorized User";
            
        alert(`🔒 RESTRICTED ACCESS:\nThe portal for "${readableRole}" is currently offline & undergoing secure updates.\n\nPlease select Student, Admin, or Director role pills to sign in.`);
        setLoginStatus("Access Ecosystem");
        return;
      }
      
      setIsLoggedIn(true);
      if (loginRole === "student") {
        setActiveModule("core");
      }
      setLoginStatus("Access Ecosystem");
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveModule(null);
    setShowSeparateLoginPage(false);
    setShowSeparateModulesPage(false);
  };

  // Cross-functional core updates triggered from individual widgets
  const addStudent = (newS: Omit<Student, "id">) => {
    const s: Student = {
      ...newS,
      id: "ID-" + Math.floor(Math.random() * 90000 + 10000)
    };
    setStudents(prev => [...prev, s]);
  };

  const addCanteenOrder = (ord: CanteenOrder) => {
    setCanteenOrders(prev => [...prev, ord]);
  };

  const addGymBooking = (book: GymBooking) => {
    setGymBookings(prev => [...prev, book]);
  };

  const removeGymBooking = (id: string) => {
    setGymBookings(prev => prev.filter(b => b.id !== id));
  };

  const updateGymSessions = (updated: FitnessSession[]) => {
    setGymSessions(updated);
  };

  const updateEventCount = (eventId: string) => {
    setCampusEvents(prev => prev.map(ev => {
      if (ev.id === eventId) {
        return { ...ev, ticketsSold: Math.min(ev.ticketsSold + 1, ev.ticketsTotal) };
      }
      return ev;
    }));
  };

  const addMaintenanceRequest = (req: MaintenanceRequest) => {
    setMaintenanceRequests(prev => [...prev, req]);
  };

  const resolveMaintenanceRequest = (id: string) => {
    setMaintenanceRequests(prev => prev.map(m => m.id === id ? { ...m, status: "Resolved" } : m));
  };

  const addCollegeComplaint = (complaint: MaintenanceComplaint) => {
    setCollegeComplaints(prev => [complaint, ...prev]);
  };

  const upvoteCollegeComplaint = (id: string, email: string) => {
    setCollegeComplaints(prev => prev.map(c => {
      if (c.id === id) {
        const upvotedByList = c.upvotedBy || [];
        const alreadyUpvoted = upvotedByList.includes(email);
        return {
          ...c,
          upvotedBy: alreadyUpvoted 
            ? upvotedByList.filter(e => e !== email) 
            : [...upvotedByList, email],
          upvotes: alreadyUpvoted ? c.upvotes - 1 : c.upvotes + 1
        };
      }
      return c;
    }));
  };

  const addCollegeComplaintFeedback = (id: string, feedbackText: string) => {
    setCollegeComplaints(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          feedback: [...(c.feedback || []), feedbackText]
        };
      }
      return c;
    }));
  };

  const deleteCollegeComplaint = (id: string) => {
    setCollegeComplaints(prev => prev.filter(c => c.id !== id));
  };

  const addLibraryBorrow = (borrow: LibraryBarrow) => {
    setLibraryBorrows(prev => [...prev, borrow]);
  };

  const returnLibraryBook = (borrowId: string, fineCalculated: number) => {
    setLibraryBorrows(prev => prev.map(b => b.id === borrowId ? { ...b, returnDate: new Date().toLocaleDateString([], { month: "short", day: "numeric" }), fine: fineCalculated } : b));
  };

  const updateLibraryBooks = (updatedBooks: Book[]) => {
    setLibraryBooks(updatedBooks);
  };

  const addGatePass = (pass: GatePass) => {
    setGatePasses(prev => [...prev, pass]);
  };

  const signOutGatePass = (passId: string) => {
    setGatePasses(prev => prev.map(p => p.id === passId ? { ...p, status: "Signed Out", timeOut: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) } : p));
  };

  const addGateActivity = (log: GateActivityLog) => {
    setGateActivityLogs(prev => [log, ...prev]);
  };

  const checkInStudentStatus = (studentId: string, checkedStatus: boolean) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, checkedIn: checkedStatus } : s));
  };

  // 10 modules configuration mapped with visual accents
  const modulesGrid = [
    { id: "core", title: "IRIS Campus Core", label: "Base OS", text: "Academics registry, active student directory, and course control schedules.", icon: GraduationCap, color: "#8A2BE2", border: "hover:border-purple-500/50 hover:shadow-purple-500/10" },
    { id: "canteen", title: "Iris Canteen", label: "Logistics", text: "Smart food ERP with calorie indicators, card checkout, and nutrient stats.", icon: Coffee, color: "#EAB308", border: "hover:border-yellow-500/50 hover:shadow-yellow-500/10" },
    { id: "fity", title: "Iris FitZone", label: "Wellness", text: "Gym scheduling, session reservations, weight telemetry, and goal tracking.", icon: Dumbbell, color: "#EF4444", border: "hover:border-red-500/50 hover:shadow-red-500/10" },
    { id: "events", title: "Iris Events", label: "Engagement", text: "Campus event reservations, online ticketing, and visual stadium seat selections.", icon: Ticket, color: "#FF8C00", border: "hover:border-amber-500/50 hover:shadow-amber-500/10" },
    { id: "hostel", title: "Iris Hostel", label: "Residential", text: "Chamber directories, resident beds allocation, and warden maintenance logs.", icon: Home, color: "#0F766E", border: "hover:border-teal-500/50 hover:shadow-teal-500/10" },
    { id: "library", title: "Iris Library Plus", label: "Knowledge", text: "Advanced search stack filters, checkout authorizers, and fine auto-calculators.", icon: BookOpen, color: "#10B981", border: "hover:border-green-500/50 hover:shadow-green-500/10" },
    { id: "transport", title: "Iris Transport", label: "Logistics", text: "Active transit timetables, live vector route mapping overlays, and bus telemetry.", icon: Truck, color: "#004BDB", border: "hover:border-blue-500/50 hover:shadow-blue-500/10" },
    { id: "gate", title: "IRIS Gate", label: "SECURITY", text: "Biometric, QR and RFID entry management with complete in/out logging and visitor control.", icon: ShieldCheck, color: "#059669", border: "hover:border-emerald-600/50 hover:shadow-emerald-600/10" },
    { id: "dash", title: "Director Dashboard", label: "Intelligence", text: "Leaderboard metric KPIs, dynamic SVG financial graphs, census trends, and telemetry.", icon: BarChart, color: "#EAB308", border: "hover:border-yellow-500/50 hover:shadow-yellow-500/10" },
    { id: "ai", title: "Iris AI Chatbot", label: "Assistance", text: "24/7 server-authenticated Gemini intelligence concierge for campus regulation Q&A.", icon: Bot, color: "#06B6D4", border: "hover:border-cyan-500/50 hover:shadow-cyan-500/10" }
  ];

  // Segmented module permission matrix based on authenticated institutional role
  const allowedModules = modulesGrid.filter(mod => {
    if (loginRole === "student") {
      // Students can now see 'gate' to make the grid 9 cards
      return mod.id !== "dash";
    }
    if (loginRole === "faculty" || loginRole === "staff") {
      // Faculty/Staff restricted from Director Dashboard (financial intelligence)
      return mod.id !== "dash";
    }
    return true; // admins and directors are fully cleared
  });

  // Custom color theme resolver for AuthKit Customizer Sandbox
  const getColorClasses = () => {
    switch (customColor) {
      case "emerald":
        return {
          glow: "emerald-500/10",
          text: "text-emerald-400 theme-light:text-emerald-600",
          border: "border-emerald-500/20",
          borderGlow: "focus:border-emerald-500",
          bg: "from-emerald-700 to-emerald-500 hover:from-emerald-600 hover:to-emerald-400",
          accent: "emerald",
          accentHex: "#10B981"
        };
      case "indigo":
        return {
          glow: "indigo-500/10",
          text: "text-indigo-400 theme-light:text-indigo-600",
          border: "border-indigo-500/20",
          borderGlow: "focus:border-indigo-500",
          bg: "from-indigo-700 to-indigo-500 hover:from-indigo-600 hover:to-indigo-400",
          accent: "indigo",
          accentHex: "#4F46E5"
        };
      case "rose":
        return {
          glow: "rose-500/10",
          text: "text-rose-400 theme-light:text-rose-600",
          border: "border-rose-500/20",
          borderGlow: "focus:border-rose-500",
          bg: "from-rose-700 to-rose-500 hover:from-rose-600 hover:to-rose-400",
          accent: "rose",
          accentHex: "#F43F5E"
        };
      case "amber":
        return {
          glow: "amber-500/10",
          text: "text-amber-400 theme-light:text-amber-600",
          border: "border-amber-500/20",
          borderGlow: "focus:border-amber-500",
          bg: "from-amber-700 to-amber-500 hover:from-amber-600 hover:to-amber-400",
          accent: "amber",
          accentHex: "#F59E0B"
        };
      case "purple":
      default:
        return {
          glow: "purple-500/10",
          text: "text-purple-400 theme-light:text-purple-600",
          border: "border-purple-500/20",
          borderGlow: "focus:border-purple-500",
          bg: "from-purple-700 to-purple-500 hover:from-purple-600 hover:to-purple-400",
          accent: "purple",
          accentHex: "#8a2be2"
        };
    }
  };

  const activeColors = getColorClasses();
  const effectiveTheme = isLoggedIn ? theme : "dark";

  return (
    <div className={`relative min-h-screen select-none selection:bg-purple-600/40 antialiased transition-colors duration-300 ${effectiveTheme === "dark" ? "text-white" : "text-slate-900"}`}>
      {/* Floating Sparkles Canvas Backdrop */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />

      {!isLoggedIn ? (
        <div id="loginScreen" className="relative min-h-screen w-full flex flex-col items-center justify-start z-10 overflow-x-hidden overflow-y-auto selection:bg-[#3D81E3]/30 bg-[#0D0020] text-white font-sans">
          {/* Global background video */}
          <video autoPlay loop muted playsInline
            style={{
              position: "fixed",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
              pointerEvents: "none"
            }}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4">
          </video>

          {/* Fixed vertical guide lines */}
          <div className="fixed top-0 bottom-0 left-1/2 -translate-x-[576px] w-[1px] bg-white/8 z-[5] pointer-events-none hidden lg:block" />
          <div className="fixed top-0 bottom-0 left-1/2 translate-x-[576px] w-[1px] bg-white/8 z-[5] pointer-events-none hidden lg:block" />

          {/* Global SVG noise filtering */}
          <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
            <filter id="iris-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 0" />
              <feComposite in2="SourceGraphic" operator="in" result="noise" />
              <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
            </filter>
          </svg>

          {/* NAVBAR - Global Premium static Header */}
          <Navbar 
            onLoginClick={() => {
              setShowSeparateLoginPage(true);
              setShowSeparateModulesPage(false);
              setShowPricingPage(false);
              setShowContactPage(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }} 
            onModulesClick={() => {
              setShowSeparateModulesPage(true);
              setShowSeparateLoginPage(false);
              setShowPricingPage(false);
              setShowContactPage(false);
              setSelectedModuleId(null);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            onRequestDemoClick={() => {
              setShowPricingPage(true);
              setShowContactPage(false);
              setShowSeparateLoginPage(false);
              setShowSeparateModulesPage(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            onContactClick={() => {
              setShowContactPage(true);
              setShowPricingPage(false);
              setShowSeparateLoginPage(false);
              setShowSeparateModulesPage(false);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            onNavigateSection={(sectionId) => {
              setShowSeparateLoginPage(false);
              setShowSeparateModulesPage(false);
              setShowPricingPage(false);
              setShowContactPage(false);
              setTimeout(() => {
                scrollToSection(sectionId);
              }, 100);
            }}
            onHomeClick={() => {
              setShowSeparateLoginPage(false);
              setShowSeparateModulesPage(false);
              setShowPricingPage(false);
              setShowContactPage(false);
              setSelectedModuleId(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />

          {showSeparateModulesPage ? (
            selectedModuleId ? (
              <ModuleDetailPage
                module={getModuleDataById(selectedModuleId)!}
                onBack={() => {
                  setSelectedModuleId(null);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                onRequestDemo={() => {
                  setSelectedModuleId(null);
                  setShowSeparateModulesPage(false);
                  setShowPricingPage(true);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
              />
            ) : (
              <motion.div
                key="separate-modules-page"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ willChange: "transform, opacity" }}
                className="w-full min-h-screen flex flex-col pt-[110px] pb-12 px-6 relative z-20"
              >
                {/* Centered Modules Section acting as a separate page */}
                <div className="flex-1 flex flex-col items-center justify-center w-full my-auto">
                  <ModulesGrid 
                    modulesGrid={modulesGrid} 
                    onCardClick={(modId) => {
                      setSelectedModuleId(modId);
                      window.scrollTo({ top: 0, behavior: "instant" });
                    }} 
                  />
                </div>
              </motion.div>
            )
          ) : showSeparateLoginPage ? (
            <div className="w-full min-h-screen relative z-30">
              <LoginSection
                activePillRole={activePillRole}
                setActivePillRole={(role) => {
                  setActivePillRole(role);
                  const mapped = rolePresetMapping[role];
                  setLoginRole(mapped.role);
                  setLoginEmail(mapped.email);
                  setLoginPassword("••••••••");
                }}
                loginEmail={loginEmail}
                setLoginEmail={setLoginEmail}
                loginPassword={loginPassword}
                setLoginPassword={setLoginPassword}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                loginStatus={loginStatus}
                onBack={() => {
                  setShowSeparateLoginPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                onLoginSubmit={(e) => {
                  e.preventDefault();
                  if (!loginEmail.trim()) {
                    alert("Please enter your academic credentials email.");
                    return;
                  }
                  setLoginStatus("CONNECTING TERMINAL...");
                  setTimeout(() => {
                    setIsLoggedIn(true);
                    if (loginRole === "student") {
                      setActiveModule("core");
                    }
                    setLoginStatus("Access Ecosystem");
                    setSuccessToast({ show: true, message: "Welcome to IRIS 365 ✓" });
                    setTimeout(() => {
                      setSuccessToast(prev => ({ ...prev, show: false }));
                    }, 3000);
                  }, 1200);
                }}
              />
            </div>
          ) : showContactPage ? (
            <div className="w-full min-h-screen relative z-30">
              <ContactPage
                preFilledDesignation={preFilledDesignation}
                clearPreFilledDesignation={() => setPreFilledDesignation(null)}
                onBack={() => {
                  setShowContactPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
              />
            </div>
          ) : showPricingPage ? (
            <div className="w-full min-h-screen relative z-30">
              <PricingSection
                onBack={() => {
                  setShowPricingPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                triggerToast={(msg) => {
                  setSuccessToast({ show: true, message: msg });
                  setTimeout(() => {
                    setSuccessToast(prev => ({ ...prev, show: false }));
                  }, 3000);
                }}
              />
            </div>
          ) : (
            <>
              {/* FIXED SCROLL PROGRESS BAR AT TOP */}
              <div 
                id="scroll-progress-bar"
                className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] z-[9999] transition-all duration-75 pointer-events-none"
                style={{ width: "0%" }}
              >
                {/* Glowing Tip */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#8A2BE2] rounded-full blur-sm opacity-90 shadow-[0_0_12px_#8A2BE2]" />
              </div>

              {/* AMBIENT PARALLAX GLOWS BEHIND CONTENT */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen select-none">
                {/* Blurred purple blob shapes scrolling medium speed */}
                <div id="parallax-blobs" className="absolute inset-0 transition-transform duration-100 ease-out will-change-transform opacity-25 flex flex-col justify-around items-center">
                  <div className="w-[300px] h-[300px] rounded-full bg-[#5B14B7] filter blur-[120px] absolute -left-20 top-1/4" />
                  <div className="w-[400px] h-[400px] rounded-full bg-[#8A2BE2] filter blur-[140px] absolute -right-30 top-2/3" />
                </div>
              </div>

              {/* HERO */}
              <Hero 
                onExploreClick={() => {
                  setShowSeparateModulesPage(true);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }} 
                onSeeModulesClick={() => {
                  setShowSeparateModulesPage(true);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }} 
              />

              {/* SELF-DRAWING SECTION DIVIDER */}
              <div className="scroll-reveal section-divider my-2 relative z-20" />

              {/* STATS STRIP */}
              <StatsStrip />

              {/* SELF-DRAWING SECTION DIVIDER */}
              <div className="scroll-reveal section-divider my-2 relative z-20" />

              {/* FEATURE HIGHLIGHTS */}
              <FeatureHighlights fontMono="font-mono" />

              {/* SELF-DRAWING SECTION DIVIDER */}
              <div className="scroll-reveal section-divider my-2 relative z-20" />

              {/* TESTIMONIALS */}
              <Testimonials />

              {/* SELF-DRAWING SECTION DIVIDER */}
              <div className="scroll-reveal section-divider my-2 relative z-20" />

              {/* FAQ SECTION */}
              <FAQSection />

              {/* FOOTER */}
              <Footer 
                onLoginClick={() => {
                  setShowSeparateLoginPage(true);
                  setShowSeparateModulesPage(false);
                  setShowPricingPage(false);
                  setShowContactPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }} 
                onModulesClick={() => {
                  setShowSeparateModulesPage(true);
                  setShowSeparateLoginPage(false);
                  setShowPricingPage(false);
                  setShowContactPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                onRequestDemoClick={() => {
                  setShowPricingPage(true);
                  setShowContactPage(false);
                  setShowSeparateLoginPage(false);
                  setShowSeparateModulesPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                onContactClick={() => {
                  setShowContactPage(true);
                  setShowPricingPage(false);
                  setShowSeparateLoginPage(false);
                  setShowSeparateModulesPage(false);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                onNavigateSection={(sectionId) => {
                  setShowSeparateLoginPage(false);
                  setShowSeparateModulesPage(false);
                  setShowPricingPage(false);
                  setShowContactPage(false);
                  setTimeout(() => {
                    scrollToSection(sectionId);
                  }, 100);
                }}
              />
            </>
          )}
        </div>
      ) : loginRole === "superadmin" ? (
        <SuperAdminDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : loginRole === "admin" ? (
        <AdminDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : loginRole === "director" ? (
        <DirectorDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : loginRole === "faculty" ? (
        <FacultyDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : (loginRole === "staff" && loginEmail.includes("canteen")) ? (
        <CanteenStaffDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : (loginRole === "staff" && loginEmail.includes("driver")) ? (
        <BusDriverDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : (loginRole === "staff" && loginEmail.includes("warden")) ? (
        <WardenDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : (loginRole === "staff" && loginEmail.includes("librarian")) ? (
        <LibrarianDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : loginRole === "parent" ? (
        <ParentDashboard
          userEmail={loginEmail}
          theme={theme}
          setTheme={setTheme}
          onLogout={handleLogout}
        />
      ) : (
        /* REVEAL PLATFORM PANEL (CHANGE 3) */
        <div id="mainSite" className="relative min-h-screen z-10 flex flex-col">
          
          {/* TOP HEADER NAVIGATION (CHANGE 1) */}
          <nav id="navbar" className="sticky top-0 left-0 w-full z-40 bg-[#0D0020]/80 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-2 md:py-3.5 flex justify-between items-center h-14 md:h-16">
            
            <div className="flex items-center gap-3 shrink-0">
              {/* Mobile Menu Hamburger Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Toggle navigation menu"
                title="Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 text-purple-400" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Back button as clean back arrow just before IRIS logo */}
              {isLoggedIn && (loginRole === "student" ? (activeModule !== null && activeModule !== "core") : activeModule !== null) && (
                <button
                  onClick={() => setActiveModule(loginRole === "student" ? "core" : null)}
                  className="flex items-center justify-center p-1.5 -ml-1 mr-1 text-purple-400 hover:text-purple-200 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer select-none"
                  aria-label="Go Back"
                  title="Back"
                >
                  <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
                </button>
              )}

              {/* Logo details */}
              <div 
                onClick={() => {
                  setActiveModule(loginRole === "student" ? "core" : null);
                  setIsMobileMenuOpen(false);
                }} 
                className="flex items-center gap-3 cursor-pointer shrink-0"
              >
                <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
                <div>
                  <h1 className="font-display font-black text-xl italic text-white tracking-tighter leading-none">IRIS 365</h1>
                  <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#8A2BE2] block font-black leading-none mt-1">Institutional OS</span>
                </div>
              </div>
            </div>

            {/* Middle Nav Links */}
            <div className="hidden md:flex items-center gap-6 text-[10px] uppercase font-semibold font-orbitron tracking-widest">
              <button 
                onClick={() => setActiveModule(loginRole === "student" ? "core" : null)}
                className={`transition-colors hover:text-purple-400 text-xs ${(!activeModule || (loginRole === "student" && activeModule === "core")) ? "text-purple-400 font-bold border-b border-purple-500/30 pb-1" : "text-gray-400"}`}
              >
                OS Grid
              </button>
              {(loginRole === "admin" || loginRole === "director") && (
                <button 
                  onClick={() => setActiveModule("dash")}
                  className={`transition-colors hover:text-purple-400 text-xs ${activeModule === "dash" ? "text-purple-400 font-bold border-b border-purple-500/30 pb-1" : "text-gray-400"}`}
                >
                  Analytics
                </button>
              )}
              <button 
                onClick={() => setActiveModule("ai")}
                className={`transition-colors hover:text-purple-400 text-xs ${activeModule === "ai" ? "text-purple-400 font-bold border-b border-purple-500/30 pb-1" : "text-gray-400"}`}
              >
                Concierge Help
              </button>
            </div>

            {/* User Profile Info */}
            <div className="flex items-center gap-4 font-mono">
              {/* Premium Light/Dark Theme Switcher */}
              <button
                onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
                className="hidden sm:flex p-2 bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 rounded-full transition-all items-center justify-center cursor-pointer text-purple-300 hover:text-white"
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-amber-500" />
                ) : (
                  <Moon className="w-4 h-4 text-[#8A2BE2]" />
                )}
              </button>

              <div className="hidden lg:block text-right space-y-0.5">
                <span className="block text-[8px] uppercase tracking-widest text-gray-500">Authorized User ({loginRole})</span>
                <span className="block text-[10.5px] font-semibold text-gray-300">{loginEmail}</span>
              </div>
              
              {/* Mobile Notification bell */}
              <button
                onClick={() => {
                  setSuccessToast({ show: true, message: "System synchronized. 0 pending alerts." });
                  setTimeout(() => {
                    setSuccessToast(prev => ({ ...prev, show: false }));
                  }, 3000);
                }}
                className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center justify-center cursor-pointer relative"
                aria-label="View notifications"
                title="Notifications"
              >
                <Bell className="w-5 h-5 text-purple-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#8A2BE2] rounded-full animate-pulse" />
              </button>
            </div>
          </nav>

          {/* MAIN CONTAINER PLATFORM WITH RESPONSIVE LEFT SIDEBAR */}
          <div className="flex-1 flex flex-col md:flex-row relative z-20 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/5">
            
            {/* MOBILE DRAWER/SIDEBAR OVERLAY */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <div key="mobile-drawer-backdrop" className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md md:hidden flex" onClick={() => setIsMobileMenuOpen(false)}>
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 220 }}
                    className="w-4/5 max-w-xs h-full bg-[#0A0518] border-r border-white/10 p-6 flex flex-col gap-5 overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header of mobile drawer */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/5">
                      <div className="flex items-center gap-2.5">
                        <IrisLogo className="w-6 h-6 shrink-0" theme={theme} />
                        <div>
                          <span className="font-display font-black text-xs italic text-white tracking-widest block">IRIS SECTORS</span>
                          <span className="text-[7px] font-mono uppercase tracking-[0.15em] text-[#8A2BE2] block leading-none mt-0.5">Unified System</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white cursor-pointer"
                        title="Close Menu"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Active count indicator */}
                    <div className="px-3 py-1.5 rounded-lg bg-purple-950/20 border border-[#8A2BE2]/10 flex justify-between items-center text-[9px] font-mono text-purple-300">
                      <span>LOADED NODE MATRIX</span>
                      <span>{allowedModules.length} SEGMENTS</span>
                    </div>

                    {/* Module buttons inside mobile drawer */}
                    <div className="flex flex-col gap-2.5 mt-2">
                      {allowedModules.map((mod) => {
                        const IconComp = mod.icon;
                        const isActive = activeModule === mod.id;

                        return (
                          <button
                            key={mod.id}
                            onClick={() => {
                              setActiveModule(mod.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 text-left select-none outline-none cursor-pointer border ${
                              isActive
                                ? "bg-purple-950/45 border-purple-500/50 text-purple-200 shadow-[0_4px_22px_rgba(138,43,226,0.22)]"
                                : "border-white/5 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10"
                            }`}
                          >
                            <div className={`p-2 rounded-lg ${isActive ? "bg-purple-500/15 text-purple-400" : "bg-black/20 text-gray-400"}`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-bold text-xs text-white truncate">{mod.title.replace("IRIS ", "").replace("Iris ", "")}</span>
                              <span className="text-[9px] uppercase tracking-wider text-gray-400 font-light font-mono leading-none mt-1 truncate">{mod.label || "Module"}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* SYSTEM SETTINGS FOR MOBILE */}
                    <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                      <button
                        onClick={() => {
                          setActiveModule("settings");
                          setSettingsSubPage("menu");
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-left select-none outline-none cursor-pointer border border-white/5 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10"
                      >
                        <div className="p-2 rounded-lg bg-black/20 text-gray-400">
                          <Settings className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-xs text-white truncate">System Settings</span>
                          <span className="text-[9px] uppercase tracking-wider text-gray-400 font-light font-mono leading-none mt-1 truncate">Interface & Security</span>
                        </div>
                      </button>
                    </div>

                    {/* Logged-in credentials in mobile drawer */}
                    <div className="mt-auto pt-4 border-t border-white/5 text-[9px] font-mono text-gray-500 space-y-1">
                      <div className="flex justify-between">
                        <span>ACCESS LEVEL:</span>
                        <span className="text-purple-300 uppercase">{loginRole}</span>
                      </div>
                      <div className="truncate">
                        <span>NODE WORKSPACE:</span> <span className="text-gray-300">{loginEmail}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* SIDEBAR ON THE LEFT SIDE */}
            {!activeModule && (
              <aside className="hidden md:flex md:w-80 shrink-0 bg-[#0A0518]/90 backdrop-blur-md p-6 flex flex-col gap-5 overflow-y-auto max-h-[300px] md:max-h-none border-b md:border-b-0 border-white/10 md:sticky md:top-[73px] md:h-[calc(100vh-73px)] animate-in slide-in-from-left duration-300">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-purple-400">IRIS Sectors</span>
                  <span className="text-[8px] font-mono px-2 py-0.5 rounded bg-purple-950/40 text-purple-300 border border-[#8A2BE2]/20">{allowedModules.length} Active</span>
                </div>
                <div className="flex flex-col gap-2">
                  {allowedModules.map((mod) => {
                    const IconComp = mod.icon;
                    const isActive = activeModule === mod.id;
                    
                    return (
                      <button
                        key={mod.id}
                        onClick={() => setActiveModule(mod.id)}
                        className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-300 text-left select-none outline-none cursor-pointer w-full group border ${
                          isActive
                            ? "bg-purple-950/35 border-purple-500/40 text-purple-200 shadow-[0_4px_22px_rgba(138,43,226,0.18)]"
                            : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <div className={`p-2 rounded-lg transition-transform duration-300 group-hover:scale-110 shrink-0 ${isActive ? "bg-purple-500/10 text-purple-400" : "bg-white/5 text-gray-500 group-hover:text-purple-400"}`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-semibold text-xs text-white group-hover:text-purple-300 transition-colors truncate">{mod.title.replace("IRIS ", "").replace("Iris ", "")}</span>
                          <span className="text-[9px] uppercase tracking-wider text-gray-500 group-hover:text-gray-400 font-light font-mono leading-none mt-1 truncate">{mod.label || "Module"}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* SYSTEM SETTINGS FOR DESKTOP */}
                <div className="mt-auto pt-4 border-t border-white/10 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setActiveModule("settings");
                      setSettingsSubPage("menu");
                    }}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-300 text-left select-none outline-none cursor-pointer w-full group border ${
                      activeModule === "settings"
                        ? "bg-purple-950/35 border-purple-500/40 text-purple-200 shadow-[0_4px_22px_rgba(138,43,226,0.18)]"
                        : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div className={`p-2 rounded-lg transition-transform duration-300 group-hover:scale-110 shrink-0 ${activeModule === "settings" ? "bg-purple-500/10 text-purple-400" : "bg-white/5 text-gray-500 group-hover:text-purple-400"}`}>
                      <Settings className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-xs text-white group-hover:text-purple-300 transition-colors truncate">System Settings</span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 group-hover:text-gray-400 font-light font-mono leading-none mt-1 truncate">Interface & Security</span>
                    </div>
                  </button>
                </div>
              </aside>
            )}

            {/* MAIN CONTAINER CONTENT VIEWPORT */}
            <main className="flex-1 w-full max-w-none px-0 md:px-10 pt-4 pb-24 md:py-10 overflow-y-auto overflow-x-hidden">
              <AnimatePresence mode="wait">
                {activeModule ? (
                  /* ACTIVE SUB-MODULE VIEWPORT PORTAL */
                  <motion.div
                    key="sub-module-portal"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ willChange: "transform, opacity" }}
                    className="space-y-6 relative z-20 px-4 md:px-0"
                  >
                    {/* Back Link and Modular Switcher */}
                    {activeModule === "core" && (
                      <div className="w-full pb-6 select-none">
                        <h2 className="text-[10px] font-mono tracking-[0.2em] text-purple-400/80 uppercase mb-3">Campus Sub-Sectors</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 w-full">
                          {[
                            { id: "fity", label: "FitZone", icon: Dumbbell, color: "#EF4444" },
                            { id: "events", label: "Events", icon: Ticket, color: "#FF8C00" },
                            { id: "hostel", label: "Hostel", icon: Home, color: "#33BEFF" },
                            { id: "library", label: "Library Plus", icon: BookOpen, color: "#10B981" },
                            { id: "transport", label: "Transport", icon: Truck, color: "#3B82F6" },
                            { id: "gate", label: "Gate Control", icon: ShieldCheck, color: "#059669" },
                            { id: "canteen", label: "Canteen Hub", icon: Coffee, color: "#FBBF24" }
                          ].map((mod) => {
                            const IconComp = mod.icon;
                            return (
                              <button
                                key={mod.id}
                                onClick={() => setActiveModule(mod.id)}
                                className={`group relative flex flex-col items-center gap-2 px-3 py-4 rounded-xl transition-all duration-300 cursor-pointer shadow-lg text-center justify-center min-h-[96px] w-full ${
                                  theme === "light"
                                    ? "bg-gradient-to-b from-purple-100/70 to-purple-50/40 border border-purple-200/80 hover:border-purple-400 hover:shadow-purple-200/50 text-slate-800 hover:text-slate-900"
                                    : "bg-gradient-to-b from-[#18112d]/80 to-[#0d071c]/40 border border-white/10 hover:border-purple-500/50 hover:bg-purple-950/20 text-gray-300 hover:text-white hover:shadow-purple-500/10"
                                }`}
                                aria-label={mod.label}
                              >
                                <div 
                                  className={`p-2.5 rounded-xl transition-all duration-300 flex items-center justify-center shrink-0 ${
                                    theme === "light"
                                      ? "bg-[#E9E1FF] group-hover:bg-[#DED2FF]"
                                      : "bg-white/[0.03] group-hover:bg-purple-500/10"
                                  }`}
                                >
                                  <IconComp className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" style={{ color: mod.color }} />
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="font-orbitron text-[11px] font-bold uppercase tracking-wider truncate">
                                    {mod.label}
                                  </span>
                                  <span className={`text-[9px] font-mono transition-colors ${
                                    theme === "light"
                                      ? "text-purple-600/70 group-hover:text-purple-700"
                                      : "text-purple-400/60 group-hover:text-purple-400"
                                  }`}>
                                    Launch Sector
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Container Board of the module */}
                    <div className="p-4 md:p-8 bg-black/60 border-x-0 md:border border-y md:border-white/10 rounded-none md:rounded-lg shadow-none md:shadow-2xl relative -mx-4 md:-mx-0">
                      {/* Decorative background border glow highlight mapped dynamically */}
                      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500/30 to-transparent pointer-events-none"></div>
                      
                      {/* Render the selected active module component cleanly passing parent synchronization states */}
                      {activeModule === "core" && (
                        <CampusCore
                          students={students}
                          onAddStudent={addStudent}
                          classes={classes}
                          theme={theme}
                          onToggleTheme={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
                          onLogout={handleLogout}
                        />
                      )}
                      {activeModule === "canteen" && (
                        <Canteen
                          menuItems={menuItems}
                          walletBalance={walletBalance}
                          onUpdateWallet={setWalletBalance}
                          orders={canteenOrders}
                          onAddOrder={addCanteenOrder}
                          onUpdateMenu={setMenuItems}
                          userRole={loginRole}
                          userEmail={loginEmail}
                          theme={theme}
                        />
                      )}
                      {activeModule === "fity" && (
                        <FitZone
                          sessions={gymSessions}
                          bookings={gymBookings}
                          onAddBooking={addGymBooking}
                          onRemoveBooking={removeGymBooking}
                          onUpdateSessions={updateGymSessions}
                        />
                      )}
                      {activeModule === "events" && (
                        <Events
                          events={campusEvents}
                          userEmail={loginEmail}
                          onUpdateEventCount={updateEventCount}
                        />
                      )}
                      {activeModule === "hostel" && (
                        <Hostel
                          rooms={hostelRooms}
                          maintenanceRequests={maintenanceRequests}
                          onAddRequest={addMaintenanceRequest}
                          onResolveRequest={resolveMaintenanceRequest}
                          theme={theme}
                        />
                      )}
                      {activeModule === "library" && (
                        <Library
                          books={libraryBooks}
                          borrows={libraryBorrows}
                          onBorrowBook={addLibraryBorrow}
                          onReturnBook={returnLibraryBook}
                          onUpdateBooks={updateLibraryBooks}
                          walletBalance={walletBalance}
                          onUpdateWallet={setWalletBalance}
                          theme={theme}
                        />
                      )}
                      {activeModule === "transport" && (
                        <Transport
                          routes={transportRoutes}
                          theme={theme}
                        />
                      )}
                      {activeModule === "gate" && (
                        <Gate />
                      )}
                      {activeModule === "dash" && (loginRole === "director" || loginRole === "admin") && (
                        <DirectorDashboard
                          userEmail={loginEmail}
                          theme={theme}
                          setTheme={setTheme}
                          onLogout={handleLogout}
                        />
                      )}
                      {activeModule === "dash" && loginRole !== "director" && loginRole !== "admin" && (
                        <div className="p-8 text-center bg-red-950/20 border border-red-500/30 rounded-lg">
                          <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
                          <h3 className="font-orbitron font-black text-xl text-red-400">ACCESS DENIED</h3>
                          <p className="text-gray-400 text-sm mt-3 max-w-md mx-auto">
                            This terminal node is locked under Institutional Protocol level 4. Student or Faculty access credentials are not recognized by this intelligence matrix.
                          </p>
                        </div>
                      )}
                      {activeModule === "ai" && (
                        <AIChatbot
                          userRole={loginRole}
                          userEmail={loginEmail}
                        />
                      )}

                      {activeModule === "maintenance" && (
                        <CollegeMaintenance
                          complaints={collegeComplaints}
                          onAddComplaint={addCollegeComplaint}
                          onUpvoteComplaint={upvoteCollegeComplaint}
                          onAddFeedback={addCollegeComplaintFeedback}
                          onDeleteComplaint={deleteCollegeComplaint}
                          userEmail={loginEmail}
                          userRole={loginRole}
                          theme={theme}
                        />
                      )}
                      
                      {activeModule === "settings" && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                          {settingsSubPage === "menu" ? (
                            <div className="space-y-6">
                              <div>
                                <h3 className="text-xl font-orbitron font-black uppercase text-white tracking-wider">SYSTEM SETTINGS</h3>
                                <p className="text-gray-400 text-xs mt-1 font-mono">
                                  Manage your visual ecosystem preferences and secure authentication tokens.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 gap-4 max-w-xl">
                                {/* Theme Option */}
                                <div className="p-5 bg-white/5 border border-white/10 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-purple-400">
                                      {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                                      <span className="font-bold text-sm tracking-wider font-orbitron text-white">VISUAL INTERFACE</span>
                                    </div>
                                    <p className="text-[10.5px] text-gray-400 leading-relaxed max-w-sm">
                                      Toggle the visual ecosystem theme. Currently set to <span className="text-purple-300 font-mono uppercase text-[10px]">{theme} mode</span>.
                                    </p>
                                  </div>
                                  <div className="flex gap-2 shrink-0">
                                    <button
                                      onClick={() => setTheme("dark")}
                                      className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold tracking-wider font-mono border transition-all cursor-pointer ${
                                        theme === "dark"
                                          ? "bg-purple-950/45 border-purple-500/50 text-purple-200"
                                          : "border-white/5 text-gray-400 hover:bg-white/5"
                                      }`}
                                    >
                                      <Moon className="w-3.5 h-3.5" />
                                      DARK
                                    </button>
                                    <button
                                      onClick={() => setTheme("light")}
                                      className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold tracking-wider font-mono border transition-all cursor-pointer ${
                                        theme === "light"
                                          ? "bg-purple-900/10 border-purple-500/30 text-purple-200"
                                          : "border-white/5 text-gray-400 hover:bg-white/5"
                                      }`}
                                    >
                                      <Sun className="w-3.5 h-3.5" />
                                      LIGHT
                                    </button>
                                  </div>
                                </div>

                                {/* Password Option */}
                                <div className="p-5 bg-white/5 border border-white/10 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-purple-400">
                                      <Lock className="w-4 h-4" />
                                      <span className="font-bold text-sm tracking-wider font-orbitron text-white">CHANGE SECURITY PASSWORD</span>
                                    </div>
                                    <p className="text-[10.5px] text-gray-400 leading-relaxed max-w-sm">
                                      Update your institutional console password. Your current password is required for verification.
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setSettingsSubPage("password");
                                      setOldPasswordInput("");
                                      setNewPasswordInput("");
                                      setConfirmPasswordInput("");
                                      setPasswordChangeError("");
                                      setPasswordChangeSuccess("");
                                    }}
                                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold tracking-wider font-mono transition-all cursor-pointer self-start md:self-auto shrink-0"
                                  >
                                    UPDATE PASSWORD
                                  </button>
                                </div>

                                {/* Logout Option */}
                                <div className="p-5 bg-red-950/10 border border-red-500/10 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-red-400">
                                      <LogOut className="w-4 h-4" />
                                      <span className="font-bold text-sm tracking-wider font-orbitron text-white">TERMINATE CONSOLE</span>
                                    </div>
                                    <p className="text-[10.5px] text-gray-400 leading-relaxed max-w-sm">
                                      Safely disconnect current session registries and release system credentials.
                                    </p>
                                  </div>
                                  <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 bg-red-950/30 border border-red-500/35 hover:bg-red-950/50 hover:border-red-500/60 text-red-400 hover:text-white rounded-lg text-xs font-bold tracking-wider font-mono transition-all cursor-pointer shrink-0"
                                  >
                                    DISCONNECT
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            /* Subpage: CHANGE PASSWORD */
                            <div className="space-y-6 max-w-lg">
                              <div>
                                <button
                                  onClick={() => setSettingsSubPage("menu")}
                                  className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-purple-300 font-mono transition-colors cursor-pointer mb-3 animate-pulse"
                                >
                                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Settings Menu
                                </button>
                                <h3 className="text-lg font-orbitron font-black uppercase text-white tracking-wider flex items-center gap-2">
                                  <Lock className="w-5 h-5 text-purple-400" /> CHANGE ENCRYPTION PASSWORD
                                </h3>
                                <p className="text-gray-400 text-xs mt-1 font-mono">
                                  You must supply your existing password credential so we can authorize the update transaction.
                                </p>
                              </div>

                              <div className="p-6 bg-black/40 border border-white/5 rounded-xl space-y-4 font-mono">
                                {/* Error and success messages */}
                                {passwordChangeError && (
                                  <div className="p-3 bg-red-950/30 border border-red-500/30 rounded-lg text-red-300 text-xs text-center font-mono">
                                    {passwordChangeError}
                                  </div>
                                )}
                                {passwordChangeSuccess && (
                                  <div className="p-3 bg-green-950/30 border border-green-500/30 rounded-lg text-green-300 text-xs text-center font-mono animate-pulse">
                                    {passwordChangeSuccess}
                                  </div>
                                )}

                                <div className="space-y-1.5">
                                  <label className="text-[10px] uppercase font-bold tracking-wider text-purple-300">OLD PASSWORD *</label>
                                  <input
                                    type="password"
                                    required
                                    placeholder="Enter current password"
                                    value={oldPasswordInput}
                                    onChange={(e) => setOldPasswordInput(e.target.value)}
                                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                                  />
                                </div>

                                <div className="space-y-1.5">
                                  <label className="text-[10px] uppercase font-bold tracking-wider text-purple-300">NEW PASSWORD *</label>
                                  <input
                                    type="password"
                                    required
                                    placeholder="Minimum 4 characters"
                                    value={newPasswordInput}
                                    onChange={(e) => setNewPasswordInput(e.target.value)}
                                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                                  />
                                </div>

                                <div className="space-y-1.5">
                                  <label className="text-[10px] uppercase font-bold tracking-wider text-purple-300">CONFIRM NEW PASSWORD *</label>
                                  <input
                                    type="password"
                                    required
                                    placeholder="Re-enter your new password"
                                    value={confirmPasswordInput}
                                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                                  />
                                </div>

                                <div className="pt-2 flex gap-3">
                                  <button
                                    onClick={() => setSettingsSubPage("menu")}
                                    className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 rounded-lg text-xs font-bold text-gray-300 transition-all cursor-pointer text-center"
                                  >
                                    CANCEL
                                  </button>
                                  <button
                                    onClick={() => {
                                      setPasswordChangeError("");
                                      setPasswordChangeSuccess("");

                                      if (!oldPasswordInput || !newPasswordInput || !confirmPasswordInput) {
                                        setPasswordChangeError("All credential matrix inputs are required.");
                                        return;
                                      }

                                      if (oldPasswordInput !== loginPassword) {
                                        setPasswordChangeError("Security mismatch: Existing Password is not authentic.");
                                        return;
                                      }

                                      if (newPasswordInput.length < 4) {
                                        setPasswordChangeError("Vulnerability threat: Password must be at least 4 characters.");
                                        return;
                                      }

                                      if (newPasswordInput !== confirmPasswordInput) {
                                        setPasswordChangeError("Input mismatch: Confirmed password does not match.");
                                        return;
                                      }

                                      // Success updating
                                      setLoginPassword(newPasswordInput);
                                      setPasswordChangeSuccess("CREDENTIALS SUCCESSFULLY UPDATED.");
                                      setOldPasswordInput("");
                                      setNewPasswordInput("");
                                      setConfirmPasswordInput("");
                                      
                                      setTimeout(() => {
                                        setSettingsSubPage("menu");
                                        setPasswordChangeSuccess("");
                                      }, 1500);
                                    }}
                                    className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer text-center"
                                  >
                                    UPDATE CREDENTIALS
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  /* ECOSYSTEM HOME CONSOLE OVERVIEW (REMOVED MODULES GRID FROM MAIN SCREEN) */
                  <motion.div
                    key="os-hub-overview"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-8 z-20 relative text-left px-4 md:px-0"
                  >
                    
                    {/* Hero Platform intro details - Bold Typography Design Theme */}
                    <header className="text-left w-full max-w-none select-none">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[8.5px] uppercase tracking-[0.2em] bg-purple-950/40 text-purple-300 border border-[#8A2BE2]/25 rounded-sm mb-6">
                        <Wifi className="w-3 h-3 text-purple-400 animate-pulse" />
                        Network Status: Active • Node: IR-401
                      </div>
                      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-none uppercase tracking-tighter mb-4 font-display">
                        Ecosystem <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A2BE2] to-[#FF4E00]">Console</span>
                      </h1>
                      <p className="text-white/40 max-w-2xl text-xs font-medium leading-relaxed font-sans mt-2">
                        Welcome to your unified administration workspace. The grid is now consolidated into the sidebar. Please select an operational module to start managing academics, cafés, real-time bus telemetry, library checkouts, and system statistics.
                      </p>
                    </header>

                    {/* Administrative Updates & Reminders Board - Clean Grid & List Design */}
                    <div className="space-y-6 pt-2">
                      <div className="p-4 md:p-6 bg-black/50 border-x-0 md:border border-y md:border-white/10 rounded-none md:rounded-2xl shadow-none md:shadow-xl relative overflow-hidden -mx-4 md:-mx-0">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-amber-500"></div>
                        
                        {/* Title bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-purple-400 font-bold flex items-center gap-1.5">
                              <Megaphone className="w-3.5 h-3.5" /> Institutional Broadcast Server
                            </span>
                            <h3 className="font-orbitron font-extrabold text-lg text-white uppercase tracking-wider">Updates & Reminders Board</h3>
                            <p className="text-white/45 text-[11px] font-sans">
                              Active administrative notices dispatched from the Director, Registrar, and Facilities management groups.
                            </p>
                          </div>

                          {/* Show Post form button if Administrator/Faculty/Director */}
                          {(loginRole === "admin" || loginRole === "director" || loginRole === "faculty") && (
                            <button
                              id="toggle-ann-form-btn"
                              onClick={() => setShowAnnForm(!showAnnForm)}
                              className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-550 text-white font-bold text-xs tracking-wider font-mono rounded-lg transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
                            >
                              <Plus className="w-4 h-4" />
                              {showAnnForm ? "CANCEL POST" : "DISPATCH BROADCAST"}
                            </button>
                          )}
                        </div>

                        {/* Broadcast Creator Form - Admin Side Only */}
                        {showAnnForm && (loginRole === "admin" || loginRole === "director" || loginRole === "faculty") && (
                          <div className="mt-4 p-5 bg-purple-950/20 border border-purple-500/20 rounded-xl space-y-4 font-mono animate-in slide-in-from-top duration-300">
                            <div className="text-xs uppercase font-bold text-purple-300 flex items-center gap-1.5">
                              <Volume2 className="w-4 h-4 animate-bounce" /> BROADCAST NEW SYSTEM MEMO
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="space-y-1">
                                <label className="text-[9.5px] uppercase font-bold text-gray-400">DISPATCH CATEGORY</label>
                                <select
                                  value={newAnnCategory}
                                  onChange={(e) => setNewAnnCategory(e.target.value as any)}
                                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                                >
                                  <option value="General">📰 General Info</option>
                                  <option value="Academic">📚 Academic Affairs</option>
                                  <option value="Hostel">🏠 Hostel Matters</option>
                                  <option value="Canteen">☕ Canteen Operations</option>
                                  <option value="Maintenance">🔧 Facilities/Estates</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[9.5px] uppercase font-bold text-gray-400">SEVERITY INDEX</label>
                                <select
                                  value={newAnnUrgency}
                                  onChange={(e) => setNewAnnUrgency(e.target.value as any)}
                                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                                >
                                  <option value="low">🟡 Low / Notice</option>
                                  <option value="medium">🟠 Medium / Warning</option>
                                  <option value="high">🔴 High / Urgent</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[9.5px] uppercase font-bold text-gray-400">MEMO TITLE *</label>
                                <input
                                  type="text"
                                  required
                                  placeholder="E.g., Library Timetable Correction"
                                  value={newAnnTitle}
                                  onChange={(e) => setNewAnnTitle(e.target.value)}
                                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-purple-500"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[9.5px] uppercase font-bold text-gray-400">BROADCAST BODY CONTENT *</label>
                              <textarea
                                required
                                rows={2.5}
                                placeholder="Describe details of the update. Will immediately distribute to student directories..."
                                value={newAnnContent}
                                onChange={(e) => setNewAnnContent(e.target.value)}
                                className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono leading-normal"
                              />
                            </div>

                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setShowAnnForm(false)}
                                className="px-3 py-1.5 border border-white/10 hover:bg-white/5 rounded text-xs select-none cursor-pointer"
                              >
                                DISCARD
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!newAnnTitle.trim() || !newAnnContent.trim()) return;
                                  const senderLabel = loginRole === "admin" 
                                    ? "Registrar & Core Administration" 
                                    : loginRole === "director" 
                                      ? "Office of the Director" 
                                      : "Faculty Dean Secretariat";
                                  const newObj: AdminAnnouncement = {
                                    id: `ANN-${Math.floor(100 + Math.random() * 900)}`,
                                    title: newAnnTitle.trim(),
                                    content: newAnnContent.trim(),
                                    category: newAnnCategory,
                                    urgency: newAnnUrgency,
                                    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", 2026",
                                    senderName: senderLabel
                                  };
                                  setAdminAnnouncements(prev => [newObj, ...prev]);
                                  setNewAnnTitle("");
                                  setNewAnnContent("");
                                  setShowAnnForm(false);
                                }}
                                className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded text-xs select-none cursor-pointer"
                              >
                                BROADCAST MEMO
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Announcements List Container */}
                        <div className="mt-4 space-y-4 max-h-[30rem] overflow-y-auto pr-1">
                          {adminAnnouncements.length === 0 ? (
                            <div className="py-10 text-center font-mono text-gray-500 text-xs text-semibold">
                              [ NO ACTIVE SYSTEM MEMOS DETECTED ]
                            </div>
                          ) : (
                            adminAnnouncements.map((ann) => {
                              const borderStyles = {
                                high: "border-red-500/25 bg-red-950/10 hover:border-red-500/35",
                                medium: "border-amber-500/20 bg-amber-950/5 hover:border-amber-500/30",
                                low: "border-white/5 bg-white/2 hover:border-white/10"
                              };
                              const badgeStyles = {
                                high: "bg-red-950/40 border-red-500/30 text-red-400",
                                medium: "bg-amber-950/40 border-amber-500/30 text-amber-400",
                                low: "bg-blue-950/30 border-blue-500/30 text-blue-400"
                              };
                              return (
                                <div
                                  key={ann.id}
                                  className={`p-4 border rounded-xl flex flex-col justify-between transition-all duration-300 relative ${borderStyles[ann.urgency]}`}
                                >
                                  <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-2.5">
                                      <div className="flex items-center gap-2">
                                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-black/40 px-1.5 py-0.5 rounded border border-white/10 text-gray-400">
                                          {ann.id}
                                        </span>
                                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-300 bg-purple-950/30 px-2 py-0.5 rounded border border-purple-500/20">
                                          {ann.category}
                                        </span>
                                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider font-mono ${badgeStyles[ann.urgency]}`}>
                                          {ann.urgency} priority
                                        </span>
                                      </div>
                                      
                                      <div className="flex items-center gap-3">
                                        <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                                          <Clock className="w-3 h-3 text-purple-400" /> {ann.date}
                                        </span>
                                        {/* Remove Button for Admins */}
                                        {(loginRole === "admin" || loginRole === "director") && (
                                          <button
                                            id={`remove-ann-${ann.id}-btn`}
                                            onClick={() => {
                                              setAdminAnnouncements(prev => prev.filter(x => x.id !== ann.id));
                                            }}
                                            className="text-[9px] font-mono font-bold text-red-400 hover:text-red-300 border border-red-500/10 hover:border-red-500/30 px-1.5 py-0.5 rounded transition-all cursor-pointer"
                                            title="Remove announcement permanently"
                                          >
                                            DELETE
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                    
                                    <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase font-orbitron">
                                      {ann.title}
                                    </h4>
                                    
                                    <p className="mt-2 text-xs text-gray-300 font-sans leading-relaxed">
                                      {ann.content}
                                    </p>
                                  </div>

                                  <div className="mt-3.5 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                                    <span>SENDER DISPATCHAUTHORIZER:</span>
                                    <span className="text-purple-300 font-bold uppercase tracking-wider">{ann.senderName}</span>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Interactive Assist prompt bar */}
                    <div className="p-5 border border-purple-500/20 bg-purple-950/10 rounded-xl flex items-center gap-4">
                      <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-300 shrink-0">
                        <Bot className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="text-left min-w-0">
                        <span className="block font-semibold text-xs text-white">Ecosystem Navigation Guide</span>
                        <span className="block text-white/50 text-[11px] mt-0.5 truncate">Click any sector module on the left side menu to load the real-time operational interface and charts.</span>
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </div>

          {/* REAL PORTAL FOOTER - Mono Status Metrics from Design Theme */}
          <footer className="w-full bg-[#04010A] border-t border-white/5 py-4 px-8 flex flex-col md:flex-row items-center justify-between text-[9px] font-mono tracking-[0.2em] text-white/30 relative z-20">
            <div className="flex items-center space-x-6 md:space-x-10 mb-4 md:mb-0">
              <span>MEM: 14.8GB / 32GB</span>
              <span>UPTIME: 1,440:02:11</span>
              <span>USER_ID: {loginEmail ? `0x${Math.abs(loginEmail.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)).toString(16).slice(0,6).toUpperCase()}` : "0x88F231"}</span>
            </div>
            <div className="flex items-center gap-2 select-none mb-4 md:mb-0">
              <span className="mr-2">ENCRYPTED SESSION ACTIVE</span>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>
            <p className="text-right text-white/20 hover:text-white/40 transition-colors uppercase select-none">
              © 2026 IRIS 365 | SECURE CODES_
            </p>
          </footer>

          {/* MOBILE BOTTOM NAVIGATION BAR */}
          <div className="fixed bottom-0 left-0 right-0 h-[68px] bg-[#0A0218]/95 backdrop-blur-xl border-t border-white/10 z-[49] md:hidden flex justify-around items-center px-2 pb-[env(safe-area-inset-bottom)] select-none">
            <button
              onClick={() => {
                setActiveModule(loginRole === "student" ? "core" : null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-center cursor-pointer ${
                (!activeModule || (loginRole === "student" && activeModule === "core")) 
                  ? "text-purple-400 font-bold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Home className="w-5 h-5 mb-1" />
              <span className="text-[9px] font-mono tracking-wider">Home</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(true);
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-center cursor-pointer ${
                isMobileMenuOpen 
                  ? "text-purple-400 font-bold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Compass className="w-5 h-5 mb-1" />
              <span className="text-[9px] font-mono tracking-wider">Campus</span>
            </button>

            <button
              onClick={() => {
                setSuccessToast({ show: true, message: "System synchronized. 0 pending alerts." });
                setTimeout(() => {
                  setSuccessToast(prev => ({ ...prev, show: false }));
                }, 3000);
              }}
              className="flex flex-col items-center justify-center flex-1 py-1 text-[#E0E0E0] hover:text-white text-center cursor-pointer"
            >
              <div className="relative">
                <Bell className="w-5 h-5 mb-1 text-purple-300" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-[#8A2BE2] rounded-full animate-pulse" />
              </div>
              <span className="text-[9px] font-mono tracking-wider">Notify</span>
            </button>

            <button
              onClick={() => {
                setActiveModule("settings");
                setSettingsSubPage("menu");
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-center cursor-pointer ${
                activeModule === "settings" 
                  ? "text-purple-400 font-bold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <User className="w-5 h-5 mb-1" />
              <span className="text-[9px] font-mono tracking-wider">Profile</span>
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(true);
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-center cursor-pointer ${
                isMobileMenuOpen 
                  ? "text-purple-400 font-bold" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Menu className="w-5 h-5 mb-1" />
              <span className="text-[9px] font-mono tracking-wider">Menu</span>
            </button>
          </div>

          {/* FLOATING ACTION PLUS BUTTON FOR CAMPUS MAINTENANCE (STUDENTS ONLY) */}
          {loginRole === "student" && (
            <div className="fixed bottom-[84px] md:bottom-6 right-6 z-50 flex items-center gap-2 group">
              {/* Tooltip */}
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/90 border border-[#8A2BE2]/40 text-purple-200 text-[10px] tracking-wider font-mono px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
                REPORT CLEANLINESS / MAINTENANCE COMPLAINT
              </span>
              <button
                id="floating-maintenance-fab"
                onClick={() => setActiveModule("maintenance")}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-[#8A2BE2] to-[#FF4E00] hover:from-[#9D4EDD] hover:to-[#FF6B00] text-white flex items-center justify-center shadow-[0_4px_24px_rgba(138,43,226,0.4)] hover:shadow-[0_4px_30px_rgba(255,78,0,0.5)] transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer"
              >
                <Plus className="w-7 h-7 text-white" />
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
