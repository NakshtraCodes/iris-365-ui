import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Clock, Search, Bell, Menu, ChevronLeft, ChevronRight, LayoutDashboard,
  Navigation, Radio, ShieldAlert, Check, ArrowRight, CornerDownRight, AlertCircle,
  Phone, User, Settings, Power, HelpCircle, Save, TrafficCone, Compass,
  Sun, Moon
} from "lucide-react";

interface BusDriverDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

interface StatusUpdate {
  time: string;
  status: "On Time" | "Delayed" | "Breakdown" | "Traffic Jam";
  note?: string;
}

export default function BusDriverDashboard({
  userEmail,
  theme,
  setTheme,
  onLogout
}: BusDriverDashboardProps) {
  // Navigation State
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Clock state
  const [currentTime, setCurrentTime] = useState<string>("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Toast Alerts State
  const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "danger" | "warning" }>({
    show: false,
    message: "",
    type: "success"
  });

  const triggerToast = (msg: string, type: "success" | "danger" | "warning" = "success") => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  // SOS Emergency Trigger State
  const [sosActive, setSosActive] = useState<boolean>(false);
  const handleToggleSos = () => {
    const nextState = !sosActive;
    setSosActive(nextState);
    if (nextState) {
      triggerToast("🚨 CRITICAL SOS TRANSMITTED! Response team and Emergency Services dispatched.", "danger");
    } else {
      triggerToast("SOS Signal cleared. Operations returning to normal telemetry.", "success");
    }
  };

  // Bus driver specifics
  const driverProfile = {
    name: "Arthur Curry",
    role: "Bus Driver",
    busNumber: "DL-1PA-8930",
    routeCode: "Line Route A",
    routeName: "Downtown Transit Shuttle",
    avgSpeed: "42 km/h",
    passengers: 14,
    stopsCount: "4 / 8 Completed"
  };

  // "MY TRIP" State variables
  const [locationSharing, setLocationSharing] = useState<boolean>(true);
  const [currentStatus, setCurrentStatus] = useState<"On Time" | "Delayed" | "Breakdown" | "Traffic Jam">("On Time");
  const [currentStatusNote, setCurrentStatusNote] = useState<string>("");

  // Delay & Traffic Form States
  const [tempStatus, setTempStatus] = useState<"On Time" | "Delayed" | "Breakdown" | "Traffic Jam" | null>(null);
  const [estimatedDelay, setEstimatedDelay] = useState<string>("10 mins");
  const [delayNote, setDelayNote] = useState<string>("");

  // Breakdown Form States
  const [issueType, setIssueType] = useState<string>("Engine Issue");
  const [breakdownNote, setBreakdownNote] = useState<string>("");

  // Status History Logs State (Starts with default logs)
  const [statusHistory, setStatusHistory] = useState<StatusUpdate[]>([
    { time: "7:15 AM", status: "On Time", note: "Trip started" }
  ]);

  // Handle setting status to On Time
  const handleSetOnTime = () => {
    setCurrentStatus("On Time");
    setCurrentStatusNote("");
    setTempStatus(null);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setStatusHistory(prev => [
      { time: timeString, status: "On Time", note: "On Time" },
      ...prev
    ]);
    
    triggerToast("Status updated — On Time ✓", "success");
  };

  // Handle clicking Status buttons
  const handleStatusButtonClick = (status: "On Time" | "Delayed" | "Breakdown" | "Traffic Jam") => {
    if (status === "On Time") {
      handleSetOnTime();
    } else {
      setTempStatus(status);
      // Reset inputs
      setDelayNote("");
      setBreakdownNote("");
    }
  };

  // Submit Delayed or Traffic Jam status
  const handleUpdateDelayOrTrafficStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempStatus) return;

    const noteText = `${estimatedDelay} delayed${delayNote.trim() ? " — " + delayNote.trim() : ""}`;
    setCurrentStatus(tempStatus);
    setCurrentStatusNote(noteText);

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setStatusHistory(prev => [
      { time: timeString, status: tempStatus, note: noteText },
      ...prev.slice(0, 5) // Last 3 to 5 logs
    ]);

    triggerToast(`Status updated: ${tempStatus === "Traffic Jam" ? "Traffic Jam" : "Delayed by " + estimatedDelay} ✓`, "warning");
    setTempStatus(null);
  };

  // Submit Breakdown status
  const handleUpdateBreakdownStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempStatus) return;

    const noteText = `${issueType}${breakdownNote.trim() ? " — " + breakdownNote.trim() : ""}`;
    setCurrentStatus(tempStatus);
    setCurrentStatusNote(noteText);

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setStatusHistory(prev => [
      { time: timeString, status: tempStatus, note: noteText },
      ...prev.slice(0, 5)
    ]);

    triggerToast("Transport Admin notified ✓", "danger");
    setTempStatus(null);
  };

  // Status color pill mapper
  const getStatusDisplayStats = (status: "On Time" | "Delayed" | "Breakdown" | "Traffic Jam") => {
    switch (status) {
      case "On Time":
        return { label: "On Time", colorClass: "text-[#10B981]", bgClass: "bg-[#10B981]/10 border-[#10B981]/30", icon: "🟢" };
      case "Delayed":
        return { label: "Delayed", colorClass: "text-[#FF8C00]", bgClass: "bg-[#FF8C00]/10 border-[#FF8C00]/30", icon: "🟡" };
      case "Breakdown":
        return { label: "Breakdown", colorClass: "text-[#E31837]", bgClass: "bg-[#E31837]/10 border-[#E31837]/30", icon: "🔴" };
      case "Traffic Jam":
        return { label: "Traffic Jam", colorClass: "text-[#004BDB]", bgClass: "bg-[#004BDB]/10 border-[#004BDB]/30", icon: "🔵" };
    }
  };

  const statusMeta = getStatusDisplayStats(currentStatus);

  return (
    <div className="relative min-h-screen bg-[#070114] text-[#E2E8F0] font-sans flex flex-col z-30 selection:bg-indigo-600/30">
      
      {/* Dynamic Toast Window notifications */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-[999] p-4 rounded-xl border bg-[#0E0025]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 animate-slide-in max-w-sm">
          <div className="w-2.5 h-10 rounded bg-indigo-500 shrink-0" />
          <p className="text-xs font-mono text-gray-200">{toast.message}</p>
        </div>
      )}

      {/* SOS EMERGENCY ALERT PANEL PULSING STATE */}
      {sosActive && (
        <div className="bg-rose-950/40 border-b border-rose-500/30 py-2.5 px-4 animate-pulse flex items-center justify-between z-50 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="font-bold uppercase tracking-wider text-red-400 font-orbitron">SOS BROADCAST IS CURRENTLY ENGAGED</span>
          </div>
          <button 
            type="button" 
            onClick={handleToggleSos}
            className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-bold font-mono transition-all text-[10px]"
          >
            DISARM SOS SIGNAL
          </button>
        </div>
      )}

      {/* TOP HEADER STATUS BAR */}
      <header className="h-14 border-b border-white/8 bg-[#0E0025]/85 backdrop-blur-md z-[60] px-4 md:px-6 flex items-center justify-between sticky top-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <span className="font-orbitron font-extrabold text-[#E2E8F0] tracking-wider text-sm flex items-center gap-1.5 leading-none">
              IRIS TRANSPORT <span className="bg-gradient-to-r from-blue-400 to-[#004BDB] bg-clip-text text-transparent font-black">DRIVER</span>
              <span className="text-[9px] font-mono text-blue-300 font-bold px-2 py-0.5 rounded border border-blue-500/10 bg-blue-950/20">
                Staff Console
              </span>
            </span>
          </div>
        </div>
      </header>

      {/* COMPLIANT LAYOUT CONTAINER */}
      <div className="flex-1 flex flex-col md:flex-row relative">

        {/* MOBILE HORIZONTAL NAVIGATION CARDS */}
        <div className="flex md:hidden bg-[#0A0019] border-b border-white/8 p-2 overflow-x-auto whitespace-nowrap gap-1 z-50 scrollbar-none sticky top-14">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "trip", label: "My Trip & Status" },
            { id: "emergency", label: "SOS System" },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setTempStatus(null);
              }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeSection === item.id 
                  ? "bg-[#0033A0] border-blue-500 text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* SIDEBAR FOR DESKTOP DRIVER TERMINAL */}
        <aside 
          className={`hidden md:flex flex-col border-r border-white/8 bg-[#050012]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[230px]" : "w-[68px]"
          }`}
        >
          {/* Fold button */}
          <button 
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0D0022] border border-white/8 flex items-center justify-center hover:bg-[#0033A0] hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Nav Items */}
          <nav className="flex-1 py-6 px-3 space-y-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "trip", label: "My Trip & Updates", icon: Navigation },
              { id: "emergency", label: "Emergency Console", icon: ShieldAlert, alert: sosActive },
              { id: "settings", label: "Settings", icon: Settings }
            ].map(item => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setTempStatus(null);
                  }}
                  className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                    isActive 
                      ? "bg-blue-500/10 text-white border border-blue-500/25 font-bold" 
                      : "text-gray-400 hover:text-[#E2E8F0] hover:bg-white/2 border border-transparent"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? "text-blue-400" : "text-gray-400"}`} />
                  {sidebarExpanded && <span className="truncate">{item.label}</span>}
                  
                  {item.alert && sidebarExpanded && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  )}

                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3.5px] bg-[#0033A0] rounded-r-md" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Profile Badge Area */}
          <div className="p-3 border-t border-white/8">
            <div className={`p-2.5 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-700 to-indigo-600 flex items-center justify-center text-white font-extrabold text-[13px] tracking-wide shrink-0">
                AC
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden">
                  <span className="block text-xs font-bold text-[#E2E8F0] truncate">{driverProfile.name}</span>
                  <span className="inline-block mt-0.5 text-[8px] font-mono bg-blue-950 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded uppercase">
                    {driverProfile.role}
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN VISUAL WORKSPACE VIEWPORT */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto z-10 max-w-full">
          <div className="max-w-4xl mx-auto space-y-6">

            {/* ━━━ SECTION 1: DASHBOARD VIEW ━━━ */}
            {activeSection === "dashboard" && (
              <div className="space-y-6 text-left animate-fade-in">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Pilot Operational Center
                  </h2>
                  <p className="text-xs text-gray-400 font-sans mt-0.5 font-light">
                    Monitor telemetry feedback, dispatch active lines status, and handle road issues
                  </p>
                </div>

                {/* TRIP STATUS BANNER (BANNER CRITICAL) */}
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/8 backdrop-blur-md shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="relative flex h-3 w-3 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <div>
                      <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">Trip Segment Live Status</span>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <span className="text-sm font-orbitron font-semibold text-white">Trip in Progress</span>
                        
                        <span className="text-gray-500 text-xs font-mono">·</span>
                        
                        {/* CURRENT BUS CONDITION STATUS PILL next to it */}
                        <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] uppercase tracking-wide font-mono ${statusMeta.bgClass} ${statusMeta.colorClass}`}>
                          <span>{statusMeta.icon}</span>
                          <span>
                            {currentStatus === "On Time" 
                              ? "On Time" 
                              : currentStatus === "Delayed" 
                                ? `Delayed ${currentStatusNote ? " — " + currentStatusNote : ""}` 
                                : currentStatus === "Breakdown"
                                  ? `Breakdown — ${currentStatusNote}`
                                  : `Traffic Jam — ${currentStatusNote}`
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveSection("trip")}
                    className="w-full sm:w-auto px-4 py-2 border border-white/10 hover:border-blue-500 text-xs font-semibold text-gray-300 hover:text-white rounded-xl bg-white/2 transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    Manage Trip Updates
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* TELEMETRY METRIC GRID */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Active Bus Code", val: driverProfile.busNumber, sub: driverProfile.routeCode },
                    { label: "Transit Shuttle Line", val: "ROUTE A", sub: driverProfile.routeName },
                    { label: "Average Velocity", val: driverProfile.avgSpeed, sub: "Dynamic GPS telemetry" },
                    { label: "Current Load Index", val: `${driverProfile.passengers} Passengers`, sub: driverProfile.stopsCount }
                  ].map((stat, sIdx) => (
                    <div key={sIdx} className="p-4 rounded-xl bg-white/2 border border-white/5 space-y-1 hover:bg-white/4 transition-colors">
                      <span className="text-[9px] uppercase tracking-wider font-mono text-gray-500 block">{stat.label}</span>
                      <span className="text-base font-orbitron font-extrabold text-white block truncate">{stat.val}</span>
                      <span className="text-[10px] text-gray-400 block truncate">{stat.sub}</span>
                    </div>
                  ))}
                </div>

                {/* GRAPHIC OVERLAYS: MAP SIMULATOR FEEDBACK */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Left Column: Digital Route Manifest checkpoints */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl md:col-span-1 space-y-4 shadow-xl">
                    <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-blue-400">Route A Checkpoints</h3>
                    <div className="space-y-4 relative pl-3.5 pt-1">
                      {/* Left vertical timeline pipe */}
                      <div className="absolute left-1.5 top-2 bottom-6 w-0.5 bg-blue-900 border-dashed border-l border-blue-500/20" />
                      
                      {[
                        { title: "Main Gate Checkpoint", time: "07:05 AM", done: true },
                        { title: "Downtown Gate Stop", time: "07:15 AM", done: true },
                        { title: "Financial District Stop", time: "07:28 AM", done: true },
                        { title: "Academic Ring Rd Station", time: "07:44 AM", done: false, active: true },
                        { title: "Hostel Towers Gate-4", time: "Pending", done: false }
                      ].map((stop, stIdx) => (
                        <div key={stIdx} className="relative text-xs">
                          {/* Dot indicator */}
                          <div className={`absolute -left-3.5 top-1.5 w-2 h-2 rounded-full border ${
                            stop.done 
                              ? "bg-emerald-500 border-none" 
                              : stop.active 
                                ? "bg-blue-500 border-blue-300 animate-pulse scale-125" 
                                : "bg-[#0E0025] border-gray-600"
                          }`} />
                          <div className="pl-2">
                            <span className={`block font-medium ${stop.active ? "text-blue-400" : stop.done ? "text-gray-300 line-through" : "text-gray-500"}`}>{stop.title}</span>
                            <span className="text-[9px] font-mono text-gray-500 block">{stop.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Mini Map visual panel */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl md:col-span-2 space-y-4 shadow-xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-blue-400">Central GPS Telemetry Loop</h3>
                        <span className="font-mono text-[9px] text-[#004BDB] bg-blue-950/40 border border-blue-500/10 px-2 py-0.5 rounded">AUTO-SHARING</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1">Simulated coordinates stream from the active bus driver beacon. Students configure alerts based on these data channels.</p>
                      
                      <div className="mt-4 p-3 bg-black/40 border border-white/5 rounded-xl font-mono text-[10px] text-emerald-400 space-y-1.5 leading-relaxed">
                        <div>$ telemetry_stream_client: connected to bus-beacon-8930</div>
                        <div>$ GPS L1: 14.34148N, 74.89123E • Acc: 1.4m</div>
                        <div>$ beacon_state: sharing_live • status_code: <span className="uppercase text-indigo-400 font-bold font-sans">{currentStatus}</span></div>
                        <div className="text-gray-500 mt-1 pt-1 border-t border-white/5 font-light text-[9px] truncate">
                          Active Payload Note: "{currentStatusNote || "All normal operations"}"
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setActiveSection("trip")}
                      className="w-full py-2 bg-gradient-to-r from-blue-700 to-indigo-600 hover:opacity-90 font-orbitron text-xs font-semibold uppercase text-white rounded-xl shadow cursor-pointer transition-opacity"
                    >
                      Configure Active Beacon Status
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* ━━━ SECTION 2: MY TRIP & UPDATES (CRITICAL SECTION WITH REQUIREMENT) ━━━ */}
            {activeSection === "trip" && (
              <div className="space-y-6 text-left animate-fade-in">
                
                {/* Section title */}
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white leading-tight">My Active Trip Console</h2>
                  <p className="text-xs text-gray-400 font-sans mt-0.5 font-light">
                    Adjust real-time tracking parameters, report delays, breakdowns, or road traffic triggers
                  </p>
                </div>

                {/* CARDS CONTAINER */}
                <div className="space-y-6">

                  {/* CARD 1: LIVE LOCATION PARAMETERS WITH SHOT TOWARDS "TOGGLE" */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold tracking-wide text-white">Live Location GPS Tracking</h3>
                        <p className="text-[11px] text-gray-400 font-sans">Toggle telemetry packet broadcasting to the school portal database on or off</p>
                      </div>

                      {/* CHECKBOX/SWITCH TOGGLE SHAPE */}
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={locationSharing}
                          onChange={(e) => {
                            const val = e.target.checked;
                            setLocationSharing(val);
                            if (val) {
                              triggerToast("GPS Beacon established and activated ✓", "success");
                            } else {
                              triggerToast("GPS Beacon suspended. Passenger lists frozen.", "warning");
                            }
                          }}
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        <span className="ml-3 text-xs font-mono text-gray-300">
                          {locationSharing ? "BROADCASTING" : "OFFLINE"}
                        </span>
                      </label>
                    </div>

                    <div className="p-3.5 bg-blue-950/20 border border-blue-500/10 rounded-xl flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <Radio className={`w-4 h-4 text-blue-400 ${locationSharing ? "animate-pulse" : ""}`} />
                        <span className="font-mono text-gray-300">
                          {locationSharing ? "Students see Bus #8930 on active map" : "Students see 'Last location shared 5 mins ago'"}
                        </span>
                      </div>
                      <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-extrabold ${locationSharing ? "text-emerald-400 bg-emerald-900/20" : "text-gray-500 bg-white/2"}`}>
                        {locationSharing ? "Transmitting" : "Muted"}
                      </span>
                    </div>
                  </div>

                  {/* NEW GLASS CARD: "TRIP STATUS UPDATE" (CRITICAL IMPLEMENTATION) */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-2xl relative overflow-hidden space-y-5">
                    
                    <div>
                      <h4 className="font-orbitron font-semibold text-sm tracking-wide text-white">Trip Status Update</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">Update bus condition — students will see this on their tracking screen</p>
                    </div>

                    {/* CURRENT STATUS DISPLAY */}
                    <div className="py-3 px-4 bg-white/2 border border-white/5 rounded-xl flex items-center justify-between">
                      <span className="text-xs text-gray-400 font-mono">Current Live Condition:</span>
                      
                      {/* Active Status Pill */}
                      <span className={`px-4 py-1.5 rounded-full border text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 ${statusMeta.bgClass} ${statusMeta.colorClass}`}>
                        <span>{statusMeta.icon}</span>
                        <span>{statusMeta.label}</span>
                        {currentStatusNote && (
                          <span className="text-[10px] text-gray-300 lowercase font-normal italic font-sans truncate max-w-[200px]">
                            ({currentStatusNote})
                          </span>
                        )}
                      </span>
                    </div>

                    {/* STATUS BUTTONS IN A ROW */}
                    <div className="space-y-2">
                      <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-gray-400 block">Report Operational Updates</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        
                        {/* On Time Button */}
                        <button
                          type="button"
                          onClick={() => handleStatusButtonClick("On Time")}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            currentStatus === "On Time"
                              ? "bg-[#10B981] border-[#10B981] text-white shadow-lg"
                              : "bg-white/2 border-white/8 text-gray-400 hover:text-white hover:border-white/25"
                          }`}
                        >
                          🟢 On Time
                        </button>

                        {/* Report Delay Button */}
                        <button
                          type="button"
                          onClick={() => handleStatusButtonClick("Delayed")}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            currentStatus === "Delayed" || tempStatus === "Delayed"
                              ? "bg-[#FF8C00] border-[#FF8C00] text-white shadow-lg"
                              : "bg-white/2 border-white/8 text-gray-400 hover:text-[#FF8C00] hover:border-[#FF8C00]/40"
                          }`}
                        >
                          🟡 Report Delay
                        </button>

                        {/* Traffic Jam Button */}
                        <button
                          type="button"
                          onClick={() => handleStatusButtonClick("Traffic Jam")}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            currentStatus === "Traffic Jam" || tempStatus === "Traffic Jam"
                              ? "bg-[#004BDB] border-[#004BDB] text-white shadow-lg"
                              : "bg-white/2 border-white/8 text-gray-400 hover:text-blue-400 hover:border-blue-500/40"
                          }`}
                        >
                          🔵 Traffic Jam
                        </button>

                        {/* Report Breakdown Button */}
                        <button
                          type="button"
                          onClick={() => handleStatusButtonClick("Breakdown")}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            currentStatus === "Breakdown" || tempStatus === "Breakdown"
                              ? "bg-[#E31837] border-[#E31837] text-white shadow-lg"
                              : "bg-white/2 border-white/8 text-gray-400 hover:text-[#E31837] hover:border-[#E31837]/40"
                          }`}
                        >
                          🔴 Breakdown
                        </button>

                      </div>
                    </div>

                    {/* CONDITIONALLY RENDERED INLINE FORMS */}
                    {tempStatus && (tempStatus === "Delayed" || tempStatus === "Traffic Jam") && (
                      <form onSubmit={handleUpdateDelayOrTrafficStatus} className="p-4 bg-white/2 border border-white/10 rounded-xl space-y-4 animate-slide-in">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-xs font-bold font-orbitron uppercase text-[#FF8C00]">
                            {tempStatus === "Traffic Jam" ? "🔵 Traffic Jam Details" : "🟡 Delayed Period Details"}
                          </span>
                          <button 
                            type="button" 
                            onClick={() => setTempStatus(null)}
                            className="text-gray-500 hover:text-white text-xs"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Estimated Delay Duration</label>
                            <select
                              value={estimatedDelay}
                              onChange={(e) => setEstimatedDelay(e.target.value)}
                              className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-blue-500 font-mono"
                            >
                              <option value="5 mins">5 Minutes Delay</option>
                              <option value="10 mins">10 Minutes Delay</option>
                              <option value="15 mins">15 Minutes Delay</option>
                              <option value="20 mins">20 Minutes Delay</option>
                              <option value="20+ mins">20+ Minutes (Heavy Block)</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Observation Note (Optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. heavy traffic near Sojati Gate"
                              value={delayNote}
                              onChange={(e) => setDelayNote(e.target.value)}
                              className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 hover:opacity-90 text-xs font-semibold text-white cursor-pointer shadow"
                          >
                            Update Status
                          </button>
                        </div>
                      </form>
                    )}

                    {tempStatus && tempStatus === "Breakdown" && (
                      <form onSubmit={handleUpdateBreakdownStatus} className="p-4 bg-white/2 border border-[#E31837]/35 rounded-xl space-y-4 animate-slide-in">
                        <div className="flex items-center justify-between border-b border-[#E31837]/20 pb-2">
                          <span className="text-xs font-bold font-orbitron uppercase text-[#E31837] flex items-center gap-1.5">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            🔴 REPORT BUS BREAKDOWN
                          </span>
                          <button 
                            type="button" 
                            onClick={() => setTempStatus(null)}
                            className="text-gray-500 hover:text-white text-xs"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Issue category type</label>
                            <select
                              value={issueType}
                              onChange={(e) => setIssueType(e.target.value)}
                              className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-blue-500 font-mono"
                            >
                              <option value="Engine Issue">Engine Issue (Mechanical Fail)</option>
                              <option value="Tire Puncture">Tire Puncture (Wheel Replacement)</option>
                              <option value="AC Failure">AC Failure (Environmental Air)</option>
                              <option value="Other Mechanical">Other Mechanical Failure</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Issue Description note</label>
                            <input
                              type="text"
                              placeholder="Describe the issue detail"
                              value={breakdownNote}
                              onChange={(e) => setBreakdownNote(e.target.value)}
                              className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-red-500 animate-pulse-border"
                              required
                            />
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5 pt-2 border-t border-white/5">
                          <span className="text-[10px] text-gray-500 font-light text-left block">
                            ⓘ This will also notify Transport Admin for immediate assistance
                          </span>
                          <button
                            type="submit"
                            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#E31837] to-pink-700 hover:opacity-95 text-xs font-bold text-white shadow-md shadow-[#E31837]/15 cursor-pointer"
                          >
                            Update Status & Alert Admin
                          </button>
                        </div>
                      </form>
                    )}

                    {/* STATUS HISTORY LOGS */}
                    <div className="pt-3 border-t border-white/5 space-y-2">
                      <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-gray-500 block">Status History (Past Updates)</span>
                      
                      <div className="divide-y divide-white/5 space-y-2.5">
                        {statusHistory.map((h, hIdx) => {
                          const miniMeta = getStatusDisplayStats(h.status);
                          return (
                            <div key={hIdx} className="pt-2.5 first:pt-0 flex items-start justify-between gap-3 text-xs font-mono">
                              <div className="flex items-center gap-2">
                                <span className="text-gray-500">[{h.time}]</span>
                                <span className={`inline-block font-bold ${miniMeta.colorClass}`}>
                                  {miniMeta.icon} {miniMeta.label}
                                </span>
                              </div>
                              <span className="text-gray-400 text-right max-w-sm truncate text-[11px] font-sans">
                                {h.note || "No comments reported"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* ━━━ SECTION 3: EMERGENCY SYSTEM PANEL ━━━ */}
            {activeSection === "emergency" && (
              <div className="space-y-6 text-left animate-fade-in">
                
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-red-400 flex items-center gap-2">
                    <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
                    SOS Emergency Command
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5 font-light">
                    Initiate immediate medical, accident, or extreme hazard SOS communication to all emergency response staff
                  </p>
                </div>

                <div className="p-6 bg-rose-950/10 border border-rose-500/20 rounded-2xl md:grid md:grid-cols-3 gap-6 space-y-4 md:space-y-0 shadow-2xl">
                  
                  <div className="col-span-2 space-y-3.5">
                    <h3 className="text-sm font-semibold font-orbitron text-white">Security Protocol Guidelines</h3>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                      The emergency SOS mechanism triggers high-priority alert nodes across IRIS 365. This should **ONLY** be deployed in the event of active vehicular collision, extreme road hazards, passenger medical crises, or safety breaches.
                    </p>
                    <div className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xl space-y-1.5 text-xs text-rose-400 font-mono">
                      <div className="font-semibold block">⚠️ SOS Signal Impact Channels:</div>
                      <div>• Dispatches immediate Geo-Coordinates to Medical Services</div>
                      <div>• Transmits active driver-cabin voice stream channel</div>
                      <div>• Pushes emergency banner alerts onto student trackers</div>
                    </div>
                  </div>

                  <div className="col-span-1 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 flex flex-col justify-center items-center text-center space-y-4">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-rose-400 block font-bold">Driver Panic Trigger</span>
                    
                    <button
                      onClick={handleToggleSos}
                      className={`w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 shadow-xl ${
                        sosActive 
                          ? "bg-red-600 border-red-300 animate-pulse scale-95 shadow-red-900/40" 
                          : "bg-red-900/35 hover:bg-red-900/55 border-red-500/40 hover:border-red-500/80 active:scale-95 text-red-500 hover:text-white"
                      }`}
                    >
                      <Power className="w-9 h-9 mb-1.5 shrink-0" />
                      <span className="font-orbitron font-extrabold text-[15px] tracking-widest block leading-none">
                        {sosActive ? "DEACTIVATE" : "SOS PANIC"}
                      </span>
                    </button>

                    <span className="text-[10px] text-gray-500 italic block">
                      {sosActive ? "Transmitting GPS..." : "Hold to transmit immediately"}
                    </span>
                  </div>

                </div>

              </div>
            )}

            {activeSection === "settings" && (
              <div className="space-y-6 text-left animate-fade-in" id="settings-view-strip">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-blue-400" /> Driver Station Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem Configurations, Live Luminance modes, and Driver authentication control.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-blue-950/10 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Configure the dark and light styles across the driver terminal panel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Theme updated to Dark Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-blue-950 border-blue-500/40 text-blue-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Theme updated to Light Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "light" ? "bg-blue-950 border-blue-500/40 text-blue-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Mode
                    </button>
                  </div>
                </div>

                {/* Form pass change */}
                <div className="p-5 bg-blue-950/10 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <span className="font-bold text-white block text-sm">Update Driver Station Credentials</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication tokens to secure the active Bus Driver console.</p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg text-rose-300 font-mono text-xs">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                     <div className="p-3 bg-emerald-900/20 border border-blue-500/30 rounded-lg text-blue-300 font-mono text-xs">
                       {passwordSuccess}
                     </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Old Password</label>
                      <input
                        type="password"
                        placeholder="Current Driver Password"
                        value={oldPasswordInput}
                        onChange={e => setOldPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-blue-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPasswordInput}
                        onChange={e => setNewPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-blue-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#aeaeae] uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPasswordInput}
                        onChange={e => setConfirmPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-blue-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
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
                      setPasswordSuccess("Driver Station credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    Rekey Driver Password
                  </button>
                </div>

                {/* Terminate Session */}
                <div className="p-5 bg-rose-950/15 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-rose-400 block text-sm">Disconnect Driver Session</span>
                    <p className="text-gray-400 text-xs">Instantly terminate and clear the active Driver station console.</p>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-5 py-2.5 bg-rose-950/30 border border-rose-500/30 hover:bg-rose-600 text-white rounded-lg font-mono font-bold uppercase transition-all cursor-pointer text-xs"
                  >
                    Terminate session
                  </button>
                </div>
              </div>
            )}

          </div>
        </main>

      </div>
    </div>
  );
}
