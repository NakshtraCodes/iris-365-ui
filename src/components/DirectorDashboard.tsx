import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  TrendingUp, DollarSign, BookOpen, Users, Clock, ShieldCheck, Home, 
  ChevronRight, AlertTriangle, CheckCircle, Calendar, ChevronDown, 
  ChevronUp, Download, Search, FileText, RefreshCw, Bell, LogOut, 
  Activity, Sparkles, AlertCircle, Filter, Check, Star, ShieldAlert, Sun, Moon, Settings
} from "lucide-react";
import { 
  aiInsights, strategicReports, auditLogs, complianceIssues, 
  AIInsight, StrategicReport, AuditLog, ComplianceIssue 
} from "./DirectorData";

interface DirectorDashboardProps {
  userEmail: string;
  theme: string;
  setTheme: (t: string) => void;
  onLogout: () => void;
}

// ----------------------------------------------------
// DYNAMIC COUNT UP COMPONENT
// ----------------------------------------------------
const CountUp: React.FC<{ to: number; decimals?: number; prefix?: string; suffix?: string }> = ({ 
  to, decimals = 0, prefix = "", suffix = "" 
}) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const startTime = performance.now();
    let animId: number;

    const run = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // cubic ease-out
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(ease * to);
      if (progress < 1) {
        animId = requestAnimationFrame(run);
      } else {
        setVal(to);
      }
    };
    animId = requestAnimationFrame(run);
    return () => cancelAnimationFrame(animId);
  }, [to]);

  return <span>{prefix}{val.toFixed(decimals)}{suffix}</span>;
};

export default function DirectorDashboard({ userEmail, theme, setTheme, onLogout }: DirectorDashboardProps) {
  const [activeSection, setActiveSection] = useState<number>(1);
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [flaggedActions, setFlaggedActions] = useState<Record<string, boolean>>({});
  const [activeReportPreview, setActiveReportPreview] = useState<string | null>(null);
  const [expandedInsights, setExpandedInsights] = useState<Record<string, boolean>>({
    "insight-1": true, // First one open by default
  });
  
  // Chart animation trigger
  const [animateCharts, setAnimateCharts] = useState(false);

  // Audit Logs filters
  const [auditModuleFilter, setAuditModuleFilter] = useState("All");
  const [auditTypeFilter, setAuditTypeFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Academic top/bottom tab state
  const [academicTab, setAcademicTab] = useState<"top" | "bottom">("top");

  // Success notifications toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Set off chart animations when views switch
  useEffect(() => {
    setAnimateCharts(false);
    const t = setTimeout(() => setAnimateCharts(true), 120);
    return () => clearTimeout(t);
  }, [activeSection]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFlagAction = (id: string, description: string) => {
    setFlaggedActions(prev => ({ ...prev, [id]: true }));
    showToast(`Issue flagged to Admin for action: ${description.slice(0, 32)}... ✓`);
  };

  const handleExportPDF = (id: string, name: string) => {
    showToast(`Preparing PDF of '${name}' — will download shortly ✓`);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
  };

  // Nav Items Definitions
  const navItems = [
    { id: 1, label: "Executive Summary", icon: LayoutSummaryIcon },
    { id: 2, label: "Academic Analytics", icon: Users },
    { id: 3, label: "Attendance Intelligence", icon: Clock },
    { id: 4, label: "Financial Overview", icon: DollarSign },
    { id: 5, label: "Faculty Analytics", icon: BookOpen },
    { id: 6, label: "Infrastructure Analytics", icon: Home },
    { id: 7, label: "Student Wellbeing", icon: Activity },
    { id: 8, label: "AI Insights", icon: Sparkles },
    { id: 9, label: "Strategic Reports", icon: FileText },
    { id: 10, label: "Audit & Compliance", icon: ShieldCheck },
    { id: 11, label: "System Settings", icon: Settings },
  ];

  // Helper custom icon for summary layout since Lucide hasn't standard layoutsummary
  function LayoutSummaryIcon({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    );
  }

  return (
    <div id="director-outer-container" className="min-h-screen bg-[#070212] text-gray-100 font-sans selection:bg-[#F59E0B] selection:text-black flex flex-col antialiased">
      <style>{`
        /* Dynamic Light/Dark overrides for Director Dashboard */
        ${theme === "light" ? `
          #director-outer-container {
            background-color: #f8fafc !important;
            color: #0f172a !important;
          }
          #director-outer-container header {
            background-color: #ffffff !important;
            border-bottom-color: #cbd5e1 !important;
          }
          #director-outer-container header h1, #director-outer-container header span {
            color: #1e293b !important;
          }
          #director-outer-container aside {
            background-color: #f1f5f9 !important;
            border-right-color: #cbd5e1 !important;
          }
          #director-outer-container aside button {
            color: #475569 !important;
          }
          #director-outer-container aside button:hover {
            background-color: #cbd5e1 !important;
            color: #0f172a !important;
          }
          #director-outer-container aside button[class*="bg-"] {
            background-color: rgba(245, 158, 11, 0.12) !important;
            color: #d97706 !important;
            border-left-color: #d97706 !important;
          }
          #director-outer-container main h2, #director-outer-container main h3, #director-outer-container main h4, #director-outer-container main span, #director-outer-container main p, #director-outer-container main th, #director-outer-container main d, #director-outer-container main td {
            color: #0f172a !important;
          }
          #director-outer-container main h2, #director-outer-container main h3, #director-outer-container main h4, #director-outer-container main span, #director-outer-container main p, #director-outer-container main th, #director-outer-container main td, #director-outer-container main strong, #director-outer-container main b, #director-outer-container main selectOption {
            color: #0f172a !important;
          }
          /* Card backgrounds overrides */
          #director-outer-container main div[class*="bg-white/2"], #director-outer-container main div[class*="bg-white/5"], #director-outer-container main div[class*="bg-[#100720]"], #director-outer-container main div[class*="bg-black/20"], #director-outer-container main div[class*="bg-black/30"], #director-outer-container main div[class*="bg-[#0f0a1e]"], #director-outer-container main div[class*="bg-[#150a2d]"], #director-outer-container main div[class*="bg-[#130d2d]"], #director-outer-container main div[class*="bg-white/4"] {
            background-color: #ffffff !important;
            border-color: #e2e8f0 !important;
            color: #0f172a !important;
            box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03) !important;
          }
          #director-outer-container main input, #director-outer-container main select {
            background-color: #ffffff !important;
            border-color: #cbd5e1 !important;
            color: #0f172a !important;
          }
          #director-outer-container main p[class*="text-gray-400"], #director-outer-container main span[class*="text-gray-400"], #director-outer-container main p[class*="text-gray-500"], #director-outer-container main span[class*="text-gray-500"], #director-outer-container main span[class*="text-slate-400"] {
            color: #475569 !important;
          }
          #director-outer-container main span[class*="text-white"], #director-outer-container main h4[class*="text-white"], #director-outer-container main h3[class*="text-white"], #director-outer-container main text[class*="text-white"] {
            color: #1e293b !important;
          }
          /* Custom layout styling */
          #director-outer-container select option {
            background-color: #ffffff !important;
            color: #0f172a !important;
          }
          #director-outer-container header div[class*="text-gray-400"] {
            color: #475569 !important;
          }
        ` : ""}
      `}</style>
      
      {/* GLOBAL BACKGROUND NOISE & MESH GLOWS */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-35 select-none md:block">
        <div className="absolute top-[-10%] right-[5%] w-[450px] h-[450px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-yellow-500/5 blur-[100px]" />
      </div>

      {/* TOAST NOTIFIER */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 animate-slide-in p-4 bg-[#1e1302] border-2 border-[#FBBF24] rounded-xl text-white font-medium text-xs shadow-2xl flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-[#FBBF24] animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER BAR (60px) */}
      <header className="h-[60px] bg-black/60 backdrop-blur-xl border-b border-white/5 sticky top-0 z-40 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <IrisLogo className="w-8 h-8 shrink-0 animate-pulse" theme={theme} />
          <div className="h-4 w-px bg-white/10" />
          <h1 className="font-orbitron font-bold text-sm text-white tracking-wider flex items-center gap-2">
            IRIS 365 <span className="text-gray-400 font-normal font-sans text-xs hidden md:inline">— Director's Office</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Active Live Calendar */}
          <div className="hidden lg:flex items-center gap-3 text-[11px] font-mono text-gray-400 bg-white/5 rounded-lg px-3 py-1.5 border border-[#F59E0B]/10">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#FBBF24]" />
              {formatDate()}
            </span>
          </div>

          {/* Director Gold Pill */}
          <span className="bg-[#5c2d04] border border-[#F59E0B]/40 text-[#FBBF24] text-[9.5px] font-orbitron font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
            DIRECTOR
          </span>

          {/* Bell counter notification */}
          <button 
            onClick={() => showToast("Operational alert directory fully matched. No critical actions pending Director sign-off.")}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center relative cursor-pointer group transition-all"
          >
            <Bell className="w-4 h-4 text-gray-300 group-hover:text-amber-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </button>

          {/* Header ID Tag */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-4">
            <div className="w-8 h-8 rounded-full bg-amber-800 border border-amber-500/30 flex items-center justify-center font-bold text-white text-xs">
              DR
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">

        {/* LEFT SIDEBAR SECTION */}
        <aside 
          style={{ width: isSidebarCollapsed ? "64px" : "240px" }}
          className="transition-all duration-300 bg-black/45 backdrop-blur-md border-r border-white/5 flex flex-col justify-between shrink-0 select-none z-30"
        >
          {/* Main Sidebar Links */}
          <div className="p-3 space-y-4 overflow-y-auto custom-scrollbar flex-1">
            <div className="flex items-center justify-between px-2 pt-2">
              {!isSidebarCollapsed && (
                <span className="text-[10px] font-orbitron text-gray-500 font-bold uppercase tracking-widest block">
                  Executive Menu
                </span>
              )}
              <button 
                type="button"
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-1 px-2 text-gray-400 hover:text-white hover:bg-white/5 rounded cursor-pointer ml-auto"
                title={isSidebarCollapsed ? "Expand panel" : "Collapse panel"}
              >
                {isSidebarCollapsed ? "→" : "←"}
              </button>
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-lg text-left transition-all relative group cursor-pointer ${
                      isActive 
                        ? "bg-amber-500/10 border-l-[3px] border-[#FBBF24] text-[#FBBF24] font-semibold" 
                        : "text-gray-400 hover:text-white hover:bg-white/5 border-l-[3px] border-transparent"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 transition-all ${isActive ? "text-[#FBBF24]" : "text-gray-400 group-hover:text-white"}`} />
                    {!isSidebarCollapsed && (
                      <span className="text-xs tracking-wide truncate">{item.label}</span>
                    )}
                    {/* Tooltip for collapsed sidebar */}
                    {isSidebarCollapsed && (
                      <div className="absolute left-14 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 border border-white/10 rounded-md z-50 pointer-events-none shadow-2xl">
                        {item.label}
                      </div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Custom Card in Sidebar - Director Profile */}
          <div className="p-3 border-t border-white/5 bg-black/20">
            {isSidebarCollapsed ? (
              <div 
                className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-[#92400E] to-[#F59E0B]/30 flex items-center justify-center text-white font-orbitron font-extrabold text-sm"
                title="Dr. A.K. Sharma — Director"
              >
                DR
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-gradient-to-br from-amber-950/20 to-black/40 border border-amber-500/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#92400E] shrink-0 border border-amber-500/30 flex items-center justify-center font-bold font-orbitron text-white text-sm">
                  DR
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs font-semibold text-white tracking-wide truncate">Dr. A.K. Sharma</h4>
                  <p className="text-[10px] text-gray-400 truncate mt-0.5">Director, JIET Jodhpur</p>
                  <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest block mt-1">Level 1 Elite</span>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar relative z-10" id="director-main-scrollable">

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 1: EXECUTIVE SUMMARY 
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 1 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold font-orbitron uppercase text-white tracking-wide">Executive Summary</h2>
                <div className="flex items-center gap-2 mt-1.5 text-xs text-[#FBBF24] font-medium font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatDate()} — Semester IV · Academic Year 2025–26</span>
                </div>
              </div>

              {/* AI DAILY BRIEF */}
              <div className="p-6 bg-gradient-to-r from-amber-950/20 to-black/30 border border-amber-500/20 rounded-[20px] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-radial-gradient(130px circle at right top, rgba(251,191,36,0.08), transparent 80%) pointer-events-none" />
                <div className="border-l-4 border-[#FBBF24] pl-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                    <h3 className="font-orbitron font-semibold text-gold text-xs uppercase tracking-widest text-[#FBBF24]">
                      IRIS AI — Director's Brief
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-gray-300 text-xs leading-relaxed max-w-4xl">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#FBBF24] select-none text-[11px] font-mono">✦</span>
                      <span>Overall attendance compliance at <strong>83%</strong> — 3 departments currently index below the statutory 75% threshold. Recommended immediate faculty advisor review.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#FBBF24] select-none text-[11px] font-mono">✦</span>
                      <span>Fee collection registered at <strong>87.6%</strong> of cumulative targets. ₹6.8L is outstanding from 84 scholars — seasonal collection cycle concludes in exactly 12 days.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#FBBF24] select-none text-[11px] font-mono">✦</span>
                      <span>Aggregate student satisfaction scores advanced 0.4 index marks vs previous term. Canteen logistics and fleet utilities achieved highest rankings.</span>
                    </li>
                  </ul>
                  <p className="text-[10px] text-gray-500 font-mono italic pt-2 border-t border-white/5">
                    Generated by IRIS AI Autopilot · Updated daily at 06:00 AM AST
                  </p>
                </div>
              </div>

              {/* STATS DECK */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* 1. Enrollment */}
                <div className="p-5 bg-white/3 border-t-3 border-[#FBBF24] border-r border-b border-l border-white/5 rounded-xl flex flex-col justify-between h-[115px] hover:bg-white/5 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Total Enrollment</span>
                    <span className="text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-0.5 bg-emerald-500/5 px-2 py-0.5 rounded-full border border-emerald-500/10">
                      ↑ 312
                    </span>
                  </div>
                  <div className="text-2xl font-orbitron font-bold text-white tracking-widest mt-2">
                    <CountUp to={1247} />
                  </div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1 block">Scholars recorded this term</span>
                </div>

                {/* 2. Attendance */}
                <div className="p-5 bg-white/3 border-t-3 border-[#FBBF24] border-r border-b border-l border-white/5 rounded-xl flex flex-col justify-between h-[115px] hover:bg-white/5 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Aggregate Attendance</span>
                    <span className="text-amber-500 text-[10px] font-mono font-bold flex items-center gap-0.5 bg-amber-500/5 px-2 py-0.5 rounded-full border border-amber-500/10">
                      ↓ 2%
                    </span>
                  </div>
                  <div className="text-2xl font-orbitron font-bold text-white tracking-widest mt-2">
                    <CountUp to={83} suffix="%" />
                  </div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1 block">Live compliance metric index</span>
                </div>

                {/* 3. Fee Collection */}
                <div className="p-5 bg-white/3 border-t-3 border-[#FBBF24] border-r border-b border-l border-white/5 rounded-xl flex flex-col justify-between h-[115px] hover:bg-white/5 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Fee Collection</span>
                    <span className="text-yellow-400 text-[9.5px] font-mono font-bold bg-amber-500/10 px-2 py-0.5 border border-amber-500/10 rounded-full">
                      87.6%
                    </span>
                  </div>
                  <div className="mt-2">
                    <div className="text-2xl font-orbitron font-bold text-white tracking-widest">
                      ₹48.2L <span className="text-xs text-gray-400 font-sans font-light">/ ₹55L</span>
                    </div>
                    {/* Visual Gold Bar */}
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-2 border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: animateCharts ? "87.6%" : "0%" }}
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Open critical issues */}
                <div className="p-5 bg-white/3 border-t-3 border-amber-600 border-r border-b border-l border-white/5 rounded-xl flex flex-col justify-between h-[115px] hover:bg-white/5 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Critical Issues</span>
                    <ShieldAlert className="w-4 h-4 text-amber-500 animate-pulse" />
                  </div>
                  <div className="text-2xl font-orbitron font-bold text-white tracking-widest mt-2">
                    <CountUp to={2} />
                  </div>
                  <span className="text-[10px] text-amber-500/70 font-mono font-bold">Flagged to admin desk</span>
                </div>
              </div>

              {/* INSTITUTION HEALTH MATRIX */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-[20px] space-y-6">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-white tracking-widest font-semibold">Institution Health Matrix</h3>
                  <p className="text-[10px] text-gray-400 mt-1">Unified systems monitoring & operational indices ratings.</p>
                </div>

                <div className="flex flex-wrap gap-6 justify-around py-2">
                  {[
                    { label: "Academic Grade Progress", val: 84, suffix: "%", color: "#FBBF24" },
                    { label: "Attendance Compliance", val: 83, suffix: "%", color: "#FBBF24" },
                    { label: "Infrastructure Load", val: 76, suffix: "%", color: "#F97316" },
                    { label: "Student Feedback Index", val: 84, suffix: "% (4.2/5)", color: "#10B981", valString: "4.2/5" },
                    { label: "Fee Realization Rate", val: 87.6, suffix: "%", color: "#FBBF24" },
                    { label: "Faculty Roster Coverage", val: 94, suffix: "%", color: "#10B981" },
                  ].map((matrix, i) => {
                    const radius = 28;
                    const stroke = 4;
                    const circ = 2 * Math.PI * radius;
                    const offset = circ - ((animateCharts ? matrix.val : 0) / 100) * circ;

                    return (
                      <div key={i} className="flex flex-col items-center text-center space-y-3.5 p-4 rounded-xl hover:bg-white/5 transition min-w-[130px]">
                        <div className="relative w-16 h-16">
                          <svg className="w-full h-full transform -rotate-90">
                            {/* Track */}
                            <circle cx="32" cy="12" r={radius} stroke="rgba(255,255,255,0.04)" strokeWidth={stroke} fill="transparent" />
                            {/* Fill */}
                            <circle 
                              cx="32" cy="12" r={radius} 
                              stroke={matrix.color} strokeWidth={stroke} fill="transparent" 
                              strokeDasharray={circ} strokeDashoffset={offset}
                              strokeLinecap="round"
                              className="transition-all duration-1000 ease-out"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center font-orbitron font-extrabold text-[11px] text-white">
                            {matrix.valString || `${Math.round(matrix.val)}%`}
                          </div>
                        </div>
                        <span className="text-[10px] font-medium text-gray-300 font-sans tracking-wide max-w-[110px] uppercase">
                          {matrix.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* QUICK NAV LINKS */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl">
                <span className="text-[10.5px] font-sans font-bold text-white tracking-widest block mb-4 uppercase">
                  Jump to Analytics
                </span>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "Academic Performance", id: 2 },
                    { label: "Attendance Intel", id: 3 },
                    { label: "Financial Records", id: 4 },
                    { label: "Faculty Analytics", id: 5 },
                    { label: "Infrastructure Assets", id: 6 },
                    { label: "AI Strategic Insights", id: 8 },
                  ].map((lnk) => (
                    <button
                      key={lnk.id}
                      onClick={() => setActiveSection(lnk.id)}
                      className="text-[11px] font-orbitron uppercase tracking-widest px-4 py-2 bg-transparent text-[#FBBF24] border border-[#FBBF24]/30 rounded-lg hover:bg-[#FBBF24]/10 transition-all font-semibold cursor-pointer"
                    >
                      [{lnk.label}]
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 2: ACADEMIC ANALYTICS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Academic Analytics</h2>
                <p className="text-[10px] text-gray-500 font-mono italic mt-1 uppercase">Institution-wide academic performance — read only mode</p>
              </div>

              {/* ENROLLMENT TREND - CSS LINE CHART */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl relative">
                <h3 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold mb-6">
                  Enrollment Trend — Last 4 Semesters
                </h3>
                <div className="h-60 relative w-full pt-4 px-12 border-b border-l border-white/10">
                  
                  {/* Grid lines */}
                  {[900, 1000, 1100, 1200, 1300].map((gl, index) => {
                    // Position from bottom
                    const pct = ((gl - 900) / 400) * 100;
                    return (
                      <div key={gl} className="absolute left-0 right-0 border-t border-dashed border-white/5" style={{ bottom: `${pct}%` }}>
                        <span className="absolute -left-10 -translate-y-1/2 font-mono text-[9px] text-gray-500">{gl}</span>
                      </div>
                    );
                  })}

                  {/* SVG paths to draw actual chart trend line */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="academic-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(251,191,36,0.25)" />
                        <stop offset="100%" stopColor="rgba(251,191,36,0.00)" />
                      </linearGradient>
                    </defs>
                    {/* SVG Line path approximation for (0, 935), (1, 1042), (2, 1168), (3, 1247) */}
                    {/* Width mapped to 400, Height values calculated where 1300=0, 900=240 */}
                    {/* y = 240 - ((val - 900)/400)*240 */}
                    {/* x points at: 50, 150, 250, 350 */}
                    <path 
                      d="M 50 219 L 150 154.8 L 250 79.2 L 350 31.8" 
                      fill="none" stroke="#FBBF24" strokeWidth="2.5" 
                      strokeDasharray={animateCharts ? "1000" : "0"}
                      className="transition-all duration-1000"
                    />
                    <path 
                      d="M 50 219 L 150 154.8 L 250 79.2 L 350 31.8 L 350 240 L 50 240 Z" 
                      fill="url(#academic-glow)" 
                      className="transition-opacity duration-1000"
                    />
                  </svg>

                  {/* Absolute Points Overlaid */}
                  {[
                    { label: "Sem I", value: 935, left: "12.5%" },
                    { label: "Sem II", value: 1042, left: "37.5%" },
                    { label: "Sem III", value: 1168, left: "62.5%" },
                    { label: "Sem IV", value: 1247, left: "87.5%" },
                  ].map((pt, i) => {
                    const bottomPercent = ((pt.value - 900) / 400) * 100;
                    return (
                      <div 
                        key={i} 
                        className="absolute -translate-x-1/2 flex flex-col items-center" 
                        style={{ left: pt.left, bottom: `${bottomPercent}%` }}
                      >
                        <span className="font-orbitron font-extrabold text-[#FBBF24] text-[10.5px] bg-black px-1.5 py-0.5 rounded border border-amber-500/20 mb-2">
                          {pt.value}
                        </span>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FBBF24] ring-4 ring-[#92400e]/70 animate-pulse" />
                        <span className="absolute -bottom-7 font-mono text-[10px] text-gray-400 tracking-wide uppercase">{pt.label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="p-4 bg-black/10 rounded-lg mt-10">
                  <span className="text-[10px] text-gray-500 font-mono uppercase block">Logistical intelligence note</span>
                  <p className="text-[11px] text-gray-300 mt-0.5">Consistent linear scaling represents record student recruitment indexes. Projected registrations for upcoming semester model at 1,310.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* DEPT BREAKDOWN */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <h4 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">Students by Department</h4>
                    <p className="text-[10px] text-gray-500 mt-1">Branch-wise enrollment allocation ratio.</p>
                  </div>

                  <div className="space-y-3.5 pt-2">
                    {[
                      { name: "CSE", count: 387, barColor: "bg-[#FBBF24]", pct: "31%" },
                      { name: "ECE", count: 268, barColor: "bg-blue-500", pct: "21%" },
                      { name: "ME", count: 198, barColor: "bg-emerald-500", pct: "16%" },
                      { name: "Civil", count: 176, barColor: "bg-orange-500", pct: "14%" },
                      { name: "MBA", count: 142, barColor: "bg-purple-500", pct: "11%" },
                      { name: "Others", count: 76, barColor: "bg-gray-400", pct: "6%" },
                    ].map((row, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-gray-200">{row.name}</span>
                          <span className="font-orbitron text-[11px] font-bold text-white">
                            {row.count} <span className="text-gray-500 font-sans font-light">({row.pct})</span>
                          </span>
                        </div>
                        <div className="w-full h-5 bg-white/5 rounded overflow-hidden flex border border-white/5">
                          <div 
                            className={`${row.barColor} h-full transition-all duration-1000 ease-out`}
                            style={{ width: animateCharts ? row.pct : "0%" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CGPA DISTRIBUTION */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <h4 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">CGPA Distribution</h4>
                    <p className="text-[10px] text-gray-500 mt-1">GPA rankings for all students enrolled in Semester IV.</p>
                  </div>

                  {/* Vertical bar chart container */}
                  <div className="h-60 flex items-end justify-between pt-6 px-4 border-b border-white/10">
                    {[
                      { range: "9.0–10.0", count: 142, pct: 34, barColor: "bg-[#FBBF24]" },
                      { range: "8.0–8.9", count: 387, pct: 93, barColor: "bg-emerald-500" },
                      { range: "7.0–7.9", count: 412, pct: 100, barColor: "bg-blue-500" },
                      { range: "6.0–6.9", count: 228, pct: 55, barColor: "bg-orange-500" },
                      { range: "Below 6.0", count: 78, pct: 18, barColor: "bg-red-500" },
                    ].map((col, i) => {
                      const h = animateCharts ? `${col.pct}%` : "0%";
                      return (
                        <div key={i} className="flex flex-col items-center w-[15%] h-full justify-end group">
                          <span className="text-[9px] font-mono text-gray-400 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {col.count}
                          </span>
                          <div 
                            className={`${col.barColor} w-full rounded-t-md transition-all duration-1000 ease-out`}
                            style={{ height: h }}
                          />
                          <span className="text-[9.5px] font-mono font-bold text-gray-400 mt-2 whitespace-nowrap">{col.range}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* COURSE PERFORMANCE TABLE WITH FILTER TABS */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Course Performance Indices</h4>
                    <p className="text-[10px] text-gray-500 mt-1">Aggregated scoring indexes for active modules.</p>
                  </div>
                  {/* Tabs */}
                  <div className="flex gap-1.5 p-1 bg-black/30 rounded-lg border border-white/5 self-start">
                    <button 
                      onClick={() => setAcademicTab("top")}
                      className={`text-[10px] font-orbitron uppercase tracking-widest px-3 py-1.5 rounded-md font-bold cursor-pointer transition ${academicTab === "top" ? "bg-[#FBBF24] text-black" : "text-gray-400"}`}
                    >
                      Top 5 Courses
                    </button>
                    <button 
                      onClick={() => setAcademicTab("bottom")}
                      className={`text-[10px] font-orbitron uppercase tracking-widest px-3 py-1.5 rounded-md font-bold cursor-pointer transition ${academicTab === "bottom" ? "bg-[#FBBF24] text-black" : "text-gray-400"}`}
                    >
                      Bottom 5 Courses
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 font-mono text-[9.5px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Course / Module</th>
                        <th className="pb-3 text-left">Department</th>
                        <th className="pb-3 text-center">Avg Marks</th>
                        <th className="pb-3 text-center">Pass Rate</th>
                        <th className="pb-3 text-center">Grade Dist</th>
                        {academicTab === "bottom" && <th className="pb-3 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {academicTab === "top" ? (
                        [
                          { course: "Advanced Cryptography & Networks", dept: "CSE", avg: "88.4%", pass: "99.1%", grade: "A+" },
                          { course: "Quantitative Strategic Management", dept: "MBA", avg: "85.2%", pass: "98.5%", grade: "A" },
                          { course: "Machine Learning Foundations", dept: "CSE", avg: "84.1%", pass: "97.4%", grade: "A" },
                          { course: "Analog Circuits Lab III", dept: "ECE", avg: "81.8%", pass: "96.5%", grade: "B+" },
                          { course: "Structural Analysis III", dept: "Civil", avg: "80.2%", pass: "95.2%", grade: "B" },
                        ].map((c, idx) => (
                          <tr key={idx} className="hover:bg-white/1 flex-row">
                            <td className="py-3.5 font-medium text-white">{c.course}</td>
                            <td className="py-3.5 text-gray-400 font-mono">{c.dept}</td>
                            <td className="py-3.5 text-center font-mono font-bold text-white">{c.avg}</td>
                            <td className="py-3.5 text-center">
                              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-full font-mono font-bold border border-emerald-500/10 text-[10.5px]">
                                {c.pass}
                              </span>
                            </td>
                            <td className="py-3.5 text-center font-orbitron font-extrabold text-[#FBBF24]">{c.grade}</td>
                          </tr>
                        ))
                      ) : (
                        [
                          { id: "acad-pt-1", course: "Fluid Mechanics & Hydrodynamics", dept: "ME", avg: "54.2%", pass: "62.4%", grade: "D-" },
                          { id: "acad-pt-2", course: "Microprocessors Core Architectures", dept: "ECE", avg: "58.1%", pass: "68.2%", grade: "D" },
                          { id: "acad-pt-3", course: "Kinematics & Dynamics of Machinery", dept: "ME", avg: "61.5%", pass: "71.4%", grade: "C-" },
                          { id: "acad-pt-4", course: "Reinforced Concrete Structures", dept: "Civil", avg: "62.0%", pass: "73.5%", grade: "C" },
                          { id: "acad-pt-5", course: "Engineering Mathematics IV", dept: "ME", avg: "63.4%", pass: "74.8%", grade: "C" },
                        ].map((c, idx) => (
                          <tr key={idx} className="hover:bg-white/1">
                            <td className="py-3.5 font-medium text-white">{c.course}</td>
                            <td className="py-3.5 text-gray-400 font-mono">{c.dept}</td>
                            <td className="py-3.5 text-center font-mono font-bold text-white">{c.avg}</td>
                            <td className="py-3.5 text-center">
                              <span className="px-2.5 py-1 bg-red-500/10 text-red-500 rounded-full font-mono font-bold border border-red-500/10 text-[10.5px]">
                                {c.pass}
                              </span>
                            </td>
                            <td className="py-3.5 text-center font-orbitron font-extrabold text-amber-500">{c.grade}</td>
                            <td className="py-3.5 text-right">
                              {flaggedActions[c.id] ? (
                                <span className="text-[10px] text-amber-500 font-bold border border-amber-500/20 bg-amber-500/10 px-2 py-1 rounded">
                                  Flagged ✓
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleFlagAction(c.id, `Critical fail risk in course: ${c.course}`)}
                                  className="text-[10px] font-orbitron uppercase tracking-widest bg-transparent hover:bg-amber-500/10 border border-amber-500/40 text-[#FBBF24] font-bold px-3 py-1 rounded cursor-pointer transition"
                                >
                                  Flag to Admin
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 3: ATTENDANCE INTELLIGENCE
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 3 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Attendance Intelligence</h2>
                <span className="text-[10px] text-[#FBBF24] font-mono uppercase tracking-widest block mt-1">Real-time attendance matrices logs</span>
              </div>

              {/* COMPLIANCE STATS SUMMARY CARD ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-emerald-950/10 border border-emerald-500/30 rounded-xl space-y-2">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Compliant (&gt;75%)</span>
                  <div className="text-xl font-orbitron font-bold text-emerald-400">1,034 Students</div>
                  <span className="text-[10px] text-gray-400 font-sans block">83.1% are overall safe</span>
                </div>
                <div className="p-4 bg-red-950/10 border border-red-500/20 rounded-xl space-y-2 animate-pulse">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">At Risk (&lt;75%)</span>
                  <div className="text-xl font-orbitron font-bold text-red-400">213 Students</div>
                  <span className="text-[10px] text-gray-400 font-sans block">Requires intervention</span>
                </div>
                <div className="p-4 bg-red-950/20 border-2 border-red-500/40 rounded-xl space-y-2">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Critically Below 65%</span>
                  <div className="text-xl font-orbitron font-bold text-red-500">48 Students</div>
                  <div className="text-[10px] text-red-400 font-bold uppercase tracking-wider block">Debarment risk</div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-2">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Department Averages</span>
                  <div className="text-xl font-orbitron font-bold text-white">71% – 91%</div>
                  <span className="text-[10px] text-gray-500 font-sans block">Spread gap: 20 points</span>
                </div>
              </div>

              {/* ATTENDANCE HEATMAP (7-col × 6 rows) */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-5">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">
                    Department-wise Attendance Heatmap — June 2026
                  </h3>
                  <p className="text-[10px] text-gray-500 mt-1">Operational grids visualizing attendance ratios for the week.</p>
                </div>

                <div className="overflow-x-auto pt-2">
                  <div className="min-w-[640px] space-y-3">
                    {/* Header Columns */}
                    <div className="grid grid-cols-[120px_repeat(7,1fr)] gap-2 text-center text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">
                      <div className="text-left font-semibold">DEPARTMENT</div>
                      {["02 Jun", "03 Jun", "04 Jun", "05 Jun", "06 Jun", "07 Jun", "08 Jun"].map(d => (
                        <div key={d} className="pb-1.5">{d}</div>
                      ))}
                    </div>

                    {/* Heatmap Rows */}
                    {[
                      { name: "CSE", vals: [92, 91, 94, 93, 89, 90, 92] },
                      { name: "ECE", vals: [82, 85, 84, 80, 81, 83, 86] },
                      { name: "ME", vals: [72, 74, 71, 75, 68, 70, 72] },
                      { name: "Civil", vals: [74, 76, 73, 72, 70, 71, 74] },
                      { name: "MBA", vals: [91, 93, 90, 89, 92, 94, 92] },
                      { name: "Others", vals: [80, 78, 82, 81, 79, 81, 80] },
                    ].map((row, i) => (
                      <div key={i} className="grid grid-cols-[120px_repeat(7,1fr)] gap-2 items-center">
                        <div className="text-xs font-semibold text-gray-300 font-sans">{row.name}</div>
                        {row.vals.map((val, idx) => {
                          let cellBgClass = "";
                          if (val > 90) {
                            cellBgClass = "bg-[#FBBF24] text-black font-extrabold shadow-sm shadow-amber-500/10";
                          } else if (val >= 80) {
                            cellBgClass = "bg-[#FBBF24]/70 text-black font-semibold";
                          } else if (val >= 70) {
                            cellBgClass = "bg-orange-500/60 text-white font-medium";
                          } else {
                            cellBgClass = "bg-red-500/70 text-white font-bold animate-pulse";
                          }
                          return (
                            <div 
                              key={idx} 
                              className={`h-11 rounded flex items-center justify-center font-mono text-[11px] border border-black/20 ${cellBgClass}`}
                              title={`${row.name} - ${val}% Attendance`}
                            >
                              {val}%
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Heatmap Legend */}
                <div className="flex flex-wrap gap-5 pt-3 border-t border-white/5 text-[9.5px] font-mono text-gray-400">
                  <span className="uppercase text-gray-500 font-bold">Legend Thresholds:</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 bg-[#FBBF24] rounded border" /> Optimal (&gt;90%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 bg-[#FBBF24]/70 rounded border" /> Compliant (80-90%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 bg-orange-500/60 rounded border" /> Warning (70-80%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 bg-red-500/70 rounded border" /> Critically At-Risk (&lt;70%)</span>
                </div>
              </div>

              {/* MONTHLY REPORT AREA & AT RISK STUDENTS TABLE */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* MONTHLY COMPLIANCE TREND BAR CHART */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <h3 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">
                    Institution Attendance — Monthly Trend
                  </h3>
                  
                  {/* Area approximation list of bars */}
                  <div className="h-44 flex items-end justify-between pt-6 px-4 border-b border-white/10">
                    {[
                      { month: "Jan", val: 81 },
                      { month: "Feb", val: 83 },
                      { month: "Mar", val: 79 },
                      { month: "Apr", val: 84 },
                      { month: "May", val: 82 },
                      { month: "Jun", val: 83 },
                    ].map((item, idx) => {
                      const h = animateCharts ? `${item.val}%` : "0%";
                      return (
                        <div key={idx} className="flex flex-col items-center w-[12%] h-full justify-end">
                          <span className="text-[10px] font-mono text-gray-200 font-bold mb-1">{item.val}%</span>
                          <div 
                            className="bg-gradient-to-t from-[#92400e] to-[#FBBF24] w-full rounded-t transition-all duration-1000 ease-out"
                            style={{ height: h }}
                          />
                          <span className="text-[10px] font-mono text-gray-400 mt-2">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* AT RISK DEPARTMENTS TABLE */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">
                      At-Risk Departments Log
                    </h3>
                    <span className="bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      213 students
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400 font-mono text-[9px] uppercase tracking-widest">
                          <th className="pb-2">Department</th>
                          <th className="pb-2 text-center">At Risk Count</th>
                          <th className="pb-2 text-center">Avg Attendance</th>
                          <th className="pb-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {[
                          { id: "risk-dept-1", name: "Mechanical Engineering (ME)", count: 68, avg: "71.4%" },
                          { id: "risk-dept-2", name: "Civil Engineering", count: 54, avg: "72.1%" },
                          { id: "risk-dept-3", name: "Electronics Eng (ECE)", count: 42, avg: "81.2%" },
                          { id: "risk-dept-4", name: "Computer Science (CSE)", count: 32, avg: "88.6%" },
                          { id: "risk-dept-5", name: "Management Studies (MBA)", count: 12, avg: "91.5%" },
                          { id: "risk-dept-6", name: "Others / Accreditations", count: 5, avg: "80.4%" },
                        ].map((row, i) => (
                          <tr key={i} className="hover:bg-white/1">
                            <td className="py-2.5 text-white font-medium">{row.name}</td>
                            <td className="py-2.5 text-center font-mono font-bold">{row.count}</td>
                            <td className="py-2.5 text-center font-mono">
                              <span className={parseFloat(row.avg) < 75 ? "text-red-400 font-bold" : "text-gray-300"}>
                                {row.avg}
                              </span>
                            </td>
                            <td className="py-2.5 text-right">
                              {parseFloat(row.avg) < 75 ? (
                                flaggedActions[row.id] ? (
                                  <span className="text-[9px] font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 rounded">
                                    Flagged ✓
                                  </span>
                                ) : (
                                  <button
                                    onClick={() => handleFlagAction(row.id, `Attendance shortfall risk in: ${row.name}`)}
                                    className="text-[9px] font-mono uppercase bg-transparent hover:bg-amber-500/10 border border-[#FBBF24]/30 text-[#FBBF24] font-bold px-2 py-0.5 rounded cursor-pointer transition"
                                  >
                                    Flag Dept
                                  </button>
                                )
                              ) : (
                                <span className="text-[10px] text-gray-500 font-semibold">—</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 4: FINANCIAL OVERVIEW
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 4 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Financial Overview</h2>
                <span className="text-[10px] text-gray-500 font-mono block mt-1 uppercase">Semester IV fee collection operations — read only mode</span>
              </div>

              {/* FINANCIAL KPI ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Total Fee Target</span>
                  <div className="text-xl font-orbitron font-bold text-white">₹55.0L</div>
                </div>
                <div className="p-4 bg-white/3 border-t-3 border-[#FBBF24] border-r border-b border-l border-white/5 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Collected to Date</span>
                  <div className="text-xl font-orbitron font-bold text-[#FBBF24]">₹48.2L</div>
                  <span className="text-[9.5px] text-amber-500 font-mono font-semibold block">87.6% Completed</span>
                </div>
                <div className="p-4 bg-amber-950/20 border border-orange-500/20 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Outstanding Dues</span>
                  <div className="text-xl font-orbitron font-bold text-orange-400">₹6.8L</div>
                  <span className="text-[9.5px] text-gray-400 font-sans block">Outstanding balance</span>
                </div>
                <div className="p-4 bg-red-950/10 border border-red-500/20 rounded-xl space-y-1 animate-pulse">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Accounts Defaulters</span>
                  <div className="text-xl font-orbitron font-bold text-red-400">84 Students</div>
                  <span className="text-[9.5px] text-gray-400 font-sans block">Curfew list active</span>
                </div>
              </div>

              {/* PROGRESS MASTER WRAPPER */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl text-center space-y-4">
                <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/5 flex">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-600 to-[#FBBF24] rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: animateCharts ? "87.6%" : "0%" }}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-orbitron font-bold text-white tracking-widest">₹48.2L collected of ₹55.0L target</h3>
                  <p className="text-[11px] text-gray-400 mt-0.5">Aggregate seasonal operations pacing comfortable bounds. Outstanding ledger represents ₹6.8L.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* MONTHLY FEE COLLECTION BAR CHART */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4 relative">
                  <h4 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">Month-wise Fee Collection</h4>
                  
                  <div className="h-44 flex items-end justify-between pt-6 px-4 border-b border-white/10 relative">
                    {/* Dashed Target line at 9.2L */}
                    <div className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ bottom: "60%" }}>
                      <span className="absolute right-2 -top-4 font-mono text-[9px] text-gray-500">Target Line (₹9.2L avg)</span>
                    </div>

                    {[
                      { month: "Jan", val: 12.4, pct: 100 },
                      { month: "Feb", val: 8.2, pct: 66 },
                      { month: "Mar", val: 6.8, pct: 54 },
                      { month: "Apr", val: 9.2, pct: 74 },
                      { month: "May", val: 7.4, pct: 59 },
                      { month: "Jun", val: 4.2, pct: 33 }, // partial
                    ].map((col, idx) => {
                      const h = animateCharts ? `${col.pct}%` : "0%";
                      return (
                        <div key={idx} className="flex flex-col items-center w-[12%] h-full justify-end">
                          <span className="text-[9.5px] font-mono text-gray-200 font-bold mb-1">₹{col.val}L</span>
                          <div 
                            className="bg-[#FBBF24] w-full rounded-t-sm transition-all duration-1000 ease-out"
                            style={{ height: h }}
                          />
                          <span className="text-[10px] font-mono text-gray-400 mt-2">{col.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* REVENUE BY MODULE CONIC GRAD PIE CHART */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">Revenue by Module (This Semester)</h4>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-8 justify-around pt-2">
                    {/* SVG/CSS Conic gradient circle approximation */}
                    <div className="relative w-44 h-44 rounded-full border border-white/5 bg-black/40 flex items-center justify-center">
                      <div 
                        className="w-full h-full rounded-full transition-transform duration-1000"
                        style={{
                          backgroundImage: animateCharts
                            ? "conic-gradient(#FBBF24 0% 78%, #3B82F6 78% 90%, #10B981 90% 95%, #F59E0B 95% 97%, #8B5CF6 97% 100%)"
                            : "conic-gradient(rgba(255,255,255,0.05) 0% 100%)"
                        }}
                      />
                      <div className="absolute w-[70%] h-[70%] rounded-full bg-[#070212] border border-white/5 flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] font-mono text-gray-500 uppercase">Combined Nets</span>
                        <span className="font-orbitron font-extrabold text-[#FBBF24] text-lg mt-0.5">₹48.2L</span>
                      </div>
                    </div>

                    {/* Legends with values */}
                    <div className="space-y-2.5 text-[10.5px] font-mono">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-[#FBBF24] rounded-full shrink-0" />
                        <span className="text-gray-300">Tuition Fees: <strong>78%</strong> (₹37.8L)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-500 rounded-full shrink-0" />
                        <span className="text-gray-300">Hostel Fees: <strong>12%</strong> (₹5.8L)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-emerald-500 rounded-full shrink-0" />
                        <span className="text-gray-300">Transport: <strong>5%</strong> (₹2.4L)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-[#F59E0B] rounded-full shrink-0" />
                        <span className="text-gray-300">Library: <strong>2%</strong> (₹1.0L)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-purple-500 rounded-full shrink-0" />
                        <span className="text-gray-300">Canteen: <strong>3%</strong> (₹1.2L)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TABLE: DEPT-WISE FEE STATUS */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Department-wise Fee Status</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">Demographics collection balance breakdown.</p>
                  </div>
                  <button 
                    onClick={() => showToast("Exporting department-wise financial ledger spreadsheet... ✓")}
                    className="text-[10px] font-orbitron uppercase tracking-widest bg-gradient-to-r from-amber-600 to-[#FBBF24] hover:brightness-110 text-black font-extrabold px-3 py-1.5 rounded-lg border-none cursor-pointer transition flex items-center gap-1.5 shadow-lg"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export Report
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Department</th>
                        <th className="pb-3 text-center">Total Students</th>
                        <th className="pb-3 text-center">Collectible Target</th>
                        <th className="pb-3 text-center">Collected Amount</th>
                        <th className="pb-3 text-center">Percentage</th>
                        <th className="pb-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[
                        { name: "Computer Science (CSE)", count: 387, target: "₹18.5L", collected: "₹17.2L", pct: "92.9%", status: "On Track", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                        { name: "Electronics Engineering (ECE)", count: 268, target: "₹12.8L", collected: "₹11.4L", pct: "89.0%", status: "On Track", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                        { name: "Mechanical Engineering (ME)", count: 198, target: "₹9.5L", collected: "₹7.8L", pct: "82.1%", status: "Behind", color: "text-amber-500 bg-amber-500/10 border-amber-500/10" },
                        { name: "Civil Engineering", count: 176, target: "₹8.2L", collected: "₹6.4L", pct: "78.0%", status: "Behind", color: "text-amber-500 bg-amber-500/10 border-amber-500/10" },
                        { name: "Management Studies (MBA)", count: 142, target: "₹6.0L", collected: "₹5.4L", pct: "90.0%", status: "On Track", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                        { name: "Others / Accreditations", count: 76, target: "₹3.0L", collected: "₹2.2L", pct: "73.3%", status: "Critical", color: "text-red-500 bg-red-500/10 border-red-500/10 animate-pulse" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-white/1">
                          <td className="py-3 font-medium text-white">{row.name}</td>
                          <td className="py-3 text-center font-mono font-bold">{row.count}</td>
                          <td className="py-3 text-center font-mono text-gray-300">{row.target}</td>
                          <td className="py-3 text-center font-mono text-white font-bold">{row.collected}</td>
                          <td className="py-3 text-center font-mono text-[#FBBF24] font-extrabold">{row.pct}</td>
                          <td className="py-3 text-right">
                            <span className={`px-2 py-0.5 rounded-full border text-[9.5px] font-mono font-bold ${row.color}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 5: FACULTY ANALYTICS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 5 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Faculty Analytics</h2>
                <span className="text-[10px] text-[#FBBF24] font-mono block mt-1 uppercase">Unified department-wise faculty statistics dashboard</span>
              </div>

              {/* FACULTY STATS KPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Total Faculty</span>
                  <div className="text-xl font-orbitron font-bold text-white">86 Lectures</div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Core Branches</span>
                  <div className="text-xl font-orbitron font-bold text-[#FBBF24]">8 Branches</div>
                </div>
                <div className="p-4 bg-amber-950/25 border border-amber-500/20 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">On Leave Today</span>
                  <div className="text-xl font-orbitron font-bold text-amber-500">3 Members</div>
                </div>
                <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-widest block">Subject Coverage</span>
                  <div className="text-xl font-orbitron font-bold text-emerald-400">94.0% Average</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* DEPT STRENGTH */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Faculty Department Strength</h4>
                  
                  <div className="space-y-3.5 pt-2">
                    {[
                      { name: "Computer Science (CSE)", val: 24, max: 24 },
                      { name: "Electronics Eng (ECE)", val: 18, max: 24 },
                      { name: "Mechanical Eng (ME)", val: 14, max: 24 },
                      { name: "Civil Engineering", val: 12, max: 24 },
                      { name: "Management (MBA)", val: 10, max: 24 },
                      { name: "Others / Accreditations", val: 8, max: 24 },
                    ].map((row, i) => {
                      const w = animateCharts ? `${(row.val / row.max) * 100}%` : "0%";
                      return (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-gray-300">{row.name}</span>
                            <span className="font-orbitron font-bold text-white">{row.val} Faculty</span>
                          </div>
                          <div className="w-full h-4 bg-white/5 rounded overflow-hidden flex border border-white/5">
                            <div 
                              className="bg-[#FBBF24] h-full transition-all duration-1000 ease-out" 
                              style={{ width: w }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* LEAVE UTILIZATION */}
                <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Leave Utilization (This Semester)</h4>
                  
                  <div className="space-y-3.5 pt-2">
                    {[
                      { name: "CSE", casual: 25, medical: 45, extra: 30 },
                      { name: "ECE", casual: 35, medical: 35, extra: 30 },
                      { name: "ME", casual: 40, medical: 20, extra: 40 },
                      { name: "Civil", casual: 30, medical: 50, extra: 20 },
                      { name: "Other", casual: 20, medical: 40, extra: 40 },
                    ].map((row, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-gray-300">{row.name}</span>
                          <span className="text-[10px] font-mono text-gray-500">Casual / Medical / Other</span>
                        </div>
                        <div className="w-full h-5 bg-white/5 rounded overflow-hidden flex border border-white/5">
                          <div className="bg-amber-500 h-full transition-all duration-1000" style={{ width: animateCharts ? `${row.casual}%` : "0%" }} title="Casual" />
                          <div className="bg-blue-500 h-full transition-all duration-1000" style={{ width: animateCharts ? `${row.medical}%` : "0%" }} title="Medical" />
                          <div className="bg-purple-500 h-full transition-all duration-1000" style={{ width: animateCharts ? `${row.extra}%` : "0%" }} title="Other" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* TABLE: PERFORMANCE RATINGS */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl">
                <div>
                  <h4 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold mb-6">Faculty Performance & Feedback Index</h4>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Faculty Name</th>
                        <th className="pb-3 text-left">Department</th>
                        <th className="pb-3 text-left">Assigned Subjects</th>
                        <th className="pb-3 text-center">Feedback Avg</th>
                        <th className="pb-3 text-center">Trend Index</th>
                        <th className="pb-3 text-right">Action Alert</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {[
                        { id: "fac-p-1", name: "Dr. Sunita Vyas", dept: "CSE", subjects: "Cryptography, Computer Networks", rating: 4.85, tag: "Top Rated" },
                        { id: "fac-p-2", name: "Prof. Narendra Dave", dept: "CSE", subjects: "Machine Learning, Deep Learning", rating: 4.72, tag: "Top Rated" },
                        { id: "fac-p-3", name: "Dr. Vinod Bohra", dept: "ECE", subjects: "Analog Electronics, DSP Lab", rating: 4.35, tag: "" },
                        { id: "fac-p-4", name: "Prof. Manish Khatri", dept: "Civil", subjects: "Geo-Tech Eng, Concrete structures", rating: 4.12, tag: "" },
                        { id: "fac-p-5", name: "Dr. K.R. Choudhary", dept: "ME", subjects: "Numerical Methods, Thermodynamics", rating: 3.92, tag: "" },
                        { id: "fac-p-6", name: "Dr. Sangeeta Jain", dept: "MBA", subjects: "Strategic Planning, HR Ethics", rating: 4.68, tag: "Top Rated" },
                        { id: "fac-p-7", name: "Prof. Amit Rajpurohit", dept: "ME", subjects: "Fluid Mechanics & Turbines", rating: 3.25, tag: "Below Threshold" },
                        { id: "fac-p-8", name: "Prof. Gopal Parihar", dept: "ECE", subjects: "Microcontrollers core, Lab IV", rating: 3.12, tag: "Below Threshold" },
                        { id: "fac-p-9", name: "Dr. Rekha Mehta", dept: "Civil", subjects: "Architectural CAD, Layout design", rating: 3.95, tag: "" },
                        { id: "fac-p-10", name: "Prof. Vijay Swarnkar", dept: "ECE", subjects: "Antennas & wave systems", rating: 4.25, tag: "" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-white/1">
                          <td className="py-2.5 font-medium text-white">{row.name}</td>
                          <td className="py-2.5 text-gray-400 font-mono text-[11px]">{row.dept}</td>
                          <td className="py-2.5 text-gray-300 italic">{row.subjects}</td>
                          <td className="py-2.5 text-center">
                            <div className="flex items-center justify-center gap-1">
                              <Star className="w-3 h-3 text-[#FBBF24] fill-[#FBBF24]" />
                              <span className="font-mono font-bold text-white text-[11px]">{row.rating.toFixed(2)}</span>
                            </div>
                          </td>
                          <td className="py-2.5 text-center">
                            {row.tag === "Top Rated" ? (
                              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 text-[9.5px] font-mono font-bold rounded-full">Top Rated</span>
                            ) : row.tag === "Below Threshold" ? (
                              <span className="px-2 py-0.5 bg-red-500/10 text-red-500 border border-red-500/10 text-[9.5px] font-mono font-bold rounded-full animate-pulse">Critical Flag</span>
                            ) : (
                              <span className="text-gray-500 font-mono">—</span>
                            )}
                          </td>
                          <td className="py-2.5 text-right font-mono">
                            {row.rating < 3.5 ? (
                              flaggedActions[row.id] ? (
                                <span className="text-[9.5px] font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 rounded">Flagged ✓</span>
                              ) : (
                                <button
                                  onClick={() => handleFlagAction(row.id, `Inadequate faculty feedback rating for Prof. ${row.name}`)}
                                  className="text-[9px] font-orbitron uppercase bg-transparent hover:bg-amber-500/10 border border-[#FBBF24]/30 text-[#FBBF24] font-bold px-2.5 py-1 rounded cursor-pointer transition"
                                >
                                  Flag to Admin
                                </button>
                              )
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SUBJECT COVERAGE RISK BANNER */}
              <div className="p-5 bg-gradient-to-r from-orange-950/20 to-black/30 border-l-4 border-orange-500 border-white/5 rounded-r-2xl space-y-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <h4 className="text-xs font-orbitron uppercase tracking-widest text-orange-500 font-bold">Coverage Risk — Vacant or Overloaded Subjects</h4>
                </div>
                <div className="space-y-2.5">
                  {[
                    { id: "hr-risk-1", subject: "Fluid Mechanics & Turbines", dept: "ME", count: "1 Faculty Assigned", status: "Understaffed", color: "text-red-400 border-red-500/10 bg-red-500/10" },
                    { id: "hr-risk-2", subject: "Analog Electronics Laboratory III", dept: "ECE", count: "1 Faculty Assigned", status: "Overloaded", color: "text-orange-400 border-orange-500/10 bg-orange-500/10" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-black/25 rounded-lg border border-white/5 text-xs">
                      <div>
                        <span className="font-semibold text-white block">{row.subject}</span>
                        <span className="text-[10px] text-gray-400 font-mono">{row.dept} · {row.count}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold ${row.color}`}>{row.status}</span>
                        {flaggedActions[row.id] ? (
                          <span className="text-[10px] text-amber-500 font-bold border border-amber-500/20 bg-amber-500/10 px-2 py-1 rounded">Flagged ✓</span>
                        ) : (
                          <button
                            onClick={() => handleFlagAction(row.id, `Instruct Staff allocation risk: ${row.subject}`)}
                            className="text-[9.5px] font-orbitron uppercase tracking-widest px-2.5 py-1 bg-transparent hover:bg-amber-500/10 border border-[#FBBF24]/30 text-[#FBBF24] font-bold rounded cursor-pointer transition"
                          >
                            Flag to Admin
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 6: INFRASTRUCTURE ANALYTICS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 6 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Infrastructure Analytics</h2>
                <span className="text-[10px] text-[#FBBF24] font-mono block mt-1 uppercase">Unified utilities resource logs</span>
              </div>

              {/* UTILIZATION OVERVIEW GRID (6 indicators) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { label: "Hostel occupy index", val: "92%", color: "border-l-[#0F766E]", sub: "Block A - D complete capacity" },
                  { label: "Library Seats (daily avg)", val: "68%", color: "border-l-blue-600", sub: "Reading room average load" },
                  { label: "Gym utilization rate", val: "60%", color: "border-l-red-600", sub: "Hourly check-in trackers" },
                  { label: "Bus On-Time Performance", val: "87%", color: "border-l-blue-500", sub: "Fleet delays monitoring" },
                  { label: "Canteen Orders logged", val: "847 avg", color: "border-l-purple-600", sub: "Cafeteria ticket lists index" },
                  { label: "Gate Footfall tracker", val: "1,243 day", color: "border-l-indigo-600", sub: "Security checkpoint census logs" },
                ].map((item, i) => (
                  <div key={i} className={`p-5 bg-white/3 border-y border-r border-white/5 border-l-4 ${item.color} rounded-r-xl flex flex-col justify-between h-[100px] hover:bg-white/5 transition`}>
                    <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">{item.label}</span>
                    <div className="text-xl font-orbitron font-extrabold text-white mt-1">{item.val}</div>
                    <span className="text-[10px] text-gray-400 block mt-0.5">{item.sub}</span>
                  </div>
                ))}
              </div>

              {/* MODULE-WISE UTILIZATION SCROLL BARS IN DESCENDING ORDER */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-5">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold">Module-wise Utilization Stack</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Physical facilities ranked by active daily capacity footprint.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { name: "Hostel Residential life", load: 92, label: "Optimal", color: "bg-emerald-500 text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                    { name: "Transit fleet utilities", load: 87, label: "Optimal", color: "bg-emerald-500 text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                    { name: "Canteen operations", load: 84, label: "Optimal", color: "bg-emerald-500 text-emerald-400 bg-emerald-500/10 border-emerald-500/10" },
                    { name: "Library Facilities", load: 68, label: "Moderate", color: "bg-orange-500 text-orange-400 bg-orange-500/10 border-orange-500/10" },
                    { name: "Gym & Recreation Hub", load: 60, label: "Moderate", color: "bg-orange-500 text-orange-400 bg-orange-500/10 border-orange-500/10" },
                    { name: "Accredited Gateways traffic", load: 45, label: "Underutilized", color: "bg-red-500 text-red-500 bg-red-500/10 border-red-500/5" },
                  ].map((row, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-gray-300">{row.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#FBBF24]">{row.load}%</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold ${row.color}`}>{row.label}</span>
                        </div>
                      </div>
                      <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden flex border border-white/5">
                        <div 
                          className="bg-gradient-to-r from-amber-600 to-[#FBBF24] h-full duration-1000 transition-all rounded-full"
                          style={{ width: animateCharts ? `${row.load}%` : "0%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TRANSPORT PERFORMANCE */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl">
                <div>
                  <h4 className="text-xs font-orbitron uppercase text-[#FBBF24] tracking-widest font-bold mb-4">Transit Performance Metrics</h4>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Route Index</th>
                        <th className="pb-3 text-center">On-Time %</th>
                        <th className="pb-3 text-center">Avg Delay</th>
                        <th className="pb-3 text-center">Incidents</th>
                        <th className="pb-3 text-center">Utilization Ratio</th>
                        <th className="pb-3 text-right">Route Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[
                        { id: "tr-r-1", name: "Route 1 (North Campus Express)", ontime: "94%", delay: "4 min", incident: "03 logged", util: "78%", status: "Good", color: "text-emerald-400" },
                        { id: "tr-r-2", name: "Route 2 (Sojati Gate Shuttle)", ontime: "67%", delay: "18 min", incident: "12 logged", util: "92%", status: "Needs Review", color: "text-red-500 font-bold" },
                        { id: "tr-r-3", name: "Route 3 (Chopasni Transit)", ontime: "89%", delay: "8 min", incident: "02 logged", util: "84%", status: "Good", color: "text-emerald-400" },
                        { id: "tr-r-4", name: "Route 4 (Sardarpura Metro Link)", ontime: "91%", delay: "5 min", incident: "01 logged", util: "65%", status: "Good", color: "text-emerald-400" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-white/1">
                          <td className="py-3 font-medium text-white">{row.name}</td>
                          <td className={`py-3 text-center font-mono ${parseFloat(row.ontime) < 70 ? "text-red-400 font-extrabold" : "text-gray-300"}`}>{row.ontime}</td>
                          <td className="py-3 text-center font-mono text-gray-300">{row.delay}</td>
                          <td className="py-3 text-center font-mono text-gray-400">{row.incident}</td>
                          <td className="py-3 text-center font-mono text-white font-bold">{row.util}</td>
                          <td className="py-3 text-right">
                            {row.status === "Needs Review" ? (
                              flaggedActions[row.id] ? (
                                <span className="text-[9.5px] font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 rounded">Flagged ✓</span>
                              ) : (
                                <button
                                  onClick={() => handleFlagAction(row.id, `Transit dispatch delay risk on: ${row.name}`)}
                                  className="text-[9.5px] font-mono uppercase bg-transparent hover:bg-amber-500/10 border border-[#FBBF24]/40 text-[#FBBF24] font-bold px-2 py-0.5 rounded cursor-pointer transition"
                                >
                                  Flag Route
                                </button>
                              )
                            ) : (
                              <span className="text-[10px] text-emerald-400 font-semibold">{row.status}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 7: STUDENT WELLBEING
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 7 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Student Wellbeing</h2>
                <span className="text-[10px] text-[#FBBF24] font-mono block mt-1 uppercase">Comprehensive institution campus satisfaction index</span>
              </div>

              {/* KPI CARD ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">Overall Satisfaction</span>
                  <div className="text-lg font-orbitron font-extrabold text-[#FBBF24] flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-[#FBBF24]" />
                    4.2 / 5
                  </div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">Event Engagement</span>
                  <div className="text-lg font-orbitron font-extrabold text-white">34.0% Overall</div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">Complaints Resolved</span>
                  <div className="text-lg font-orbitron font-extrabold text-emerald-400">94.0% Completed</div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">Gym Active Users</span>
                  <div className="text-lg font-orbitron font-extrabold text-white">312 Members</div>
                </div>
              </div>

              {/* SATISFACTION TRENDS BY MODULE */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-5">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Module-wise Satisfaction Indices</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Comparative student feedback score indices from active logs.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { name: "Canteen & Dining", rating: 4.3, max: 5, color: "bg-[#FBBF24]" },
                    { name: "Library facilities", rating: 4.1, max: 5, color: "bg-blue-500" },
                    { name: "Transit network", rating: 3.8, max: 5, color: "bg-orange-500" },
                    { name: "Residential Hostel blocks", rating: 4.0, max: 5, color: "bg-[#0f766e]" },
                    { name: "Campus Events scheduling", rating: 4.5, max: 5, color: "bg-purple-500" },
                    { name: "FitZone Recreation Hub", rating: 4.2, max: 5, color: "bg-red-500" },
                  ].map((row, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-black/10 p-3 rounded-lg border border-white/5">
                      <span className="font-semibold text-gray-250 w-44">{row.name}</span>
                      
                      {/* Star display */}
                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star 
                            key={starIdx} 
                            className={`w-3.5 h-3.5 ${starIdx <= Math.round(row.rating) ? "text-[#FBBF24] fill-[#FBBF24]" : "text-gray-600"}`} 
                          />
                        ))}
                      </div>

                      {/* Bar indicator */}
                      <div className="flex-1 h-3.5 bg-white/5 rounded overflow-hidden relative mx-2 hidden md:block">
                        <div 
                          className={`${row.color} h-full transition-all duration-1000 ease-out`}
                          style={{ width: animateCharts ? `${(row.rating / row.max) * 100}%` : "0%" }}
                        />
                      </div>

                      <span className="font-orbitron text-[11px] font-bold text-white tracking-wide">{row.rating.toFixed(1)} / 5</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 8: AI INSIGHTS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 8 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">AI Insights</h2>
                <span className="text-[10px] text-gray-500 font-mono block mt-1 uppercase">Strategic diagnostic logs generated by campus autopilots</span>
              </div>

              {/* AI INSIGHTS LIST - STACKED GLASS ACCORDIONS */}
              <div className="space-y-4">
                {aiInsights.map((ins) => {
                  const isExpanded = !!expandedInsights[ins.id];
                  const sevColor = ins.severity === "critical" 
                    ? "border-red-500/40 from-red-950/15" 
                    : ins.severity === "warning" 
                      ? "border-amber-500/30 from-amber-950/15" 
                      : "border-emerald-500/30 from-emerald-950/15";

                  const badgeColor = ins.severity === "critical"
                    ? "bg-red-500/15 text-red-400 border-red-500/20"
                    : ins.severity === "warning"
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                      : "bg-emerald-500/10 text-emerald-400 border-emerald-500/25";

                  return (
                    <div 
                      key={ins.id}
                      className={`border-l-4 border-l-[#FBBF24] border-y border-r rounded-r-2xl bg-gradient-to-r ${sevColor} to-black/40 overflow-hidden transition-all shadow-md`}
                    >
                      {/* Header bar click triggers collapse */}
                      <header 
                        onClick={() => setExpandedInsights(prev => ({ ...prev, [ins.id]: !isExpanded }))}
                        className="p-5 flex justify-between items-center cursor-pointer select-none"
                      >
                        <div className="space-y-1.5 flex-1 pr-6">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono font-bold uppercase tracking-wider border ${badgeColor}`}>
                              {ins.severity.toUpperCase()}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400">· {ins.category} · {ins.timestamp}</span>
                          </div>
                          <h4 className="font-orbitron font-semibold text-xs sm:text-[13px] text-white tracking-normal text-left">
                            {ins.title}
                          </h4>
                        </div>
                        <div className="p-1 px-2 text-gray-400 hover:text-white rounded bg-white/5">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </header>

                      {/* Expandable Body */}
                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1 border-t border-white/5 space-y-4 animate-fade-in text-left">
                          <p className="text-gray-300 text-xs leading-relaxed font-sans">{ins.body}</p>
                          
                          <div className="p-4 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                              <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">Telemetry Evidence</span>
                              <span className="font-orbitron font-extrabold text-[#FBBF24] text-[12.5px] block mt-1">{ins.supportingMetric}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[9.5px] font-mono text-gray-500 uppercase tracking-widest block">System confidence</span>
                              <span className="text-gray-300 text-xs font-mono font-bold block mt-0.5">🤖 AI Reliability: {ins.confidence}%</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center pt-2">
                            {flaggedActions[ins.id] ? (
                              <span className="text-[10px] text-amber-500 font-bold border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 rounded">Issue flagged to admin ✓</span>
                            ) : (
                              <button
                                onClick={() => handleFlagAction(ins.id, ins.title)}
                                className="text-[9.5px] font-orbitron uppercase tracking-widest bg-transparent hover:bg-amber-500/10 border border-[#FBBF24]/30 text-[#FBBF24] font-bold px-3 py-1.5 rounded cursor-pointer transition flex items-center gap-2"
                              >
                                Flag to Admin
                              </button>
                            )}
                            <span className="font-mono text-[9px] text-gray-500 italic">Analysis validated under Level 1 credentials</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 9: STRATEGIC REPORTS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 9 && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Strategic Reports</h2>
                <span className="text-[10px] text-gray-500 font-mono block mt-1 uppercase">Board-level and accreditation-ready reports downloads</span>
              </div>

              {/* REPORT GRID LAYOUT - 3 COLS AS SPECIFIED */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {strategicReports.map((rep) => (
                  <div 
                    key={rep.id}
                    className="p-5 bg-white/3 border border-white/5 rounded-2xl flex flex-col justify-between hover:bg-white/5 transition-all text-left"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded bg-[#92400e]/30 border border-amber-500/20 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-[#FBBF24]" />
                      </div>
                      <h4 className="font-orbitron font-bold text-xs sm:text-[13px] text-white tracking-normal">{rep.name}</h4>
                      <p className="text-gray-400 text-[11px] leading-relaxed font-sans">{rep.description}</p>
                      <span className="text-[10px] font-mono text-gray-500 block">Last synchronized: {rep.lastGenerated}</span>
                    </div>

                    <div className="flex gap-2 mt-5">
                      <button
                        onClick={() => {
                          setActiveReportPreview(activeReportPreview === rep.id ? null : rep.id);
                          showToast(`Opened strategic data summary preview for '${rep.name}'`);
                        }}
                        className="flex-1 text-[10px] font-orbitron uppercase tracking-widest bg-gradient-to-r from-amber-600 to-[#FBBF24] hover:brightness-110 text-black font-extrabold py-2.5 rounded-lg border-none cursor-pointer transition shadow-lg text-center"
                      >
                        Generate
                      </button>
                      <button
                        onClick={() => handleExportPDF(rep.id, rep.name)}
                        className="text-[10px] font-orbitron uppercase tracking-widest bg-transparent hover:bg-white/5 border border-white/20 text-white font-bold px-3 py-2.5 rounded-lg cursor-pointer transition"
                      >
                        Export PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* EXPANDABLE INLINE GENERATE PREVIEW SECTION */}
              {activeReportPreview && (() => {
                const sel = strategicReports.find(r => r.id === activeReportPreview);
                if (!sel) return null;
                return (
                  <div className="p-6 bg-black/60 backdrop-blur-md border border-[#FBBF24]/30 rounded-2xl space-y-5 animate-slide-in text-left">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest">Active Report Telemetry Preview</span>
                        <h3 className="font-orbitron font-extrabold text-sm text-white mt-1 uppercase tracking-wide">{sel.name}</h3>
                      </div>
                      <button 
                        onClick={() => setActiveReportPreview(null)}
                        className="p-1 px-2.5 text-gray-400 hover:text-white rounded bg-white/5 uppercase text-[10px] font-mono"
                      >
                        Close Preview
                      </button>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-white/5 bg-black/30">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-gray-400 font-mono text-[9px] uppercase tracking-widest bg-white/2">
                            {sel.previewHeaders.map((h, i) => (
                              <th key={i} className="p-3 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {sel.previewRows.map((row, idx) => (
                            <tr key={idx} className="hover:bg-white/1 font-mono text-[11px] text-gray-300">
                              {sel.previewHeaders.map((colHeader, colIdx) => (
                                <td key={colIdx} className="p-3 text-left">
                                  {row[colHeader]}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="p-4 bg-[#1e1302]/30 border border-[#FBBF24]/10 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                      <span className="text-xs text-gray-300 italic font-sans flex-1">
                        📢 <strong>Analysis:</strong> {sel.previewSummary}
                      </span>
                      <button 
                        onClick={() => handleExportPDF(sel.id, sel.name)}
                        className="text-[9.5px] font-orbitron uppercase tracking-widest bg-[#FBBF24] hover:brightness-110 text-black font-extrabold px-4 py-2 rounded shadow border-none cursor-pointer"
                      >
                        Export accreditation PDF ✓
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 10: AUDIT & COMPLIANCE
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 10 && (
            <div className="space-y-8 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Ecosystem Audit & Compliance Scorecard</h2>
                <span className="text-[10px] text-gray-500 font-mono block mt-1 uppercase">Continuous statutory and operational compliance assessment — read-only executive overview</span>
              </div>

              {/* COMPLIANCE STATS ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Accreditation Safety Index</span>
                  <div className="text-xl font-orbitron font-bold text-emerald-400">100% Compliant</div>
                </div>
                <div className="p-4 bg-white/3 border border-white/5 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">GFR statutory alignment</span>
                  <div className="text-xl font-orbitron font-bold text-[#FF8C00]">Fully Verified (2017)</div>
                </div>
                <div className="p-4 bg-amber-950/20 border border-orange-500/20 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Open Cautions</span>
                  <div className="text-xl font-orbitron font-bold text-orange-400">2 Actions Required</div>
                </div>
              </div>

              {/* STATUTORY CHECKLIST SCORECARD */}
              <div className="p-6 bg-white/3 border border-white/5 rounded-2xl space-y-6">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-orange-400 tracking-widest font-bold">Ecosystem Verification Scorecard</h3>
                  <p className="text-[10px] text-gray-500 mt-1">Ecosystem audit checking across federal parameters and university bylaws.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: "Audit Readiness Code", val: "Standard Operating Profile", status: "Passed" },
                    { label: "General Financial Rules (GFR 2017) Compliance", val: "100% Aligned — Ledger Audit complete", status: "Passed" },
                    { label: "UGC Guidelines Handbook Confirmation", val: "Confirmed — Handbook fully integrated", status: "Passed" },
                    { label: "RTI (Right to Information) Status", val: "100% Resolved — No pending grievances", status: "Passed" },
                    { label: "Fire Safety & Emergency Standards Check", val: "Passed — Direct certificate signed", status: "Passed" }
                  ].map((chk, idx) => (
                    <div key={idx} className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-gray-400 uppercase tracking-wide text-[9.5px] block">{chk.label}</span>
                        <span className="font-semibold text-white text-xs block">{chk.val}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-950/80 px-3 py-1 border border-emerald-500/20 rounded-full text-[10px] text-emerald-400 font-bold font-mono">
                        <CheckCircle className="w-3.5 h-3.5" />
                        {chk.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* UNRESOLVED ALERTS PANEL */}
              <div className="p-6 bg-gradient-to-r from-orange-950/25 to-black/30 border-l-4 border-orange-500 border-white/5 rounded-r-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-orange-500" />
                    <h4 className="text-xs font-orbitron uppercase tracking-widest text-orange-400 font-bold">Unresolved Compliance Alerts</h4>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">Continuous background scan tracking</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { id: "al-1", title: "UGC Curriculum Update Required", desc: "Syllabus sync audit checklist for AI ethics course integration is outstanding.", severity: "warning", date: "Due in 45 days" },
                    { id: "al-2", title: "Periodic Fire Nozzle & Safety check", desc: "A periodic system nozzle evaluation cycle is scheduled for campus block A-F.", severity: "critical", date: "Due in 12 days" }
                  ].map((comp) => {
                    const badge = comp.severity === "critical"
                      ? "bg-red-500/10 text-red-500 border-red-500/10"
                      : "bg-amber-500/10 text-amber-500 border-amber-500/10";
                    return (
                      <div key={comp.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-black/20 rounded-lg border border-white/5 text-xs">
                        <div className="space-y-1">
                          <span className="font-bold text-white block">{comp.title}</span>
                          <span className="text-gray-400 block pb-0.5 text-[11px]">{comp.desc}</span>
                          <span className="text-[10px] text-gray-500 font-mono block">Action Timeline: {comp.date}</span>
                        </div>
                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono font-bold uppercase border ${badge}`}>{comp.severity}</span>
                          <button
                            onClick={() => showToast(`Successfully logged compliance ticket with the Admin Console. Status update tracked! ✓`)}
                            className="text-[9px] font-orbitron uppercase tracking-widest px-2.5 py-1 bg-[#FBBF24] hover:bg-yellow-500 text-black font-extrabold rounded cursor-pointer transition"
                          >
                            Send Admin Directive
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACTION ITEMS SUMMARY LINKS TO OTHER SECTIONS */}
              <div className="p-5 bg-white/2 rounded-2xl border border-white/5 space-y-4">
                <div>
                  <h4 className="text-xs font-orbitron uppercase tracking-widest text-[#FF8C00] font-bold">Operational Action Directives</h4>
                  <p className="text-[10px] text-gray-400 mt-1">Direct shortcut references to other evaluated sub-sectors inside your dashboard.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: "Academic Analytics Policy", viewId: 3, label: "Review Syllabus CGPAs" },
                    { name: "Financial Overview Master", viewId: 2, label: "Verify Collected Fees" },
                    { name: "Faculty Status Index", viewId: 4, label: "Evaluate Feedback Ratings" }
                  ].map((act, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveSection(act.viewId);
                        showToast(`Initiating transition to ${act.name} context... ✓`);
                      }}
                      className="p-3 bg-black/40 hover:bg-white/5 border border-white/5 hover:border-orange-500/20 text-left rounded-xl transition cursor-pointer"
                    >
                      <span className="text-amber-500 font-mono text-[9px] uppercase tracking-wider block">Go to Section</span>
                      <span className="font-bold text-white text-[11px] mt-1 block">{act.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {activeSection === 11 && (
            <div className="space-y-6 animate-fade-in text-left max-w-4xl">
              <div>
                <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                  <Settings className="w-6 h-6 text-amber-500" /> Executive Console Settings
                </h2>
                <p className="text-xs text-gray-400 mt-1">Ecosystem configurations, visual terminal custom mode, and security authorization.</p>
              </div>

              {/* Theme switch */}
              <div className="p-5 bg-[#050010] border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                  <p className="text-gray-400 text-xs">Set preferred viewing style for the entire workspace.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => { setTheme("dark"); showToast("Ecosystem switched to Dark Mode"); }}
                    className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                      theme === "dark" ? "bg-amber-500/10 border-amber-500/40 text-amber-300" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" /> Dark Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => { setTheme("light"); showToast("Ecosystem switched to Light Mode"); }}
                    className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                      theme === "light" ? "bg-amber-500/10 border-amber-500/40 text-amber-300" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" /> Light Mode
                  </button>
                </div>
              </div>

              {/* Change credentials */}
              <div className="p-5 bg-[#050010] border border-white/5 rounded-2xl space-y-4">
                <div>
                  <span className="font-bold text-white block text-sm">Change Council Password</span>
                  <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication token for the Director session.</p>
                </div>

                {passwordError && (
                  <div className="p-3 bg-red-950/20 border border-red-500/30 rounded-lg text-red-300 font-mono text-xs">
                    {passwordError}
                  </div>
                )}
                {passwordSuccess && (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-emerald-300 font-mono text-xs">
                    {passwordSuccess}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Old Password</label>
                    <input
                      type="password"
                      placeholder="Current Password"
                      value={oldPasswordInput}
                      onChange={e => setOldPasswordInput(e.target.value)}
                      className="w-full bg-black/40 border border-amber-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                    <input
                      type="password"
                      placeholder="New Password"
                      value={newPasswordInput}
                      onChange={e => setNewPasswordInput(e.target.value)}
                      className="w-full bg-black/40 border border-amber-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Confirm New Password"
                      value={confirmPasswordInput}
                      onChange={e => setConfirmPasswordInput(e.target.value)}
                      className="w-full bg-black/40 border border-amber-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!oldPasswordInput || !newPasswordInput || !confirmPasswordInput) {
                      setPasswordError("All password inputs are mandatory!");
                      setPasswordSuccess("");
                      return;
                    }
                    if (newPasswordInput !== confirmPasswordInput) {
                      setPasswordError("New passwords mismatch!");
                      setPasswordSuccess("");
                      return;
                    }
                    setPasswordSuccess("Executive council credentials successfully updated ✓");
                    setPasswordError("");
                    setOldPasswordInput("");
                    setNewPasswordInput("");
                    setConfirmPasswordInput("");
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                >
                  REKEY EXECUTIVE COUNCIL
                </button>
              </div>

              {/* Logout Option */}
              <div className="p-5 bg-red-950/15 border border-red-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-red-400 block text-sm">Terminate Executive Hub</span>
                  <p className="text-gray-400 text-xs">Instantly flush and disconnect the current Director's portal session.</p>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-5 py-2.5 bg-red-950/30 border border-red-500/30 hover:bg-red-600 text-white rounded-lg font-mono font-bold uppercase transition-all cursor-pointer text-xs"
                >
                  Disconnect executive session
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
