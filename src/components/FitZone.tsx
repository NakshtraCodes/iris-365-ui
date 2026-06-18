import React, { useState, useEffect } from "react";
import { Dumbbell, Calendar, Clock, Check, X, ShieldAlert, Sparkles, Scale, Target, Utensils, TrendingUp } from "lucide-react";

export default function FitZone() {
  // Dynamic local theme synchronization with the portal
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const checkTheme = () => {
      const isLight = document.documentElement.classList.contains("theme-light");
      setTheme(isLight ? "light" : "dark");
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Navigation State
  const [activeSection, setActiveSection] = useState<"overview" | "book" | "bookings" | "equipment" | "schedule" | "ai">("overview");

  // Stats and state
  const [currentOccupancy, setCurrentOccupancy] = useState<number>(24);
  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);
  const [bookingFilter, setBookingFilter] = useState<"upcoming" | "past">("upcoming");

  // Success/Cancel Toasts state
  const [toast, setToast] = useState<{ message: string; show: boolean; type: "success" | "cancelled" }>({
    message: "",
    show: false,
    type: "success"
  });

  // AI Personal Schedule Maker states
  const [currentWeight, setCurrentWeight] = useState<string>("75");
  const [targetWeight, setTargetWeight] = useState<string>("70");
  const [fitnessGoal, setFitnessGoal] = useState<string>("Weight Loss");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [aiRecommendation, setAiRecommendation] = useState<{
    mealPlan: string;
    exercisePlan: string;
    equipmentGuide: string;
    tips: string[];
  } | null>(null);
  const [aiError, setAiError] = useState<string>("");
  const [aiActiveTab, setAiActiveTab] = useState<"meal" | "exercise" | "equipment">("meal");

  useEffect(() => {
    const savedCurr = localStorage.getItem("fitzone_current_weight");
    const savedTarg = localStorage.getItem("fitzone_target_weight");
    const savedGoal = localStorage.getItem("fitzone_fitness_goal");
    const savedRec = localStorage.getItem("fitzone_ai_recommendation");

    if (savedCurr) setCurrentWeight(savedCurr);
    if (savedTarg) setTargetWeight(savedTarg);
    if (savedGoal) setFitnessGoal(savedGoal);
    if (savedRec) {
      try {
        setAiRecommendation(JSON.parse(savedRec));
      } catch (e) {
        console.error("Local persistence read error:", e);
      }
    }
  }, []);

  const handleGenerateAIPlan = async () => {
    if (!currentWeight || isNaN(parseFloat(currentWeight)) || parseFloat(currentWeight) <= 0) {
      setAiError("Please supply a valid numeric current weight.");
      return;
    }
    if (!targetWeight || isNaN(parseFloat(targetWeight)) || parseFloat(targetWeight) <= 0) {
      setAiError("Please supply a valid numeric target weight.");
      return;
    }

    setIsGenerating(true);
    setAiError("");

    try {
      const response = await fetch("/api/gemini/fitzone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentWeight,
          targetWeight,
          goal: fitnessGoal,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to contact the digital coaching API gateway.");
      }

      const data = await response.json();
      setAiRecommendation(data);

      // Persist results
      localStorage.setItem("fitzone_current_weight", currentWeight);
      localStorage.setItem("fitzone_target_weight", targetWeight);
      localStorage.setItem("fitzone_fitness_goal", fitnessGoal);
      localStorage.setItem("fitzone_ai_recommendation", JSON.stringify(data));

      triggerToast("Bespoke AI schedule generated!", "success");
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Failed to compile recommendations. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClearAIPlan = () => {
    setAiRecommendation(null);
    setAiError("");
    localStorage.removeItem("fitzone_current_weight");
    localStorage.removeItem("fitzone_target_weight");
    localStorage.removeItem("fitzone_fitness_goal");
    localStorage.removeItem("fitzone_ai_recommendation");
    triggerToast("Personal schedule cleared", "cancelled");
  };

  // Handle Toast Auto-Dismiss
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // Show Toast helper
  const triggerToast = (message: string, type: "success" | "cancelled") => {
    setToast({ message, show: true, type });
  };

  // Generate 7 days starting from today dynamically
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const datePills = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    
    let dayLabel = daysOfWeek[d.getDay()];
    let listLabel = d.toLocaleString('en-US', { month: 'short', day: 'numeric' });
    let isToday = i === 0;
    let isTomorrow = i === 1;

    return {
      index: i,
      dayName: dayLabel,
      dateNum: d.getDate(),
      listLabel: isToday ? "Today" : isTomorrow ? "Tomorrow" : listLabel,
      dateKey: d.toISOString().split("T")[0],
    };
  });

  // State of all Booked slots indexed by "dateIndex-slotIndex"
  const [bookedSlots, setBookedSlots] = useState<Record<string, boolean>>({
    "0-5": true // Today, 5:00 PM - 6:00 PM
  });

  // List of upcoming bookings
  const [upcomingBookings, setUpcomingBookings] = useState<Array<{
    id: string;
    dateLabel: string;
    time: string;
    status: string;
    slotKey: string;
  }>>([
    { id: "b-0", dateLabel: "Today", time: "5:00 PM – 6:00 PM", status: "Slot confirmed", slotKey: "0-5" },
    { id: "b-1", dateLabel: "Tomorrow", time: "6:00 AM – 7:00 AM", status: "Slot confirmed", slotKey: "1-0" },
    { id: "b-2", dateLabel: "13 Jun", time: "4:00 PM – 5:00 PM", status: "Slot confirmed", slotKey: "custom-13jun" },
  ]);

  // Set companion initial booked state for the second initial item we seeded:
  useEffect(() => {
    setBookedSlots(prev => ({
      ...prev,
      "0-5": true,
      "1-0": true,
    }));
  }, []);

  // Past Bookings list (4 items)
  const pastBookings = [
    { date: "10 Jun", time: "6:00 AM – 7:00 AM", status: "Completed" },
    { date: "08 Jun", time: "5:00 PM – 6:00 PM", status: "Completed" },
    { date: "06 Jun", time: "7:00 PM – 8:00 PM", status: "Completed" },
    { date: "04 Jun", time: "4:00 PM – 5:00 PM", status: "Completed" },
  ];

  // Slot definitions for the grid
  const slotsTemplate = [
    { id: 0, time: "6:00 AM – 7:00 AM", initialStatus: "Available", capacity: "08/40" },
    { id: 1, time: "7:00 AM – 8:00 AM", initialStatus: "Full", capacity: "40/40" },
    { id: 2, time: "8:00 AM – 9:00 AM", initialStatus: "Full", capacity: "40/40" },
    { id: 3, time: "9:00 AM – 10:00 AM", initialStatus: "Available", capacity: "12/40" },
    { id: 4, time: "4:00 PM – 5:00 PM", initialStatus: "Available", capacity: "19/40" },
    { id: 5, time: "5:00 PM – 6:00 PM", initialStatus: "Available", capacity: "24/40" },
    { id: 6, time: "6:00 PM – 7:00 PM", initialStatus: "Full", capacity: "40/40" },
    { id: 7, time: "7:00 PM – 8:00 PM", initialStatus: "Available", capacity: "32/40" },
  ];

  // Handle Book Slot click
  const handleBookSlot = (slotIndex: number, timeStr: string) => {
    const key = `${selectedDateIndex}-${slotIndex}`;
    
    // Safety check
    if (bookedSlots[key]) return;

    // Update state
    setBookedSlots(prev => ({ ...prev, [key]: true }));

    // Dynamic date label
    const selectedDate = datePills[selectedDateIndex];
    const dateLabel = selectedDate.listLabel;

    // Append to upcoming bookings
    const newBooking = {
      id: `b-${Date.now()}`,
      dateLabel: dateLabel,
      time: timeStr,
      status: "Slot confirmed",
      slotKey: key
    };

    setUpcomingBookings(prev => [newBooking, ...prev]);

    // Show dynamic success toast
    triggerToast("Slot booked successfully ✓", "success");

    // Proportional capacity increase for realism
    if (selectedDateIndex === 0) {
      setCurrentOccupancy(prev => Math.min(40, prev + 1));
    }
  };

  // Handle Cancel Booking click
  const handleCancelBooking = (id: string, slotKey: string) => {
    // Filter out the upcoming booking
    setUpcomingBookings(prev => prev.filter(b => b.id !== id));

    // Release the booked slot state
    setBookedSlots(prev => {
      const copy = { ...prev };
      delete copy[slotKey];
      return copy;
    });

    // Show cancellation toast
    triggerToast("Booking cancelled", "cancelled");

    // Proportional occupancy decrement
    if (slotKey.startsWith("0-")) {
      setCurrentOccupancy(prev => Math.max(0, prev - 1));
    }
  };

  // Calculate dynamic indicator color based on occupancy levels
  const getCapacityColor = (occupied: number) => {
    if (occupied >= 36) return "#E31837";
    if (occupied >= 20) return "#FF8C00";
    return "#10B981";
  };

  const getCapacityStatusText = (occupied: number) => {
    if (occupied >= 40) {
      return `🔴 GYM FULL — ${occupied}/40 Occupied`;
    }
    return `🟢 ${occupied}/40 Occupied — Space Available`;
  };

  // Equipment Status list
  const equipmentList = [
    { name: "Treadmill 1", status: "Available" },
    { name: "Treadmill 2", status: "In Use" },
    { name: "Treadmill 3", status: "In Use" },
    { name: "Treadmill 4", status: "Available" },
    { name: "Cycling Bike 1", status: "Available" },
    { name: "Cycling Bike 2", status: "Maintenance" },
    { name: "Bench Press", status: "In Use" },
    { name: "Dumbbells Set", status: "Available" },
    { name: "Pull-up Bar", status: "Available" },
    { name: "Rowing Machine", status: "In Use" },
    { name: "Leg Press", status: "Available" },
    { name: "Shoulder Press", status: "Maintenance" },
  ];

  // Weekly Schedule Days Array
  const weeklySchedule = [
    { day: "Mon", hours: "6:00 AM – 8:00 PM", session: "", sessionColor: "" },
    { day: "Tue", hours: "6:00 AM – 8:00 PM", session: "Yoga 7AM", sessionColor: "#8A2BE2" },
    { day: "Wed", hours: "6:00 AM – 8:00 PM", session: "", sessionColor: "" },
    { day: "Thu", hours: "6:00 AM – 8:00 PM", session: "Zumba 6PM", sessionColor: "#FF8C00" },
    { day: "Fri", hours: "6:00 AM – 8:00 PM", session: "", sessionColor: "" },
    { day: "Sat", hours: "7:00 AM – 5:00 PM", session: "CrossFit 8AM", sessionColor: "#E31837" },
    { day: "Sun", hours: "CLOSED", session: "", sessionColor: "" },
  ];

  // Resolve today's weekday index
  const currentJsDay = new Date().getDay();
  const todayRowIndex = currentJsDay === 0 ? 6 : currentJsDay - 1;

  // Equipment stats count derivations
  const countAvailable = equipmentList.filter((eq) => eq.status === "Available").length;
  const countInUse = equipmentList.filter((eq) => eq.status === "In Use").length;
  const countMaintenance = equipmentList.filter((eq) => eq.status === "Maintenance").length;

  return (
    <div id="fitzone-outer-container" className="text-white select-none relative flex flex-col bg-[#090317] border border-[#2D066B]/20 rounded-xl overflow-hidden font-sans text-gray-200 shadow-2xl min-h-[750px]">
      {/* Dynamic CSS Scrollbars & Perfect Campus Core Style Matching */}
      <style>{`
        .custom-fit-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-fit-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-fit-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #E31837 0%, #EF4444 100%);
          border-radius: 3px;
        }
        .custom-fit-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #B91C1C 0%, #E31837 100%);
        }

        /* Dynamic Light/Dark overrides for IRIS FitZone to match Campus Core */
        .theme-light #fitzone-outer-container {
          background-color: #ffffff !important;
          color: #0f172a !important;
          border-color: rgba(138, 43, 226, 0.15) !important;
        }
        .theme-light #fitzone-header {
          background-color: #ffffff !important;
          border-bottom-color: rgba(138, 43, 226, 0.12) !important;
          color: #1e293b !important;
        }
        .theme-light #fitzone-header h2 {
          color: #7c3aed !important;
        }
        .theme-light #fitzone-header span,
        .theme-light #fitzone-header p,
        .theme-light #fitzone-header div {
          color: #475569 !important;
        }
        .theme-light #fitzone-sidebar {
          background-color: #f8fafc !important;
          border-right-color: rgba(138, 43, 226, 0.12) !important;
        }
        .theme-light .fitzone-sidebar-title {
          color: #64748b !important;
        }
        .theme-light #fitzone-sidebar-trainer {
          background-color: #f1f5f9 !important;
          border-color: rgba(138, 43, 226, 0.1) !important;
          color: #475569 !important;
        }
        .theme-light #fitzone-sidebar-trainer span {
          color: #0f172a !important;
        }
        .theme-light #fitzone-content {
          background-color: #f1f5f9 !important;
        }
        
        /* Navigation items */
        .theme-light .fitzone-nav-item {
          color: #475569 !important;
        }
        .theme-light .fitzone-nav-item:hover {
          background-color: rgba(227, 24, 55, 0.05) !important;
          color: #E31837 !important;
        }
        .theme-light .fitzone-nav-item.active {
          background-color: rgba(227, 24, 55, 0.08) !important;
          color: #E31837 !important;
          border-left-color: #E31837 !important;
        }
        
        /* Card cards */
        .theme-light .fitzone-card {
          background-color: #ffffff !important;
          border-color: rgba(138, 43, 226, 0.12) !important;
          color: #1e293b !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03) !important;
        }
        .theme-light .fitzone-card h3,
        .theme-light .fitzone-card h4,
        .theme-light .fitzone-card span,
        .theme-light .fitzone-card p,
        .theme-light .fitzone-card div,
        .theme-light .fitzone-card li {
          color: #1e293b !important;
        }
        .theme-light .fitzone-card p.text-white/40,
        .theme-light .fitzone-card span.text-white/40,
        .theme-light .fitzone-card p.text-white/35,
        .theme-light .fitzone-card span.text-white/35,
        .theme-light .fitzone-card .text-white/35 {
          color: #64748b !important;
        }
        .theme-light .fitzone-card p.text-white/60,
        .theme-light .fitzone-card span.text-white/60,
        .theme-light .fitzone-card p.text-white/80,
        .theme-light .fitzone-card span.text-white/80,
        .theme-light .fitzone-card .text-white/60,
        .theme-light .fitzone-card .text-white/80 {
          color: #475569 !important;
        }
        
        /* Form, date select and button controls */
        .theme-light .date-pill-btn {
          background-color: #f1f5f9 !important;
          border-color: rgba(138, 43, 226, 0.12) !important;
          color: #475569 !important;
        }
        .theme-light .date-pill-btn:hover {
          background-color: #e2e8f0 !important;
        }
        .theme-light .date-pill-btn.active {
          background-color: #E31837 !important;
          border-color: #E31837 !important;
          color: #ffffff !important;
        }
        .theme-light .fitzone-input,
        .theme-light .fitzone-select,
        .theme-light .fitzone-textarea {
          background-color: #ffffff !important;
          border-color: rgba(138, 43, 226, 0.15) !important;
          color: #0f172a !important;
        }
        .theme-light .fitzone-tab-btn {
          background-color: #f1f5f9 !important;
          color: #475569 !important;
        }
        .theme-light .fitzone-tab-btn.active {
          background-color: #E31837 !important;
          color: #ffffff !important;
        }
        .theme-light .fitzone-mobile-tab-btn {
          background-color: #f1f5f9 !important;
          color: #475569 !important;
        }
        .theme-light .fitzone-mobile-tab-btn.active {
          background-color: #E31837 !important;
          color: #ffffff !important;
        }
      `}</style>

      {/* ━━━ TOAST NOTIFICATIONS ABOVE ALL ━━━ */}
      {toast.show && (
        <div 
          onClick={() => setToast(prev => ({ ...prev, show: false }))}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded border shadow-2xl transition-all duration-300 transform translate-y-0 cursor-pointer animate-bounce ${
            toast.type === "success" 
              ? "bg-[#0c2a1c] border-[#10B981]/40 text-[#10B981]" 
              : "bg-[#2d0f13] border-[#E31837]/40 text-[#EF4444]"
          }`}
        >
          <div className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: toast.type === "success" ? "#10B981" : "#E31837" }} />
          <span className="font-sans font-medium text-xs tracking-wider">
            {toast.message}
          </span>
        </div>
      )}

      {/* ━━━ ZONE 1: TOP HEADER BAR ━━━ */}
      <div id="fitzone-header" className="h-[56px] min-h-[56px] border-b border-[#2C1952]/30 bg-[#060210]/50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="font-orbitron font-bold text-white tracking-wide text-[1.2rem] leading-none">
            IRIS FitZone
          </h2>
          <span className="font-sans font-light text-white/40 text-[0.75rem] leading-none border-l border-white/10 pl-3">
            College Gymnasium
          </span>
        </div>

        {/* Live capacity pill */}
        <div className="bg-[#140D26]/60 border border-[#2C1952]/30 px-3.5 py-1.5 rounded-sm flex items-center gap-2">
          <span className="font-sans font-semibold tracking-wide text-xs" style={{ color: getCapacityColor(currentOccupancy) }}>
            {getCapacityStatusText(currentOccupancy)}
          </span>
        </div>
      </div>

      {/* ━━━ INNER LAYOUT CONTAINER ━━━ */}
      <div className="flex flex-1 flex-col md:flex-row relative min-h-[calc(750px-56px)]">
        
        {/* ━━━ ZONE 2: LEFT INNER SIDEBAR (DESKTOP) ━━━ */}
        <div id="fitzone-sidebar" className="hidden md:flex md:absolute md:top-0 md:bottom-0 md:left-0 md:w-[200px] flex-col bg-[#110a24] border-r border-[#4a2e8c]/50 py-4 justify-between z-10">
          <div className="flex-1 overflow-y-auto custom-fit-scrollbar">
            {/* SIDEBAR TITLE */}
            <div className="fitzone-sidebar-title font-orbitron font-normal text-[0.6rem] text-white/30 uppercase tracking-[0.15em] px-4 mb-3">
              FITZONE MENU
            </div>

            {/* 6 NAV ITEMS */}
            <div className="space-y-1">
              {[
                { id: "overview", icon: "📊", label: "Overview" },
                { id: "book", icon: "🗓", label: "Book a Slot" },
                { id: "bookings", icon: "📋", label: "My Bookings" },
                { id: "equipment", icon: "🏋", label: "Equipment" },
                { id: "schedule", icon: "📅", label: "Schedule" },
                { id: "ai", icon: "🤖", label: "AI Planner" },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveSection(item.id as any)}
                    className={`fitzone-nav-item group px-4 py-[10px] flex items-center gap-[10px] transition-all duration-200 ease-in-out cursor-pointer ${
                      isActive
                        ? "active bg-[#E31837]/15 border-l-[3px] border-[#E31837] text-white pl-[13px]"
                        : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="text-lg leading-none" style={{ fontSize: "18px" }}>
                      {item.icon}
                    </span>
                    <span className="font-sans font-medium text-[0.82rem]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Gym Trainer small card */}
          <div className="mt-auto pt-4 border-t border-white/[0.05] px-4">
            <div id="fitzone-sidebar-trainer" className="bg-white/[0.02] p-3 rounded flex flex-col gap-1">
              <span className="font-sans font-medium text-white text-[0.78rem]">Mr. Ajay Verma</span>
              <span className="font-sans font-light text-white/40 text-[0.72rem]">Mon–Sat 7AM–1PM</span>
              <span className="font-sans font-medium text-[#8A2BE2] text-[0.72rem]">📞 Ext: 204</span>
            </div>
          </div>
        </div>

        {/* ━━━ ZONE 3: RIGHT CONTENT AREA ━━━ */}
        <div id="fitzone-content" className="flex-1 md:pl-[200px] p-6 overflow-y-auto bg-[#080213]">
          
          {/* MOBILE NAVIGATION TAB BAR (<768px) */}
          <div className="md:hidden flex gap-1.5 overflow-x-auto pb-3 mb-4 border-b border-white/5 scrollbar-none custom-fit-scrollbar">
            {[
              { id: "overview", label: "Overview" },
              { id: "book", label: "Book Slot" },
              { id: "bookings", label: "Bookings" },
              { id: "equipment", label: "Equipment" },
              { id: "schedule", label: "Schedule" },
              { id: "ai", label: "AI Planner" },
            ].map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`fitzone-mobile-tab-btn px-4 py-2 rounded text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "active bg-[#E31837] text-white"
                      : "bg-white/[0.03] text-white/60 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ACTIVE CONTENT VIEW SWITCHER */}
          <div className="w-full">
            
            {/* SECTION 1: OVERVIEW */}
            {activeSection === "overview" && (
              <div className="space-y-6 animate-fade-in">
                {/* 2x2 Stats Grid on Desktop, responsive on mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* STAT 1: current occupancy */}
                  <div className="fitzone-card bg-white/[0.03] border border-white/10 rounded p-5 relative overflow-hidden flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-orbitron font-bold text-white block" style={{ fontSize: "1.6rem" }}>
                          {currentOccupancy}/40
                        </span>
                        <span className="font-sans font-light text-white/40 uppercase block mt-1 tracking-wider" style={{ fontSize: "0.75rem" }}>
                          Current Occupancy
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded border border-white/15 bg-black/40 flex items-center justify-center">
                        <Dumbbell className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-4">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ 
                          width: `${(currentOccupancy / 40) * 100}%`,
                          backgroundColor: "#E31837" 
                        }} 
                      />
                    </div>
                  </div>

                  {/* STAT 2: bookings this week */}
                  <div className="fitzone-card bg-white/[0.03] border border-white/10 rounded p-5 flex justify-between items-start">
                    <div>
                      <span className="font-orbitron font-bold text-white block" style={{ fontSize: "1.6rem" }}>
                        {upcomingBookings.length}
                      </span>
                      <span className="font-sans font-light text-white/40 uppercase block mt-1 tracking-wider" style={{ fontSize: "0.75rem" }}>
                        My Bookings This Week
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded border border-white/15 bg-black/40 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-[#EF4444]" />
                    </div>
                  </div>

                  {/* STAT 3: next slot */}
                  <div className="fitzone-card bg-white/[0.03] border border-white/10 rounded p-5 flex justify-between items-start">
                    <div>
                      <span className="font-orbitron font-bold text-white block mt-0.5" style={{ fontSize: "1.3rem", lineHeight: "1.2" }}>
                        Today 5:00 PM
                      </span>
                      <span className="font-sans font-light text-white/40 uppercase block mt-2.5 tracking-wider" style={{ fontSize: "0.75rem" }}>
                        Next Slot
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded border border-white/15 bg-black/40 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[#8A2BE2]" />
                    </div>
                  </div>

                  {/* STAT 4: equipment available */}
                  <div className="fitzone-card bg-white/[0.03] border border-white/10 rounded p-5 flex justify-between items-start">
                    <div>
                      <span className="font-orbitron font-bold text-white block" style={{ fontSize: "1.6rem" }}>
                        18/22
                      </span>
                      <span className="font-sans font-light text-white/40 uppercase block mt-1 tracking-wider" style={{ fontSize: "0.75rem" }}>
                        Equipment Available
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded border border-white/15 bg-black/40 flex items-center justify-center">
                      <Dumbbell className="w-5 h-5 text-[#059669]" />
                    </div>
                  </div>
                </div>

                {/* Quick Access Grid Card */}
                <div className="fitzone-card bg-white/[0.03] border border-white/10 rounded p-6 shadow-xl backdrop-blur-md">
                  <h4 className="font-orbitron font-semibold text-white tracking-wide mb-4 text-xs uppercase text-white/40">
                    Quick Access
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setActiveSection("book")}
                      className="p-5 rounded border border-white/5 bg-white/[0.015] hover:border-[#8A2BE2] transition-all text-left font-sans text-xs font-semibold tracking-wide text-white/80 hover:text-white cursor-pointer"
                    >
                      Book a Slot →
                    </button>
                    <button
                      onClick={() => setActiveSection("bookings")}
                      className="p-5 rounded border border-white/5 bg-white/[0.015] hover:border-[#8A2BE2] transition-all text-left font-sans text-xs font-semibold tracking-wide text-white/80 hover:text-white cursor-pointer"
                    >
                      My Bookings →
                    </button>
                    <button
                      onClick={() => setActiveSection("equipment")}
                      className="p-5 rounded border border-white/5 bg-white/[0.015] hover:border-[#8A2BE2] transition-all text-left font-sans text-xs font-semibold tracking-wide text-white/80 hover:text-white cursor-pointer"
                    >
                      Equipment →
                    </button>
                    <button
                      onClick={() => setActiveSection("ai")}
                      className="p-5 rounded border border-white/5 bg-white/[0.015] hover:border-[#8A2BE2] transition-all text-left font-sans text-xs font-semibold tracking-wide text-white/80 hover:text-white cursor-pointer"
                    >
                      AI Planner →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 2: BOOK A SLOT */}
            {activeSection === "book" && (
              <div className="bg-white/[0.03] border border-white/10 rounded p-6 animate-fade-in">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-orbitron font-semibold text-white tracking-wide" style={{ fontSize: "1rem" }}>
                    Book a Gym Slot
                  </h3>
                  <span className="font-mono text-[10px] uppercase text-white/40 tracking-widest bg-white/[0.03] border border-white/5 py-1 px-2.5 rounded">
                    Selected: {datePills[selectedDateIndex].listLabel}
                  </span>
                </div>

                {/* Date Selector Pills */}
                <div className="mb-6">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 custom-fit-scrollbar">
                    {datePills.map((pill) => {
                      const isActive = selectedDateIndex === pill.index;
                      return (
                        <button
                          key={pill.index}
                          onClick={() => setSelectedDateIndex(pill.index)}
                          className="flex-shrink-0 flex flex-col items-center justify-center w-[60px] py-2.5 rounded border cursor-pointer transition-all duration-200"
                          style={{
                            backgroundColor: isActive ? "#E31837" : "rgba(255, 255, 255, 0.03)",
                            borderColor: isActive ? "#E31837" : "rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span 
                            className="font-orbitron font-normal tracking-wider opacity-60 mb-1 block"
                            style={{ fontSize: "0.65rem", color: isActive ? "#ffffff" : "rgba(255,255,255,0.75)" }}
                          >
                            {pill.dayName}
                          </span>
                          <span className="font-sans font-bold text-sm">
                            {pill.dateNum}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots Grid (2 Columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {slotsTemplate.map((slot) => {
                    const currentSlotKey = `${selectedDateIndex}-${slot.id}`;
                    const isBookedByMe = bookedSlots[currentSlotKey];
                    const isFull = slot.initialStatus === "Full" && !isBookedByMe;

                    return (
                      <div
                        key={slot.id}
                        className="bg-white/[0.015] border rounded p-4 flex flex-col justify-between gap-3 transition-all duration-200 relative overflow-hidden"
                        style={{
                          borderColor: isBookedByMe
                            ? "#8A2BE2"
                            : isFull
                            ? "rgba(227, 24, 55, 0.25)"
                            : "rgba(255, 255, 255, 0.08)",
                          background: isBookedByMe 
                            ? "radial-gradient(circle at top right, rgba(138, 43, 226, 0.1), transparent)"
                            : undefined
                        }}
                      >
                        <div className="flex justify-between items-start gap-1">
                          <div>
                            <span className="font-sans font-semibold text-white block" style={{ fontSize: "0.85rem" }}>
                              {slot.time}
                            </span>
                            <span className="font-sans font-normal text-white/35 block mt-1" style={{ fontSize: "0.75rem" }}>
                              Capacity: {isBookedByMe ? "40/40" : slot.capacity} (Occupied)
                            </span>
                          </div>

                          {/* Status Pill */}
                          <div>
                            {isBookedByMe ? (
                              <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wide bg-[#8A2BE2]/25 text-[#cda4fc] px-2 py-1 rounded">
                                Booked by You
                              </span>
                            ) : isFull ? (
                              <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wide bg-red-950/40 text-[#EF4444] px-2 py-1 rounded border border-red-500/10">
                                Full
                              </span>
                            ) : (
                              <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wide bg-[#092a1c] text-[#10B981] px-2 py-1 rounded border border-[#10B981]/15">
                                Available
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Booking Trigger Buttons */}
                        {!isFull && (
                          <div className="mt-1">
                            {isBookedByMe ? (
                              <button
                                disabled
                                className="w-full text-center py-2 rounded text-xs font-sans font-medium tracking-wide bg-[#8A2BE2]/10 text-white/50 border border-[#8A2BE2]/20 cursor-not-allowed"
                              >
                                Confirmed ✓
                              </button>
                            ) : (
                              <button
                                onClick={() => handleBookSlot(slot.id, slot.time)}
                                className="w-full text-center py-2 rounded text-xs font-sans font-semibold tracking-wide text-white bg-gradient-to-r from-[#E31837] to-[#EF4444] hover:from-[#B91C1C] hover:to-[#E31837] cursor-pointer transition-all duration-200 shadow-md shadow-[#E31837]/10"
                              >
                                Book Slot
                              </button>
                            )}
                          </div>
                        )}

                        {isFull && (
                          <div className="mt-1">
                            <button
                              disabled
                              className="w-full text-center py-2 rounded text-xs font-sans font-medium text-white/20 bg-white/[0.02] border border-white/5 cursor-not-allowed"
                            >
                              Slot Full
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SECTION 3: MY BOOKINGS */}
            {activeSection === "bookings" && (
              <div className="bg-white/[0.03] border border-white/10 rounded p-6 flex flex-col w-full animate-fade-in">
                <h3 className="font-orbitron font-semibold text-white tracking-wide mb-5" style={{ fontSize: "1rem" }}>
                  My Bookings
                </h3>

                {/* Toggle tab selector */}
                <div className="flex gap-2.5 p-1 bg-white/[0.02] border border-white/10 rounded-full mb-6">
                  <button
                    onClick={() => setBookingFilter("upcoming")}
                    className={`flex-1 text-center py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-150 cursor-pointer ${
                      bookingFilter === "upcoming"
                        ? "bg-[#E31837] text-white font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Upcoming ({upcomingBookings.length})
                  </button>
                  <button
                    onClick={() => setBookingFilter("past")}
                    className={`flex-1 text-center py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-150 cursor-pointer ${
                      bookingFilter === "past"
                        ? "bg-[#E31837] text-white font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Past ({pastBookings.length})
                  </button>
                </div>

                {/* Bookings List Stack */}
                <div className="space-y-4">
                  {bookingFilter === "upcoming" ? (
                    upcomingBookings.length === 0 ? (
                      <div className="flex flex-col justify-center items-center text-center py-12 text-white/30 border border-dashed border-white/5 rounded">
                        <Calendar className="w-10 h-10 mb-3 opacity-30" />
                        <p className="font-sans text-xs">No upcoming sessions booked</p>
                      </div>
                    ) : (
                      upcomingBookings.map((b) => (
                        <div
                          key={b.id}
                          className="bg-white/[0.01] border border-white/5 border-l-[3px] p-4 flex justify-between items-center transition-all duration-300"
                          style={{ borderLeftColor: "#E31837" }}
                        >
                          <div>
                            <h4 className="font-sans font-semibold text-white tracking-wide" style={{ fontSize: "0.9rem" }}>
                              {b.dateLabel} — {b.time}
                            </h4>
                            <span className="font-sans text-[#10B981] font-normal block mt-1" style={{ fontSize: "0.75rem" }}>
                              Slot confirmed
                            </span>
                          </div>

                          <button
                            onClick={() => handleCancelBooking(b.id, b.slotKey)}
                            className="px-3 py-1.5 rounded text-[11px] font-sans font-semibold border border-[#E31837] text-[#EF4444] hover:bg-[#E31837]/10 transition-colors cursor-pointer shrink-0"
                          >
                            Cancel Booking
                          </button>
                        </div>
                      ))
                    )
                  ) : (
                    pastBookings.map((p, idx) => (
                      <div
                        key={idx}
                        className="bg-white/[0.01] border border-white/5 border-l-[3px] p-4 flex justify-between items-center"
                        style={{ borderLeftColor: "#10B981" }}
                      >
                        <div>
                          <h4 className="font-sans font-semibold text-white tracking-wide" style={{ fontSize: "0.9rem" }}>
                            {p.date} — {p.time}
                          </h4>
                          <span className="font-sans text-white/40 block mt-1" style={{ fontSize: "0.75rem" }}>
                            Checked in & Completed
                          </span>
                        </div>

                        <span className="bg-emerald-950/45 text-[#10B981] px-2.5 py-1 text-[10px] font-sans uppercase font-medium rounded border border-[#10B981]/15">
                          Completed
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* SECTION 4: EQUIPMENT */}
            {activeSection === "equipment" && (
              <div className="bg-white/[0.03] border border-white/10 rounded p-6 w-full animate-fade-in">
                <h3 className="font-orbitron font-semibold text-white tracking-wide mb-3" style={{ fontSize: "1rem" }}>
                  Equipment Status
                </h3>

                {/* 3 inline glass count chips */}
                <div className="flex flex-wrap gap-2.5 mb-5">
                  <div className="bg-white/[0.022] border border-white/10 rounded px-3 py-1.5 text-xs font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    <span className="text-white/40 font-medium">Available:</span>
                    <span className="font-semibold text-[#10B981]">{countAvailable}</span>
                  </div>
                  <div className="bg-white/[0.022] border border-white/10 rounded px-3 py-1.5 text-xs font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF8C00]" />
                    <span className="text-white/40 font-medium">In Use:</span>
                    <span className="font-semibold text-[#FF8C00]">{countInUse}</span>
                  </div>
                  <div className="bg-white/[0.022] border border-white/10 rounded px-3 py-1.5 text-xs font-sans flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    <span className="text-white/40 font-medium">Maintenance:</span>
                    <span className="font-semibold text-[#EF4444]">{countMaintenance}</span>
                  </div>
                </div>

                <div className="divide-y divide-white/[0.06] pr-2">
                  {equipmentList.map((eq, idx) => {
                    const isMaintenance = eq.status === "Maintenance";
                    const isInUse = eq.status === "In Use";
                    
                    return (
                      <div 
                        key={idx} 
                        className={`py-3 flex justify-between items-center transition-colors hover:bg-white/[0.01] ${
                          isMaintenance ? "opacity-60" : ""
                        }`}
                      >
                        <span 
                          className="font-sans font-medium text-white" 
                          style={{ 
                            fontSize: "0.875rem",
                            color: isMaintenance ? "rgba(255, 255, 255, 0.4)" : "#ffffff" 
                          }}
                        >
                          {eq.name}
                        </span>

                        {/* Status Pillars */}
                        <div>
                          {isMaintenance ? (
                            <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wider bg-red-950/30 text-[#EF4444] px-2.5 py-1 rounded border border-red-500/10">
                              Maintenance
                            </span>
                          ) : isInUse ? (
                            <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wider bg-orange-950/30 text-[#FF8C00] px-2.5 py-1 rounded border border-[#FF8C00]/10">
                              In Use
                            </span>
                          ) : (
                            <span className="text-[10px] inline-block font-sans font-medium uppercase tracking-wider bg-emerald-950/30 text-[#10B981] px-2.5 py-1 rounded border border-emerald-500/15">
                              Available
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SECTION 5: SCHEDULE */}
            {activeSection === "schedule" && (
              <div className="bg-white/[0.03] border border-white/10 rounded p-6 flex flex-col justify-between gap-6 w-full animate-fade-in">
                <div>
                  <h3 className="font-orbitron font-semibold text-white tracking-wide" style={{ fontSize: "1rem" }}>
                    Weekly Schedule
                  </h3>
                  <p className="font-sans font-light text-white/40 mt-1 mb-5" style={{ fontSize: "0.78rem" }}>
                    Regular gym hours and special sessions
                  </p>

                  {/* Schedule Day Rows */}
                  <div className="space-y-2.5">
                    {weeklySchedule.map((row, idx) => {
                      const isToday = idx === todayRowIndex;
                      const isClosed = row.hours === "CLOSED";

                      return (
                        <div
                          key={idx}
                          className="bg-white/[0.008] border border-white/5 rounded px-4 py-2.5 flex justify-between items-center relative overflow-hidden"
                          style={{
                            borderLeft: isToday ? "3px solid #8A2BE2" : undefined,
                            opacity: isClosed ? 0.45 : undefined,
                          }}
                        >
                          {/* Day & Hours indicator */}
                          <div className="flex items-center gap-4">
                            <span className="font-orbitron font-semibold text-white w-9 block" style={{ fontSize: "0.8rem" }}>
                              {row.day}
                            </span>
                            <span className="font-sans text-white/40 font-normal" style={{ fontSize: "0.85rem" }}>
                              {row.hours}
                            </span>
                          </div>

                          {/* Special Session Pill */}
                          <div>
                            {isClosed ? (
                              <span className="text-[9px] font-sans font-bold uppercase tracking-wider bg-red-950/30 text-[#EF4444] px-2.5 py-0.5 rounded border border-red-500/10">
                                CLOSED
                              </span>
                            ) : row.session ? (
                              <span 
                                className="text-[9px] font-sans font-bold uppercase tracking-wider text-black px-2.5 py-0.5 rounded"
                                style={{ backgroundColor: row.sessionColor }}
                              >
                                {row.session}
                              </span>
                            ) : (
                              <span className="text-[12px] text-white/10">—</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Trainer card inside schedule */}
                <div className="bg-white/[0.015] border border-white/5 p-4 rounded flex flex-col gap-1.5 mt-4">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-semibold text-white" style={{ fontSize: "0.85rem" }}>
                      Gym Trainer: Mr. Ajay Verma
                    </span>
                  </div>
                  <span className="font-sans font-light text-white/40 block" style={{ fontSize: "0.78rem" }}>
                    Available: Mon–Sat, 7:00 AM – 1:00 PM
                  </span>
                  <span className="font-sans font-medium text-[#8A2BE2] block mt-0.5" style={{ fontSize: "0.75rem" }}>
                    📞 Ext: 204
                  </span>
                </div>
              </div>
            )}

            {/* SECTION 6: AI PLANNER */}
            {activeSection === "ai" && (
              <div className="bg-white/[0.03] border border-white/10 rounded p-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#E31837] animate-pulse" />
                      <h3 className="font-orbitron font-semibold text-white tracking-wide" style={{ fontSize: "1.1rem" }}>
                        AI Personal Fitness Planner
                      </h3>
                    </div>
                    <p className="font-sans font-light text-white/40 mt-1" style={{ fontSize: "0.78rem" }}>
                      Bespoke nutrition, workout schedule maker, and equipment guide based on weight targets
                    </p>
                  </div>

                  {aiRecommendation && (
                    <button
                      onClick={handleClearAIPlan}
                      className="px-3.5 py-1.5 rounded text-xs font-sans font-medium border border-white/10 text-white/50 hover:text-[#EF4444] hover:border-[#E31837]/30 transition-all cursor-pointer"
                    >
                      Reset Goals
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* LEFT PANEL: KEY PARAMS */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-6 bg-white/[0.01] border border-white/5 p-5 rounded">
                    <div className="space-y-4">
                      <h4 className="font-orbitron font-medium text-xs text-white/40 uppercase tracking-widest mb-3">
                        Biometric Goals & Targets
                      </h4>

                      {/* Current Weight Input */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs text-white/60 flex items-center gap-1.5 font-medium">
                          <Scale className="w-3.5 h-3.5 text-[#E31837]" /> Current Weight (kg)
                        </label>
                        <input
                          type="number"
                          min="30"
                          max="250"
                          value={currentWeight}
                          onChange={(e) => {
                            setCurrentWeight(e.target.value);
                            setAiError("");
                          }}
                          placeholder="e.g. 75"
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2.5 font-sans text-sm text-white focus:outline-none focus:border-[#E31837] transition-all"
                        />
                      </div>

                      {/* Target Weight Input */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs text-white/60 flex items-center gap-1.5 font-medium">
                          <Target className="w-3.5 h-3.5 text-[#059669]" /> Targeted Goal Weight (kg)
                        </label>
                        <input
                          type="number"
                          min="30"
                          max="250"
                          value={targetWeight}
                          onChange={(e) => {
                            setTargetWeight(e.target.value);
                            setAiError("");
                          }}
                          placeholder="e.g. 70"
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2.5 font-sans text-sm text-white focus:outline-none focus:border-[#059669] transition-all"
                        />
                      </div>

                      {/* Weight Trajectory Tracker Indicator */}
                      {parseFloat(currentWeight) > 0 && parseFloat(targetWeight) > 0 && (
                        <div className="bg-white/[0.015] border border-white/5 px-3 py-2 rounded text-[11px] font-sans flex items-center justify-between">
                          <span className="text-white/40">Target Trajectory:</span>
                          {parseFloat(targetWeight) < parseFloat(currentWeight) ? (
                            <span className="text-[#EF4444] font-medium flex items-center gap-1">
                              Caloric Deficit (-{(parseFloat(currentWeight) - parseFloat(targetWeight)).toFixed(1)} kg)
                            </span>
                          ) : parseFloat(targetWeight) > parseFloat(currentWeight) ? (
                            <span className="text-[#10B981] font-medium flex items-center gap-1">
                              Muscle Gaining (+{(parseFloat(targetWeight) - parseFloat(currentWeight)).toFixed(1)} kg)
                            </span>
                          ) : (
                            <span className="text-[#FF8C00] font-medium">Weight Maintenance</span>
                          )}
                        </div>
                      )}

                      {/* Wellness Fitness Goal Selection */}
                      <div className="space-y-1.5">
                        <label className="font-sans text-xs text-white/60 flex items-center gap-1.5 font-medium">
                          <TrendingUp className="w-3.5 h-3.5 text-[#8A2BE2]" /> Primary Training Priority
                        </label>
                        <select
                          value={fitnessGoal}
                          onChange={(e) => setFitnessGoal(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2.5 font-sans text-sm text-white focus:outline-none focus:border-[#8A2BE2] transition-all cursor-pointer"
                        >
                          <option value="Weight Loss">Weight Loss & Lean Definition</option>
                          <option value="Muscle Gaining">Muscle Hypertrophy & Bulk</option>
                          <option value="Strength & Power">Strength & Powerlifting Focus</option>
                          <option value="Cardiovascular HIIT">Cardio Conditioning & HIIT</option>
                          <option value="General Health">General Joint Mobility & Tone</option>
                        </select>
                      </div>
                    </div>

                    {/* AI Error message displays here if any occurs */}
                    {aiError && (
                      <div className="p-3 rounded bg-red-950/35 border border-red-500/10 text-xs text-[#EF4444]">
                        {aiError}
                      </div>
                    )}

                    {/* Handle Action submit */}
                    <button
                      onClick={handleGenerateAIPlan}
                      disabled={isGenerating}
                      className={`w-full py-3.5 rounded font-sans font-bold text-xs tracking-wider uppercase cursor-pointer flex items-center justify-center gap-2 text-white bg-gradient-to-r from-[#E31837] to-[#EF4444] hover:from-[#B91C1C] hover:to-[#E31837] active:scale-[0.98] transition-all shadow-lg ${
                        isGenerating ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      {isGenerating ? "Assembling Biometric Report..." : "Generate AI Coach Blueprint"}
                    </button>
                  </div>

                  {/* RIGHT PANEL: DISPLAY RECOMMENDATIONS */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    {!aiRecommendation && !isGenerating ? (
                      <div className="h-full flex flex-col justify-center items-center text-center py-16 px-6 border border-dashed border-white/5 rounded bg-white/[0.005]">
                        <Sparkles className="w-12 h-12 text-white/10 mb-4 animate-pulse" />
                        <h4 className="font-orbitron text-sm font-semibold tracking-wide text-white/70 mb-1">
                          Ready to Launch AI Coach
                        </h4>
                        <p className="font-sans text-xs text-white/40 max-w-sm leading-relaxed">
                          Provide your target weight parameters on the left. The IRIS Sports Science system will compile a bespoke training cycle for meals, exercise, and equipment use.
                        </p>
                      </div>
                    ) : isGenerating ? (
                      /* Pulse skeleton state */
                      <div className="h-full flex flex-col justify-center items-center py-16 px-6 border border-white/5 rounded bg-white/[0.005] animate-pulse">
                        <div className="w-10 h-15 rounded-full border-2 border-t-[#E31837] border-white/10 animate-spin mb-4" />
                        <h4 className="font-orbitron text-xs uppercase tracking-widest text-[#E31837] font-semibold mb-1">
                          Drafting Personalized Blueprint
                        </h4>
                        <p className="font-sans text-xs text-white/30 max-w-xs text-center leading-relaxed">
                          Synthesizing nutritional targets and weight-calibrated compound schedules...
                        </p>
                      </div>
                    ) : (
                      /* Success results card panel */
                      <div className="space-y-6 flex flex-col justify-between h-full bg-white/[0.01] border border-white/5 rounded p-5">
                        <div>
                          {/* Tab list selectors */}
                          <div className="flex gap-2 p-1 bg-white/[0.02] border border-white/10 rounded mb-5 overflow-x-auto">
                            <button
                              onClick={() => setAiActiveTab("meal")}
                              className={`flex-1 text-center py-2.5 px-3 rounded text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                                aiActiveTab === "meal"
                                  ? "bg-[#E31837] text-white animate-fade-in"
                                  : "text-white/60 hover:text-white"
                              }`}
                            >
                              <Utensils className="w-3.5 h-3.5" />
                              Meal Recommender
                            </button>
                            <button
                              onClick={() => setAiActiveTab("exercise")}
                              className={`flex-1 text-center py-2.5 px-3 rounded text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                                aiActiveTab === "exercise"
                                  ? "bg-[#E31837] text-white animate-fade-in"
                                  : "text-white/60 hover:text-white"
                              }`}
                            >
                              <Dumbbell className="w-3.5 h-3.5" />
                              Exercise Schedule
                            </button>
                            <button
                              onClick={() => setAiActiveTab("equipment")}
                              className={`flex-1 text-center py-2.5 px-3 rounded text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 ${
                                aiActiveTab === "equipment"
                                  ? "bg-[#E31837] text-white animate-fade-in"
                                  : "text-white/60 hover:text-white"
                              }`}
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              Equipment Guide
                            </button>
                          </div>

                          {/* Active tab content container */}
                          <div className="bg-black/35 border border-white/5 rounded p-5 min-h-[220px] max-h-[300px] overflow-y-auto custom-fit-scrollbar">
                            {aiActiveTab === "meal" && (
                              <div className="space-y-3">
                                <h5 className="font-orbitron text-xs text-[#E31837] uppercase tracking-wider font-semibold">
                                  Nutrition Plan — {fitnessGoal} Targets
                                </h5>
                                <div className="font-sans text-xs text-white/80 leading-relaxed whitespace-pre-wrap">
                                  {aiRecommendation?.mealPlan}
                                </div>
                              </div>
                            )}

                            {aiActiveTab === "exercise" && (
                              <div className="space-y-3">
                                <h5 className="font-orbitron text-xs text-[#E31837] uppercase tracking-wider font-semibold">
                                  Custom Weight-Adjusted Workout Routine
                                </h5>
                                <div className="font-sans text-xs text-white/80 leading-relaxed whitespace-pre-wrap">
                                  {aiRecommendation?.exercisePlan}
                                </div>
                              </div>
                            )}

                            {aiActiveTab === "equipment" && (
                              <div className="space-y-3">
                                <h5 className="font-orbitron text-xs text-[#E31837] uppercase tracking-wider font-semibold">
                                  Gym Safety & Equipment Proper Form
                                </h5>
                                <div className="font-sans text-xs text-white/80 leading-relaxed whitespace-pre-wrap">
                                  {aiRecommendation?.equipmentGuide}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Coach Tips Display Block at bottom */}
                        {aiRecommendation?.tips && aiRecommendation.tips.length > 0 && (
                          <div className="border-t border-white/5 pt-4">
                            <h5 className="font-orbitron text-[10px] uppercase tracking-widest text-[#059669] font-semibold mb-2.5 flex items-center gap-1.5">
                              <Check className="w-4 h-4 text-[#059669]" /> AI Coach Recommended Habits
                            </h5>
                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {aiRecommendation.tips.map((tip, idx) => (
                                <li key={idx} className="bg-white/[0.01] border border-white/5 rounded p-2.5 text-[11px] font-sans text-white/65 leading-normal">
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
