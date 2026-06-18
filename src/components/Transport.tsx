import React, { useState, useEffect, useRef } from "react";
import {
  Bus, CheckCircle, Clock, Users, Calendar, Bell, Shield, MapPin, 
  Map, Phone, Activity, Star, Search, Filter, Settings, 
  AlertTriangle, Play, RefreshCw, Send, Sparkles, MessageSquare, 
  Sliders, User, X, Check, Award
} from "lucide-react";

// IRIS Parent Sync — these values feed into ParentDashboard
// Bus Location Section via shared transport state
// (For demo purposes we export these states so parent panels can consume the matching live state)
export interface LiveTransportState {
  currentBusStatus: string; // "On Time" | "Delayed" | "Breakdown Reported"
  currentStop: string;
  routeName: string;
  driverName: string;
  busNumber: string;
  estimatedArrival: string;
  stopProgress: { stopName: string; time: string; status: "completed" | "current" | "upcoming" }[];
}

interface TransportProps {
  routes?: any[];
  theme?: "light" | "dark";
}

export default function Transport({ routes, theme = "dark" }: TransportProps) {
  // Navigation State
  const [activeSection, setActiveSection] = useState<number>(1);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  
  // Real UI state
  const [toast, setToast] = useState<{ msg: string; type: "success" | "alert" } | null>(null);
  const [sosModalOpen, setSosModalOpen] = useState<boolean>(false);
  const [sosType, setSosType] = useState<string>("Breakdown");
  const [busStatus, setBusStatus] = useState<"On Time" | "Delayed" | "Breakdown Reported" | "Traffic Jam">("On Time");

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, type: "Alert", title: "Route 2 Breakdown — Emergency Reroute Active", body: "Bus RJ-19-PA-4523 broke down near Sojati Gate. Route 7 deployed as replacement. ETA: 7:48 AM", time: "7:31 AM", unread: true, color: "#EF4444" },
    { id: 2, type: "Route Change", title: "Route 5 Delay Update", body: "Route 5 delayed by 8 minutes due to traffic near Residency Road. Updated ETA to campus: 8:18 AM", time: "7:25 AM", unread: true, color: "#F97316" },
    { id: 3, type: "Schedule", title: "Evening Departure Time Updated", body: "Route 4 evening departure moved to 4:45 PM today due to faculty event. Please adjust accordingly.", time: "7:00 AM", unread: true, color: "#004BDB" },
    { id: 4, type: "General", title: "Parent Location Sync Active", body: "Your bus location is being shared with Mr. Kamlesh Kumar (parent) in real-time via IRIS Parent Dashboard.", time: "7:15 AM", unread: true, color: "#14B8A6" },
    { id: 5, type: "Schedule", title: "Tomorrow — Route 3 Schedule Change", body: "Route 3 will depart 15 mins early tomorrow (7:00 AM) due to exam day adjusted timings.", time: "Yesterday", unread: false, color: "#004BDB" },
    { id: 6, type: "General", title: "Driver Rating Reminder", body: "You haven't rated yesterday's Route 4 trip yet. Rate Mahesh Kumar to help improve service.", time: "Yesterday", unread: false, color: "#14B8A6" },
    { id: 7, type: "Route Change", title: "Route 1 Temporary Stop Added", body: "Effective June 12, Route 1 will include an additional stop at University Road junction.", time: "08 Jun", unread: false, color: "#F97316" },
    { id: 8, type: "Schedule", title: "Holiday Schedule — June 15", body: "No bus service on June 15 (College Holiday). Please arrange personal transport.", time: "07 Jun", unread: false, color: "#004BDB" },
  ]);
  const [notifFilter, setNotifFilter] = useState<string>("All");

  // Ratings Forms State
  const [punctualityRating, setPunctualityRating] = useState<number>(0);
  const [safetyRating, setSafetyRating] = useState<number>(0);
  const [courtesyRating, setCourtesyRating] = useState<number>(0);
  const [ratingSubmitted, setRatingSubmitted] = useState<boolean>(false);
  const [ratingComment, setRatingComment] = useState<string>("");

  // Feedback issue categories (multi-select)
  const [reportedIssues, setReportedIssues] = useState<string[]>([]);
  const [reportedDescription, setReportedDescription] = useState<string>("");

  // Map instance reference
  const mapRef = useRef<any>(null);

  // Time triggers
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerToast = (msg: string, type: "success" | "alert" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSOSSubmit = () => {
    setBusStatus("Breakdown Reported");
    setSosModalOpen(false);
    triggerToast("🚨 SOS Sent! Help is on the way. Transport Admin notified.", "alert");
    
    // Add custom notification at top
    setNotifications(prev => [
      {
        id: Date.now(),
        type: "Alert",
        title: "CRITICAL SOS ALERT: Route 4 Requested Assistance",
        body: `SOS Sent by student. Type: ${sosType}. Location: Ratanada Circle. Emergency units routed.`,
        time: "Just Now",
        unread: true,
        color: "#EF4444"
      },
      ...prev
    ]);
  };

  const toggleIssueChip = (chip: string) => {
    setReportedIssues(prev => 
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    );
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast("Report submitted to Transport Admin ✓");
    setReportedDescription("");
    setReportedIssues([]);
  };

  const markNotificationRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, unread: false } : n)
    );
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  const formatDate = () => {
    return currentTime.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = () => {
    return currentTime.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Bus Static & Dynamic Data
  const jietBuses = [
    { id: "4", plate: "RJ-19-PA-4521", route: "Route 4", driver: "Mahesh Kumar", rating: 4.6, status: busStatus === "On Time" ? "Active" : busStatus, statusColor: busStatus === "On Time" ? "green" : busStatus === "Delayed" ? "orange" : "red", passengers: "38/45", coord: [26.2467, 73.0312], isMyBus: true, eta: "8:00 AM" },
    { id: "1", plate: "RJ-19-PA-4522", route: "Route 1", driver: "Raju Singh", rating: 4.3, status: "Active", statusColor: "green", passengers: "42/45", coord: [26.2987, 73.0169], isMyBus: false, eta: "8:05 AM" },
    { id: "2", plate: "RJ-19-PA-4523", route: "Route 2", driver: "Suresh Yadav", rating: 3.7, status: "Breakdown", statusColor: "red", passengers: "35/45", coord: [26.2542, 73.0089], isMyBus: false, eta: "Reroute Active" },
    { id: "3", plate: "RJ-19-PA-4524", route: "Route 3", driver: "Govind Lal", rating: 4.5, status: "Active", statusColor: "green", passengers: "28/45", coord: [26.2634, 73.0521], isMyBus: false, eta: "7:55 AM" },
    { id: "5", plate: "RJ-19-PA-4525", route: "Route 5", driver: "Ramesh Patel", rating: 3.9, status: "Delayed", statusColor: "orange", passengers: "40/45", coord: [26.2198, 73.0445], isMyBus: false, eta: "8:18 AM" },
    { id: "6", plate: "RJ-19-PA-4526", route: "Route 6", driver: "Dinesh Kumar", rating: 4.2, status: "Active", statusColor: "green", passengers: "33/45", coord: [26.2889, 73.0634], isMyBus: false, eta: "8:02 AM" },
    { id: "7", plate: "RJ-19-PA-4527", route: "Route 7", driver: "Vikram Sharma", rating: 4.4, status: "Active", statusColor: "blue", passengers: "24/45", coord: [26.1847, 73.1098], isMyBus: false, eta: "7:48 AM" },
    { id: "8", plate: "RJ-19-PA-4528", route: "Route 8", driver: "—", rating: 0, status: "Parked", statusColor: "gray", passengers: "0/45", coord: [26.1855, 73.1105], isMyBus: false, eta: "—" },
  ];

  // Leaflet initialization on Section 2
  useEffect(() => {
    if (activeSection === 2) {
      const L = (window as any).L;
      if (!L) return;

      const container = document.getElementById("iris-transport-map");
      if (!container) return;

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      // Initialize map centered at Ratanada
      const map = L.map("iris-transport-map", {
        zoomControl: false
      }).setView([26.2467, 73.0312], 12);
      mapRef.current = map;

      L.control.zoom({ position: "topleft" }).addTo(map);

      // Tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors"
      }).addTo(map);

      // Add Polylines for routes
      // Route 4 Polyline (Gold)
      const route4Coords = [
        [26.2900, 73.0100], // Hostel Gate / Start
        [26.2750, 73.0200], // Sector 5
        [26.2467, 73.0312], // Ratanada Circle
        [26.2634, 73.0521], // Paota
        [26.2542, 73.0089], // Sojati Gate
        [26.2198, 73.0445], // Residency Road
        [26.2000, 73.0800], // University Road
        [26.1847, 73.1098], // JIET Campus
      ];
      L.polyline(route4Coords, {
        color: "#FBBF24",
        weight: 4,
        opacity: 0.85
      }).addTo(map);

      // Route 2 Polyline (Dashed Blue-cyan)
      const route2Coords = [
        [26.2542, 73.0089],
        [26.2300, 73.0500],
        [26.1847, 73.1098]
      ];
      L.polyline(route2Coords, {
        color: "#004BDB",
        weight: 2,
        opacity: 0.5,
        dashArray: "6, 6"
      }).addTo(map);

      // Landmarks Points
      const landmarks = [
        { name: "Clock Tower (Ghanta Ghar)", coords: [26.2966, 73.0223] },
        { name: "Ratanada Circle", coords: [26.2467, 73.0312] },
        { name: "Sojati Gate", coords: [26.2542, 73.0089] },
        { name: "Paota", coords: [26.2634, 73.0521] },
        { name: "Mandore", coords: [26.3089, 73.0534] },
      ];

      landmarks.forEach(item => {
        L.circleMarker(item.coords, {
          radius: 5,
          color: "#9CA3AF",
          fillColor: "#4B5563",
          fillOpacity: 0.8,
          weight: 1.5
        }).addTo(map).bindTooltip(item.name, { direction: "top", permanent: false });
      });

      // Campus Marker
      L.marker([26.1847, 73.1098], {
        icon: L.divIcon({
          className: "custom-campus-icon",
          html: `<div style="background:#10B981; border:2px solid #ffffff; border-radius:8px; padding:4px 8px; color:#ffffff; font-size:10px; font-weight:700; white-space:nowrap; box-shadow: 0 4px 12px rgba(0,0,0,0.5)">🏫 JIET Campus</div>`,
          iconSize: [110, 26],
          iconAnchor: [55, 13]
        })
      }).addTo(map).bindPopup(`
        <div class="text-xs p-2 text-white">
          <strong class="text-emerald-400 block mb-1">🏫 JIET Campus - Main Terminal</strong>
          <span class="block text-gray-300">Terminal for all route buses.</span>
          <span class="text-gray-400 text-[10px]">Active Parking Slots: <strong>RJ-19-PA-4527, RJ-19-PA-4528</strong></span>
        </div>
      `);

      // Campus Parked Offset
      L.circleMarker([26.1855, 73.1105], {
        radius: 8,
        color: "#6B7280",
        fillColor: "#374151",
        fillOpacity: 0.9,
        weight: 2
      }).addTo(map).bindPopup(`
        <div class="text-xs text-white p-2">
          <strong class="text-gray-400">🅿️ Parked Buses</strong>
          <p class="mt-1 text-gray-300">RJ-19-PA-4527 & RJ-19-PA-4528</p>
          <p class="text-[10px] text-gray-500 italic">Off-duty till evening shift.</p>
        </div>
      `);

      // 6 Active buses Markers
      jietBuses.forEach(bus => {
        if (bus.status === "Parked") return;

        let markerColor = "#004BDB";
        let markerBorder = "#ffffff";
        let pulseStyle = "busPulse";
        let labelIcon = "🚌";

        if (bus.isMyBus) {
          markerColor = "#FBBF24";
          markerBorder = "#ffffff";
          pulseStyle = "myBusPulse";
          labelIcon = "⭐";
        } else if (bus.status === "Breakdown") {
          markerColor = "#EF4444";
          markerBorder = "#EF4444";
          pulseStyle = "breakdownPulse";
          labelIcon = "⚠️";
        } else if (bus.status === "Delayed") {
          markerColor = "#F97316";
          markerBorder = "#ffffff";
          pulseStyle = "delayedPulse";
        }

        const customMarker = L.marker(bus.coord, {
          icon: L.divIcon({
            className: "custom-bus-marker-container",
            html: `
              <div class="bus-icon-marker shadow-2xl" style="
                width: ${bus.isMyBus ? "38px" : "32px"};
                height: ${bus.isMyBus ? "38px" : "32px"};
                border-radius: 50%;
                background: ${markerColor};
                border: 3px solid ${markerBorder};
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 13px;
                animation: ${pulseStyle} 1.8s infinite;
                position: relative;
                cursor: pointer;
              ">
                ${labelIcon}
              </div>
            `,
            iconSize: bus.isMyBus ? [38, 38] : [32, 32],
            iconAnchor: bus.isMyBus ? [19, 19] : [16, 16]
          })
        }).addTo(map);

        // Bind interactive popup
        customMarker.bindPopup(`
          <div class="leaflet-dark-popup p-1 text-xs">
            ${bus.isMyBus ? `<div class="bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-bold tracking-widest uppercase p-1 rounded text-center mb-2">📍 THIS IS YOUR BUS</div>` : ""}
            <div class="flex justify-between items-center gap-3">
              <span class="font-bold text-white text-sm font-sans">${bus.plate}</span>
              <span class="bg-blue-920 border border-blue-500/30 text-blue-300 text-[10px] font-semibold px-2 py-0.5 rounded font-orbitron">${bus.route}</span>
            </div>
            
            <div class="grid grid-cols-2 gap-2 mt-3 text-gray-300 text-[11px] border-t border-white/5 pt-2">
              <div>
                <span class="text-gray-500 block text-[9px] uppercase font-mono">Pilot Name</span>
                <span class="font-medium text-white">${bus.driver}</span>
                ${bus.rating > 0 ? `<span class="text-[#FBBF24] text-[10px] block">⭐ ${bus.rating} / 5</span>` : ""}
              </div>
              <div>
                <span class="text-gray-500 block text-[9px] uppercase font-mono">Vehicle Status</span>
                <span class="font-bold ${bus.status === "Active" ? "text-emerald-400" : bus.status === "Delayed" ? "text-orange-400" : "text-red-500"}">${bus.status}</span>
              </div>
            </div>

            <div class="mt-2 text-gray-400 block text-[10px] bg-white/5 p-1.5 rounded">
              <span class="text-white block font-medium">Stop: Ratanada Circle</span>
              <span class="block">Next Stop: Paota</span>
            </div>

            <div class="mt-2.5">
              <div class="flex justify-between text-[10px] mb-1">
                <span class="text-gray-500">Occupancy:</span>
                <span class="text-white font-semibold font-mono">${bus.passengers}</span>
              </div>
              <div class="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div class="bg-blue-500 h-full" style="width: ${parseInt(bus.passengers) / 45 * 100}%"></div>
              </div>
            </div>

            <button onclick="window.parent.postMessage('track-${bus.plate}', '*');" class="w-full mt-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-orbitron text-[9px] uppercase tracking-wider rounded font-bold transition">
              ⭐ Track Live Metrics
            </button>
          </div>
        `);
      });

      // Force sizes recalculations
      setTimeout(() => {
        map.invalidateSize();
      }, 350);

      return () => {
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
      };
    }
  }, [activeSection, busStatus]);

  const flyToBus = (coords: number[], labelName: string) => {
    if (mapRef.current) {
      mapRef.current.flyTo(coords, 15, { animate: true, duration: 1.5 });
      triggerToast(`Centering locator on ${labelName} ✓`);
    } else {
      triggerToast("Please wait for GPS Map container to load.", "alert");
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden font-sans flex flex-col ${theme === "light" ? "text-slate-900" : "text-gray-200"}`} style={{ backgroundColor: theme === "light" ? "#f1f5f9" : "#070212" }} id="iris_transport_container">
      
      {/* LOCAL TECH STYLE INJECTIONS */}
      <style>{`
        /* Custom map dark colors inversion */
        #iris-transport-map .leaflet-tile {
          filter: invert(1) hue-rotate(180deg) brightness(0.85) contrast(1.1) !important;
        }
        
        /* Custom dark Leaflet popups */
        .leaflet-popup-content-wrapper {
          background: rgba(13, 8, 30, 0.95) !important;
          border: 1px solid rgba(0, 75, 219, 0.45) !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 30px rgba(0,0,0,0.8) !important;
          color: #f3f4f6 !important;
          backdrop-filter: blur(12px) !important;
        }
        .leaflet-popup-tip {
          background: rgba(13, 8, 30, 0.95) !important;
          border: 1px solid rgba(0, 75, 219, 0.45) !important;
        }
        
        /* Custom scrollbar matching specs */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #0033A0, #004BDB);
          border-radius: 4px;
        }

        /* Bus Pulse Animation keys */
        @keyframes busPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0, 75, 219, 0.5); }
          50% { box-shadow: 0 0 0 8px rgba(0, 75, 219, 0); }
        }
        @keyframes myBusPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.75); }
          50% { box-shadow: 0 0 0 10px rgba(251, 191, 36, 0); }
        }
        @keyframes breakdownPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.85); transform: scale(1); }
          50% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); transform: scale(1.08); }
        }
        @keyframes delayedPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.6); }
          50% { box-shadow: 0 0 0 8px rgba(249, 115, 22, 0); }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.4; }
        }
        .animate-dot-pulse {
          animation: dotPulse 1.5s infinite;
        }

        /* ━━━ LIGHT THEME DEEP STYLING OVERRIDES FOR IRIS TRANSPORT ━━━ */
        .theme-light #iris_transport_container {
          background-color: #f1f5f9 !important;
          color: #0f172a !important;
        }

        /* Top Header */
        .theme-light #iris_transport_container header {
          background-color: #ffffff !important;
          border-bottom-color: rgba(0, 51, 160, 0.1) !important;
        }
        .theme-light #iris_transport_container header h1 {
          color: #0f172a !important;
        }
        .theme-light #iris_transport_container header p {
          color: #475569 !important;
        }
        .theme-light #iris_transport_container header span {
          color: #475569 !important;
          border-left-color: rgba(0, 51, 160, 0.1) !important;
        }
        .theme-light #iris_transport_container header .bg-white\/5 {
          background-color: #f1f5f9 !important;
          border-color: #cbd5e1 !important;
          color: #1e293b !important;
        }
        .theme-light #iris_transport_container header button {
          color: #475569 !important;
          background-color: #f1f5f9 !important;
          border-color: #cbd5e1 !important;
        }
        .theme-light #iris_transport_container header button:hover {
          background-color: #e2e8f0 !important;
          color: #0f172a !important;
        }
        .theme-light #iris_transport_container header .border-white\/10 {
          border-color: #cbd5e1 !important;
        }
        .theme-light #iris_transport_container header .text-white {
          color: #0f172a !important;
        }
        .theme-light #iris_transport_container header .text-gray-300 {
          color: #334155 !important;
        }
        .theme-light #iris_transport_container header .text-gray-400 {
          color: #475569 !important;
        }

        /* Left inner sidebar */
        .theme-light #iris_transport_container aside {
          background-color: #ffffff !important;
          border-right-color: #e2e8f0 !important;
        }
        .theme-light #iris_transport_container aside span.font-orbitron {
          color: #475569 !important;
        }
        .theme-light #iris_transport_container aside button {
          color: #475569 !important;
        }
        .theme-light #iris_transport_container aside button:hover:not(.bg-\[\#0033A0\]\/20) {
          background-color: rgba(0, 51, 160, 0.04) !important;
          color: #0033a0 !important;
        }
        .theme-light #iris_transport_container aside button.bg-\[\#0033A0\]\/20 {
          background-color: rgba(0, 51, 160, 0.08) !important;
          color: #0033a0 !important;
          border-left-color: #004bdb !important;
        }
        .theme-light #iris_transport_container aside button.bg-\[\#0033A0\]\/20 svg {
          color: #004bdb !important;
        }
        .theme-light #iris_transport_container aside .border-t {
          border-top-color: #e2e8f0 !important;
        }
        .theme-light #iris_transport_container aside .bg-black\/30 {
          background-color: #f8fafc !important;
        }
        .theme-light #iris_transport_container aside .text-white {
          color: #0f172a !important;
        }
        .theme-light #iris_transport_container aside .text-gray-400 {
          color: #475569 !important;
        }

        /* Content area & Grid Cards */
        .theme-light #transport-workspace-right {
          background-color: #f8fafc !important;
        }
        .theme-light #transport-workspace-right h2,
        .theme-light #transport-workspace-right h3 {
          color: #0f172a !important;
        }
        .theme-light #transport-workspace-right .text-white {
          color: #0f172a !important;
        }
        .theme-light #transport-workspace-right .text-white\/90,
        .theme-light #transport-workspace-right .text-white\/80 {
          color: #1e293b !important;
        }
        .theme-light #transport-workspace-right .text-white\/70,
        .theme-light #transport-workspace-right .text-white\/60,
        .theme-light #transport-workspace-right .text-white\/50 {
          color: #334155 !important;
        }
        .theme-light #transport-workspace-right .text-gray-400,
        .theme-light #transport-workspace-right .text-gray-300 {
          color: #475569 !important;
        }
        .theme-light #transport-workspace-right .text-gray-500 {
          color: #64748b !important;
        }
        
        .theme-light #transport-workspace-right .bg-white\/\[0\.02\],
        .theme-light #transport-workspace-right .bg-white\/\[0\.03\],
        .theme-light #transport-workspace-right .bg-white\/\[0\.04\],
        .theme-light #transport-workspace-right .bg-white\/\[0\.01\],
        .theme-light #transport-workspace-right .bg-white\/5,
        .theme-light #transport-workspace-right .bg-white\/10 {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.03), 0 2px 4px -1px rgba(0,0,0,0.02) !important;
        }
        .theme-light #transport-workspace-right .bg-white\/\[0\.02\]:hover,
        .theme-light #transport-workspace-right .bg-white\/\[0\.03\]:hover,
        .theme-light #transport-workspace-right .bg-white\/\[0\.04\]:hover,
        .theme-light #transport-workspace-right .hover\:bg-white\/\[0\.02\]:hover,
        .theme-light #transport-workspace-right .hover\:bg-white\/\[0\.05\]:hover {
          background-color: #f1f5f9 !important;
        }

        .theme-light #transport-workspace-right .border-white\/5,
        .theme-light #transport-workspace-right .border-white\/10,
        .theme-light #transport-workspace-right .border-white\/20,
        .theme-light #transport-workspace-right .border-white\/\[0\.08\],
        .theme-light #transport-workspace-right .border {
          border-color: #cbd5e1 !important;
        }

        /* Forms, Inputs, Textareas, Select elements */
        .theme-light #transport-workspace-right input,
        .theme-light #transport-workspace-right select,
        .theme-light #transport-workspace-right textarea {
          background-color: #ffffff !important;
          color: #0f172a !important;
          border-color: #cbd5e1 !important;
        }

        .theme-light #transport-workspace-right select option {
          background-color: #ffffff !important;
          color: #0f172a !important;
        }

        .theme-light #transport-workspace-right .bg-\[\#0b041a\],
        .theme-light #transport-workspace-right .bg-\[\#070212\],
        .theme-light #transport-workspace-right .bg-slate-900,
        .theme-light #transport-workspace-right .bg-slate-950\/40,
        .theme-light #transport-workspace-right .bg-\[\#060012\] {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
        }

        /* Bus Seat overrides */
        .theme-light #transport-workspace-right div[style*="rgba(0, 75, 219, 0.25)"] {
          background-color: rgba(0, 75, 219, 0.1) !important;
        }
        
        /* Map Light Mode styles */
        .theme-light #iris-transport-map .leaflet-tile {
          filter: none !important;
        }

        /* Live tracking Milestones lines and progress dots */
        .theme-light #transport-workspace-right .bg-emerald-950\/25 {
          background-color: #ecfdf5 !important;
          border-color: #10b981 !important;
        }
        .theme-light #transport-workspace-right .bg-red-950\/25 {
          background-color: #fef2f2 !important;
          border-color: #ef4444 !important;
        }
        .theme-light #transport-workspace-right .bg-amber-950\/25 {
          background-color: #fffbeb !important;
          border-color: #f59e0b !important;
        }
        .theme-light #transport-workspace-right .bg-blue-950\/25 {
          background-color: #eff6ff !important;
          border-color: #3b82f6 !important;
        }

        .theme-light #transport-workspace-right .text-emerald-400 {
          color: #059669 !important;
        }
        .theme-light #transport-workspace-right .text-red-400 {
          color: #dc2626 !important;
        }
        .theme-light #transport-workspace-right .text-amber-400 {
          color: #d97706 !important;
        }
        .theme-light #transport-workspace-right .text-blue-400 {
          color: #2563eb !important;
        }

        .theme-light #transport-workspace-right .bg-\[\#0C2A1C\] {
          background-color: #ecfdf5 !important;
          color: #065f46 !important;
        }
        .theme-light #transport-workspace-right .bg-\[\#2D0F13\] {
          background-color: #fef2f2 !important;
          color: #991b1b !important;
        }
        
        .theme-light #transport-workspace-right div[style*="rgba(255,255,255,0.06)"] {
          border-color: #cbd5e1 !important;
        }
      `}</style>

      {/* BACKGROUND GRAPHIC ORBS */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#004BDB]/10 blur-[150px] pointer-events-none select-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none select-none" />

      {/* TOAST SYSTEM */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 p-4 border animate-bounce rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md max-w-sm" style={{
          backgroundColor: "rgba(10, 5, 25, 0.95)",
          borderColor: toast.type === "success" ? "#004BDB" : "#EF4444"
        }}>
          {toast.type === "success" ? (
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
          )}
          <span className="text-xs text-white font-medium">{toast.msg}</span>
        </div>
      )}

      {/* SUB-DASHBOARD TOP NAVIGATION HEADER (56px) */}
      <header className="h-[56px] border-b border-white/5 bg-black/60 backdrop-blur-xl px-5 flex items-center justify-between shrink-0 z-30 select-none">
        
        {/* Left IRIS logo details */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#0033A0]/30 border border-[#004BDB]/40 flex items-center justify-center font-orbitron font-extrabold text-[#004BDB] text-[13px] tracking-tight">
            🚌
          </div>
          <div>
            <h1 className="font-orbitron font-bold text-sm text-white leading-none tracking-wide flex items-center gap-2">
              IRIS Transport
              <span className="text-[10px] bg-[#004BDB]/20 border border-[#004BDB]/40 text-blue-400 font-sans font-medium px-2 py-0.5 rounded">STUDENT</span>
            </h1>
            <p className="text-[10.5px] text-gray-400 font-sans font-light mt-0.5">Transport Intelligence Terminal</p>
          </div>
        </div>

        {/* Center state timer & notifier */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 font-mono text-[11px] text-gray-400 bg-white/5 rounded-lg px-3 py-1.5 border border-white/5">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-blue-400" />
              {formatDate()}
            </span>
            <span className="w-px h-3 bg-white/10" />
            <span className="flex items-center gap-1.5 text-blue-400 font-bold">
              <Clock className="w-3.5 h-3.5" />
              {formatTime()}
            </span>
          </div>

          {/* Active status indicator pill */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                setActiveSection(6);
                triggerToast("Opening transport notifications stream");
              }}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center relative cursor-pointer"
            >
              <Bell className="w-4 h-4 text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white font-orbitron font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#070212]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile Pillar */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-[#0033A0] border border-[#004BDB]/50 flex items-center justify-center text-white font-semibold text-xs font-orbitron">
                SK
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-semibold text-white">Sunil Kumar</p>
                <p className="text-[10px] text-gray-400">Route 4 Student</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* LOWER STAGE */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT INNER SIDEBAR (200px ↔ 64px) */}
        <aside 
          style={{ width: isSidebarCollapsed ? "64px" : "200px" }}
          className="transition-all duration-300 bg-black/40 backdrop-blur-md border-r border-white/5 flex flex-col justify-between shrink-0 select-none z-25"
        >
          {/* Nav groups */}
          <div className="p-3 space-y-4 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between px-2 pt-2">
              {!isSidebarCollapsed && (
                <span className="text-[9.5px] font-orbitron text-gray-500 font-bold uppercase tracking-widest block">
                  TRANSPORT HUB
                </span>
              )}
              <button 
                type="button"
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-1 text-gray-400 hover:text-white hover:bg-white/5 rounded cursor-pointer ml-auto"
                title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {isSidebarCollapsed ? "→" : "←"}
              </button>
            </div>

            <nav className="space-y-1">
              {[
                { id: 1, label: "Dashboard", icon: Bus },
                { id: 2, label: "Live Map", icon: Map },
                { id: 3, label: "My Bus", icon: Settings },
                { id: 4, label: "AI Route Manager", icon: Shield },
                { id: 5, label: "Driver & Feedback", icon: Star },
                { id: 6, label: "Notifications", icon: Bell, badge: unreadCount },
              ].map((item) => {
                const isActive = activeSection === item.id;
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all relative group cursor-pointer ${
                      isActive 
                        ? "bg-[#0033A0]/20 border-l-[3px] border-[#004BDB] text-white font-semibold" 
                        : "text-gray-400 hover:text-white hover:bg-white/5 border-l-[3px] border-transparent"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 transition-colors ${isActive ? "text-[#004BDB]" : "text-gray-400 group-hover:text-white"}`} />
                    {!isSidebarCollapsed && (
                      <span className="text-xs tracking-wide truncate">{item.label}</span>
                    )}

                    {/* Badge */}
                    {item.badge && item.badge > 0 && !isSidebarCollapsed && (
                      <span className="ml-auto bg-red-600 text-white font-orbitron font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}

                    {/* Tooltip on collapse */}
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

          {/* Bottom static avatar cards */}
          <div className="p-3 border-t border-white/5 bg-black/30">
            {isSidebarCollapsed ? (
              <div 
                className="w-10 h-10 mx-auto rounded-lg bg-[#0033A0] flex items-center justify-center text-white font-orbitron font-bold text-xs cursor-crosshair"
                title="Sunil Kumar · Route 4"
              >
                SK
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-[#0033A0]/10 border border-[#004BDB]/25 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#0033A0] shrink-0 flex items-center justify-center font-bold text-white text-xs font-orbitron">
                  SK
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-[11px] font-semibold text-white tracking-wide truncate">Sunil Kumar</h4>
                  <p className="text-[9.5px] text-gray-400 truncate mt-0.5">Route 4 — Hostel → JIET Campus</p>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT CONTENT WORKSPACE */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth z-10 custom-scrollbar" id="transport-workspace-right">
          
          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 1: DASHBOARD
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 1 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl md:text-2xl font-bold font-orbitron uppercase text-white tracking-wide">Transport Dashboard</h2>
                <div className="flex items-center gap-2 mt-1.5 text-xs text-blue-400 font-medium font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatDate()} — live satellite GPS tracking indices</span>
                </div>
              </div>

              {/* TOP STAT CARDS */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. Active Buses */}
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-xl backdrop-blur-md flex flex-col justify-between hover:bg-white/[0.05] transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-semibold">Active Buses</span>
                    <Bus className="w-5 h-5 text-[#004BDB]" />
                  </div>
                  <div className="text-xl md:text-2xl font-orbitron font-bold text-white tracking-wider mt-1">6 / 8</div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1">Active transit routes today</span>
                </div>

                {/* 2. My Bus Status */}
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-xl backdrop-blur-md flex flex-col justify-between hover:bg-white/[0.05] transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-semibold">My Bus (Route 4)</span>
                    <CheckCircle className={`w-5 h-5 ${busStatus === "On Time" ? "text-emerald-400" : busStatus === "Delayed" ? "text-orange-400" : "text-red-500"}`} />
                  </div>
                  <div className={`text-xl md:text-2xl font-orbitron font-bold tracking-wider mt-1 ${
                    busStatus === "On Time" ? "text-emerald-400" : busStatus === "Delayed" ? "text-orange-400" : "text-red-500"
                  }`}>
                    {busStatus}
                  </div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1">Updates live from pilot</span>
                </div>

                {/* 3. Next Departure */}
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-xl backdrop-blur-md flex flex-col justify-between hover:bg-white/[0.05] transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-semibold">Next Departure</span>
                    <Clock className="w-5 h-5 text-[#0033A0]" />
                  </div>
                  <div className="text-xl md:text-2xl font-orbitron font-bold text-white tracking-wider mt-1">07:15 AM</div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1">From Hostel Gate Terminal</span>
                </div>

                {/* 4. My Seat slot */}
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-xl backdrop-blur-md flex flex-col justify-between hover:bg-white/[0.05] transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest font-semibold">My Seat</span>
                    <Users className="w-5 h-5 text-[#004BDB]" />
                  </div>
                  <div className="text-xl md:text-2xl font-orbitron font-bold text-white tracking-wider mt-1">14 <span className="text-xs text-gray-400 font-sans">/ 42 filled</span></div>
                  <span className="text-[10px] text-gray-500 font-sans mt-1">Allocated slot reserved</span>
                </div>
              </div>

              {/* MY BUS STATUS BANNER (with left border dynamically matching busStatus color) */}
              <div className="p-5 bg-white/[0.02] hover:bg-white/[0.04] border-t border-r border-b border-white/5 rounded-xl shadow-xl relative overflow-hidden transition-all" style={{
                borderLeft: `5px solid ${busStatus === "On Time" ? "#10B981" : busStatus === "Delayed" ? "#F97316" : "#EF4444"}`
              }}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="bg-[#0033A0]/30 border border-[#004BDB]/40 text-[#004BDB] text-[10px] font-orbitron font-extrabold px-2.5 py-1 rounded">
                        ROUTE 4
                      </span>
                      <span className="text-white font-semibold text-xs font-mono">RJ-19-PA-4521</span>
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        · Pilot: Mahesh Kumar (<span className="text-amber-400">⭐ 4.6</span>)
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className={`text-base font-orbitron font-bold ${
                        busStatus === "On Time" ? "text-emerald-400" : busStatus === "Delayed" ? "text-orange-400" : "text-red-500"
                      }`}>
                        {busStatus === "On Time" ? "🟢 On Time" : busStatus === "Delayed" ? "🟡 Delayed 10 mins" : busStatus === "Traffic Jam" ? "🔵 Traffic Jam reported" : "🔴 Breakdown Reported"}
                      </span>
                      <span className="text-white text-sm font-semibold">
                        · Current: Ratanada Circle <span className="text-gray-400 font-normal">→ Next: Paota (7:38 AM)</span>
                      </span>
                    </div>

                    <p className="text-[10.5px] text-gray-400 font-mono italic">
                      Last Live GPS Update: 1 min ago · Host synced status active
                    </p>
                  </div>

                  <button 
                    onClick={() => setActiveSection(2)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#0033A0] to-[#004BDB] text-white hover:from-[#004BDB] hover:to-blue-500 font-semibold font-orbitron text-[10px] uppercase tracking-wider transition-all self-start"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    📍 Track Live on Map
                  </button>
                </div>
              </div>

              {/* ROUTE STOP PROGRESS (8 stops horizontal timeline, vertical on mobile) */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <span className="text-xs font-semibold text-white tracking-wider block uppercase">
                  Current Journey — Route 4 Milestones
                </span>

                {/* Horizontal flow */}
                <div className="hidden md:flex items-center justify-between gap-1 py-4">
                  {[
                    { name: "Hostel Gate", time: "7:15 AM", status: "completed" },
                    { name: "Sector 5", time: "7:22 AM", status: "completed" },
                    { name: "Ratanada Cir", time: "7:30 AM", status: "current" },
                    { name: "Paota", time: "7:38 AM", status: "upcoming" },
                    { name: "Sojati Gate", time: "7:45 AM", status: "upcoming" },
                    { name: "Residency Rd", time: "7:52 AM", status: "upcoming" },
                    { name: "University Rd", time: "7:58 AM", status: "upcoming" },
                    { name: "JIET Campus", time: "8:00 AM", status: "upcoming" },
                  ].map((stop, i, arr) => (
                    <div key={i} className="flex-1 flex items-center relative">
                      
                      {/* Connection Line */}
                      {i < arr.length - 1 && (
                        <div className="absolute left-[50%] right-[-50%] top-2 h-0.5" style={{
                          backgroundColor: stop.status === "completed" ? "#10B981" : "rgba(255,255,255,0.15)"
                        }} />
                      )}

                      {/* Node & metadata */}
                      <div className="flex flex-col items-center mx-auto text-center relative z-10">
                        {stop.status === "completed" ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 border border-emerald-400 flex items-center justify-center text-black font-extrabold text-[9px] shadow-md">
                            ✓
                          </div>
                        ) : stop.status === "current" ? (
                          <div className="w-5 h-5 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center relative shadow-lg">
                            <span className="absolute inset-0 bg-blue-400 rounded-full animate-dot-pulse opacity-75" />
                            <span className="w-2 h-2 rounded-full bg-white relative z-10" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-white/20 bg-[#070212]" />
                        )}

                        <span className="text-[10px] text-white font-medium tracking-tight mt-2 block whitespace-nowrap">
                          {stop.name}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono italic block mt-0.5">
                          {stop.time}
                        </span>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Mobile vertical flow */}
                <div className="md:hidden space-y-4 pt-2">
                  {[
                    { name: "Hostel Gate", time: "7:15 AM", status: "completed" },
                    { name: "Sector 5", time: "7:22 AM", status: "completed" },
                    { name: "Ratanada Circle", time: "7:30 AM", status: "current" },
                    { name: "Paota", time: "7:38 AM", status: "upcoming" },
                    { name: "Sojati Gate", time: "7:45 AM", status: "upcoming" },
                    { name: "Residency Road", time: "7:52 AM", status: "upcoming" },
                    { name: "University Road", time: "7:58 AM", status: "upcoming" },
                    { name: "JIET Campus", time: "8:00 AM", status: "upcoming" },
                  ].map((stop, i, arr) => (
                    <div key={i} className="flex items-start gap-3 relative">
                      
                      {/* Vertical line connector */}
                      {i < arr.length - 1 && (
                        <div className="absolute left-[10px] top-[18px] bottom-[-22px] w-[2px]" style={{
                          backgroundColor: stop.status === "completed" ? "#10B981" : "rgba(255,255,255,0.15)"
                        }} />
                      )}

                      {stop.status === "completed" ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 border border-emerald-400 flex items-center justify-center text-black font-semibold text-[8px] shrink-0 z-10">
                          ✓
                        </div>
                      ) : stop.status === "current" ? (
                        <div className="w-5 h-5 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center relative shrink-0 z-10">
                          <span className="absolute inset-0 bg-blue-400 rounded-full animate-dot-pulse opacity-75" />
                          <span className="w-2 h-2 rounded-full bg-white relative z-10" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-white/20 bg-[#070212] shrink-0 z-10" />
                      )}

                      <div>
                        <span className="text-xs font-semibold text-white block">{stop.name}</span>
                        <span className="text-[10px] text-gray-400 font-mono">{stop.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FLEET OVERVIEW STRIP (All 8 Buses mini Grid) */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <div>
                  <h3 className="text-xs font-orbitron uppercase text-[#004BDB] tracking-widest font-bold">Fleet Overview Monitor</h3>
                  <p className="text-[10px] text-gray-400 mt-1">Real-time occupancy and transit states metrics for active lines</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {jietBuses.map((bus) => (
                    <div 
                      key={bus.id} 
                      className={`p-3 bg-black/40 rounded-lg border flex flex-col justify-between space-y-3 relative overflow-hidden transition ${
                        bus.status === "Breakdown" 
                          ? "border-red-500/40 shadow-inner shadow-red-500/10" 
                          : "border-white/5 hover:border-white/10"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[11px] font-bold text-white font-mono">{bus.plate}</p>
                          <span className="text-[10px] text-blue-400 font-semibold">{bus.route}</span>
                        </div>
                        <span className="text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider" style={{
                          backgroundColor: bus.statusColor === "green" ? "rgba(16,185,129,0.15)" : bus.statusColor === "red" ? "rgba(239,68,68,0.15)" : bus.statusColor === "orange" ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.05)",
                          color: bus.statusColor === "green" ? "#10B981" : bus.statusColor === "red" ? "#EF4444" : bus.statusColor === "orange" ? "#F97316" : "#6B7280"
                        }}>
                          {bus.status}
                        </span>
                      </div>

                      {bus.status === "Breakdown" && (
                        <div className="bg-orange-500/15 border border-orange-500/20 text-orange-400 text-[8.5px] font-bold px-2 py-0.5 rounded text-center block">
                          ⚠️ AI REROUTE ACTIVE
                        </div>
                      )}

                      <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[10px] text-gray-400">
                        <span>Pilot: {bus.driver}</span>
                        <span className="font-mono text-white text-xs">{bus.passengers} seat</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 2: LIVE MAP
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 2 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Live Bus Tracking — Jodhpur</h2>
                  <p className="text-[10.5px] text-gray-400 font-sans mt-0.5">Real-time positions & live satellite feedback telemetry of college buses</p>
                </div>
              </div>

              {/* MAP OUTER COMPONENT */}
              <div className="relative border border-white/10 rounded-2xl overflow-hidden bg-black/60 shadow-2xl">
                {/* Embedded HTML map container */}
                <div id="iris-transport-map" className="w-full h-[300px] md:h-[480px] z-10" />

                {/* ABSOLUTE MAP CONTROL OVERLAY */}
                <div className="absolute top-3 right-3 z-30 p-3 bg-[#0d0020]/95 border border-[#004BDB]/40 rounded-xl backdrop-blur-md text-xs text-white shadow-2xl max-w-[210px] space-y-2.5">
                  <span className="font-bold tracking-wide uppercase block text-[10px] text-[#004BDB]">Satellite Map Legend</span>
                  
                  <div className="space-y-1.5 text-[10.5px]">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-emerald-500 block border border-white/20" />
                      <span>🟢 Active / On Time</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-orange-500 block border border-white/20" />
                      <span>🟡 Route Delayed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500 block border border-red-400" />
                      <span>🔴 System Breakdown</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#FBBF24] block border-2 border-white" />
                      <span className="text-[#FBBF24] font-semibold">★ My Bus (Route 4)</span>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-2.5 space-y-2">
                    <button 
                      onClick={() => triggerToast("GPS Coordinates synced from satellite ✓")}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 font-orbitron font-semibold text-[9px] uppercase tracking-wider text-white transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Refresh Positions
                    </button>
                    <button 
                      onClick={() => flyToBus([26.2467, 73.0312], "Route 4 Bus")}
                      className="w-full py-1.5 text-center text-[9.5px] font-sans border border-white/20 hover:bg-white/5 text-gray-300 rounded font-medium transition"
                    >
                      Center on My Bus
                    </button>
                  </div>
                </div>
              </div>

              {/* BUS STATIONS GPS TABLE */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                <span className="text-xs font-orbitron text-white uppercase tracking-widest block mb-4 font-bold">
                  All Buses — Live Status Terminal
                </span>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse font-sans">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Bus Identifier</th>
                        <th className="pb-3 text-center">Route</th>
                        <th className="pb-3 text-left">Current GPS Node</th>
                        <th className="pb-3 text-center">Occupancy</th>
                        <th className="pb-3 text-center">Status</th>
                        <th className="pb-3 text-center">ETA Campus</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {jietBuses.map((bus) => (
                        <tr 
                          key={bus.id} 
                          className={`hover:bg-white/[0.02] transition ${
                            bus.status === "Breakdown" ? "bg-red-500/[0.05]" : ""
                          }`}
                        >
                          <td className="py-3 font-semibold text-white font-mono">
                            {bus.plate}
                            {bus.isMyBus && <span className="ml-1 text-[#FBBF24] font-bold text-[10px]">★ My Bus</span>}
                          </td>
                          <td className="py-3 text-center">
                            <span className="px-2 py-0.5 bg-blue-900/10 border border-blue-500/20 text-blue-300 rounded text-[10px] font-orbitron font-semibold">
                              {bus.route}
                            </span>
                          </td>
                          <td className="py-3 text-gray-300">
                            {bus.status === "Parked" ? "Main Depot (JIET)" : "Ratanada Circle Area"}
                          </td>
                          <td className="py-3 text-center font-mono font-medium text-white">
                            {bus.passengers}
                          </td>
                          <td className="py-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <span className="w-2 h-2 rounded-full" style={{
                                backgroundColor: bus.statusColor === "green" ? "#10B981" : bus.statusColor === "red" ? "#EF4444" : bus.statusColor === "orange" ? "#F97316" : "#6B7280"
                              }} />
                              <span className="font-semibold text-zinc-300">{bus.status}</span>
                            </div>
                          </td>
                          <td className="py-3 text-center font-mono text-zinc-400">
                            {bus.eta}
                          </td>
                          <td className="py-3 text-right">
                            {bus.status !== "Parked" ? (
                              <button
                                onClick={() => flyToBus(bus.coord, bus.plate)}
                                className="text-[10px] font-orbitron uppercase tracking-widest bg-transparent hover:bg-blue-500/10 border border-blue-500/30 hover:border-blue-500/60 text-blue-400 px-3 py-1.5 rounded transition cursor-pointer"
                              >
                                Select Locator
                              </button>
                            ) : (
                              <span className="text-[10px] text-gray-500 italic px-2">Parked</span>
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
              SECTION 3: MY BUS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 3 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">My Bus Details</h2>
                <div className="flex items-center gap-2 mt-1 text-xs text-blue-400 font-medium">
                  <Bus className="w-3.5 h-3.5" />
                  <span>Interactive seat allocation matrix & schedule parameters</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* BUS DETAILS MAIN CARD */}
                <div className="p-5 bg-white/[0.02] border-l-4 border-blue-500 border-t border-r border-b border-white/5 rounded-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-orbitron font-extrabold text-[#004BDB]">ROUTE 4</span>
                      <h3 className="text-xl font-bold text-white font-orbitron">Hostel Gate → JIET Campus</h3>
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded border border-emerald-500/20">
                      ACTIVE LINE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs max-w-md pt-2">
                    <div>
                      <span className="block text-gray-500 uppercase font-mono text-[9px]">Morning Shift Times</span>
                      <span className="text-zinc-200 mt-1 block">7:15 AM — 8:00 AM</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase font-mono text-[9px]">Evening Shift Times</span>
                      <span className="text-zinc-200 mt-1 block">4:30 PM — 5:20 PM</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase font-mono text-[9px]">Vehicle Model</span>
                      <span className="text-zinc-200 mt-1 block">Tata Starbus Multi-Axle</span>
                    </div>
                    <div>
                      <span className="block text-gray-500 uppercase font-mono text-[9px]">Contact Hotline</span>
                      <span className="text-blue-400 mt-1 font-bold block">📞 Ext: 410</span>
                    </div>
                  </div>
                </div>

                {/* CAPACITY GRAPHICS */}
                <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-orbitron text-white uppercase tracking-wider font-semibold">Bus Occupancy — Current</h3>
                    <div className="text-xl font-orbitron font-black text-white mt-3">
                      38 <span className="text-sm font-sans font-light text-gray-400">/ 45 seats occupied</span>
                    </div>
                  </div>

                  {/* Progress bar fill 84% */}
                  <div className="space-y-2 mt-4">
                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <div className="h-full bg-gradient-to-r from-blue-700 to-[#004BDB] rounded-full" style={{ width: "84%" }} />
                    </div>
                    
                    <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                      <span className="text-blue-400 font-bold">Filled: 38</span>
                      <span className="text-emerald-500 font-bold">Empty: 7</span>
                      <span className="text-amber-500 font-bold">Your Seat: 14</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* SEAT GRID SECTION */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-xs font-orbitron uppercase text-white tracking-widest font-bold">Seat Layout — Bus RJ-19-PA-4521</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Custom layout index map mapping. Seat 14 is assigned user portal profile.</p>
                  </div>
                  
                  {/* Legend labels */}
                  <div className="flex gap-4 text-[10.5px]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 bg-blue-500/30 border border-blue-400/40 rounded block" />
                      <span>Occupied</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 bg-amber-500 border border-white rounded block" />
                      <span className="text-amber-400 font-bold">Your Seat (14)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 bg-[#070212] border border-white/10 rounded block animate-pulse" />
                      <span>Empty Seat</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 bg-emerald-500/20 border border-emerald-400/30 rounded block" />
                      <span className="text-emerald-400 font-mono">D</span>
                    </div>
                  </div>
                </div>

                {/* 5 Column Grid x 9 Row */}
                <div className="bg-black/40 border border-white/5 py-6 px-4 rounded-xl max-w-sm mx-auto flex flex-col items-center">
                  <div className="w-full flex justify-between items-center bg-[#070212]/80 border border-white/5 p-2 rounded-lg mb-4 text-xs">
                    <span className="text-gray-400 font-sans tracking-wide uppercase text-[9.5px]">FRONT GATE DECK</span>
                    <div className="p-1 px-2.5 rounded bg-emerald-500/20 border border-emerald-400/20 text-emerald-400 font-mono text-[10.5px]">
                      D [Pilot Cabinet]
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2.5 w-full">
                    {Array.from({ length: 45 }).map((_, index) => {
                      const num = index + 1;
                      const col = (index % 5) + 1;
                      const row = Math.floor(index / 5) + 1;
                      
                      // Check for Aisle space in Column 3 (except last row)
                      if (col === 3 && row < 9) {
                        return <div key={index} className="w-8 h-8 flex items-center justify-center text-[8px] text-gray-500 uppercase font-mono">AISLE</div>;
                      }

                      // Check states
                      const isMySeat = num === 14;
                      // Pseudorandom occupied pattern
                      const isOccupied = !isMySeat && ((num * 73) % 3 === 0 || (num * 17) % 2 === 0);

                      return (
                        <div 
                          key={index} 
                          title={isMySeat ? "This is your seat #14" : `Seat #${num}`}
                          style={{
                            backgroundColor: isMySeat ? "#FBBF24" : isOccupied ? "rgba(0, 75, 219, 0.25)" : "transparent",
                            borderColor: isMySeat ? "#ffffff" : isOccupied ? "rgba(0, 75, 219, 0.5)" : "rgba(255, 255, 255, 0.1)"
                          }}
                          className={`w-8 h-8 rounded-lg border text-[10.5px] font-bold font-mono flex items-center justify-center ${
                            isMySeat ? "text-[#070212] ring-2 ring-amber-500/30 scale-105" : isOccupied ? "text-blue-300" : "text-gray-500 hover:border-gray-400 transition cursor-pointer"
                          }`}
                        >
                          {num}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* TIMELINE VIEW AND PARENT STATUS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* TODAY TIMELINE */}
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                  <h3 className="text-xs font-orbitron text-white uppercase tracking-wider font-semibold">Today's Shift Schedule</h3>
                  
                  <div className="space-y-3 pt-1">
                    <div className="p-3 bg-black/40 border border-[#10B981]/20 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="text-xs font-semibold text-white">Morning Route 4 Trip</p>
                        <span className="text-[10px] text-gray-400">Hostel → JIET Campus · 7:15 AM departure</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                        COMPLETED
                      </span>
                    </div>

                    <div className="p-3 bg-black/40 border-2 border-dashed border-[#004BDB]/40 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="text-xs font-semibold text-white">Evening Return Route 4 Trip</p>
                        <span className="text-[10px] text-gray-400">JIET Campus → Hostel · 4:30 PM departure</span>
                      </div>
                      <span className="text-[10px] bg-[#004BDB]/20 text-[#004BDB] border border-[#004BDB]/30 px-2 py-0.5 rounded font-bold animate-pulse">
                        UPCOMING
                      </span>
                    </div>
                  </div>
                </div>

                {/* PARENT SYNC CONFIRMATION DETAILS */}
                <div className="p-4 bg-white/[0.02] border-l-4 border-teal-500 border-t border-r border-b border-white/5 rounded-xl space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-teal-400 font-orbitron font-extrabold text-[10px] tracking-widest block">📱 PARENT SYNC PORTAL</span>
                    <h3 className="text-sm font-semibold text-white">Kamlesh Kumar Dashboard Sync</h3>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Your current live bus telemetry, speed vector, and eta updates are concurrently shared on your parent's ecosystem tracker.
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-white/5 font-mono text-[10.5px]">
                    <span className="text-gray-400">Last Synched: 1 min ago</span>
                    <span className="text-[#10B981] font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Live Sync Enabled
                    </span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 4: AI ROUTE MANAGER
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 4 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">AI Route Manager</h2>
                <p className="text-[11px] text-gray-400 mt-0.5">IRIS Neural engine monitors traffic vectors and routes student safety in real-time</p>
              </div>

              {/* DISRUPTION ALERT BANNER */}
              <div className="p-4 bg-red-950/20 border-l-4 border-red-500 border-t border-r border-b border-white/5 rounded-xl space-y-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                  <span className="text-xs font-orbitron font-bold text-red-500 uppercase tracking-widest">ACTIVE ROAD DISRUPTION DETECTED</span>
                </div>
                <p className="text-xs text-stone-200 leading-relaxed max-w-4xl">
                  Route 2 Bus (RJ-19-PA-4523) reported an active engine breakdown near <strong>Sojati Gate Coordinates</strong> at 7:28 AM today. IRIS AI model automatically deployed the emergency rerouting scheduler.
                </p>
                <span className="text-[10px] font-mono font-semibold text-gray-400 block bg-black/30 p-1.5 rounded w-max">
                  Affected Students: 35 Scholars on Route 2 · Status: Rerouting Deployed
                </span>
              </div>

              {/* AI DECISION FLOW STEPS */}
              <div className="p-5 bg-white/[0.02] border-l-4 border-blue-500 border-t border-r border-b border-white/5 rounded-xl space-y-4">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-orbitron font-semibold text-blue-400 uppercase tracking-widest">IRIS AI Dispatch Timeline DECISIONS</span>
                </div>

                <div className="space-y-5 pt-2">
                  {/* Step 1 */}
                  <div className="flex gap-3 start-0 pt-1">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Step 1: Breakdown Confirmed & Handled</h4>
                      <p className="text-[11px] text-gray-400">IRIS central terminal flagged physical breakdown at Sojati Gate at 7:28 AM. Initiated resource scans.</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-3 start-0">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Step 2: Emergency Replacement Resource Located</h4>
                      <p className="text-[11px] text-gray-400">Identified static active Route 7 vehicle (RJ-19-PA-4527) parked standby at main terminal with Pilot Vikram Sharma.</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-3 start-0">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 relative animate-pulse">
                      3
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Step 3: Emergency Dispatch & Parent Notifications</h4>
                      <p className="text-[11px] text-gray-400">Route 7 dispatched from terminal at 7:31 AM. Active ETA to pickup node is 15 minutes. Parents notified.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CSS ONLY GRAPHIC MAP PREVIEW AND ACTIVE ROUTES FOR COMPARISON */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* CSS ONLY SIMULATED PREVIEW */}
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                  <span className="text-xs font-orbitron text-white uppercase tracking-wider block font-bold">Reroute Topology Diagram</span>
                  
                  <div className="h-[180px] bg-[#070212] border border-white/5 rounded-lg flex flex-col justify-between p-4 relative overflow-hidden">
                    {/* Fake nodes representation */}
                    <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                    <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full" />
                    <span className="absolute top-8 left-14 text-[9px] font-mono text-red-400 uppercase">Sojati Gate (Collision breakdown)</span>

                    {/* Emergency Route 7 flow line */}
                    <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-emerald-400 rounded-full animate-bounce" />
                    <span className="absolute bottom-1/4 right-10 text-[9px] font-mono text-emerald-400 uppercase">Route 7 Deployed Standby</span>

                    {/* connecting vector lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <line x1="25" y1="25" x2="75" y2="75" stroke="#10B981" strokeWidth="2" strokeDasharray="4,4" />
                      <line x1="15" y1="50" x2="25" y2="25" stroke="#EF4444" strokeWidth="2" />
                    </svg>

                    <div className="mt-auto flex justify-between items-center text-[10px] font-mono text-gray-400 relative z-10 bg-black/60 p-1.5 rounded">
                      <span className="text-red-400 flex items-center gap-1">🔴 Original Route 2 Failed</span>
                      <span className="text-emerald-400 flex items-center gap-1">🟢 Dispatch Route 7 Active</span>
                    </div>
                  </div>
                </div>

                {/* EMEREGNCY SOS PROMINENT ACTION CARD */}
                <div className="p-5 bg-gradient-to-br from-red-950/40 to-black/80 border border-red-500/20 rounded-xl flex flex-col justify-between py-6">
                  <div className="space-y-2 text-center">
                    <span className="text-xs font-bold text-red-500 font-orbitron tracking-widest block uppercase">🚨 SYSTEM EMERGENCY ALERT SIGNAL</span>
                    <h3 className="text-base font-semibold text-white">Emergency SOS — Bus in Trouble?</h3>
                    <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                      Only use for genuine route safety alerts (accidents, health events, mechanical fails). This alerts the dispatch team immediately.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => setSosModalOpen(true)}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-700 to-red-500 hover:from-red-600 hover:to-red-400 text-white font-orbitron font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-red-900/45 cursor-pointer relative overflow-hidden"
                    >
                      Trigger Emergency SOS Alert Signal
                    </button>
                  </div>
                </div>

              </div>

              {/* ALL VEHICLES DETAILED STATUS MATRIX */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <span className="text-xs font-orbitron font-semibold text-white tracking-wider block uppercase">
                  All Routes Operational Health Index
                </span>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase tracking-widest">
                        <th className="pb-3 text-left">Line</th>
                        <th className="pb-3 text-left">Plate Token</th>
                        <th className="pb-3 text-left">Pilot Driver</th>
                        <th className="pb-3 text-center">Status Index</th>
                        <th className="pb-3 text-left">Disrupted Elements</th>
                        <th className="pb-3 text-right">Adaptive AI Safety Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[
                        { route: "Route 1", plate: "RJ-19-PA-4522", driver: "Raju Singh", status: "On Time", statusColor: "text-emerald-400", reason: "None", action: "—", active: true },
                        { route: "Route 2", plate: "RJ-19-PA-4523", driver: "Suresh Yadav", status: "Breakdown", statusColor: "text-red-500", reason: "Breakdown at Sojati Gate", action: "Emergency reroute to Route 7", actionColor: "rgba(16,185,129,0.15)", active: true },
                        { route: "Route 3", plate: "RJ-19-PA-4524", driver: "Govind Lal", status: "On Time", statusColor: "text-emerald-400", reason: "None", action: "—", active: true },
                        { route: "Route 4", plate: "RJ-19-PA-4521", driver: "Mahesh Kumar", status: "On Time", statusColor: "text-emerald-400", reason: "None", action: "—", active: true },
                        { route: "Route 5", plate: "RJ-19-PA-4525", driver: "Ramesh Patel", status: "Delayed 8m", statusColor: "text-orange-400", reason: "Heavy residency traffic", action: "ETA updated, parent notified", actionColor: "rgba(0,75,219,0.15)", active: true },
                        { route: "Route 6", plate: "RJ-19-PA-4526", driver: "Dinesh Kumar", status: "On Time", statusColor: "text-emerald-400", reason: "None", action: "—", active: true },
                        { route: "Route 7", plate: "RJ-19-PA-4527", driver: "Vikram Sharma", status: "Deployed", statusColor: "text-emerald-400", reason: "Standby Replacements", action: "Replacing Route 2", actionColor: "rgba(16,185,129,0.15)", active: true },
                        { route: "Route 8", plate: "RJ-19-PA-4528", driver: "—", status: "Parked", statusColor: "text-gray-500", reason: "Standby Depot", action: "—", active: false },
                      ].map((item, i) => (
                        <tr key={i} className="hover:bg-white/[0.01]">
                          <td className="py-2.5 font-semibold text-white">{item.route}</td>
                          <td className="py-2.5 text-zinc-300 font-mono text-[11px]">{item.plate}</td>
                          <td className="py-2.5 text-zinc-400">{item.driver}</td>
                          <td className="py-2.5 text-center font-bold">
                            <span className={item.statusColor}>{item.status}</span>
                          </td>
                          <td className="py-2.5 text-zinc-400">{item.reason}</td>
                          <td className="py-2.5 text-right font-mono text-[10px]">
                            {item.action !== "—" ? (
                              <span className="p-1 px-2 rounded font-bold border border-emerald-500/10 text-emerald-400" style={{
                                backgroundColor: item.actionColor || "rgba(255,255,255,0.05)"
                              }}>
                                {item.action}
                              </span>
                            ) : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI SCHEDULE INTELLIGENCE FEEDBACK */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <span className="text-xs font-orbitron text-white uppercase tracking-wider block font-bold">
                  ✨ Central Neural Predictive Analytics
                </span>

                <div className="space-y-3">
                  <div className="p-3 bg-black/40 border-l-2 border-blue-500 rounded-lg text-xs leading-relaxed text-gray-300">
                    <span className="font-bold text-white block mb-0.5">Prediction A-01 (Route 4 Performance)</span>
                    Route 4 pilot Mahesh Kumar scores high punctuality indices. Zero delays scheduled over the past 28 rotations. Optimal route allocation.
                  </div>
                  <div className="p-3 bg-black/40 border-l-2 border-blue-500 rounded-lg text-xs leading-relaxed text-gray-300">
                    <span className="font-bold text-white block mb-0.5">Prediction A-02 (Residency Spot Bottlenecks)</span>
                    Route 5 delayed three times during morning hours this month. Neural suggestion recommends scheduling departure 10 minutes earlier on Tuesdays.
                  </div>
                  <div className="p-3 bg-black/40 border-l-2 border-blue-500 rounded-lg text-xs leading-relaxed text-gray-300">
                    <span className="font-bold text-white block mb-0.5">Prediction A-03 (Ecosystem Carriage Optimization)</span>
                    Route 3 occupies ~62% capacity index. Route 1 reports over-carriage. AI suggestions scheduled for seat relocation indices.
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 5: DRIVER & FEEDBACK
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 5 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Driver & Feedback Portal</h2>
                <p className="text-[10.5px] text-gray-400 mt-0.5">Review, telemetry, and trip rating scores for route pilots</p>
              </div>

              {/* ROUTE 4 PILOT CARD */}
              <div className="p-5 bg-white/[0.02] border-l-4 border-blue-500 border-t border-r border-b border-white/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-5 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0033A0] border border-[#004BDB]/45 flex items-center justify-center font-bold text-white font-orbitron text-[15px] select-none text-center">
                    MK
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Mahesh Kumar</h3>
                    <p className="text-xs text-gray-400">Route 4 Pilot · 6 years exemplary experience · ID: DRIV-4011</p>
                    
                    <div className="flex items-center gap-2 mt-1.5 font-mono text-[10.5px]">
                      <span className="text-amber-400 font-bold flex items-center gap-0.5">
                        ⭐ 4.6 / 5.0
                      </span>
                      <span className="text-gray-500">· 127 student submissions</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-zinc-300 flex items-center gap-1.5 p-2 bg-black/40 rounded-lg border border-white/5">
                  <span>Hotline Intercom:</span>
                  <span className="text-[#004BDB] font-extrabold font-mono">📞 Ext: 410</span>
                </div>
              </div>

              {/* INTERACTIVE COMPONENT - STAR RATER */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* RATES PORTAL BOX */}
                <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                  <div>
                    <h4 className="text-xs font-orbitron text-white uppercase tracking-wider font-bold">Rate Today's Shift Trip</h4>
                    <p className="text-[10.5px] text-zinc-400 mt-0.5">Route 4 — Morning Shift (14 Jun 2026)</p>
                  </div>

                  <div className="space-y-4 border-t border-white/5 pt-4">
                    {/* Rows Punctuality */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-gray-300">Punctuality of service:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            disabled={ratingSubmitted}
                            onClick={() => setPunctualityRating(val)}
                            className="text-lg p-0.5 transition-transform hover:scale-125 duration-100 disabled:opacity-50"
                          >
                            <Star 
                              className={`w-6 h-6 transition-colors ${
                                val <= punctualityRating ? "text-[#FBBF24] fill-[#FBBF24]" : "text-gray-600"
                              }`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Rows Safety */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-gray-300">Driving Safety & speed protocols:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            disabled={ratingSubmitted}
                            onClick={() => setSafetyRating(val)}
                            className="text-lg p-0.5 transition-transform hover:scale-125 duration-100 disabled:opacity-50"
                          >
                            <Star 
                              className={`w-6 h-6 transition-colors ${
                                val <= safetyRating ? "text-[#FBBF24] fill-[#FBBF24]" : "text-gray-600"
                              }`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Rows Courtesy */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-gray-300">Driver Behaviour & Courtesy indices:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            disabled={ratingSubmitted}
                            onClick={() => setCourtesyRating(val)}
                            className="text-lg p-0.5 transition-transform hover:scale-125 duration-100 disabled:opacity-50"
                          >
                            <Star 
                              className={`w-6 h-6 transition-colors ${
                                val <= courtesyRating ? "text-[#FBBF24] fill-[#FBBF24]" : "text-gray-600"
                              }`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Comment Block */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] text-gray-400 font-mono uppercase block">Add Shift Remarks</span>
                      <textarea
                        value={ratingComment}
                        maxLength={150}
                        disabled={ratingSubmitted}
                        onChange={(e) => setRatingComment(e.target.value)}
                        placeholder="Add additional trip review details..."
                        className="w-full bg-[#070212] border border-white/10 p-2.5 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#004BDB]"
                        rows={3}
                      />
                    </div>

                    <button 
                      type="button"
                      disabled={ratingSubmitted || punctualityRating === 0}
                      onClick={() => {
                        setRatingSubmitted(true);
                        triggerToast("Thank you! Your trip rating has been logged ✓");
                      }}
                      className={`w-full py-2 rounded-lg font-orbitron font-extrabold text-[10px] tracking-widest uppercase transition-all ${
                        ratingSubmitted 
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-not-allowed" 
                          : punctualityRating === 0
                            ? "bg-zinc-800 text-gray-500 border border-zinc-700 cursor-not-allowed"
                            : "bg-[#004BDB] hover:bg-blue-600 text-white font-bold cursor-pointer"
                      }`}
                    >
                      {ratingSubmitted ? "RATING SUBMITTED FOR AUDIT ✓" : "SUBMIT ROTATION RATINGS"}
                    </button>
                  </div>
                </div>

                {/* DRIVERS RATING LEADERBOARD */}
                <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                  <span className="text-xs font-orbitron text-white uppercase tracking-widest block font-bold">
                    Ecosystem Pilot Leaderboard
                  </span>

                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {[
                      { rank: "#1", name: "Mahesh Kumar", route: "Route 4", score: "★ 4.6", trips: "127 Trips", top: true },
                      { rank: "#2", name: "Govind Lal", route: "Route 3", score: "★ 4.5", trips: "98 Trips", top: false },
                      { rank: "#3", name: "Raju Singh", route: "Route 1", score: "★ 4.3", trips: "143 Trips", top: false },
                      { rank: "#4", name: "Dinesh Kumar", route: "Route 6", score: "★ 4.2", trips: "87 Trips", top: false },
                      { rank: "#5", name: "Ramesh Patel", route: "Route 5", score: "★ 3.9", trips: "112 Trips", top: false },
                      { rank: "#6", name: "Suresh Yadav", route: "Route 2", score: "★ 3.7", trips: "89 Trips", top: false },
                    ].map((item, i) => (
                      <div 
                        key={i} 
                        className={`p-3 rounded-lg border flex justify-between items-center bg-black/40 text-xs transition ${
                          item.top ? "border-[#FBBF24]/40 bg-amber-500/[0.02]" : "border-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`${item.top ? "text-[#FBBF24] font-orbitron font-extrabold" : "text-gray-500"}`}>{item.rank}</span>
                          <div>
                            <p className="font-semibold text-white">{item.name}</p>
                            <span className="text-[10px] text-gray-400 font-mono">{item.route} · {item.trips}</span>
                          </div>
                        </div>

                        <span className="font-orbitron font-extrabold text-[#FBBF24]">{item.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* REPORT ISSUES FORM COLUMN */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <div>
                  <h4 className="text-xs font-orbitron text-white uppercase tracking-wider font-bold">Report a Bus Fleet Issue</h4>
                  <p className="text-[10.5px] text-gray-400 mt-1">Submit technical or safety concerns directly to transport offices</p>
                </div>

                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  {/* Selector Route */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1.5">Route Identifier</span>
                      <select className="w-full bg-[#070212] border border-white/10 p-2.5 rounded-lg text-xs text-white focus:outline-none focus:border-[#004BDB]">
                        <option>Route 4 (Assigned Line)</option>
                        <option>Route 1</option>
                        <option>Route 2</option>
                        <option>Route 3</option>
                        <option>Route 5</option>
                        <option>Route 6</option>
                        <option>Route 7</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1.5">Concern Category</span>
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {["Rash Driving", "Late Arrival", "AC Breakdown", "Overcrowded", "Cleanliness"].map((c) => {
                          const isSelected = reportedIssues.includes(c);
                          return (
                            <button
                              key={c}
                              type="button"
                              onClick={() => toggleIssueChip(c)}
                              className={`text-[10px] px-2.5 py-1.5 rounded-md font-sans transition ${
                                isSelected 
                                  ? "bg-[#004BDB] border border-[#004BDB] text-white"
                                  : "bg-[#070212] border border-white/10 text-gray-400 hover:border-gray-300"
                              }`}
                            >
                              {c}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-500 font-mono uppercase block">Description of Element Incident</span>
                    <textarea
                      required
                      value={reportedDescription}
                      onChange={(e) => setReportedDescription(e.target.value)}
                      placeholder="Specify dates, stops, and any evidence..."
                      className="w-full bg-[#070212] border border-white/10 p-3 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#004BDB]"
                      rows={3}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-700 to-[#004BDB] text-white font-orbitron font-extrabold text-[10px] uppercase tracking-widest rounded-lg transition"
                  >
                    Submit Report to Admin
                  </button>
                </form>
              </div>

              {/* RECENT USER GROUP REVIEW ELEMENTS */}
              <div className="space-y-3.5">
                <span className="text-xs font-semibold text-white tracking-wider block uppercase">Recent Route Feedback Stream</span>
                
                {[
                  { name: "Arjun Mehra", user: "Student", rating: "⭐ 5.0", comment: "Route 4 on time today — Mahesh bhai is extremely professional and polite.", time: "Today" },
                  { name: "Priya Nair", user: "Student", rating: "⭐ 3.0", comment: "Route 5 was 15 mins late near Residency Road bottleneck. It was heavily overflowing.", time: "Yesterday" },
                  { name: "Rohit Patel", user: "Student", rating: "⭐ 4.0", comment: "Comfortable morning ride, clean carriage and safe speeds.", time: "09 Jun 2026" },
                ].map((item, i) => (
                  <div key={i} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl text-xs space-y-2">
                    <div className="flex justify-between items-center text-zinc-300 font-sans">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-white">{item.name}</span>
                        <span className="text-[10px] text-gray-500">({item.user})</span>
                      </div>
                      <span className="text-gray-500 font-mono text-[10px]">{item.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                      <span className="text-amber-400 font-bold">{item.rating}</span>
                      <span>·</span>
                      <p className="italic text-gray-300">"{item.comment}"</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              SECTION 6: NOTIFICATIONS
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {activeSection === 6 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-orbitron uppercase text-white tracking-wide">Transport Notifications</h2>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white font-orbitron font-bold text-[10px] px-2.5 py-1 rounded-full">
                      {unreadCount} Unread
                    </span>
                  )}
                </div>

                {/* Filter Tabs categories */}
                <div className="flex flex-wrap gap-1 p-1 bg-[#0a0518]/80 border border-white/5 rounded-lg text-[10.5px]">
                  {["All", "Alerts", "Route Changes", "Schedule", "General"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNotifFilter(cat)}
                      className={`px-3 py-1.5 rounded-md font-bold uppercase cursor-pointer transition ${
                        notifFilter === cat ? "bg-[#0033A0] text-white" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* LIST Stream */}
              <div className="space-y-3 pt-2">
                {notifications
                  .filter((n) => {
                    if (notifFilter === "All") return true;
                    if (notifFilter === "Alerts" && n.type === "Alert") return true;
                    if (notifFilter === "Route Changes" && n.type === "Route Change") return true;
                    if (notifFilter === "Schedule" && n.type === "Schedule") return true;
                    if (notifFilter === "General" && n.type === "General") return true;
                    return false;
                  })
                  .map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => markNotificationRead(item.id)}
                      style={{
                        borderColor: item.unread ? item.color : "rgba(255,255,255,0.06)"
                      }}
                      className={`p-4 bg-white/[0.02] border rounded-xl hover:bg-white/[0.04] transition flex justify-between gap-4 cursor-pointer relative ${
                        item.unread ? "ring-1 ring-white/[0.02] bg-white/[0.03]" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div 
                          className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" 
                          style={{ backgroundColor: item.color }} 
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-white text-xs md:text-[13px]">{item.title}</span>
                            <span 
                              className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                              style={{
                                color: item.color,
                                backgroundColor: `${item.color}15`
                              }}
                            >
                              {item.type}
                            </span>
                          </div>
                          
                          <p className="text-[11.5px] text-gray-300 mt-1.5 leading-relaxed font-sans">{item.body}</p>
                          <span className="text-[10px] text-gray-500 font-mono block mt-2">{item.time}</span>
                        </div>
                      </div>

                      {item.unread && (
                        <span className="text-[9px] font-orbitron font-extrabold text-blue-400 uppercase tracking-widest shrink-0 self-start bg-blue-920 px-1.5 py-0.5 rounded shadow">
                          NEW
                        </span>
                      )}
                    </div>
                  ))}
              </div>

              {/* PREFERENCES BLOCK */}
              <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                <div>
                  <h4 className="text-xs font-orbitron text-white uppercase tracking-wider font-bold">Adjust Notification Toggles</h4>
                  <p className="text-[10px] text-gray-400">Tweak real-time system alarms dispatching triggers</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
                  {[
                    { label: "Delayed Bus Alerts", desc: "Notify when the assigned Route 4 departs 5+ mins late", defaultVal: true },
                    { label: "AI Reroutes Updates", desc: "Always trigger whenever neural rerouting schedules occur", defaultVal: true },
                    { label: "Schedule Variations", desc: "Flashes academic schedule changes and cancellations", defaultVal: true },
                    { label: "Pilot Ratings Reminder", desc: "Weekly prompt asking you to rate active pilot trips", defaultVal: false },
                  ].map((pref, i) => (
                    <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-lg flex items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-semibold text-white block">{pref.label}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">{pref.desc}</span>
                      </div>
                      
                      {/* CSS TOGGLE SWITCH MOCK */}
                      <div className="cursor-pointer relative flex items-center">
                        <span className="text-[10px] text-[#004BDB] font-orbitron font-bold">ON</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* SOS TRIGGER INTERACTIVE GLASS MODAL OVERLAY */}
      {sosModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f0724] border-2 border-red-500/50 rounded-2xl p-6 sm:p-7 max-w-md w-full relative space-y-4 text-left shadow-2xl">
            <button 
              onClick={() => setSosModalOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white hover:bg-white/5 rounded cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto animate-pulse" />
              <h3 className="text-lg font-orbitron font-black text-red-500 uppercase tracking-wide">Confirm SOS Alert</h3>
              <p className="text-xs text-stone-300">
                This triggers a critical priority alert, logging real-time incident report variables into transport command modules immediately.
              </p>
            </div>

            <div className="bg-white/5 border border-white/5 p-3 rounded-lg text-xs space-y-2.5 font-mono text-gray-300">
              <div className="flex justify-between">
                <span>Vehicle Token:</span>
                <span className="font-bold text-white">RJ-19-PA-4521</span>
              </div>
              <div className="flex justify-between">
                <span>Last Coord Node:</span>
                <span className="font-bold text-white">Ratanada Circle Area</span>
              </div>
            </div>

            {/* Radio inputs selection pills */}
            <div className="space-y-2">
              <span className="text-[10.5px] text-gray-400 font-mono uppercase block">Select Emergency Parameters</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {["Breakdown", "Accident", "Medical Concern", "Security Risk"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSosType(type)}
                    className={`py-2 px-3 rounded-lg border font-bold text-center transition cursor-pointer text-[11px] ${
                      sosType === type
                        ? "bg-red-600 border-red-500 text-white"
                        : "bg-black/40 border-white/10 text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 flex gap-3">
              <button 
                type="button" 
                onClick={() => setSosModalOpen(false)}
                className="flex-1 py-2.5 border border-white/10 hover:bg-white/5 text-gray-300 font-bold uppercase rounded-lg text-xs font-orbitron text-center"
              >
                No, Dismiss
              </button>
              
              <button 
                type="button" 
                onClick={handleSOSSubmit}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold uppercase rounded-lg text-xs font-orbitron tracking-widest text-center"
              >
                Send Action SOS!
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
