import React, { useState, useEffect, useRef } from "react";
import {
  Calendar, MapPin, Users, CheckCircle2, Flame, Award, Trophy,
  Clock, Bell, ChevronLeft, ChevronRight, Info, X, Search,
  Share2, Download, User, Cpu, Book, Sparkles, ChevronDown, 
  ChevronUp, Image as ImageIcon, Ticket, Filter, AlertCircle, Plus, CalendarCheck
} from "lucide-react";
import { 
  initialEventItems, 
  initialNotices, 
  leaderboardUsers, 
  galleryItems,
  EventItem,
  NoticeItem,
  LeaderboardUser,
  GalleryItem
} from "./EventsData";

interface EventsProps {
  events: any[]; // Kept for compatibility with original signature
  userEmail: string;
  onUpdateEventCount: (eventId: string) => void;
}

export default function Events({ events: parentEvents, userEmail, onUpdateEventCount }: EventsProps) {
  // Navigation tabs
  type SectTuple = "dashboard" | "all" | "my" | "calendar" | "certificates" | "leaderboard" | "ai" | "gallery";
  const [activeTab, setActiveTab] = useState<SectTuple>("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // States
  const [sessionEvents, setSessionEvents] = useState<EventItem[]>(initialEventItems);
  const [sessionNotices, setSessionNotices] = useState<NoticeItem[]>(initialNotices);
  const [toast, setToast] = useState<{ show: boolean; text: string }>({ show: false, text: "" });
  const [cancelModalEvent, setCancelModalEvent] = useState<EventItem | null>(null);

  // Search & Filter (Section 2)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Upcoming");

  // My Events Filter (Section 3)
  const [myEventsFilter, setMyEventsFilter] = useState<"Upcoming" | "Past" | "All">("Upcoming");

  // Points description toggle (Section 6)
  const [pointsExplainedExpanded, setPointsExplainedExpanded] = useState(false);

  // AI Recommendations setup (Section 7)
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Coding", "Research"]);
  const [aiTypePreference, setAiTypePreference] = useState<"Technical" | "Cultural" | "Both">("Technical");
  const [aiAvailability, setAiAvailability] = useState<"Weekdays" | "Weekends" | "Any">("Any");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAiResults, setShowAiResults] = useState(false);

  // Photo Gallery Lightbox (Section 8)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<string>("All");

  // Dynamic system time clock
  const [currentTime, setCurrentTime] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    return () => clearInterval(timer);
  }, []);

  // Countdown timer to Technovation Hackathon (20 Jun 2026, 09:00 AM)
  const [countdown, setCountdown] = useState({ days: 6, hours: 5, mins: 15, secs: 40 });
  useEffect(() => {
    const targetDate = new Date("2026-06-20T09:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setCountdown({ days: d, hours: h, mins: m, secs: s });
      } else {
        setCountdown({ days: 0, hours: 0, mins: 0, secs: 0 });
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calendar popover trigger
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number | null>(null);
  const [calendarPopupEvent, setCalendarPopupEvent] = useState<EventItem | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Click outside to close calendar popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setSelectedCalendarDay(null);
        setCalendarPopupEvent(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toast notifier message
  const triggerToast = (text: string) => {
    setToast({ show: true, text });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // Live total count of registered items
  const registeredCount = sessionEvents.filter(e => e.registered && !e.ended).length;
  // Notice alert count
  const unreadNoticesCount = sessionNotices.filter(n => n.isNew).length;

  // Custom action handlers
  const handleRegisterEvent = (eventId: string, title: string) => {
    setSessionEvents(prev => prev.map(item => {
      if (item.id === eventId) {
        return { ...item, registered: true, seatsLeft: Math.max(0, item.seatsLeft - 1) };
      }
      return item;
    }));
    onUpdateEventCount(eventId); // Propagate event update internally 
    triggerToast(`Registered for ${title} ✓ Check My Events for your QR pass`);
  };

  const handleCancelRegistration = (eventId: string) => {
    const ev = sessionEvents.find(e => e.id === eventId);
    if (ev) {
      setCancelModalEvent(ev);
    }
  };

  const confirmCancelRegistration = () => {
    if (cancelModalEvent) {
      setSessionEvents(prev => prev.map(item => {
        if (item.id === cancelModalEvent.id) {
          return { ...item, registered: false, seatsLeft: item.seatsLeft + 1 };
        }
        return item;
      }));
      triggerToast(`Cancelled registration for ${cancelModalEvent.title}`);
      setCancelModalEvent(null);
    }
  };

  const handleNoticeClick = (noticeId: string, title: string) => {
    const notice = sessionNotices.find(n => n.id === noticeId);
    if (notice && notice.isNew) {
      setSessionNotices(prev => prev.map(n => n.id === noticeId ? { ...n, isNew: false } : n));
      triggerToast(`Notice marked read: "${title.slice(0, 25)}..."`);
    }
  };

  const executeGetRecommendations = () => {
    setAiLoading(true);
    setShowAiResults(false);
    setTimeout(() => {
      setAiLoading(false);
      setShowAiResults(true);
      triggerToast("✨ Personalized recommendations optimized by IRIS AI!");
    }, 1500);
  };

  const handleInterestTagToggle = (tag: string) => {
    setSelectedInterests(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Event category matching background maps class for cards
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "Technical": return { grad: "from-[#FF8C00] to-[#F59E0B]", label: "Technical" };
      case "Cultural": return { grad: "from-[#8A2BE2] to-[#5B14B7]", label: "Cultural" };
      case "Sports": return { grad: "from-[#10B981] to-[#059669]", label: "Sports" };
      case "Workshop": return { grad: "from-[#0033A0] to-[#1D4ED8]", label: "Workshop" };
      case "Seminar": return { grad: "from-[#E31837] to-[#DC2626]", label: "Seminar" };
      default: return { grad: "from-[#0F766E] to-[#14B8A6]", label: "Social" };
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070114] text-[#F1F5F9] font-sans flex flex-col z-[30] md:rounded-3xl overflow-hidden border-none md:border md:border-white/5">
      
      {/* Dynamic inline scrollbar modifier */}
      <style>{`
        /* Custom scrollbars 6px thumbs, orange theme to match Events Cards border */
        #events-central-container ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        #events-central-container ::-webkit-scrollbar-track {
          background: rgba(13, 0, 32, 0.4);
        }
        #events-central-container ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #FF8C00 0%, #F59E0B 100%);
          border-radius: 4px;
        }
        #events-central-container ::-webkit-scrollbar-thumb:hover {
          background: #F59E0B;
        }
      `}</style>

      {/* QUICK TOAST SUCCESS FLOATER */}
      {toast.show && (
        <div id="events-toast" className="fixed bottom-6 right-6 z-[99999] p-4 rounded-xl border border-amber-500/30 bg-[#0F0126]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 animate-slide-in max-w-sm">
          <div className="w-3.5 h-10 rounded shrink-0 bg-gradient-to-b from-[#FF8C00] to-[#F59E0B]" />
          <p className="text-xs font-mono text-gray-200">{toast.text}</p>
        </div>
      )}

      {/* CANCEL REGISTRATION CONFIRMATION MODAL */}
      {cancelModalEvent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fade-in">
          <div className="bg-[#110625] border border-red-500/30 p-6 rounded-2xl max-w-md w-full space-y-4 shadow-2xl text-left">
            <div className="flex items-center gap-3 text-red-400">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <h3 className="font-orbitron font-bold text-sm tracking-wider uppercase">Cancel Registration?</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              Are you sure you want to cancel your seat reservation for <span className="text-white font-semibold">"{cancelModalEvent.title}"</span>? This will free up your ticket coordinate and remove your event pass.
            </p>
            <div className="flex justify-end gap-3 pt-2 font-mono text-[11px]">
              <button 
                type="button"
                onClick={() => setCancelModalEvent(null)}
                className="px-4 py-2 border border-white/10 hover:border-white/25 rounded-lg text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                Keep Reservation
              </button>
              <button 
                type="button"
                onClick={confirmCancelRegistration}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-all cursor-pointer"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ━━━ TOP HEADER BAR (56px) ━━━ */}
      <header id="events-top-header" className="h-[56px] min-h-[56px] border-b border-white/[0.08] bg-[#0A011A]/95 backdrop-blur-lg px-4 md:px-6 flex items-center justify-between sticky top-0 z-[80]">
        
        {/* Left Side Header Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-5 rounded bg-gradient-to-b from-[#FF8C00] to-[#F59E0B]" />
            <span className="font-orbitron font-extrabold text-[#F1F5F9] tracking-wider text-sm">
              IRIS Events <span className="text-[10px] pb-1 font-light text-amber-500/70 font-sans tracking-tight">Hub</span>
            </span>
          </div>
          <div className="hidden sm:block text-[10px] text-gray-500 font-mono pl-3 border-l border-white/5 py-1">
            Student Management Hub
          </div>
        </div>

        {/* Right Side Options & Info */}
        <div className="flex items-center gap-4">
          
          {/* Live system clock strip */}
          <div className="hidden sm:flex p-1 px-2.5 bg-[#FF8C00]/5 border border-amber-500/10 text-amber-500 font-mono text-[10px] rounded-lg items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{currentTime || "10:44 AM"}</span>
          </div>

          {/* Unread Alerts block */}
          <div 
            className="relative p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer" 
            onClick={() => setActiveTab("dashboard")}
            title="Overview alert items block"
          >
            <Bell className="w-4 h-4 text-amber-400" />
            {unreadNoticesCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-600 animate-ping" />
            )}
          </div>

          <div className="h-4 w-px bg-white/10" />

          {/* Sunil Kumar status layout */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FF8C00] flex items-center justify-center text-white font-extrabold text-[12px] shrink-0 border border-amber-400/20">
              SK
            </div>
            <span className="text-xs font-semibold text-gray-200 hidden md:block">Sunil Kumar</span>
          </div>

        </div>
      </header>

      {/* DUAL INTERFACE SIDEBAR + CENTRAL PORTAL */}
      <div id="events-central-container" className="flex-1 flex flex-col md:flex-row relative overflow-hidden">

        {/* MOBILE HORIZONTAL NAVIGATION SCREEN (<768px only) */}
        <div className="flex md:hidden bg-[#0C0121] border-b border-white/[0.08] p-2 overflow-x-auto whitespace-nowrap gap-1.5 z-55 sticky top-0 scrollbar-none">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "all", label: "All Events" },
            { id: "my", label: `My Events (${registeredCount})` },
            { id: "calendar", label: "Calendar" },
            { id: "certificates", label: "Certificates" },
            { id: "leaderboard", label: "Leaderboard" },
            { id: "ai", label: "AI recommendations" },
            { id: "gallery", label: "Gallery" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeTab === item.id 
                  ? "bg-[#FF8C00] border-[#FF8C00] text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* COLLAPSIBLE LEFT INNER SIDEBAR */}
        <aside 
          id="events-sidebar" 
          className={`hidden md:flex flex-col border-r border-white/5 bg-[#050010]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-30 ${
            sidebarExpanded ? "w-[200px]" : "w-[64px]"
          }`}
        >
          {/* Collapse/Expand action trigger */}
          <button 
            type="button"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#080116] border border-white/10 flex items-center justify-center hover:bg-[#FF8C00] hover:text-black hover:border-[#FF8C00] text-gray-400 transition-all cursor-pointer z-50"
            title="Toggle Sidebar Layout"
          >
            {sidebarExpanded ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {/* Navigation Links */}
          <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {sidebarExpanded && (
              <div className="font-orbitron font-normal text-[0.62rem] text-amber-500/50 uppercase tracking-[0.2em] px-3 mb-4 select-none">
                EVENTS MENU
              </div>
            )}

            <nav className="space-y-1.5">
              {[
                { id: "dashboard", label: "Dashboard", icon: Trophy },
                { id: "all", label: "All Events", icon: Ticket },
                { id: "my", label: "My Events", icon: CalendarCheck, badge: registeredCount },
                { id: "calendar", label: "Calendar", icon: Calendar },
                { id: "certificates", label: "Certificates", icon: Award },
                { id: "leaderboard", label: "Leaderboard", icon: Trophy },
                { id: "ai", label: "AI recommendations", icon: Cpu },
                { id: "gallery", label: "Event Gallery", icon: ImageIcon }
              ].map(item => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                      isActive 
                        ? "bg-[#FF8C00]/15 text-white border-l-2 border-l-[#FF8C00] font-semibold" 
                        : "text-[#9E9BA8] hover:text-white hover:bg-white/2 border-l-2 border-l-transparent"
                    }`}
                  >
                    <IconComp className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#FF8C00] scale-105" : "text-gray-400 group-hover:scale-105"}`} />
                    {sidebarExpanded && <span className="truncate">{item.label}</span>}
                    
                    {item.badge !== undefined && item.badge > 0 && sidebarExpanded && (
                      <span className="ml-auto bg-amber-500 text-[9px] text-black font-extrabold px-1.5 py-0.2 rounded-full font-mono">
                        {item.badge}
                      </span>
                    )}

                    {sidebarExpanded && isActive && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FF8C00] animate-ping" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Under supervisor ward details section */}
          <div className="p-3 border-t border-white/[0.08]">
            <div className={`p-2.5 rounded-xl bg-white/2 border border-white/5 flex items-center gap-2.5 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-8 h-8 rounded-full bg-[#FF8C00] flex items-center justify-center text-white font-extrabold text-[12px] tracking-wider shrink-0 transition-transform hover:scale-105">
                SK
              </div>
              {sidebarExpanded && (
                <div className="text-left overflow-hidden">
                  <span className="block text-[11px] font-bold text-white truncate">Sunil Kumar</span>
                  <span className="block text-[9px] font-mono text-gray-400 mt-0.5 truncate">B.Tech CSE — Sem IV</span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN PANEL CONTENT PORTAL */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-full z-10 text-left">
          <div className="max-w-4xl mx-auto space-y-6">

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 1: DASHBOARD ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading locks */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Events Dashboard</h2>
                  <p className="text-xs text-amber-500 font-mono mt-1 tracking-wider uppercase font-medium">
                    Tracking Profile Dashboard • Sunil Kumar • Date: {new Date().toLocaleDateString([], { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* 4 STAT CONSOLES GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Events This Month", val: "12", icon: Calendar, color: "text-amber-500" },
                    { title: "Registered", val: registeredCount.toString(), icon: CheckCircle2, color: "text-[#FF8C00]" },
                    { title: "Certificates Earned", val: "2", icon: Award, color: "text-[#10B981]" },
                    { title: "Leaderboard Rank", val: "#7", icon: Trophy, color: "text-[#FBBF24]" }
                  ].map((card, idx) => {
                    const CardIcon = card.icon;
                    return (
                      <div key={idx} className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-colors relative text-left">
                        <div className={`absolute top-3.5 right-3.5 ${card.color}`}>
                          <CardIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">{card.title}</span>
                        <span className={`text-2xl font-orbitron font-extrabold block mt-2.5 ${card.color}`}>
                          {card.val}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* COUNTDOWN TIMER TO TECHNOVATION HACKATHON */}
                <div className="p-5 bg-[#1C0F01] border border-amber-500/20 rounded-2xl border-l-4 border-l-[#FF8C00] flex flex-col md:flex-row items-center justify-between gap-6 text-left shadow-lg">
                  <div className="space-y-1.5 text-center md:text-left">
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C00] animate-pulse" />
                      <h4 className="font-orbitron font-extrabold text-[0.85rem] text-white tracking-widest uppercase">
                        NEXT EVENT: TECHNOVATION 2026 — HACKATHON
                      </h4>
                    </div>
                    <p className="text-[11px] text-gray-400 font-serif italic">
                      Joint institutional coding contest starts in:
                    </p>
                  </div>

                  {/* 4 boxes countdown spacer */}
                  <div className="grid grid-cols-4 gap-3 text-center">
                    {[
                      { val: countdown.days, label: "Days" },
                      { val: countdown.hours, label: "Hours" },
                      { val: countdown.mins, label: "Mins" },
                      { val: countdown.secs, label: "Secs" }
                    ].map((box, i) => (
                      <div key={i} className="bg-black/40 border border-white/5 p-2 rounded-xl min-w-[55px]">
                        <span className="text-lg font-orbitron font-extrabold text-[#FF8C00] block">
                          {box.val.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[8px] uppercase tracking-wider text-gray-500 block">
                          {box.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-5 space-y-1.5 text-center md:text-left text-xs font-mono shrink-0">
                    <p className="text-gray-300">📅 20 Jun 2026 · 09:00 AM</p>
                    <p className="text-gray-400 text-[11px]">📍 Main Auditorium</p>
                    <p className="text-[#FF8C00] text-[10px] uppercase font-bold tracking-wider">🎟 Free Pass Guaranteed</p>
                  </div>
                </div>

                {/* 2-COLUMN BOTTOM VIEW */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Column: Registered Events mini-list */}
                  <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#FF8C00] flex items-center gap-2">
                      <CalendarCheck className="w-4 h-4 text-amber-500" />
                      My Upcoming Events
                    </h3>

                    <div className="space-y-3.5 pt-1.5 font-sans">
                      {sessionEvents
                        .filter(e => e.registered && !e.ended)
                        .map((event, idx) => (
                          <div key={idx} className="p-3 bg-white/2 hover:bg-white/4 border border-white/5 border-l-4 border-l-[#FF8C00] rounded-xl flex items-center justify-between gap-3 transition-colors text-left">
                            <div className="overflow-hidden">
                              <span className="block text-xs font-bold text-white truncate">{event.title}</span>
                              <div className="flex items-center gap-3 text-[10px] text-gray-400 mt-1 font-mono">
                                <span>📅 {event.timeStr}</span>
                                <span>📍 {event.venue}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTab("my");
                                triggerToast("Loaded Ticket Pass!");
                              }}
                              className="px-2 py-1.5 rounded bg-[#FF8C00]/10 hover:bg-[#FF8C00] hover:text-black font-semibold text-[9px] font-mono text-[#FF8C00] transition-colors shrink-0"
                            >
                              🎟 QR Pass
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Right Column: AI picks preview */}
                  <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <div className="flex justify-between items-center">
                      <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-white">
                        ✨ Recommended for You
                      </h3>
                      <button
                        onClick={() => setActiveTab("ai")}
                        className="text-[10px] text-amber-500 hover:underline font-mono"
                      >
                        Adjust preferences
                      </button>
                    </div>
                    <p className="text-[10px] text-amber-400 font-mono mt-0.5">Based on your CSE profile</p>

                    <div className="space-y-3 pt-1">
                      {[
                        { id: "ev-4", title: "Web Dev Bootcamp — 18 Jun", label: "Web Dev Bootcamp" },
                        { id: "ev-7", title: "Data Science Seminar — 22 Jun", label: "Data Science Seminar" }
                      ].map((chip, idx) => {
                        const originalEvent = sessionEvents.find(e => e.id === chip.id);
                        const isReg = originalEvent?.registered;
                        return (
                          <div key={idx} className="p-3 bg-white/2 hover:border-[#FF8C00]/30 border border-white/5 rounded-xl flex items-center justify-between gap-3 transition-all">
                            <span className="text-xs text-gray-200 truncate">{chip.title}</span>
                            
                            {isReg ? (
                              <span className="text-[10px] text-green-400 font-bold shrink-0">Registered ✓</span>
                            ) : (
                              <button
                                onClick={() => handleRegisterEvent(chip.id, chip.label)}
                                className="px-3 py-1 bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] hover:scale-105 hover:shadow-md hover:shadow-orange-950/20 text-xs text-black font-bold rounded-lg transition-transform font-mono"
                              >
                                Register
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button 
                      onClick={() => setActiveTab("ai")}
                      className="text-xs text-[#FF8C00] hover:underline font-semibold block pt-1.5"
                    >
                      See All AI Picks →
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 2: ALL EVENTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "all" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header title */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">All Events</h2>
                  <p className="text-xs text-gray-400 mt-1">Explore and enroll into authorized upcoming events and technical symposiums.</p>
                </div>

                {/* SEARCH INPUT + CATEGORY FILTER ROW */}
                <div className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Search bar */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search events..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 focus:border-[#FF8C00] focus:bg-black/60 pl-9 pr-4 py-2 text-xs rounded-xl outline-none transition-all text-white font-sans"
                    />
                  </div>

                  {/* Sorter selector */}
                  <div className="flex items-center gap-2 font-mono text-[11px] shrink-0">
                    <span className="text-gray-500">Sort:</span>
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="bg-[#100624] text-gray-200 border border-white/10 rounded-lg p-1.5 outline-none focus:border-[#FF8C00] text-[10px]"
                    >
                      <option value="Upcoming">Upcoming Calendar</option>
                      <option value="Popular">High Popularity</option>
                      <option value="New">Just Added</option>
                    </select>
                  </div>
                </div>

                {/* CHIPS SEGMENTER FILTER */}
                <div className="flex overflow-x-auto whitespace-nowrap gap-2 pb-1 scrollbar-none font-sans text-xs">
                  {["All", "Technical", "Cultural", "Sports", "Workshop", "Seminar", "Social"].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 rounded-full border cursor-pointer transition-colors ${
                        selectedCategory === cat
                          ? "bg-[#FF8C00] border-[#FF8C00] text-black font-extrabold"
                          : "bg-white/2 border-white/10 text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* EVENTS COMPOSITE GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {sessionEvents
                    .filter(item => {
                      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
                      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.venue.toLowerCase().includes(searchQuery.toLowerCase());
                      return matchesCategory && matchesSearch;
                    })
                    .map(event => {
                      const themeOptions = getCategoryTheme(event.category);
                      return (
                        <div key={event.id} className="liquid-glass border border-white/5 rounded-2xl overflow-hidden shadow-lg transition-transform hover:-translate-y-1 relative duration-200 flex flex-col justify-between">
                          
                          {/* Event Card Header banner */}
                          <div className={`h-[80px] bg-gradient-to-br ${themeOptions.grad} flex items-center justify-center relative`}>
                            {/* Centered Emoji */}
                            <span className="text-3xl filter drop-shadow">{event.emoji}</span>
                            {/* Top right pill */}
                            <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-[9px] font-bold tracking-widest text-white uppercase px-2 py-0.5 rounded-full">
                              {themeOptions.label}
                            </span>
                          </div>

                          {/* Card Body content */}
                          <div className="p-4 flex-1 flex flex-col justify-between space-y-4 text-left">
                            <div className="space-y-2">
                              <h4 className="font-extrabold text-sm text-white leading-tight line-clamp-2">{event.title}</h4>
                              
                              <div className="space-y-1 text-[11px] text-gray-400 font-sans">
                                <div className="flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                                  <span>📅 {event.timeStr}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                                  <span className="truncate">📍 {event.venue}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 italic">
                                  <User className="w-3 h-3 text-purple-400" />
                                  <span>Organizer: JIET Student Council</span>
                                </div>
                              </div>
                            </div>

                            {/* Friends list */}
                            {event.friends.length > 0 && (
                              <div className="flex items-center gap-2 pt-1 border-t border-white/5">
                                <div className="flex -space-x-1.5">
                                  {event.friends.map((friend, i) => (
                                    <div key={i} className="w-5 h-5 rounded-full border border-black bg-gradient-to-b from-[#FF8C00] to-[#F59E0B] flex items-center justify-center text-[8px] font-extrabold text-black shrink-0">
                                      {friend[0]}
                                    </div>
                                  ))}
                                </div>
                                <span className="text-[10px] text-gray-500">
                                  {event.friends.join(", ")} + others participating
                                </span>
                              </div>
                            )}

                            {/* Bottom row triggers */}
                            <div className="flex items-center justify-between pt-1 border-t border-white/5 font-mono text-[10px]">
                              {/* Left seats check */}
                              <div>
                                {event.seatsLeft < 5 ? (
                                  <span className="text-red-500 font-bold">⚠️ Only {event.seatsLeft} slots left!</span>
                                ) : event.seatsLeft <= 20 ? (
                                  <span className="text-amber-500 font-bold">{event.seatsLeft} seats remaining</span>
                                ) : (
                                  <span className="text-emerald-500">{event.seatsLeft} seats left</span>
                                )}
                              </div>

                              {/* Right button action */}
                              <div>
                                {event.ended ? (
                                  <span className="px-2.5 py-1 rounded bg-white/5 text-gray-500 border border-white/10 font-sans font-bold">Ended</span>
                                ) : event.registered ? (
                                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/20 font-sans font-bold">Registered ✓</span>
                                ) : (
                                  <button
                                    onClick={() => handleRegisterEvent(event.id, event.title)}
                                    className="px-4 py-1.5 bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] hover:scale-105 text-xs text-black font-semibold font-sans rounded-lg transition-transform cursor-pointer shadow-md shadow-orange-950/20"
                                  >
                                    Register
                                  </button>
                                )}
                              </div>
                            </div>

                          </div>

                        </div>
                      );
                    })}
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 3: MY EVENTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "my" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header title */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">My Events</h2>
                  <p className="text-xs text-gray-400 mt-1">Review your active event registrations, printable tickets, and barcodes.</p>
                </div>

                {/* Filter segments */}
                <div className="flex bg-white/2 p-1 rounded-xl border border-white/5 max-w-sm font-sans text-xs">
                  {["Upcoming", "Past", "All"].map(filterKey => (
                    <button
                      key={filterKey}
                      type="button"
                      onClick={() => setMyEventsFilter(filterKey as any)}
                      className={`flex-1 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                        myEventsFilter === filterKey
                          ? "bg-[#FF8C00] text-black font-extrabold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {filterKey}
                    </button>
                  ))}
                </div>

                {/* Stack of registered events */}
                <div className="space-y-6">
                  {sessionEvents
                    .filter(item => {
                      if (myEventsFilter === "Upcoming") return item.registered && !item.ended;
                      if (myEventsFilter === "Past") return item.ended && item.registered;
                      return item.registered;
                    })
                    .map(event => (
                      <div key={event.id} className="p-5 bg-white/2 border border-white/5 border-l-4 border-l-[#FF8C00] rounded-2xl flex flex-col md:flex-row gap-6 justify-between text-left shadow-xl">
                        
                        {/* Event details summary left */}
                        <div className="flex-1 space-y-4">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase tracking-wider bg-white/5 text-amber-500 border border-white/10 px-2 py-0.5 rounded font-mono">
                              {event.category}
                            </span>
                            <h3 className="text-lg font-bold text-white font-sans pt-1">{event.title}</h3>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-1">
                            <div className="p-2 border border-white/5 bg-[#0C051D] rounded-xl text-left">
                              <span className="text-[9px] text-gray-500 block">📅 Date & Time</span>
                              <span className="text-xs text-gray-200 mt-0.5 font-bold block">{event.timeStr}</span>
                            </div>
                            <div className="p-2 border border-white/5 bg-[#0C051D] rounded-xl text-left">
                              <span className="text-[9px] text-gray-500 block">📍 Venue Hall</span>
                              <span className="text-xs text-[#FF8C00] mt-0.5 font-mono block truncate">{event.venue}</span>
                            </div>
                          </div>

                          {event.friends.length > 0 && (
                            <div className="text-[11px] text-gray-400 font-sans flex items-center gap-1.5 pt-1.5">
                              <Users className="w-4 h-4 text-amber-500" />
                              <span>Co-attending with: {event.friends.join(", ")}</span>
                            </div>
                          )}

                          {/* Action Button Strip */}
                          <div className="pt-2 flex flex-wrap gap-3 font-mono text-[10px]">
                            {/* Simulated dynamic actions */}
                            <button
                              onClick={() => triggerToast("📅 Calendar sync successful ✓")}
                              className="px-3.5 py-2 border border-amber-500/20 hover:bg-[#FF8C00]/10 text-amber-400 font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              📅 Add to Calendar
                            </button>
                            
                            {!event.ended && (
                              <button
                                onClick={() => handleCancelRegistration(event.id)}
                                className="px-3.5 py-2 hover:underline text-red-400 font-light cursor-pointer"
                              >
                                Cancel Registration
                              </button>
                            )}

                            {event.ended && (
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                                  🏆 Certified
                                </span>
                                <button
                                  onClick={() => triggerToast("Downloading certificate PDF...")}
                                  className="px-2.5 py-1.5 bg-[#10B981] text-black font-semibold rounded-lg font-sans"
                                >
                                  Download Cert
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Interactive QR code right */}
                        {!event.ended && (
                          <div className="bg-[#120721]/90 border border-white/10 p-4 rounded-xl flex flex-col items-center justify-center shrink-0 w-full md:w-[200px] text-center space-y-3">
                            <span className="text-[9.5px] uppercase font-bold tracking-widest text-amber-500 font-orbitron">Your Ticket Pass</span>
                            
                            {/* SVG Decorative QR representation */}
                            <div className="w-[110px] h-[110px] p-2 bg-white rounded-lg flex items-center justify-center shadow-lg">
                              <svg width="90" height="90" viewBox="0 0 100 100" className="text-black">
                                <rect x="0" y="0" width="25" height="25" fill="currentColor" />
                                <rect x="5" y="5" width="15" height="15" fill="white" />
                                <rect x="75" y="0" width="25" height="25" fill="currentColor" />
                                <rect x="80" y="5" width="15" height="15" fill="white" />
                                <rect x="0" y="75" width="25" height="25" fill="currentColor" />
                                <rect x="5" y="80" width="15" height="15" fill="white" />
                                {/* Random dots to look authentic */}
                                <rect x="35" y="10" width="10" height="10" fill="currentColor" />
                                <rect x="50" y="25" width="15" height="10" fill="currentColor" />
                                <rect x="15" y="45" width="10" height="15" fill="currentColor" />
                                <rect x="40" y="45" width="20" height="20" fill="currentColor" />
                                <rect x="70" y="40" width="10" height="15" fill="currentColor" />
                                <rect x="75" y="75" width="15" height="15" fill="currentColor" />
                                <rect x="50" y="70" width="10" height="10" fill="currentColor" />
                                <rect x="30" y="80" width="15" height="10" fill="currentColor" />
                              </svg>
                            </div>

                            <div className="font-sans text-[10px] space-y-0.5">
                              <p className="font-extrabold text-[#F1F5F9]">SUNIL KUMAR</p>
                              <p className="text-[#8A2BE2] font-mono leading-tight">JIET2024001</p>
                              <p className="text-[9px] text-gray-500 italic pt-1 leading-snug">Present QR code at entrance gate</p>
                            </div>
                          </div>
                        )}

                      </div>
                    ))}

                  {sessionEvents.filter(e => {
                    if (myEventsFilter === "Upcoming") return e.registered && !e.ended;
                    if (myEventsFilter === "Past") return e.ended && e.registered;
                    return e.registered;
                  }).length === 0 && (
                    <div className="py-12 text-center text-gray-500 text-xs bg-white/2 border border-white/5 rounded-2xl">
                      No matching registered events found in this category.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 4: CALENDAR ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "calendar" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header title */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Events Calendar</h2>
                    <p className="text-xs text-gray-400 mt-1">Institutional schedule for upcoming activities in the month of June.</p>
                  </div>

                  {/* Month navigation indicator */}
                  <div className="flex items-center gap-3 bg-white/2 border border-white/5 p-1 rounded-xl font-mono text-xs">
                    <button type="button" onClick={() => triggerToast("Loaded May 2026")} className="p-1 text-gray-400 hover:text-white"><ChevronLeft className="w-4 h-4" /></button>
                    <span className="text-white font-bold px-1.5">June 2026</span>
                    <button type="button" onClick={() => triggerToast("Loaded July 2026")} className="p-1 text-gray-400 hover:text-white"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>

                {/* CALENDAR GRAPHICS COLUMN */}
                <div className="p-4 bg-white/2 border border-white/10 rounded-2xl shadow-xl relative">
                  
                  {/* Grid 7 Columns */}
                  <div className="grid grid-cols-7 gap-1 text-center border-b border-white/10 pb-2 mb-2 font-mono text-[9px] text-gray-500 uppercase tracking-widest font-bold">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                  </div>

                  {/* Calendar Dates Grid starting on Mon June 1st (30 days) */}
                  {/* Sunday matches column index 1. We prefix 1 grey day block for Sunday */}
                  <div className="grid grid-cols-7 gap-1 font-sans text-xs relative">
                    <div className="text-white/20 p-2 min-h-[75px] bg-white/[0.01]">31</div>
                    
                    {Array.from({ length: 30 }).map((_, index) => {
                      const dayNumber = index + 1;
                      const isToday = dayNumber === 10; // 10 Jun current epoch
                      
                      // Map event keys mapping index to events
                      let cellEvents: EventItem[] = [];
                      if (dayNumber === 10) cellEvents = [sessionEvents[7]]; // Yoga
                      if (dayNumber === 12) cellEvents = [sessionEvents[2]]; // Alumni Talk
                      if (dayNumber === 14) cellEvents = [sessionEvents[7]]; // Yoga
                      if (dayNumber === 15) cellEvents = [sessionEvents[1]]; // Photography Work
                      if (dayNumber === 16) cellEvents = [sessionEvents[8]]; // Debate
                      if (dayNumber === 18) cellEvents = [sessionEvents[3]]; // Web Bootcamp
                      if (dayNumber === 20) cellEvents = [sessionEvents[0]]; // Technovation Hack
                      if (dayNumber === 22) cellEvents = [sessionEvents[5], sessionEvents[6]]; // Cricket + Data Science
                      if (dayNumber === 25) cellEvents = [sessionEvents[4]]; // Freshers Night
                      if (dayNumber === 28) cellEvents = [sessionEvents[9]]; // IEEE

                      return (
                        <div 
                          key={dayNumber} 
                          onClick={() => {
                            if (cellEvents.length > 0) {
                              setSelectedCalendarDay(dayNumber);
                              setCalendarPopupEvent(cellEvents[0]);
                            }
                          }}
                          className={`p-1.5 border border-white/[0.04] min-h-[82px] flex flex-col justify-between transition-colors cursor-pointer relative hover:bg-white/[0.04] ${
                            isToday ? "bg-amber-500/5" : ""
                          }`}
                        >
                          {/* Date label top-left */}
                          <div className="flex justify-between items-center">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              isToday 
                                ? "bg-[#FF8C00] text-black font-extrabold animate-pulse" 
                                : "text-gray-300"
                            }`}>
                              {dayNumber}
                            </span>
                            
                            {cellEvents.some(e => e.registered) && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FF8C00]" title="You are registered for this date" />
                            )}
                          </div>

                          {/* Event chips */}
                          <div className="space-y-1 mt-1">
                            {cellEvents.slice(0, 2).map((item, key) => {
                              const borderCol = item.category === "Technical" ? "border-[#FF8C00]" : "border-purple-400";
                              return (
                                <div 
                                  key={key} 
                                  className={`text-[8.5px] font-mono leading-tight px-1 py-0.5 border-l-2 bg-white/5 ${borderCol} rounded text-gray-200 truncate`}
                                  title={item.title}
                                >
                                  {item.title.split("—")[1] || item.title.slice(0, 15)}
                                </div>
                              );
                            })}
                            {cellEvents.length > 2 && (
                              <p className="text-[7.5px] font-mono text-[#FF8C00] text-right font-extrabold">+ {cellEvents.length - 2} more</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* CALENDAR DETAILED HOVER POPOVER PORTAL */}
                  {selectedCalendarDay !== null && calendarPopupEvent && (
                    <div 
                      ref={popoverRef}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-5 rounded-2xl bg-[#0E061E]/95 border border-[#FF8C00]/30 backdrop-blur-md shadow-2xl space-y-4 max-w-sm text-left animate-slide-in"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <span className="text-[9px] uppercase tracking-wider font-bold font-mono px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded">
                          {calendarPopupEvent.category} — {selectedCalendarDay} June
                        </span>
                        <button 
                          onClick={() => { setSelectedCalendarDay(null); setCalendarPopupEvent(null); }}
                          className="text-gray-500 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-extrabold text-white text-sm font-sans">{calendarPopupEvent.title}</h4>
                        <p className="text-[11px] text-gray-400">📅 {calendarPopupEvent.timeStr}</p>
                        <p className="text-[11px] text-[#FF8C00] shrink-0 font-mono">📍 {calendarPopupEvent.venue}</p>
                      </div>

                      <div className="pt-2 flex justify-between gap-3 font-mono text-[10px]">
                        {calendarPopupEvent.registered ? (
                          <span className="text-green-400 font-bold block py-1.5 px-3 bg-emerald-950/40 rounded-lg">Registered ✓</span>
                        ) : (
                          <button
                            onClick={() => {
                              handleRegisterEvent(calendarPopupEvent.id, calendarPopupEvent.title);
                              setSelectedCalendarDay(null);
                              setCalendarPopupEvent(null);
                            }}
                            className="bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] text-black font-semibold p-2 px-4 rounded-lg block"
                          >
                            Register
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setActiveTab("all");
                            setSelectedCalendarDay(null);
                            setCalendarPopupEvent(null);
                          }}
                          className="text-gray-400 hover:text-white py-1.5 px-3 block hover:underline"
                        >
                          View details
                        </button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Legend below */}
                <div className="flex flex-wrap gap-4 text-xs text-gray-400 font-mono pt-2 justify-center">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded bg-[#FF8C00]" /> <span>Technical Event</span></div>
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded bg-purple-500" /> <span>Cultural Session</span></div>
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded bg-emerald-500" /> <span>Social / Sports meet</span></div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF8C00]" /> <span>Registered Status</span></div>
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 5: CERTIFICATES ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "certificates" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header logs */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">My Certificates</h2>
                  <p className="text-xs text-gray-400 mt-1">Download official certificates of participation stamped by JIET Academic Administration.</p>
                </div>

                {/* Summary Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Total Earned", val: "2", status: "text-emerald-400 border-emerald-900/30" },
                    { label: "Pending Issuance", val: "1", status: "text-amber-500 border-amber-900/30" },
                    { label: "Downloadable PDF", val: "2", status: "text-blue-400 border-blue-900/30" }
                  ].map((chip, idx) => (
                    <div key={idx} className={`p-4 bg-white/2 border rounded-xl text-center flex flex-col justify-center ${chip.status}`}>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">{chip.label}</span>
                      <span className="text-xl font-orbitron font-extrabold mt-1 block">{chip.val}</span>
                    </div>
                  ))}
                </div>

                {/* Grid of certifications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* cert 1 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xl">
                    <div className="space-y-2">
                      <div className="h-[80px] rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center p-3 relative">
                        <span className="text-[9.5px] font-orbitron font-bold tracking-widest text-[#070114] uppercase text-center bg-white/80 p-1 px-2.5 rounded-lg">
                          CERTIFICATE OF PARTICIPATION
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-white pt-1">Photography Workshop</h4>
                      <p className="text-[11px] text-gray-400">Issued on: 15 Jun 2026 • Code: CERT-2026-0471</p>
                    </div>

                    {/* Miniature Certificate Graphic representation */}
                    <div className="p-3 bg-[#0A0515] border border-amber-500/20 rounded-xl flex flex-col items-center justify-center text-center space-y-1">
                      <span className="text-[8px] uppercase tracking-widest text-amber-500/70 font-mono font-bold">JIET INSTITUTION RECORD</span>
                      <span className="text-xs font-orbitron font-extrabold text-white">Sunil Kumar</span>
                      <span className="text-[9px] text-gray-500 italic block">for completing photography techniques course</span>
                    </div>

                    <div className="flex gap-3 pt-2 font-mono text-[11px]">
                      <button 
                        onClick={() => triggerToast("Downloading certificate PDF...")}
                        className="flex-1 py-2 bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] text-black font-extrabold rounded-lg hover:opacity-90 cursor-pointer"
                      >
                        Download PDF
                      </button>
                      <button 
                        onClick={() => triggerToast("Copied certificate share link!")}
                        className="px-3.5 py-2 border border-white/10 text-gray-300 hover:text-white rounded-lg cursor-pointer"
                      >
                        Share
                      </button>
                    </div>
                  </div>

                  {/* cert 2 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xl">
                    <div className="space-y-2">
                      <div className="h-[80px] rounded-xl bg-gradient-to-r from-[#8A2BE2] to-[#5B14B7] flex items-center justify-center p-3 relative">
                        <span className="text-[9.5px] font-orbitron font-bold tracking-widest text-[#070114] uppercase text-center bg-white/80 p-1 px-2.5 rounded-lg">
                          CERTIFICATE OF PARTICIPATION
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-white pt-1">Alumni Talk — AI & Careers</h4>
                      <p className="text-[11px] text-gray-400">Issued on: 12 Jun 2026 • Code: CERT-2026-0470</p>
                    </div>

                    {/* Miniature Certificate Graphic representation */}
                    <div className="p-3 bg-[#0A0515] border border-purple-500/20 rounded-xl flex flex-col items-center justify-center text-center space-y-1">
                      <span className="text-[8px] uppercase tracking-widest text-purple-400/70 font-mono font-bold">JIET INSTITUTION RECORD</span>
                      <span className="text-xs font-orbitron font-extrabold text-white">Sunil Kumar</span>
                      <span className="text-[9px] text-gray-500 italic block">attended technology & careers expert path series</span>
                    </div>

                    <div className="flex gap-3 pt-2 font-mono text-[11px]">
                      <button 
                        onClick={() => triggerToast("Downloading certificate PDF...")}
                        className="flex-1 py-2 bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] text-black font-extrabold rounded-lg hover:opacity-90 cursor-pointer"
                      >
                        Download PDF
                      </button>
                      <button 
                        onClick={() => triggerToast("Copied certificate share link!")}
                        className="px-3.5 py-2 border border-white/10 text-gray-300 hover:text-white rounded-lg cursor-pointer"
                      >
                        Share
                      </button>
                    </div>
                  </div>

                  {/* Pending certified placeholder */}
                  <div className="p-5 bg-white/[0.01] border-2 border-dashed border-white/5 rounded-2xl flex flex-col justify-center items-center text-center p-8 space-y-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500">
                      <Clock className="w-5 h-5 animate-spin-slow" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-gray-300 text-xs">Technovation 2026 — Hackathon Compilation</h4>
                      <p className="text-[10px] text-gray-500 max-w-xs font-sans leading-relaxed">
                        Event scheduled on 20 June. Certification criteria will declare automatically within 48 hours post-event verification.
                      </p>
                      <span className="inline-block mt-1 bg-amber-500/10 text-amber-500 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
                        PENDING ISSUANCE
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 6: LEADERBOARD ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "leaderboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header logs */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Events Leaderboard</h2>
                  <p className="text-xs text-gray-400 mt-1">Check overall active rankings based on points gathered from student participations.</p>
                </div>

                {/* MAIN USER SCORE HERO */}
                <div className="p-6 bg-white/2 border border-[#FF8C00]/20 border-l-4 border-l-[#FF8C00] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl text-left">
                  <div className="text-center sm:text-left">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500">Your Standing</span>
                    <h3 className="text-4xl font-orbitron font-extrabold text-white mt-1">
                      Rank #7
                    </h3>
                    <p className="text-[11px] text-gray-400 font-serif italic mt-1 leading-snug">
                      Sunil is in the Top 1% out of 1,247 active institutional profiles.
                    </p>
                  </div>

                  <div className="text-center sm:text-right shrink-0">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Total Points</span>
                    <span className="text-4xl font-orbitron font-extrabold text-[#FF8C00] block mt-1">340 <span className="text-xs font-sans font-light text-gray-400">pts</span></span>
                    
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">
                      Participation: 200 | Wins: 100 | Bonus: 40
                    </p>
                  </div>
                </div>

                {/* Filter Tab Row */}
                <div className="flex bg-white/2 p-1 rounded-xl border border-white/5 max-w-sm font-sans text-xs">
                  {["Overall", "This Month", "By Category"].map(tItem => (
                    <button
                      key={tItem}
                      type="button"
                      onClick={() => triggerToast(`Filtering matches for "${tItem}" rankings...`)}
                      className={`flex-1 py-1 text-xs font-semibold rounded-lg text-center cursor-pointer transition-colors ${
                        tItem === "Overall" ? "bg-[#FF8C00] text-black font-extrabold" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tItem}
                    </button>
                  ))}
                </div>

                {/* RANKINGS INTERACTIVE TABLE */}
                <div className="p-4 bg-white/2 border border-white/10 rounded-2xl shadow-xl overflow-x-auto text-left">
                  <table className="w-full text-xs font-sans">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase font-bold text-left">
                        <th className="pb-3 text-left">Standing Rank</th>
                        <th className="pb-3 text-left">Scholar student</th>
                        <th className="pb-3 text-center">Branch</th>
                        <th className="pb-3 text-center">Registrations</th>
                        <th className="pb-3 text-center">Points</th>
                        <th className="pb-3 text-right">Badge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {leaderboardUsers.map((item, idx) => {
                        const isStudent = item.isLoggedUser;
                        return (
                          <tr 
                            key={idx} 
                            className={`transition-colors hover:bg-white/2 ${
                              isStudent ? "bg-white/4 border-l-2 border-l-[#FF8C00] font-semibold" : ""
                            }`}
                          >
                            <td className="py-3 text-left font-mono">
                              {item.rank === 1 ? (
                                <span className="p-1 px-2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">1st 🥇</span>
                              ) : item.rank === 2 ? (
                                <span className="p-1 px-2 rounded bg-gray-400/10 text-gray-300 border border-gray-400/20 font-bold">2nd 🥈</span>
                              ) : item.rank === 3 ? (
                                <span className="p-1 px-2 rounded bg-amber-700/10 text-amber-600 border border-amber-700/20 font-bold">3rd 🥉</span>
                              ) : (
                                <span className="pl-2 font-bold text-gray-400"># {item.rank}</span>
                              )}
                            </td>
                            <td className="py-3 text-left">
                              <span className={`block font-sans ${isStudent ? "text-amber-400 font-bold" : "text-white"}`}>
                                {item.name} {isStudent && <span className="text-[8.5px] font-mono text-[#FF8C00] uppercase font-bold border border-amber-500/20 p-0.5 rounded px-1.5 ml-1.5">You</span>}
                              </span>
                            </td>
                            <td className="py-3 text-center">
                              <span className="p-1 px-2 rounded-lg bg-white/5 text-gray-400 text-[10px] font-mono">{item.branch}</span>
                            </td>
                            <td className="py-3 text-center text-gray-300 font-mono">{item.eventsCount}</td>
                            <td className="py-3 text-center font-orbitron text-[#FF8C00] font-bold">{item.points} pts</td>
                            <td className="py-3 text-right">
                              {item.badge ? (
                                <span className="text-[10px] font-bold bg-[#FF8C00]/10 text-[#FF8C00] px-2 py-0.5 rounded">{item.badge}</span>
                              ) : (
                                <span className="text-gray-600 font-mono">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Calculation rules drop expandable */}
                <div className="p-4 bg-white/2 border border-white/5 rounded-2xl text-left font-sans">
                  <button
                    onClick={() => setPointsExplainedExpanded(!pointsExplainedExpanded)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>How are points calculated?</span>
                    {pointsExplainedExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {pointsExplainedExpanded && (
                    <div className="mt-3.5 space-y-3.5 border-t border-white/5 pt-3 text-[11px] text-gray-400 font-sans leading-relaxed animate-fade-in text-left">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-2.5 rounded-xl bg-black/30 border border-white/5">
                          <span className="text-[#FF8C00] font-bold block font-orbitron">+25 Points</span>
                          <span className="block mt-0.5">Earned for standard event participation check-in.</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-black/30 border border-white/5">
                          <span className="text-amber-400 font-bold block font-orbitron">+50 Points</span>
                          <span className="block mt-0.5">Awarded for securing top podium placements.</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-black/30 border border-white/5">
                          <span className="text-emerald-400 font-bold block font-orbitron">+25 Bonus Points</span>
                          <span className="block mt-0.5">Awarded for completing workshops with certification.</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-500 italic block pt-1 text-center">
                        * All standing updates process and cache nightly on official database cron checks.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 7: AI PICKS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "ai" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header logs */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">AI Event Recommendations</h2>
                  <p className="text-xs text-gray-400 mt-1">Get custom recommended courses mapped by deep learning of profile interests.</p>
                </div>

                {/* Personalization Inputs */}
                <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-5 shadow-xl text-left text-xs">
                  <h3 className="font-orbitron font-extrabold text-sm text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Personalize My Recommendations
                  </h3>

                  {/* Multi-select tag chips */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Interest Tag Tags (Select multi):</label>
                    <div className="flex flex-wrap gap-2 pt-1 font-sans">
                      {["Coding", "Design", "Public Speaking", "Sports", "Music", "Photography", "Research", "Networking", "Leadership"].map(tag => {
                        const isSel = selectedInterests.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleInterestTagToggle(tag)}
                            className={`px-3 py-1 text-xs rounded-full border cursor-pointer transition-all ${
                              isSel 
                                ? "bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] text-black font-extrabold border-amber-500" 
                                : "bg-white/2 border-white/10 text-gray-400 hover:bg-white/10"
                            }`}
                          >
                            {isSel ? `✓ ${tag}` : tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Radios side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* type pref */}
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Event Type Preference:</label>
                      <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/10 gap-1 mt-1 font-sans">
                        {(["Technical", "Cultural", "Both"] as const).map(pType => (
                          <button
                            key={pType}
                            type="button"
                            onClick={() => setAiTypePreference(pType)}
                            className={`flex-1 py-1 rounded-lg text-center transition-colors text-xs font-semibold ${
                              aiTypePreference === pType 
                                ? "bg-[#FF8C00] text-black font-extrabold text-xs" 
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {pType}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* availability pref */}
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">My Availability:</label>
                      <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/10 gap-1 mt-1 font-sans">
                        {(["Weekdays", "Weekends", "Any"] as const).map(avail => (
                          <button
                            key={avail}
                            type="button"
                            onClick={() => setAiAvailability(avail)}
                            className={`flex-1 py-1 rounded-lg text-center transition-colors text-xs font-semibold ${
                              aiAvailability === avail 
                                ? "bg-[#FF8C00] text-black font-extrabold text-xs" 
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            {avail}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommendation action trigger */}
                  <button
                    onClick={executeGetRecommendations}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] hover:opacity-90 hover:scale-[1.01] text-black font-orbitron text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center gap-2 shadow-lg shadow-orange-950/25"
                  >
                    <Cpu className="w-4 h-4 text-black animate-pulse" />
                    Get AI Recommendations
                  </button>
                </div>

                {/* SKELETON LOADER ANIMATOR */}
                {aiLoading && (
                  <div className="p-8 bg-white/2 border border-white/5 rounded-2xl flex flex-col justify-center items-center text-center space-y-3.5">
                    <span className="w-8 h-8 rounded-full border-2 border-[#FF8C00] border-t-transparent animate-spin block" />
                    <p className="text-xs text-gray-400 font-mono italic">IRIS intelligence loading profiles & computing interest indexes...</p>
                  </div>
                )}

                {/* GENERATED RECS ITEMS GRID */}
                {showAiResults && !aiLoading && (
                  <div className="p-5 bg-white/2 border border-white/10 rounded-2xl shadow-xl space-y-4 text-left animate-fade-in">
                    
                    <div className="border-b border-white/5 pb-2">
                      <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-[#FF8C00]">
                        ✨ Recommended for Sunil — {aiTypePreference === "Both" ? "Technical + Cultural" : aiTypePreference} Interest
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      {[
                        { id: "ev-1", percent: "98% match", rText: "Aligns with your CSE branch and coding interests" },
                        { id: "ev-4", percent: "94% match", rText: "Hands-on coding workshop matching WebDev tags" },
                        { id: "ev-10", percent: "88% match", rText: "Research core lecture aligning computer network interests" },
                        { id: "ev-7", percent: "85% match", rText: "AI + Data Science seminar matching coursework profile" }
                      ].map((item, idx) => {
                        const originalEv = sessionEvents.find(e => e.id === item.id);
                        if (!originalEv) return null;
                        return (
                          <div key={idx} className="p-4 bg-[#0B011D]/90 border border-white/5 border-l-2 border-l-[#FF8C00] rounded-xl flex flex-col justify-between space-y-3 text-left">
                            <div className="space-y-1.5 overflow-hidden">
                              <div className="flex justify-between items-center gap-4">
                                <span className="text-[9.5px] uppercase font-mono font-bold text-[#FF8C00]">{originalEv.category}</span>
                                <span className="text-[9px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-mono font-bold shrink-0">{item.percent}</span>
                              </div>
                              <h4 className="font-bold text-xs text-white truncate">{originalEv.title}</h4>
                              <p className="text-[10px] text-[#FF8C00] font-mono">📍 {originalEv.venue}</p>
                              <p className="text-[10.5px] text-gray-500 italic leading-snug">"Why: {item.rText}"</p>
                            </div>

                            <div className="text-right">
                              {originalEv.registered ? (
                                <span className="text-[10px] font-bold text-green-400 bg-emerald-950 px-2.5 py-1 rounded">Already Registered ✓</span>
                              ) : (
                                <button
                                  onClick={() => handleRegisterEvent(originalEv.id, originalEv.title)}
                                  className="px-3.5 py-1 bg-gradient-to-r from-[#FF8C00] to-[#F59E0B] text-black font-semibold text-xs rounded-lg transition-transform hover:scale-105"
                                >
                                  Register
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-[9.5px] text-gray-500 italic block pt-1.5 text-center leading-snug">
                      * Recommendations algorithm updates dynamically following changes in enrollment standings.
                    </p>
                  </div>
                )}

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 8: EVENT GALLERY ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "gallery" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Header logs */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Event Gallery</h2>
                  <p className="text-xs text-gray-400 mt-1">Photos from past campus cultural nights, technical festivals, and athletics meets.</p>
                </div>

                {/* Filter segments tab row */}
                <div className="flex overflow-x-auto whitespace-nowrap gap-2 pb-1 scrollbar-none font-sans text-xs">
                  {["All", "Technovation", "Cultural", "Sports", "Workshops"].map(gKey => (
                    <button
                      key={gKey}
                      type="button"
                      onClick={() => setGalleryFilter(gKey)}
                      className={`px-4 py-1.5 rounded-full border cursor-pointer transition-colors ${
                        galleryFilter === gKey
                          ? "bg-[#FF8C00] border-[#FF8C00] text-black font-extrabold"
                          : "bg-white/2 border-white/10 text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {gKey}
                    </button>
                  ))}
                </div>

                {/* PHOTO GALLERY IMAGES GRID */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                  {galleryItems
                    .filter(item => galleryFilter === "All" || item.category === galleryFilter)
                    .map((photo, index) => (
                      <div 
                        key={photo.id}
                        onClick={() => {
                          const originalIndex = galleryItems.findIndex(item => item.id === photo.id);
                          setLightboxIndex(originalIndex);
                        }}
                        className="group bg-[#060012] border border-white/5 rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.03] shadow-lg flex flex-col justify-between"
                      >
                        {/* Gradient illustration box representation */}
                        <div className={`h-[120px] bg-gradient-to-br ${photo.gradient} relative flex items-center justify-center transition-all group-hover:brightness-110`}>
                          <span className="text-3xl filter drop-shadow">{photo.emoji}</span>
                          
                          {/* Hover Overlay centered action view */}
                          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-bold text-white uppercase tracking-wider">
                            View Gallery →
                          </div>
                        </div>

                        {/* Title and stats layout body */}
                        <div className="p-3 flex items-center justify-between gap-2 overflow-hidden text-left bg-white/2">
                          <div className="overflow-hidden">
                            <span className="block text-xs font-bold text-white truncate">{photo.title}</span>
                            <span className="block text-[9.5px] text-gray-500 font-mono mt-0.5">{photo.date}</span>
                          </div>
                          <span className="text-[9px] text-[#FF8C00] font-mono font-bold shrink-0">📸 {photo.photoCount} pics</span>
                        </div>

                      </div>
                    ))}
                </div>

                {/* PHOTOS DETAILED FULL SCREEN LIGHTBOX MODAL */}
                {lightboxIndex !== null && (
                  <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex flex-col justify-between z-[99999] animate-fade-in relative p-6 text-left">
                    
                    {/* Header bar controls */}
                    <header className="flex justify-between items-center text-white border-b border-white/10 pb-4">
                      <h4 className="font-orbitron font-extrabold text-[#FF8C00] text-sm tracking-wide">
                        {galleryItems[lightboxIndex].title} — {galleryItems[lightboxIndex].date}
                      </h4>
                      <button 
                        onClick={() => setLightboxIndex(null)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono font-bold hover:bg-white/15 cursor-pointer text-white"
                      >
                        <X className="w-4 h-4" /> Close
                      </button>
                    </header>

                    {/* Central screen graphic loop frame */}
                    <div className="flex-1 flex items-center justify-between gap-4 max-w-4xl mx-auto w-full py-8">
                      {/* Left arrow trigger navigation */}
                      <button 
                        type="button"
                        onClick={() => setLightboxIndex(prev => prev !== null ? (prev - 1 + galleryItems.length) % galleryItems.length : null)}
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                        title="Previous Photo Page"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>

                      {/* Display Canvas Graphic representation placeholder */}
                      <div className={`flex-1 h-[280px] sm:h-[400px] rounded-2xl bg-gradient-to-br ${galleryItems[lightboxIndex].gradient} relative flex flex-col items-center justify-center p-8 text-center overflow-hidden border border-white/10 shadow-2xl`}>
                        {/* Decorative subtle grid lines overlay */}
                        <div className="absolute inset-0 pointer-events-none opacity-25" style={{
                          backgroundImage: 'radial-gradient(ellipse at center, transparent 20%, #000 100%), repeating-linear-gradient(0deg, #120126, #120126 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, #120126, #120126 1px, transparent 1px, transparent 20px)'
                        }} />

                        {/* Event icon floating centered */}
                        <span className="text-7xl filter drop-shadow-xl animate-spin-slow z-10">{galleryItems[lightboxIndex].emoji}</span>
                        
                        <p className="text-white font-orbitron font-extrabold tracking-widest text-[11px] uppercase mt-6 z-10 bg-black/40 p-2 px-4 rounded-full border border-white/5">
                          PREVIEWING DIGITAL ARCHIVES IN CAMPUS CLOUD
                        </p>
                      </div>

                      {/* Right index scroll trigger navigation */}
                      <button 
                        type="button"
                        onClick={() => setLightboxIndex(prev => prev !== null ? (prev + 1) % galleryItems.length : null)}
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                        title="Next Photo Page"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Footer bar controls */}
                    <footer className="flex justify-between items-center text-xs text-gray-500 font-mono border-t border-white/10 pt-4">
                      <span>Photo {lightboxIndex + 1} of {galleryItems.length} checked archives log</span>
                      <button 
                        onClick={() => triggerToast("Downloading original image asset...")}
                        className="px-4 py-2 border border-white/10 hover:border-white/25 rounded-lg text-white hover:bg-white/5 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" /> Download original photo
                      </button>
                    </footer>

                  </div>
                )}

              </div>
            )}

          </div>
        </main>

      </div>

    </div>
  );
}
