import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import { 
  Users, Building, Wallet, Shield, ShieldCheck, Database, Bell, RefreshCcw, Plus, X, Search, 
  Settings, Key, Eye, EyeOff, CheckCircle2, AlertTriangle, Layout, ToggleLeft, ToggleRight, Lock, 
  HelpCircle, Server, Activity, ArrowRight, ChevronLeft, ChevronRight, LogOut, FileText, Filter, Check, ShieldAlert,
  Sun, Moon
} from "lucide-react";

interface SuperAdminDashboardProps {
  userEmail: string;
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  onLogout: () => void;
}

// Initial Database schemas check list
const databaseSchemaTables = [
  "institutions",
  "users",
  "students",
  "fee_payments",
  "canteen_orders"
];

// Tenants/Campus Instances mock data loaded in state for real-time actions
const initialCampuses = [
  { id: "CAMP-001", name: "JIET Jodhpur", email: "admin@jiet.edu", type: "University", plan: "Enterprise", status: "Active" },
  { id: "CAMP-002", name: "MITS Gwalior", email: "admin@mits.edu", type: "College", plan: "Pro", status: "Active" },
  { id: "CAMP-003", name: "NIT Rajasthan", email: "admin@nitr.edu", type: "University", plan: "Enterprise", status: "Inactive" }
];

// Global Student & Staff directory registries
const initialUsers = [
  { name: "Siddharth Singh (Sandbox)", email: "siddharth@sin.education", role: "SuperAdmin", campus: "SIN Global" },
  { name: "Amit Sharma", email: "amit.sharma@jiet.edu", role: "Faculty", campus: "JIET Jodhpur" },
  { name: "Priya Patel", email: "priya.patel@mits.edu", role: "Student", campus: "MITS Gwalior" },
  { name: "Rahul Verma", email: "rahul.verma@nitr.edu", role: "Admin", campus: "NIT Rajasthan" },
  { name: "Sunita Rao", email: "sunita.canteen@jiet.edu", role: "Canteen Staff", campus: "JIET Jodhpur" },
  { name: "Vikram Singh", email: "vikram.bus@mits.edu", role: "Bus Driver", campus: "MITS Gwalior" },
  { name: "Sneha Reddy", email: "sneha.gym@jiet.edu", role: "Gym Manager", campus: "JIET Jodhpur" },
  { name: "Manish Gupta", email: "manish.director@mits.edu", role: "Director", campus: "MITS Gwalior" },
  { name: "Kunal Sen", email: "kunal.warden@nitr.edu", role: "Warden", campus: "NIT Rajasthan" }
];

// Module data
const moduleData = [
  { id: "core", name: "Campus Core", desc: "Core student registry, class tracking, identity engines, and multi-tenant domain mapping." },
  { id: "canteen", name: "Canteen", desc: "Real-time biometric pre-orders, digital wallet ticketing, hygiene auditing, and menu scheduling." },
  { id: "fitzone", name: "FitZone", desc: "Gym state scanner, biometric check-in, occupancy tracker, and wellness telemetry analytics." },
  { id: "events", name: "Events", desc: "Academics symposium platform, check-in gates, calendar automation, and smart reminders." },
  { id: "hostel", name: "Hostel", desc: "Digital warden logs, room allocation engine, real-time entry monitoring, and utility ticketing." },
  { id: "library", name: "Library Plus", desc: "Intelligent RFID cataloging, automatic fine tracker, reservation queues, and digital access passes." },
  { id: "transport", name: "Transport", desc: "GPS campus bus telemetry tracker, geo-fenced route monitoring, and driver manifest sync." },
  { id: "gate", name: "Gate", desc: "Biometric perimeter terminal management, offline-buffered entry logs, and guest authorizations." },
  { id: "dashboard", name: "Director Dashboard", desc: "Full aggregate leadership intelligence, ROI reports, sensory graphs, and financial logs." },
  { id: "chatbot", name: "AI Chatbot", desc: "Google Gemini conversational assistant, real-time student Q&A, and workflow co-pilot." }
];

const rolesList = ["Student", "Faculty", "Admin", "Canteen Staff", "Bus Driver", "Gym Manager", "Event Coordinator", "Warden", "Librarian", "Parent", "Director"];

export default function SuperAdminDashboard({ userEmail, theme, setTheme, onLogout }: SuperAdminDashboardProps) {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<"global" | "profile">("global");
  const [consoleInnerTab, setConsoleInnerTab] = useState<"tenants" | "toggles" | "permissions">("tenants");

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("iris_superadmin_theme");
    if (saved) return saved === "dark";
    return theme === "dark" || !theme || theme === "";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
      localStorage.setItem("iris_superadmin_theme", "dark");
      if (setTheme) setTheme("dark");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
      localStorage.setItem("iris_superadmin_theme", "light");
      if (setTheme) setTheme("light");
    }
  }, [isDark, setTheme]);

  const cardClass = `rounded-[12px] border backdrop-blur-[12px] transition-all duration-300 ${
    isDark 
      ? "bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.12)] text-slate-100" 
      : "bg-[rgba(91,20,183,0.05)] border-[rgba(91,20,183,0.15)] text-[#4B4B6B]"
  }`;

  const textTitle = isDark ? "text-white" : "text-[#1A004B]";
  const textBody = isDark ? "text-slate-400" : "text-[#4B4B6B]";

  // Toast Notification System
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });
  const triggerToast = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };



  // Tenants lists
  const [campuses, setCampuses] = useState(initialCampuses);
  const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
  const [newCampusName, setNewCampusName] = useState("");
  const [newCampusEmail, setNewCampusEmail] = useState("");
  const [newCampusType, setNewCampusType] = useState("University");
  const [newCampusPlan, setNewCampusPlan] = useState("Enterprise");

  // Global Directory Search Query inside Tenants Tab
  const [dirSearchQuery, setDirSearchQuery] = useState("");

  // Feature Toggles state
  const [globalToggles, setGlobalToggles] = useState<Record<string, boolean>>({
    core: true, canteen: true, fitzone: true, events: true, hostel: true,
    library: true, transport: true, gate: true, dashboard: true, chatbot: true
  });
  const [pendingToggleModule, setPendingToggleModule] = useState<{ id: string; name: string } | null>(null);

  // Dynamic Permissions matrix state
  const [permMatrix, setPermMatrix] = useState<Record<string, Record<string, number>>>(() => {
    const initialState: Record<string, Record<string, number>> = {};
    rolesList.forEach(role => {
      initialState[role] = {};
      moduleData.forEach(mod => {
        if (role === "Director" || role === "Admin") {
          initialState[role][mod.id] = 2; // Edit
        } else if (role === "Student" && ["core", "canteen", "fitzone", "events", "library"].includes(mod.id)) {
          initialState[role][mod.id] = 1; // View
        } else if (role === "Canteen Staff" && mod.id === "canteen") {
          initialState[role][mod.id] = 2;
        } else if (role === "Bus Driver" && mod.id === "transport") {
          initialState[role][mod.id] = 2;
        } else if (role === "Warden" && mod.id === "hostel") {
          initialState[role][mod.id] = 2;
        } else if (role === "Librarian" && mod.id === "library") {
          initialState[role][mod.id] = 2;
        } else {
          initialState[role][mod.id] = 0; // None
        }
      });
    });
    return initialState;
  });

  const cyclePermission = (role: string, moduleId: string) => {
    setPermMatrix(prev => {
      const current = prev[role]?.[moduleId] ?? 0;
      const next = (current + 1) % 3;
      return {
        ...prev,
        [role]: {
          ...prev[role],
          [moduleId]: next
        }
      };
    });
    triggerToast(`Configured ${role} permission state for ${moduleId.toUpperCase()}`);
  };

  // User search logic
  const filteredUsers = initialUsers.filter(u => {
    const term = dirSearchQuery.toLowerCase();
    return u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term) || u.role.toLowerCase().includes(term);
  });

  // Provision campus submission
  const handleCreateCampus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampusName.trim() || !newCampusEmail.trim()) {
      alert("Please fill in institutional credentials.");
      return;
    }
    const newlyCreated = {
      id: `CAMP-${Math.floor(100 + Math.random() * 900)}`,
      name: newCampusName.trim(),
      email: newCampusEmail.trim(),
      type: newCampusType,
      plan: newCampusPlan,
      status: "Active"
    };
    setCampuses(prev => [...prev, newlyCreated]);
    setNewCampusName("");
    setNewCampusEmail("");
    setIsSlideoverOpen(false);
    triggerToast(`Tenant Instance ${newCampusName} successfully provisioned!`);
  };

  // Suspend or Activate Campus
  const toggleCampusStatus = (id: string) => {
    setCampuses(prev => prev.map(c => {
      if (c.id === id) {
        const nextStatus = c.status === "Active" ? "Inactive" : "Active";
        triggerToast(`${c.name} instance is now ${nextStatus.toUpperCase()}`);
        return { ...c, status: nextStatus };
      }
      return c;
    }));
  };

  // Toggle Global module switch
  const handleToggleModuleSw = (modId: string, modName: string) => {
    const isCurrentlyOn = globalToggles[modId];
    if (isCurrentlyOn) {
      setPendingToggleModule({ id: modId, name: modName });
    } else {
      setGlobalToggles(prev => ({ ...prev, [modId]: true }));
      triggerToast(`Globally Enabled ${modName} Module.`);
    }
  };

  const confirmToggleOff = () => {
    if (pendingToggleModule) {
      setGlobalToggles(prev => ({ ...prev, [pendingToggleModule.id]: false }));
      triggerToast(`Disabled module '${pendingToggleModule.name}' globally for all campuses.`);
      setPendingToggleModule(null);
    }
  };

  // Profile data states
  const profName = "Siddharth Singh (Sandbox)";
  const profEmail = "siddharth@sin.education";
  const profInst = "SIN Institute of Engineering & Technology (SIET)";
  const [profTab, setProfTab] = useState<"overview" | "security" | "preferences">("overview");

  // Profile security keys state & preferences
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [prefNotify, setPrefNotify] = useState(true);
  const [prefZone, setPrefZone] = useState("UTC+5:30 (India Standard Time)");

  return (
    <div 
      style={{ background: isDark ? "radial-gradient(circle at center, #0D0020 0%, #000000 100%)" : "#F8F5FF" }}
      className={`min-h-screen font-sans flex flex-col relative overflow-hidden select-none transition-all duration-300 ${
        isDark ? "text-slate-100" : "text-[#4B4B6B]"
      }`}
    >
      
      {/* Custom sleek scrollbar override */}
      <style>{`
        ::-webkit-scrollbar {
          width: 6px !important;
          height: 6px !important;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #5B14B7, #8A2BE2) !important;
          border-radius: 9999px !important;
        }
        ::-webkit-scrollbar-track {
          background: ${isDark ? "rgba(13, 0, 32, 0.5)" : "rgba(91, 20, 183, 0.05)"} !important;
        }
      `}</style>

      {/* Background Neon Glowing Points */}
      {isDark && (
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-radial-gradient from-purple-950/20 via-black to-black opacity-100" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:32px_42px] opacity-25" />
        </div>
      )}

      {/* TOP HEADER BAR */}
      <header className={`fixed top-0 left-0 w-full h-[56px] backdrop-blur-md flex items-center justify-between px-4 sm:px-6 z-50 transition-all duration-300 border-b ${
        isDark ? "bg-[#070014]/90 border-white/8" : "bg-[#F8F5FF]/90 border-[#5B14B7]/15"
      }`}>
        <div className="flex items-center gap-3">
          {/* Collapse/Expand Sidebar Trigger button */}
          <button 
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className={`p-1 rounded transition-colors ${
              isDark ? "bg-white/5 hover:bg-white/10 text-white/70 hover:text-white" : "bg-purple-900/5 hover:bg-purple-900/10 text-slate-700 hover:text-[#8A2BE2]"
            }`}
            title="Toggle Sidebar"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${!sidebarExpanded ? 'rotate-180' : ''}`} />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <IrisLogo className="h-9 w-9" />
            <span className="font-orbitron font-extrabold text-[#8A2BE2] text-lg tracking-wider hidden sm:inline-block">
              IRIS <span className={isDark ? "text-white font-light" : "text-[#1A004B] font-light"}>365</span>
            </span>
          </div>


        </div>

        {/* Header Right elements */}
        <div className="flex items-center gap-3">
          {/* Refresh Action */}
          <button 
            onClick={() => {
              triggerToast("Synchronizing tenant cluster instances...");
            }}
            className={`p-1.5 rounded-lg transition-colors ${
              isDark 
                ? "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#8A2BE2]" 
                : "bg-purple-900/5 hover:bg-purple-900/10 text-slate-700 hover:text-[#8A2BE2]"
            }`}
            title="Synchronize Database Nodes"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>

          {/* Light / Dark Mode Toggle button */}
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-1.5 rounded-lg transition-colors ${
              isDark 
                ? "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#8A2BE2]" 
                : "bg-purple-900/5 hover:bg-purple-900/10 text-slate-700 hover:text-[#8A2BE2]"
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Provision Campus Action */}
          <button 
            onClick={() => setIsSlideoverOpen(true)}
            className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-white border border-purple-500/20 shadow-md shadow-purple-950/20 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Provision Campus</span>
          </button>
        </div>
      </header>

      {/* COMPONENT BODY */}
      <div className="flex-1 flex pt-[56px] relative z-10 w-full min-h-screen">
        
        {/* SIDEBAR NAVIGATION: strictly contains Global Console and Profile items */}
        <aside 
          id="super-sidebar"
          style={{ width: sidebarExpanded ? "220px" : "64px" }}
          className={`fixed left-0 top-[56px] bottom-0 z-40 border-r flex flex-col justify-between transition-all duration-300 overflow-y-auto overflow-x-hidden pt-4 hidden md:flex ${
            isDark ? "bg-[#0D0020]/95 border-[#8A2BE2]/20" : "bg-[#F8F5FF]/95 border-[#5B14B7]/20"
          }`}
        >
          <div className={`px-4 mb-4 flex flex-col transition-all duration-300 ${!sidebarExpanded ? 'opacity-0 scale-90' : 'opacity-100'}`}>
            <div className="flex items-center gap-2 text-[#8A2BE2]">
              <Shield className="w-4 h-4" />
              <span className={`font-orbitron font-bold text-xs tracking-widest uppercase ${isDark ? "text-white" : "text-[#1A004B]"}`}>Super Admin</span>
            </div>
            <span className={`text-[9px] font-medium tracking-wider mt-1 uppercase ${isDark ? "text-slate-500" : "text-[#4B4B6B]/70"}`}>IRIS DEV TEAM</span>
          </div>

          <nav className="flex-1 space-y-1.5 px-2">
            {[
              { id: "global", label: "Global Console", icon: Layout },
              { id: "profile", label: "Profile", icon: Users },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    if (item.id === "global") {
                      setConsoleInnerTab("tenants");
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wider transition-all duration-300 relative cursor-pointer ${
                    isActive 
                      ? "bg-[rgba(91,20,183,0.2)] text-white border-l-[3px] border-[#8A2BE2] pl-2" 
                      : isDark ? "text-slate-400 hover:bg-white/5 hover:text-white" : "text-[#4B4B6B] hover:bg-purple-900/5 hover:text-[#8A2BE2]"
                  }`}
                  title={item.label}
                >
                  <Icon className={`w-4 h-4 transition-transform ${isActive ? 'scale-110 text-[#8A2BE2]' : 'text-slate-400'}`} />
                  {sidebarExpanded && <span className={isActive ? "font-bold" : ""}>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {/* Footer User Profile Summary info */}
          <div className={`p-3 border-t flex flex-col justify-center ${isDark ? "border-white/6" : "border-[#5B14B7]/15"}`}>
            {sidebarExpanded ? (
              <div className="mb-2 text-left px-1">
                <p className={`text-[11px] font-bold truncate ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>{profName}</p>
                <p className="text-[9px] text-[#8A2BE2] truncate">{profEmail}</p>
              </div>
            ) : (
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center mb-2 mx-auto text-[9px] font-bold ${
                isDark ? "bg-[#1A0033] border-white/5 text-[#8A2BE2]" : "bg-purple-900/5 border-[#5B14B7]/15 text-[#5B14B7]"
              }`}>S</div>
            )}
            <button 
              onClick={onLogout}
              className="w-full text-left flex items-center gap-2 p-1.5 rounded hover:bg-red-500/10 text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              {sidebarExpanded && <span>Exit Console</span>}
            </button>
          </div>
        </aside>

        {/* MOBILE HORIZONTAL NAVIGATION */}
        <div className={`md:hidden fixed top-[56px] left-0 right-0 h-[46px] border-b z-40 overflow-x-auto whitespace-nowrap flex items-center px-4 scrollbar-hidden transition-all duration-300 ${
          isDark ? "bg-[#070014]/95 border-[#8A2BE2]/15" : "bg-[#F8F5FF]/95 border-[#5B14B7]/15"
        }`}>
          {[
            { id: "global", label: "Global Console" },
            { id: "profile", label: "Profile" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-block px-4 py-1.5 text-[11px] font-bold tracking-widest uppercase mr-2.5 rounded-lg transition-all ${
                activeTab === tab.id 
                  ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white" 
                  : isDark ? "bg-white/5 text-slate-400 hover:bg-white/10" : "bg-purple-900/5 text-slate-600 hover:bg-purple-900/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button 
            onClick={onLogout}
            className="inline-block ml-auto px-3 py-1.5 text-[11px] font-bold tracking-widest uppercase bg-red-500/10 text-red-400 rounded-lg whitespace-nowrap hover:bg-red-500/20 transition-all"
          >
            Logout
          </button>
        </div>

        {/* MAIN DISPLAY CONTENT AREA */}
        <main 
          style={{ 
            marginLeft: sidebarExpanded ? "220px" : "64px",
            scrollbarWidth: "thin",
          }}
          className="flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300 overflow-y-auto overflow-x-hidden select-text z-10 w-full ml-[0px] md:ml-[220px] mt-[46px] md:mt-[0px]"
        >
          
          {/* ================= SECTION 1: GLOBAL CONSOLE ================= */}
          {activeTab === "global" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className={`font-orbitron font-extrabold text-[1.6rem] tracking-tight ${textTitle}`}>
                    Global System Admin Console
                  </h1>
                  <p className={`text-[0.85rem] font-light mt-1 ${textBody}`}>
                    Manage campuses, feature toggles, and role-based permissions across all tenants.
                  </p>
                </div>
                
                {/* Sync & Provision Campus in Header section */}
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button 
                    onClick={() => {
                      triggerToast("Checking connection pool status for all active shards...");
                    }}
                    className={`p-2 rounded-lg border transition-all cursor-pointer ${
                      isDark 
                        ? "bg-white/5 hover:bg-white/10 text-[#8A2BE2] border-white/5" 
                        : "bg-purple-900/5 hover:bg-purple-900/10 text-[#5B14B7] border-[#5B14B7]/10"
                    }`}
                    title="Audit Database Status"
                  >
                    <RefreshCcw className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setIsSlideoverOpen(true)}
                    className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg flex items-center gap-1.5 text-white border border-[#8A2BE2]/20 shadow-lg shadow-purple-950/20 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Provision Campus
                  </button>
                </div>
              </div>

              {/* THREE CONSOLE INNER TABS exactly as requested */}
              <div className={`flex gap-2 p-1 backdrop-blur-md rounded-xl max-w-fit border ${
                isDark ? "bg-white/5 border-white/10" : "bg-purple-900/5 border-[#5B14B7]/10"
              }`}>
                {[
                  { id: "tenants", label: "Tenants", icon: Building },
                  { id: "toggles", label: "Feature Toggles", icon: ToggleRight },
                  { id: "permissions", label: "Role Permissions", icon: ShieldCheck },
                ].map(tab => {
                  const TabIcon = tab.icon;
                  const isActive = consoleInnerTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setConsoleInnerTab(tab.id as any)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all font-orbitron cursor-pointer ${
                        isActive 
                          ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white border border-purple-500/30 shadow-md shadow-purple-950/20" 
                          : isDark ? "bg-white/5 border border-white/8 text-slate-400 hover:text-white" : "bg-white border border-[#5B14B7]/15 text-[#4B4B6B] hover:text-[#5B14B7]"
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* TAB CONTENT 1: TENANTS */}
              {consoleInnerTab === "tenants" && (
                <div className="space-y-6">
                  
                  {/* FOUR STAT CARDS AT TOP */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Card 1: Total Campuses */}
                    <div className={`${cardClass} p-5 flex items-center gap-4 relative overflow-hidden`}>
                      <div className="p-3 bg-[#8A2BE2]/10 text-[#8A2BE2] rounded-xl border border-[#8A2BE2]/15">
                        <Building className="w-6 h-6" />
                      </div>
                      <div>
                        <p className={`text-[10px] tracking-wider uppercase font-bold ${textBody}`}>Total Campuses</p>
                        <p className={`font-orbitron font-extrabold text-2xl mt-0.5 ${textTitle}`}>
                          {campuses.length}
                        </p>
                      </div>
                    </div>

                    {/* Card 2: Global Users */}
                    <div className={`${cardClass} p-5 flex items-center gap-4 relative overflow-hidden`}>
                      <div className="p-3 bg-[#8A2BE2]/10 text-[#8A2BE2] rounded-xl border border-[#8A2BE2]/15">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <p className={`text-[10px] tracking-wider uppercase font-bold ${textBody}`}>Global Users</p>
                        <p className={`font-orbitron font-extrabold text-2xl mt-0.5 ${textTitle}`}>1,247</p>
                      </div>
                    </div>

                    {/* Card 3: Total Fee Payments */}
                    <div className={`${cardClass} p-5 flex items-center gap-4 relative overflow-hidden`}>
                      <div className="p-3 bg-[#8A2BE2]/10 text-[#8A2BE2] rounded-xl border border-[#8A2BE2]/15">
                        <Wallet className="w-6 h-6" />
                      </div>
                      <div>
                        <p className={`text-[10px] tracking-wider uppercase font-bold ${textBody}`}>Total Fee Payments</p>
                        <p className={`font-orbitron font-extrabold text-2xl mt-0.5 ${textTitle}`}>₹12,84,500</p>
                      </div>
                    </div>

                    {/* Card 4: RLS Policy Security */}
                    <div className={`${cardClass} p-5 flex items-center gap-4 relative overflow-hidden`}>
                      <div className="p-3 bg-[#8A2BE2]/10 text-[#8A2BE2] rounded-xl border border-[#8A2BE2]/15">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <p className={`text-[10px] tracking-wider uppercase font-bold ${textBody}`}>RLS Policy Security</p>
                        <p className="font-orbitron font-bold text-green-400 text-xs mt-1.5 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> Active & Hardened
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Campus Instances Directory */}
                  <div className={`${cardClass} p-6`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <h2 className={`font-orbitron font-bold text-sm tracking-wider ${textTitle}`}>Campus Instances Directory</h2>
                        <p className={`text-[11px] mt-0.5 ${textBody}`}>Manage institution tenants, subscription tiers, and activation status.</p>
                      </div>
                      <button 
                        onClick={() => setIsSlideoverOpen(true)}
                        className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg flex items-center gap-1 transition-all text-white border border-[#8A2BE2]/20 shadow-md shadow-purple-950/25 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-white" />
                        Add New Campus
                      </button>
                    </div>

                    {/* Campus instances table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className={`border-b text-[10px] uppercase tracking-widest ${
                            isDark ? "border-white/8 text-slate-400" : "border-[#5B14B7]/15 text-[#4B4B6B]/80"
                          }`}>
                            <th className="py-2.5">Campus Name</th>
                            <th className="py-2.5">Email</th>
                            <th className="py-2.5">Type</th>
                            <th className="py-2.5">Plan</th>
                            <th className="py-2.5">Status</th>
                            <th className="py-2.5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {campuses.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="py-6 text-center text-xs text-slate-500 italic">
                                Loading...
                              </td>
                            </tr>
                          ) : (
                            campuses.map(c => (
                              <tr key={c.id} className={`border-b transition-colors ${
                                isDark ? "border-white/5 hover:bg-white/5" : "border-[#5B14B7]/10 hover:bg-purple-900/2"
                              }`}>
                                <td className={`py-3 font-orbitron font-bold text-xs ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>{c.name}</td>
                                <td className="py-3 text-xs">{c.email}</td>
                                <td className="py-3 text-xs">{c.type}</td>
                                <td className="py-3 text-xs">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                    c.plan === "Enterprise" 
                                      ? "bg-purple-950/40 text-purple-400 border border-[#8A2BE2]/25" 
                                      : "bg-blue-950/40 text-blue-300 border border-blue-500/20"
                                  }`}>
                                    {c.plan}
                                  </span>
                                </td>
                                <td className="py-3 text-xs">
                                  <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                    c.status === "Active" 
                                      ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                                  }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${c.status === "Active" ? "bg-green-400" : "bg-red-400"}`} />
                                    {c.status}
                                  </span>
                                </td>
                                <td className="py-3 text-xs text-right">
                                  <div className="flex gap-2 justify-end">
                                    <button 
                                      onClick={() => toggleCampusStatus(c.id)}
                                      className={`px-3 py-1 rounded-full font-bold text-[9px] uppercase tracking-wider transition-all border cursor-pointer ${
                                        c.status === "Active" 
                                          ? "bg-[#E31837]/10 hover:bg-[#E31837]/20 text-[#E31837] border-[#E31837]/20" 
                                          : "bg-[#10B981]/10 hover:bg-[#10B981]/20 text-[#10B981] border-[#10B981]/20"
                                      }`}
                                    >
                                      {c.status === "Active" ? "Suspend" : "Activate"}
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* TWO MODULE COLUMNS: Directory on Left, DB Compliances on Right */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Column 1: Global Directory Search */}
                    <div className={`lg:col-span-8 ${cardClass} p-6`}>
                      <div className="mb-4">
                        <h2 className={`font-orbitron font-bold text-sm tracking-wider ${textTitle}`}>Global Directory Search</h2>
                        <p className={`text-[11px] mt-0.5 ${textBody}`}>Filter unified system records across all sharded accounts.</p>
                      </div>

                      {/* Search Input */}
                      <div className="relative mb-4">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                        <input 
                          type="text" 
                          value={dirSearchQuery}
                          onChange={(e) => setDirSearchQuery(e.target.value)}
                          placeholder="Search by name, role, email..." 
                          className={`w-full border rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none transition-all ${
                            isDark 
                              ? "bg-[#110527] border-white/10 text-white focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25" 
                              : "bg-white border-[#5B14B7]/15 text-[#1A004B] focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25"
                          }`}
                        />
                      </div>

                      {/* Results Table */}
                      <div className="overflow-x-auto max-h-[200px] overflow-y-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className={`border-b text-[9px] uppercase tracking-wider ${
                              isDark ? "border-white/8 text-slate-400" : "border-[#5B14B7]/15 text-[#4B4B6B]/80"
                            }`}>
                              <th className="py-2">Name</th>
                              <th className="py-2">Email</th>
                              <th className="py-2">Role</th>
                              <th className="py-2">Institution</th>
                              <th className="py-2 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredUsers.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="py-4 text-center text-xs text-slate-500 italic">No matching accounts.</td>
                              </tr>
                            ) : (
                              filteredUsers.map((user, i) => (
                                <tr key={i} className={`border-b transition-colors ${
                                  isDark ? "border-white/5 hover:bg-white/5" : "border-[#5B14B7]/10 hover:bg-purple-900/2"
                                }`}>
                                  <td className={`py-2.5 text-xs font-bold ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>{user.name}</td>
                                  <td className="py-2.5 text-xs">{user.email}</td>
                                  <td className="py-2.5 text-[9px]">
                                    <span className="bg-red-500/10 text-red-300 border border-red-500/10 px-2 py-0.5 rounded font-bold">
                                      {user.role}
                                    </span>
                                  </td>
                                  <td className="py-2.5 text-xs">{user.campus}</td>
                                  <td className="py-2.5 text-xs text-right">
                                    <button 
                                      onClick={() => triggerToast(`Profiling account: ${user.name}`)}
                                      className="text-[9px] font-bold uppercase tracking-wider text-[#8A2BE2] hover:underline cursor-pointer"
                                    >
                                      Inspect
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Column 2: Database Security hardening schemas */}
                    <div className={`lg:col-span-4 ${cardClass} p-6`}>
                      <div className="mb-4">
                        <h2 className={`font-orbitron font-bold text-sm tracking-wider ${textTitle}`}>Database Security</h2>
                        <p className={`text-[11px] mt-0.5 ${textBody}`}>Secure validation badges for logical workspace schemas.</p>
                      </div>

                      <div className="space-y-2">
                        {databaseSchemaTables.map((tbl, idx) => (
                          <div key={idx} className={`flex justify-between items-center p-2.5 rounded-lg border ${
                            isDark ? "bg-[#110527]/80 border-white/5" : "bg-white border-[#5B14B7]/15"
                          }`}>
                            <span className="font-mono text-xs">
                              schema.{tbl}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[8px] font-bold px-2 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                              <Check className="w-2.5 h-2.5" /> Compliant
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB CONTENT 2: GLOBAL FEATURE TOGGLES */}
              {consoleInnerTab === "toggles" && (
                <div className={`${cardClass} p-6`}>
                  <div className="mb-4">
                    <h2 className={`font-orbitron font-bold text-sm tracking-wider ${textTitle}`}>Modular Feature Gates</h2>
                    <p className={`text-[11px] mt-0.5 ${textBody}`}>Shutdown or override granular micro-services inside the entire ecosystem cluster.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {moduleData.map(m => {
                      const isActive = globalToggles[m.id] ?? true;
                      return (
                        <div key={m.id} className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                          isDark ? "bg-[#110427]/80 border-white/5 hover:border-purple-500/10" : "bg-white border-[#5B14B7]/15 hover:border-purple-500/20"
                        }`}>
                          <div className="mr-3">
                            <span className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>{m.name}</span>
                            <span className={`block text-[10px] mt-1 leading-relaxed ${textBody}`}>{m.desc}</span>
                          </div>
                          
                          <button
                            onClick={() => handleToggleModuleSw(m.id, m.name)}
                            className="focus:outline-none outline-none cursor-pointer"
                          >
                            {isActive ? (
                              <ToggleRight className="w-8 h-8 text-[#8A2BE2]" />
                            ) : (
                              <ToggleLeft className="w-8 h-8 text-slate-400" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB CONTENT 3: ROLE PERMISSIONS MATRIX */}
              {consoleInnerTab === "permissions" && (
                <div className={`${cardClass} p-6`}>
                  <div className="mb-4">
                    <h2 className={`font-orbitron font-bold text-sm tracking-wider ${textTitle}`}>Role Permissions Matrix</h2>
                    <p className={`text-[11px] mt-0.5 ${textBody}`}>Click cells to cycle permission levels: None (Gray) → View (Blue) → Edit (Purple).</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className={`border-b text-[11px] font-bold ${isDark ? "border-white/8 text-slate-450" : "border-[#5B14B7]/15 text-[#4B4B6B]"}`}>
                          <th className="py-2 min-w-[120px]">Role / Module</th>
                          {moduleData.map(m => (
                            <th key={m.id} className="py-2 text-[9px] text-center px-1.5">{m.name}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rolesList.map(role => (
                          <tr key={role} className={`border-b transition-colors ${
                            isDark ? "border-white/5 hover:bg-white/2" : "border-[#5B14B7]/10 hover:bg-purple-900/2"
                          }`}>
                            <td className={`py-2.5 font-bold text-xs ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>{role}</td>
                            {moduleData.map(m => {
                              const level = permMatrix[role]?.[m.id] ?? 0;
                              return (
                                <td key={m.id} className="py-2.5 text-center px-1.5">
                                  <button
                                    onClick={() => cyclePermission(role, m.id)}
                                    className={`text-[9px] font-bold px-2 py-0.5 rounded transition-all select-none uppercase tracking-wider min-w-[52px] cursor-pointer ${
                                      level === 2 
                                        ? "bg-purple-500/15 text-purple-400 border border-purple-500/25 shadow-sm" 
                                        : level === 1 
                                        ? "bg-blue-500/15 text-blue-400 border border-blue-500/25" 
                                        : "bg-slate-800/40 text-slate-500 border border-transparent"
                                    }`}
                                  >
                                    {level === 2 ? "Edit" : level === 1 ? "View" : "None"}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ================= SECTION 2: PROFILE ================= */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              
              {/* Profile Header Title with custom left back arrow circle */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setActiveTab("global")}
                  className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                    isDark ? "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border-white/5" : "bg-purple-900/5 hover:bg-purple-900/10 text-slate-600 hover:text-[#8A2BE2] border-[#5B14B7]/15"
                  }`}
                  title="Back to Global Console"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className={`font-orbitron font-extrabold text-[1.6rem] tracking-tight ${textTitle}`}>
                    My Profile
                  </h1>
                  <p className={`text-[0.85rem] font-light ${textBody}`}>
                    Manage your account settings
                  </p>
                </div>
              </div>

              {/* Profile Info & 4 Grid Stats Box */}
              <div className={`relative border rounded-2xl p-6 overflow-hidden transition-all duration-300 ${
                isDark ? "bg-gradient-to-br from-[#1E013A] to-[#070014] border-white/10" : "bg-[#F3EFFF] border-[#5B14B7]/15"
              }`}>
                {isDark && (
                  <div className="absolute top-0 right-0 w-[240px] h-[240px] bg-[#8A2BE2]/10 filter blur-[90px] pointer-events-none rounded-full" />
                )}
                
                {/* Hero avatar & info banner */}
                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                  {/* Square purple background card letter "S" logo */}
                  <div className={`w-20 h-20 rounded-2xl border flex items-center justify-center text-3xl font-orbitron font-extrabold shadow-lg ${
                    isDark ? "bg-[#1A0033] border-[#8A2BE2]/30 text-white" : "bg-white border-[#5B14B7]/30 text-[#8A2BE2]"
                  }`}>
                    S
                  </div>
                  <div className="space-y-1.5 text-left">
                    <h2 className={`font-orbitron font-extrabold text-2xl tracking-tight ${textTitle}`}>{profName}</h2>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 text-[#8A2BE2] text-[10px] uppercase font-sans font-bold tracking-widest">
                      <Shield className="w-3 h-3 text-[#8A2BE2] animate-pulse" /> SuperAdmin
                    </div>
                  </div>
                </div>

                {/* Grid layout containing exactly 4 specific items with labels and mock parameters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-2">
                  {/* Email Box */}
                  <div className={`border p-4 rounded-xl flex items-center gap-3 transition-colors ${
                    isDark ? "bg-[#1C0F35]/40 border-white/5" : "bg-white border-[#5B14B7]/10"
                  }`}>
                    <div className="p-2.5 rounded-lg bg-[#8A2BE2]/15 text-[#8A2BE2]">
                      <Bell className="w-4 h-4 shadow" />
                    </div>
                    <div className="text-left font-sans">
                      <span className={`block text-[9px] uppercase tracking-widest font-sans font-bold ${textBody}`}>Email</span>
                      <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-[#1A004B]"}`}>{profEmail}</span>
                    </div>
                  </div>

                  {/* Institution Box */}
                  <div className={`border p-4 rounded-xl flex items-center gap-3 transition-colors ${
                    isDark ? "bg-[#1C0F35]/40 border-white/5" : "bg-white border-[#5B14B7]/10"
                  }`}>
                    <div className="p-2.5 rounded-lg bg-[#8A2BE2]/15 text-[#8A2BE2]">
                      <Building className="w-4 h-4" />
                    </div>
                    <div className="text-left font-sans">
                      <span className={`block text-[9px] uppercase tracking-widest font-sans font-bold ${textBody}`}>Institution</span>
                      <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-[#1A004B]"}`}>{profInst}</span>
                    </div>
                  </div>

                  {/* Plan Box */}
                  <div className={`border p-4 rounded-xl flex items-center gap-3 transition-colors ${
                    isDark ? "bg-[#1C0F35]/40 border-white/5" : "bg-white border-[#5B14B7]/10"
                  }`}>
                    <div className="p-2.5 rounded-lg bg-[#8A2BE2]/15 text-[#8A2BE2]">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div className="text-left font-sans">
                      <span className={`block text-[9px] uppercase tracking-widest font-sans font-bold ${textBody}`}>Plan</span>
                      <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-[#1A004B]"}`}>Enterprise</span>
                    </div>
                  </div>

                  {/* User ID Box */}
                  <div className={`border p-4 rounded-xl flex items-center gap-3 transition-colors ${
                    isDark ? "bg-[#1C0F35]/40 border-white/5" : "bg-white border-[#5B14B7]/10"
                  }`}>
                    <div className="p-2.5 rounded-lg bg-[#8A2BE2]/15 text-[#8A2BE2]">
                      <Users className="w-4 h-4" />
                    </div>
                    <div className="text-left font-sans">
                      <span className={`block text-[9px] uppercase tracking-widest font-sans font-bold ${textBody}`}>User Id</span>
                      <span className={`text-xs font-mono break-all ${isDark ? "text-white" : "text-[#1A004B]"}`}>b00000000-0000-0000-000000000000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Three Tab switches for profile details */}
              <div className={`flex gap-2 p-1 rounded-xl max-w-fit border ${
                isDark ? "bg-white/5 border-white/10" : "bg-purple-900/5 border-[#5B14B7]/15"
              }`}>
                {[
                  { id: "overview", label: "Overview", icon: Users },
                  { id: "security", label: "Security", icon: Lock },
                  { id: "preferences", label: "Preferences", icon: Settings },
                ].map(tab => {
                  const TabIcon = tab.icon;
                  const isActive = profTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setProfTab(tab.id as any)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all select-none font-orbitron cursor-pointer ${
                        isActive 
                          ? "bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white border border-purple-500/25 shadow-md shadow-purple-950/20" 
                          : isDark ? "text-slate-400 hover:text-white" : "text-[#4B4B6B] hover:text-[#5B14B7]"
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Profile Details dynamic panels */}
              {profTab === "overview" && (
                <div className={`${cardClass} p-6`}>
                  <h3 className={`font-orbitron font-bold text-sm tracking-wider mb-4 border-b pb-2 ${textTitle} ${isDark ? "border-white/5" : "border-[#5B14B7]/10"}`}>Account Details</h3>
                  <div className="space-y-4 text-xs font-sans">
                    <div className={`flex justify-between py-2.5 border-b ${isDark ? "border-white/5 text-slate-350" : "border-[#5B14B7]/10 text-[#4B4B6B]"}`}>
                      <span className={`ml-1 font-medium ${textBody}`}>Full Name</span>
                      <span className={`font-bold mr-1 ${isDark ? "text-slate-100" : "text-[#1A004B]"}`}>Siddharth Singh (Sandbox)</span>
                    </div>
                    <div className={`flex justify-between py-2.5 border-b ${isDark ? "border-white/5 text-slate-350" : "border-[#5B14B7]/10 text-[#4B4B6B]"}`}>
                      <span className={`ml-1 font-medium ${textBody}`}>Email Address</span>
                      <span className={`font-bold mr-1 ${isDark ? "text-slate-100" : "text-[#1A004B]"}`}>{profEmail}</span>
                    </div>
                    <div className={`flex justify-between py-2.5 border-b ${isDark ? "border-white/5 text-slate-350" : "border-[#5B14B7]/10 text-[#4B4B6B]"}`}>
                      <span className={`ml-1 font-medium ${textBody}`}>Role</span>
                      <span className={`font-bold mr-1 ${isDark ? "text-slate-100" : "text-[#1A004B]"}`}>SuperAdmin</span>
                    </div>
                    <div className={`flex justify-between py-2.5 border-b ${isDark ? "border-white/5 text-slate-350" : "border-[#5B14B7]/10 text-[#4B4B6B]"}`}>
                      <span className={`ml-1 font-medium ${textBody}`}>Institution</span>
                      <span className={`font-bold mr-1 ${isDark ? "text-slate-100" : "text-[#1A004B]"}`}>{profInst}</span>
                    </div>
                    <div className={`flex justify-between py-2.5 border-b ${isDark ? "border-white/5 text-slate-350" : "border-[#5B14B7]/10 text-[#4B4B6B]"}`}>
                      <span className={`ml-1 font-medium ${textBody}`}>Plan Tier</span>
                      <span className={`font-bold mr-1 ${isDark ? "text-slate-100" : "text-[#1A004B]"}`}>Enterprise</span>
                    </div>
                    <div className="flex justify-between py-2.5 items-center">
                      <span className={`ml-1 font-medium ${textBody}`}>Account Status</span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-0.5 rounded-full font-bold mr-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Active
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {profTab === "security" && (
                <div className={`${cardClass} p-6 space-y-6`}>
                  <div>
                    <h3 className={`font-orbitron font-bold text-sm tracking-wider mb-4 border-b pb-2 ${textTitle} ${isDark ? "border-white/5" : "border-[#5B14B7]/10"}`}>Reset Password</h3>
                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1.5 font-sans tracking-widest ${textBody}`}>Current Password</label>
                        <input
                          type="password"
                          value={oldPass}
                          onChange={(e) => setOldPass(e.target.value)}
                          placeholder="••••••••••••"
                          className={`w-full border rounded-xl px-4 py-2.5 text-xs outline-none transition-all ${
                            isDark 
                              ? "bg-[#110527] border-white/10 text-white focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25" 
                              : "bg-white border-[#5B14B7]/15 text-[#1A004B] focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25"
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1.5 font-sans tracking-widest ${textBody}`}>New Password</label>
                        <input
                          type="password"
                          value={newPass}
                          onChange={(e) => setNewPass(e.target.value)}
                          placeholder="••••••••••••"
                          className={`w-full border rounded-xl px-4 py-2.5 text-xs outline-none transition-all ${
                            isDark 
                              ? "bg-[#110527] border-white/10 text-white focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25" 
                              : "bg-white border-[#5B14B7]/15 text-[#1A004B] focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25"
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1.5 font-sans tracking-widest ${textBody}`}>Confirm Password</label>
                        <input
                          type="password"
                          value={confirmPass}
                          onChange={(e) => setConfirmPass(e.target.value)}
                          placeholder="••••••••••••"
                          className={`w-full border rounded-xl px-4 py-2.5 text-xs outline-none transition-all ${
                            isDark 
                              ? "bg-[#110527] border-white/10 text-white focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25" 
                              : "bg-white border-[#5B14B7]/15 text-[#1A004B] focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25"
                          }`}
                        />
                      </div>
                      <button
                        onClick={() => {
                          if (!newPass.trim()) {
                            alert("Please describe a secure password.");
                            return;
                          }
                          setOldPass("");
                          setNewPass("");
                          setConfirmPass("");
                          triggerToast("Master account security passcode has been updated!");
                        }}
                        className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg text-white shadow-md border border-[#8A2BE2]/20 cursor-pointer"
                      >
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {profTab === "preferences" && (
                <div className={`${cardClass} p-6 space-y-6`}>
                  <div>
                    <h3 className={`font-orbitron font-bold text-sm tracking-wider mb-4 border-b pb-2 ${textTitle} ${isDark ? "border-white/5" : "border-[#5B14B7]/10"}`}>User Preferences</h3>
                    <div className="space-y-4 max-w-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-[#1A004B]"}`}>Email Notifications</p>
                          <p className={`text-[10px] mt-0.5 font-light ${textBody}`}>Receive global system alerts and automated health checks.</p>
                        </div>
                        <button
                          onClick={() => {
                            setPrefNotify(!prefNotify);
                            triggerToast("Email notifications preference saved.");
                          }}
                          className="bg-transparent border-none outline-none focus:ring-0 focus:outline-none cursor-pointer"
                        >
                          {prefNotify ? (
                            <ToggleRight className="w-8 h-8 text-[#8A2BE2]" />
                          ) : (
                            <ToggleLeft className="w-8 h-8 text-slate-400" />
                          )}
                        </button>
                      </div>

                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1.5 font-sans tracking-widest ${textBody}`}>Dashboard Timezone</label>
                        <select
                          value={prefZone}
                          onChange={(e) => {
                            setPrefZone(e.target.value);
                            triggerToast(`Console timezone synchronized to ${e.target.value}`);
                          }}
                          className={`border text-xs rounded-xl w-full p-2.5 outline-none font-sans ${
                            isDark 
                              ? "bg-slate-900 border-white/10 text-slate-350" 
                              : "bg-white border-[#5B14B7]/15 text-[#4B4B6B]"
                          }`}
                        >
                          <option value="UTC+5:30 (India Standard Time)">UTC+5:30 (India Standard Time)</option>
                          <option value="UTC+0:00 (Greenwich Mean Time)">UTC+0:00 (Greenwich Mean Time)</option>
                          <option value="UTC-8:00 (Pacific Standard Time)">UTC-8:00 (Pacific Standard Time)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

        </main>
      </div>

      {/* SENSORY TOAST NOTIFICATION POPUP */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-[9999] border rounded-xl p-3.5 flex items-center gap-3 shadow-2xl transition-all duration-350 ${
          isDark 
            ? "bg-[#110527] border-[#8A2BE2]/40 shadow-purple-950/45 text-white" 
            : "bg-white border-[#5B14B7]/25 shadow-purple-950/15 text-[#1A004B]"
        } animate-in fade-in slide-in-from-bottom-5 duration-300`}>
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#5B14B7] to-[#8A2BE2] flex items-center justify-center text-white text-[10px] font-bold">
            ✓
          </div>
          <span className="text-xs font-semibold tracking-wide">
            {toast.message}
          </span>
          <button 
            onClick={() => setToast(prev => ({ ...prev, show: false }))}
            className="text-slate-400 hover:text-[#8A2BE2] ml-2 text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* CONFIRM GLOBAL TOGGLE OFF WARNING MODAL */}
      {pendingToggleModule && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
          <div className={`border max-w-sm w-full rounded-2xl p-6 relative overflow-hidden text-center shadow-2xl animate-in zoom-in-95 duration-150 ${
            isDark ? "bg-[#110525] border-[#8A2BE2]/25 shadow-purple-950/40" : "bg-white border-[#5B14B7]/20 shadow-purple-950/15"
          }`}>
            <div className="w-12 h-12 rounded-full bg-red-500/10 text-[#8A2BE2] flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="w-6 h-6 animate-bounce" />
            </div>
            <h2 className={`font-orbitron font-bold text-base tracking-wide ${textTitle}`}>Deactivate Global Feature</h2>
            <p className={`text-xs font-sans mt-2.5 ${textBody}`}>
              Are you sure you want to disable <span className="font-bold text-[#8A2BE2] font-mono">{pendingToggleModule.name}</span> module globally for all campuses?
            </p>
            <div className="flex gap-2.5 mt-6">
              <button 
                onClick={confirmToggleOff}
                className="flex-1 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white tracking-wide hover:opacity-90 transition-all shadow-md cursor-pointer border border-purple-500/15"
              >
                Confirm Deactivate
              </button>
              <button 
                onClick={() => setPendingToggleModule(null)}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors border cursor-pointer ${
                  isDark ? "bg-white/5 hover:bg-white/10 text-slate-300 border-white/6" : "bg-purple-900/5 hover:bg-purple-900/10 text-[#4B4B6B] border-[#5B14B7]/15"
                }`}
              >
                Cancel Action
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SLIDEOVER SIDE PANEL (Ecosystem New Campus Provisioning) */}
      {isSlideoverOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-end z-[9990]">
          <div className="absolute inset-0" onClick={() => setIsSlideoverOpen(false)} />
          <div className={`w-full max-w-md h-full relative border-l p-6 flex flex-col justify-between shadow-2xl transition-all duration-300 animate-in slide-in-from-right duration-300 ${
            isDark ? "bg-[#0D0020]/95 backdrop-blur-md border-[#8A2BE2]/25" : "bg-[#F8F5FF] border-[#5B14B7]/25"
          }`}>
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-orbitron font-extrabold text-[#8A2BE2] text-lg tracking-wide">Provision New Tenant</h3>
                  <p className={`text-[10px] mt-0.5 font-light ${textBody}`}>Instantly spin up immediate verified security database nodes.</p>
                </div>
                <button 
                  onClick={() => setIsSlideoverOpen(false)}
                  className={`p-1 rounded-full transition-colors ${
                    isDark ? "bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white" : "bg-purple-900/5 hover:bg-purple-900/10 text-slate-600 hover:text-[#5B14B7]"
                  }`}
                >
                  <X className="w-5 h-5 align-middle" />
                </button>
              </div>

              <form onSubmit={handleCreateCampus} className="space-y-4 font-sans text-left">
                <div>
                  <label className={`text-[10px] font-bold uppercase block mb-1.5 tracking-widest font-mono ${textBody}`}>Campus Name</label>
                  <input 
                    type="text" 
                    required
                    value={newCampusName}
                    onChange={(e) => setNewCampusName(e.target.value)}
                    placeholder="e.g. JIET Jodhpur" 
                    className={`w-full border text-xs rounded-xl px-4 py-3 outline-none ${
                      isDark 
                        ? "bg-[#110527] border-white/10 focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25 text-white" 
                        : "bg-white border-[#5B14B7]/15 focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25 text-[#1A004B]"
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-[10px] font-bold uppercase block mb-1.5 tracking-widest font-mono ${textBody}`}>Administrator Email</label>
                  <input 
                    type="email" 
                    required
                    value={newCampusEmail}
                    onChange={(e) => setNewCampusEmail(e.target.value)}
                    placeholder="admin@institution.edu" 
                    className={`w-full border text-xs rounded-xl px-4 py-3 outline-none ${
                      isDark 
                        ? "bg-[#110527] border-white/10 focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25 text-white" 
                        : "bg-white border-[#5B14B7]/15 focus:border-[#8A2BE2]/50 focus:ring-1 focus:ring-[#8A2BE2]/25 text-[#1A004B]"
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-[10px] font-bold uppercase block mb-1.5 tracking-widest font-mono ${textBody}`}>Category Type</label>
                  <select 
                    value={newCampusType}
                    onChange={(e) => setNewCampusType(e.target.value)}
                    className={`w-full border rounded-xl px-4 py-3 text-xs outline-none font-sans ${
                      isDark ? "bg-slate-950 border-white/10 text-white" : "bg-white border-[#5B14B7]/15 text-[#4B4B6B]"
                    }`}
                  >
                    <option value="University">University</option>
                    <option value="College">College</option>
                    <option value="School">School</option>
                  </select>
                </div>

                <div>
                  <label className={`text-[10px] font-bold uppercase block mb-1.5 tracking-widest font-mono ${textBody}`}>License Subscription Tier</label>
                  <select 
                    value={newCampusPlan}
                    onChange={(e) => setNewCampusPlan(e.target.value)}
                    className={`w-full border rounded-xl px-4 py-3 text-xs outline-none font-sans ${
                      isDark ? "bg-slate-950 border-white/10 text-white" : "bg-white border-[#5B14B7]/15 text-[#4B4B6B]"
                    }`}
                  >
                    <option value="Enterprise">Enterprise License</option>
                    <option value="Pro">Pro License</option>
                    <option value="Free">Developer Sandbox</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-3 text-xs font-bold bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white rounded-xl uppercase tracking-widest shadow-md hover:opacity-95 transition-all border border-purple-500/15 cursor-pointer"
                  >
                    Initiate Partition Setup
                  </button>
                </div>
              </form>
            </div>

            <div className={`p-3 rounded-xl border text-[10px] leading-relaxed flex gap-2.5 items-start font-sans duration-300 ${
              isDark ? "bg-purple-500/5 border-purple-500/10 text-purple-400" : "bg-purple-900/5 border-[#5B14B7]/15 text-[#5B14B7]"
            }`}>
              <Shield className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Tenant activation creates security partitioned database schemas in postgres under cryptographically isolated row-level policies.
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
