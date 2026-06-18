import React, { useState, useEffect } from "react";
import { HostelRoom, MaintenanceRequest } from "../types";
import { 
  Home, 
  DoorOpen, 
  Wrench, 
  Bell, 
  History, 
  Phone, 
  Calendar, 
  Clock, 
  User, 
  Users, 
  Check, 
  AlertTriangle, 
  Plus, 
  ChevronDown, 
  ArrowRight, 
  MapPin, 
  ShieldAlert, 
  CheckCircle2, 
  X, 
  FileText
} from "lucide-react";

interface HostelProps {
  rooms?: HostelRoom[];
  maintenanceRequests?: MaintenanceRequest[];
  onAddRequest?: (req: MaintenanceRequest) => void;
  onResolveRequest?: (id: string) => void;
  theme?: "light" | "dark";
}

export default function Hostel({ 
  rooms = [], 
  maintenanceRequests = [], 
  onAddRequest, 
  onResolveRequest,
  theme = "dark"
}: HostelProps) {
  // Navigation State: "room" | "attendance" | "laundry" | "mess" | "gate" | "complaints" | "notices" | "record"
  const [activeSection, setActiveSection] = useState<"room" | "attendance" | "laundry" | "mess" | "gate" | "complaints" | "notices" | "record">("room");

  // TOAST NOTIFICATIONS State
  const [toast, setToast] = useState<{ message: string; show: boolean; type: "success" | "cancelled" }>({
    message: "",
    show: false,
    type: "success"
  });

  const triggerToast = (message: string, type: "success" | "cancelled") => {
    setToast({ message, show: true, type });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // ==========================================
  // SECTION 1: ROOM STATES & FUNCTIONALITY
  // ==========================================
  const [roomTransferFormOpen, setRoomTransferFormOpen] = useState(false);
  const [transferReason, setTransferReason] = useState("Roommate conflict");
  const [transferPreferredType, setTransferPreferredType] = useState<"AC" | "Non-AC">("AC");
  const [transferNote, setTransferNote] = useState("");
  const [pendingTransfer, setPendingTransfer] = useState<{
    reason: string;
    type: string;
    note: string;
    date: string;
  } | null>(null);

  const handleSubmitTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setPendingTransfer({
      reason: transferReason,
      type: transferPreferredType,
      note: transferNote || "No additional comments",
      date: "09 Jun 2026"
    });
    setRoomTransferFormOpen(false);
    triggerToast("Room transfer request filed under IRIS AI evaluation ✓", "success");
  };

  const handleWithdrawTransfer = () => {
    setPendingTransfer(null);
    triggerToast("Room transfer request withdrawn", "cancelled");
  };

  // ==========================================
  // ADDED SECTIONS: LAUNDRY & MESS STATES
  // ==========================================
  const [laundrySlots, setLaundrySlots] = useState([
    { id: "slot-1", day: "Today (17 Jun)", date: "17 Jun 2026", time: "Morning (09:00 AM - 11:00 AM)", booked: false },
    { id: "slot-2", day: "Today (17 Jun)", date: "17 Jun 2026", time: "Evening (04:00 PM - 06:00 PM)", booked: false },
    { id: "slot-3", day: "Tomorrow (18 Jun)", date: "18 Jun 2026", time: "Morning (09:00 AM - 11:00 AM)", booked: false },
    { id: "slot-4", day: "Tomorrow (18 Jun)", date: "18 Jun 2026", time: "Evening (04:00 PM - 06:00 PM)", booked: false },
  ]);

  const [laundryBookings, setLaundryBookings] = useState([
    { id: "bk-1", date: "15 Jun 2026", slot: "Morning (09:00 AM - 11:00 AM)", status: "Delivered", badgeStyle: "bg-green-500/10 text-green-400 border border-green-500/20" },
    { id: "bk-2", date: "16 Jun 2026", slot: "Evening (04:00 PM - 06:00 PM)", status: "Picked Up", badgeStyle: "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" },
  ]);

  const handleBookLaundrySlot = (slotId: string) => {
    const slot = laundrySlots.find(s => s.id === slotId);
    if (!slot) return;
    
    setLaundrySlots(prev => prev.map(s => s.id === slotId ? { ...s, booked: true } : s));
    
    const newBooking = {
      id: `bk-${Math.floor(Math.random() * 90000) + 10000}`,
      date: slot.date,
      slot: slot.time,
      status: "Scheduled",
      badgeStyle: "bg-blue-500/10 text-blue-400 border border-blue-500/20"
    };
    
    setLaundryBookings(prev => [newBooking, ...prev]);
    triggerToast(`Booked laundry slot: ${slot.day} ${slot.time}`, "success");
  };

  const [optOutStatus, setOptOutStatus] = useState<Record<string, boolean>>({
    "17-lunch": true,
    "17-dinner": true,
    "18-breakfast": true,
    "18-lunch": true,
    "18-dinner": true,
  });

  const [messBalance, setMessBalance] = useState({
    monthlyFee: 4500,
    mealsAvailed: 46,
    optOutsCount: 3,
    rebateAccrued: 150,
  });

  const handleToggleMealOpt = (mealId: string, mealName: string) => {
    setOptOutStatus(prev => {
      const currentVal = prev[mealId];
      const newVal = !currentVal;
      
      setMessBalance(bal => {
        const countDiff = newVal ? -1 : 1;
        const rebateDiff = newVal ? -50 : 50;
        return {
          ...bal,
          optOutsCount: Math.max(0, bal.optOutsCount + countDiff),
          rebateAccrued: Math.max(0, bal.rebateAccrued + rebateDiff)
        };
      });

      triggerToast(
        newVal 
          ? `Opted back into ${mealName}` 
          : `Opted out of ${mealName}. ₹50 rebate credited.`,
        "success"
      );

      return {
        ...prev,
        [mealId]: newVal
      };
    });
  };

  // ==========================================
  // SECTION 2: GATE PASS STATES & FUNCTIONALITY
  // ==========================================
  const [gatePassFormOpen, setGatePassFormOpen] = useState(false);
  const [passType, setPassType] = useState<"Day Out" | "Home Visit">("Day Out");
  const [fromDate, setFromDate] = useState("2026-06-10");
  const [toDate, setToDate] = useState("2026-06-12");
  const [exitTime, setExitTime] = useState("10:00 AM");
  const [returnTime, setReturnTime] = useState("09:00 PM");
  const [destination, setDestination] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [reason, setReason] = useState("");

  const [gatePasses, setGatePasses] = useState([
    {
      id: "GP-981",
      type: "Home Visit",
      dateRange: "07–09 Jun",
      fromDate: "2026-06-07",
      toDate: "2026-06-09",
      exitTime: "09:00 AM",
      returnTime: "08:00 PM",
      destination: "Jodhpur",
      reason: "Family function",
      status: "Approved",
      submittedDate: "06 Jun 2026",
      wardenResponse: "Approved by Warden",
    },
    {
      id: "GP-762",
      type: "Day Out",
      dateRange: "05 Jun",
      fromDate: "2026-06-05",
      toDate: "",
      exitTime: "04:00 PM",
      returnTime: "09:00 PM",
      destination: "City Mall",
      reason: "Personal work",
      status: "Approved",
      submittedDate: "04 Jun 2026",
      wardenResponse: "",
    },
    {
      id: "GP-432",
      type: "Home Visit",
      dateRange: "28–30 May",
      fromDate: "2026-05-28",
      toDate: "2026-05-30",
      exitTime: "08:00 AM",
      returnTime: "07:00 PM",
      destination: "Jodhpur",
      reason: "Medical checkup",
      status: "Approved",
      submittedDate: "27 May 2026",
      wardenResponse: "",
    },
    {
      id: "GP-182",
      type: "Day Out",
      dateRange: "25 May",
      fromDate: "2026-05-25",
      toDate: "",
      exitTime: "02:00 PM",
      returnTime: "08:00 PM",
      destination: "Jodhpur",
      reason: "Shopping",
      status: "Rejected",
      submittedDate: "24 May 2026",
      wardenResponse: "Reason: Exam period — leave not permitted",
    },
    {
      id: "GP-098",
      type: "Home Visit",
      dateRange: "15–17 May",
      fromDate: "2026-05-15",
      toDate: "2026-05-17",
      exitTime: "09:00 AM",
      returnTime: "08:00 PM",
      destination: "Jodhpur",
      reason: "Festival",
      status: "Approved",
      submittedDate: "14 May 2026",
      wardenResponse: "",
    }
  ]);

  const [gatePassFilter, setGatePassFilter] = useState<"All" | "Pending" | "Approved" | "Rejected">("All");

  const handleSubmitGatePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !contactNumber || !reason) {
      triggerToast("Please fill all mandatory fields", "cancelled");
      return;
    }

    // Format date string beautifully
    const formatRange = () => {
      const f = new Date(fromDate);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      if (passType === "Home Visit" && toDate) {
        const t = new Date(toDate);
        if (f.getMonth() === t.getMonth()) {
          return `${String(f.getDate()).padStart(2, "0")}–${String(t.getDate()).padStart(2, "0")} ${months[f.getMonth()]}`;
        }
        return `${String(f.getDate()).padStart(2, "0")} ${months[f.getMonth()]} – ${String(t.getDate()).padStart(2, "0")} ${months[t.getMonth()]}`;
      }
      return `${String(f.getDate()).padStart(2, "0")} ${months[f.getMonth()]}`;
    };

    const newPassId = "GP-" + Math.floor(100 + Math.random() * 900);
    const newPass = {
      id: newPassId,
      type: passType,
      dateRange: formatRange(),
      fromDate,
      toDate: passType === "Home Visit" ? toDate : "",
      exitTime,
      returnTime,
      destination,
      reason,
      status: "Pending",
      submittedDate: "09 Jun 2026",
      wardenResponse: "Awaiting Warden Approval"
    };

    setGatePasses(prev => [newPass, ...prev]);
    setGatePassFormOpen(false);
    triggerToast("Gate Pass request submitted successfully ✓", "success");

    // Clear form inputs
    setDestination("");
    setContactNumber("");
    setReason("");
  };

  // ==========================================
  // SECTION 3: COMPLAINTS STATES & FUNCTIONALITY
  // ==========================================
  const [complaintFormOpen, setComplaintFormOpen] = useState(false);
  const [complaintCategory, setComplaintCategory] = useState("Electrical Issue");
  const [complaintPriority, setComplaintPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [complaintDescription, setComplaintDescription] = useState("");

  const [complaints, setComplaints] = useState([
    {
      id: "CMP-904",
      category: "Electrical Issue",
      date: "08 Jun 2026",
      status: "In Progress", // Open, In Progress, Resolved
      description: "Room fan not working since 3 days",
      priority: "High",
      wardenUpdate: "Electrician assigned — will visit tomorrow",
    },
    {
      id: "CMP-712",
      category: "Plumbing",
      date: "02 Jun 2026",
      status: "Resolved",
      description: "Bathroom tap leaking",
      priority: "Medium",
      wardenUpdate: "Fixed on 03 Jun",
    },
    {
      id: "CMP-488",
      category: "WiFi/Internet",
      date: "28 May 2026",
      status: "Resolved",
      description: "Internet very slow in Room 204",
      priority: "Low",
      wardenUpdate: "",
    },
    {
      id: "CMP-302",
      category: "Furniture Damage",
      date: "20 May 2026",
      status: "Resolved",
      description: "Study chair broken",
      priority: "Medium",
      wardenUpdate: "",
    },
    {
      id: "CMP-121",
      category: "Cleanliness",
      date: "10 May 2026",
      status: "Resolved",
      description: "Common area not cleaned",
      priority: "Low",
      wardenUpdate: "",
    }
  ]);

  const [complaintFilter, setComplaintFilter] = useState<"All" | "Open" | "In Progress" | "Resolved">("All");

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintDescription) {
      triggerToast("Please describe your maintenance concern", "cancelled");
      return;
    }

    const newIssueId = "CMP-" + Math.floor(100 + Math.random() * 900);
    const newIssue = {
      id: newIssueId,
      category: complaintCategory,
      date: "09 Jun 2026",
      status: "Open" as const,
      description: complaintDescription,
      priority: complaintPriority,
      wardenUpdate: "Assigned by IRIS AI to maintenance team queue"
    };

    setComplaints(prev => [newIssue, ...prev]);

    // Push into external props handler if defined
    if (onAddRequest) {
      onAddRequest({
        id: newIssueId,
        roomNumber: "204",
        category: complaintCategory,
        description: complaintDescription,
        priority: complaintPriority === "High" ? "High" : "Medium",
        status: "Pending",
        date: "Jun 9"
      });
    }

    setComplaintFormOpen(false);
    triggerToast("Complaint successfully filed with Warden ✓", "success");
    setComplaintDescription("");
  };

  // ==========================================
  // SECTION 4: NOTICES STATES & FUNCTIONALITY
  // ==========================================
  const [notices, setNotices] = useState([
    {
      id: "NT-1",
      category: "Important",
      categoryDot: "#E31837",
      title: "End Semester Hostel Checkout",
      body: "All students must vacate hostel by May 30, 2026. Kindly submit room keys to warden office by 5 PM.",
      date: "09 Jun 2026",
      isNew: true,
    },
    {
      id: "NT-2",
      category: "General",
      categoryDot: "#FF8C00",
      title: "Mess Menu Change — June 2026",
      body: "New mess menu effective from June 10. Check notice board for full weekly menu details.",
      date: "08 Jun 2026",
      isNew: true,
    },
    {
      id: "NT-3",
      category: "Important",
      categoryDot: "#E31837",
      title: "Gate Closing Time Updated",
      body: "With immediate effect, hostel gate will close at 9:30 PM on weekdays and 10:00 PM on weekends.",
      date: "06 Jun 2026",
      isNew: true,
    },
    {
      id: "NT-4",
      category: "Info",
      categoryDot: "#0F766E",
      title: "Laundry Service Resuming",
      body: "Laundry service will resume from June 7 after maintenance. Collect tokens from ground floor desk.",
      date: "04 Jun 2026",
      isNew: false,
    },
    {
      id: "NT-5",
      category: "General",
      categoryDot: "#FF8C00",
      title: "Monthly Room Inspection",
      body: "Room inspection scheduled for June 12. Ensure rooms are tidy and all electrical items declared.",
      date: "02 Jun 2026",
      isNew: false,
    },
    {
      id: "NT-6",
      category: "Info",
      categoryDot: "#0F766E",
      title: "New WiFi Password",
      body: "WiFi password updated. New password available at warden office — show your ID card.",
      date: "28 May 2026",
      isNew: false,
    }
  ]);

  const unreadNoticesCount = notices.filter(n => n.isNew).length;

  const handleNoticeClick = (id: string) => {
    setNotices(prev => 
      prev.map(notice => {
        if (notice.id === id && notice.isNew) {
          return { ...notice, isNew: false };
        }
        return notice;
      })
    );
  };

  // ==========================================
  // SECTION 5: STAY HISTORY RECORD DATA
  // ==========================================
  // Stay stats dynamic updates
  const totalDaysInHostel = 313;
  const totalGatePassesCount = gatePasses.length + 3; // adding the 3 older history rows
  const totalComplaintsCount = complaints.length;

  // Older gate pass rows to add up to 8 rows
  const olderGatePasses = [
    { dateRange: "10 May", type: "Day Out", destination: "Local Market", duration: "5 Hours", status: "Approved" },
    { dateRange: "01–03 May", type: "Home Visit", destination: "Jodhpur", duration: "3 Days", status: "Approved" },
    { dateRange: "20 Apr", type: "Day Out", destination: "Main Market", duration: "4 Hours", status: "Approved" },
  ];

  return (
    <div className={`-mx-8 -my-8 relative min-h-screen flex flex-col font-sans select-none ${theme === "light" ? "text-slate-900" : "text-white"}`} style={{ backgroundColor: theme === "light" ? "#f1f5f9" : "#050010" }}>
      
      {/* Dynamic CSS Custom Scrollbars */}
      <style>{`
        .custom-hostel-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-hostel-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-hostel-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #0F766E 0%, #10B981 100%);
          border-radius: 3px;
        }
        .custom-hostel-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #0d5f59 0%, #0F766E 100%);
        }

        /* ━━━ LIGHT THEME DEEP STYLING FOR IRIS HOSTEL ━━━ */
        .theme-light #hostel-top-header {
          background-color: #ffffff !important;
          border-bottom-color: rgba(15, 118, 110, 0.15) !important;
        }
        .theme-light #hostel-top-header h2 {
          color: #0f172a !important;
        }
        .theme-light #hostel-top-header span {
          color: #475569 !important;
          border-left-color: rgba(15, 118, 110, 0.15) !important;
        }
        .theme-light #hostel-top-header .bg-white\/\[0\.02\] {
          background-color: rgba(15, 118, 110, 0.08) !important;
          border-color: rgba(15, 118, 110, 0.25) !important;
        }
        .theme-light #hostel-top-header .bg-white\/\[0\.02\] span {
          color: #0f766e !important;
        }
        
        /* Left inner sidebar desktop & mobile tabs */
        .theme-light .hidden.md\:flex.md\:absolute {
          background-color: #ffffff !important;
          border-right-color: #e2e8f0 !important;
        }
        .theme-light .hidden.md\:flex.md\:absolute .font-orbitron {
          color: #475569 !important;
        }
        .theme-light [id^="sidebar-nav-"] {
          color: #475569 !important;
        }
        .theme-light [id^="sidebar-nav-"].bg-\[\#0F766E\]\/15 {
          background-color: rgba(15, 118, 110, 0.08) !important;
          color: #0f766e !important;
          border-left-color: #0f766e !important;
        }
        .theme-light [id^="sidebar-nav-"]:hover:not(.bg-\[\#0F766E\]\/15) {
          background-color: rgba(15, 118, 110, 0.04) !important;
          color: #0f766e !important;
        }
        .theme-light .mt-auto .border-t {
          border-top-color: #e2e8f0 !important;
        }
        .theme-light .mt-auto .bg-white\/\[0\.01\] {
          background-color: #f8fafc !important;
          border-color: #e2e8f0 !important;
        }
        .theme-light .mt-auto .text-white {
          color: #0f172a !important;
        }
        .theme-light .mt-auto .text-white\/40 {
          color: #64748b !important;
        }
        
        /* Mobile Navbar */
        .theme-light #hostel-mobile-navbar {
          border-bottom-color: #e2e8f0 !important;
        }
        .theme-light #hostel-mobile-navbar button {
          color: #475569 !important;
          background-color: #e2e8f0 !important;
        }
        .theme-light #hostel-mobile-navbar button.bg-\[\#0F766E\]\/15 {
          background-color: #0f766e !important;
          color: #ffffff !important;
        }
        
        /* Content area */
        .theme-light .flex-1.md\:pl-\[200px\] {
          background-color: #f8fafc !important;
        }
        
        /* Global cards */
        .theme-light .bg-white\/\[0\.02\],
        .theme-light .bg-white\/\[0\.02\]\/40,
        .theme-light .bg-white\/\[0\.02\]\/90,
        .theme-light .bg-white\/\[0\.01\],
        .theme-light .bg-white\/5,
        .theme-light .bg-white\/10 {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -1px rgba(0, 0, 0, 0.02) !important;
        }
        
        /* Preferences chips */
        .theme-light .bg-\[\#0F766E\]\/15 {
          background-color: rgba(15, 118, 110, 0.08) !important;
          border-color: rgba(15, 118, 110, 0.2) !important;
          color: #0f766e !important;
        }

        /* Forms, inputs, buttons, select models */
        .theme-light input, 
        .theme-light select, 
        .theme-light textarea {
          background-color: #ffffff !important;
          color: #0f172a !important;
          border-color: #cbd5e1 !important;
        }
        .theme-light .bg-slate-900,
        .theme-light .bg-[#0b041a],
        .theme-light .bg-slate-950\/40,
        .theme-light .bg-[#060012] {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
        }
        
        /* Fonts and General Text */
        .theme-light .text-white {
          color: #0f172a !important;
        }
        .theme-light .text-white\/90,
        .theme-light .text-white\/80 {
          color: #1e293b !important;
        }
        .theme-light .text-white\/70,
        .theme-light .text-white\/60,
        .theme-light .text-white\/55,
        .theme-light .text-white\/50 {
          color: #334155 !important;
        }
        .theme-light .text-white\/45,
        .theme-light .text-white\/40,
        .theme-light .text-white\/35 {
          color: #64748b !important;
        }
        .theme-light .text-white\/20,
        .theme-light .text-white\/25,
        .theme-light .text-white\/12,
        .theme-light .text-white\/15 {
          color: #94a3b8 !important;
        }
        .theme-light .border-white\/5,
        .theme-light .border-white\/10,
        .theme-light .border-white\/12,
        .theme-light .border-white\/20,
        .theme-light .border-white\/30,
        .theme-light .border-white\/\[0\.05\],
        .theme-light .border-white\/\[0\.07\],
        .theme-light .border-white\/\[0\.08\] {
          border-color: #e2e8f0 !important;
        }
        .theme-light .bg-\[\#0a0515\], .theme-light .bg-black\/30 {
          background-color: #f1f5f9 !important;
          border-color: #e2e8f0 !important;
        }
        .theme-light .hover\:bg-white\/\[0\.02\]:hover {
          background-color: #f8fafc !important;
        }
        .theme-light .bg-yellow-950\/20 {
          background-color: #fef3c7 !important;
          border-color: #f59e0b !important;
        }
        .theme-light .text-yellow-500 {
          color: #b45309 !important;
        }
        .theme-light .text-red-400 {
          color: #b91c1c !important;
        }
        .theme-light .bg-red-950\/40 {
          background-color: #fee2e2 !important;
          border-color: #f87171 !important;
        }
        .theme-light .bg-[#0C2A1C] {
          background-color: #ecfdf5 !important;
          color: #065f46 !important;
        }
        .theme-light .bg-[#2D0F13] {
          background-color: #fef2f2 !important;
          color: #991b1b !important;
        }
        .theme-light .border-[#10B981]\/40 {
          border-color: #a7f3d0 !important;
        }
        .theme-light .border-[#E31837]\/40 {
          border-color: #fecaca !important;
        }
        .theme-light .bg-emerald-950\/25 {
          background-color: #ecfdf5 !important;
          border-color: #10b981 !important;
        }
        .theme-light .bg-red-950\/25 {
          background-color: #fef2f2 !important;
          border-color: #ef4444 !important;
        }
        .theme-light .bg-amber-950\/25 {
          background-color: #fffbeb !important;
          border-color: #f59e0b !important;
        }
        .theme-light .bg-blue-950\/25 {
          background-color: #eff6ff !important;
          border-color: #3b82f6 !important;
        }
        .theme-light .border-[#10B981]\/30 {
          border-color: #6ee7b7 !important;
        }
        .theme-light .border-[#E31837]\/30 {
          border-color: #fca5a5 !important;
        }
        .theme-light .border-emerald-500\/30 {
          border-color: #6ee7b7 !important;
        }
        .theme-light .border-red-500\/30 {
          border-color: #fca5a5 !important;
        }
        .theme-light .border-amber-500\/30 {
          border-color: #fde047 !important;
        }
        .theme-light .border-blue-500\/30 {
          border-color: #93c5fd !important;
        }
        .theme-light .text-emerald-400 {
          color: #047857 !important;
        }
        .theme-light .text-red-400 {
          color: #b91c1c !important;
        }
        .theme-light .text-amber-400 {
          color: #b45309 !important;
        }
        .theme-light .text-blue-400 {
          color: #1d4ed8 !important;
        }
        .theme-light .shadow-inner {
          box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.01) !important;
        }
        .theme-light .border-white\/5 {
          border-color: #cbd5e1 !important;
        }
        .theme-light .border-white\/10 {
          border-color: #cbd5e1 !important;
        }
        .theme-light .bg-[#0C051D], .theme-light .bg-[#100624], .theme-light .bg-[#120721]\/90, .theme-light .bg-[#120721] {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
        }
        .theme-light .text-blue-600 {
          color: #2563eb !important;
        }
        .theme-light .text-indigo-800 {
          color: #3730a3 !important;
        }
        .theme-light .text-red-600 {
          color: #dc2626 !important;
        }
        .theme-light .text-rose-800 {
          color: #9f1239 !important;
        }
        .theme-light .text-slate-900 {
          color: #0f172a !important;
        }
      `}</style>

      {/* ━━━ TOAST NOTIFICATIONS ━━━ */}
      {toast.show && (
        <div 
          onClick={() => setToast(prev => ({ ...prev, show: false }))}
          id="hostel-toast-div"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-lg border shadow-2xl transition-all duration-300 transform translate-y-0 cursor-pointer animate-smooth ${
            toast.type === "success" 
              ? "bg-[#0c2a1c] border-[#10B981]/40 text-[#10B981] shadow-[#10B981]/5" 
              : "bg-[#2d0f13] border-[#E31837]/40 text-[#EF4444] shadow-[#E31837]/5"
          }`}
        >
          <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: toast.type === "success" ? "#10B981" : "#E31837" }} />
          <span className="font-sans font-medium text-xs tracking-wider">
            {toast.message}
          </span>
        </div>
      )}

      {/* ━━━ ZONE 1: TOP HEADER BAR ━━━ */}
      <div id="hostel-top-header" className="h-[56px] min-h-[56px] border-b border-white/[0.08] bg-black/45 px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <h2 className="font-orbitron font-bold text-white tracking-wide text-[1.2rem] leading-none uppercase">
            IRIS Hostel
          </h2>
          <span className="font-sans font-light text-white/40 text-[0.75rem] leading-none border-l border-white/12 pl-3">
            Residential Management
          </span>
        </div>

        {/* Room badge pill */}
        <div className="bg-white/[0.02] border border-[#0F766E]/40 shadow-sm shadow-[#0F766E]/10 px-4 py-1.5 rounded-full flex items-center">
          <span className="font-sans font-medium text-white text-[0.8rem] tracking-wide">
            Room 204 — Block B
          </span>
        </div>
      </div>

      {/* ━━━ INNER LAYOUT CONTAINER ━━━ */}
      <div className="flex flex-1 flex-col md:flex-row relative min-h-[calc(100vh-56px)]">
        
        {/* ━━━ ZONE 2: LEFT INNER SIDEBAR (DESKTOP) ━━━ */}
        <div className="hidden md:flex md:absolute md:top-0 md:bottom-0 md:left-0 md:w-[200px] flex-col bg-black/25 border-r border-white/[0.07] py-4 justify-between z-10">
          <div className="flex-1 overflow-y-auto custom-hostel-scrollbar">
            {/* SIDEBAR TITLE */}
            <div className="font-orbitron font-normal text-[0.6rem] text-white/35 uppercase tracking-[0.16em] px-4 mb-4 select-none">
              HOSTEL MENU
            </div>

            {/* 5 NAV ITEMS */}
            <div className="space-y-1">
              {[
                { id: "room", icon: "🏠", label: "My Room" },
                { id: "attendance", icon: "🗓️", label: "Attendance" },
                { id: "laundry", icon: "👕", label: "Laundry" },
                { id: "mess", icon: "🍽️", label: "Mess" },
                { id: "gate", icon: "🚪", label: "Gate Pass" },
                { id: "complaints", icon: "🔧", label: "Complaints" },
                { id: "notices", icon: "🔔", label: "Notices" },
                { id: "record", icon: "📜", label: "My Record" },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <div
                    key={item.id}
                    id={`sidebar-nav-${item.id}`}
                    onClick={() => setActiveSection(item.id as any)}
                    className={`group px-4 py-[11px] flex items-center gap-[12px] transition-all duration-200 ease-in-out cursor-pointer border-l-3 ${
                      isActive
                        ? "bg-[#0F766E]/15 border-[#0F766E] text-white pl-[13px]"
                        : "border-transparent text-white/55 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="text-base leading-none transition-transform group-hover:scale-110">
                      {item.icon}
                    </span>
                    <span className="font-sans font-medium text-[0.82rem] tracking-wide">
                      {item.label}
                    </span>
                    {item.id === "notices" && unreadNoticesCount > 0 && (
                      <span className="ml-auto bg-red-600 font-sans font-bold text-[9px] text-white px-2 py-0.5 rounded-full">
                        {unreadNoticesCount}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Warden Info small card */}
          <div className="mt-auto pt-4 border-t border-white/[0.05] px-4">
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-xl flex flex-col gap-1 shadow-inner">
              <span className="font-sans font-medium text-white text-[0.78rem]">Mr. R.K. Sharma</span>
              <span className="font-sans font-light text-white/40 text-[0.72rem]">Block B — Room 101</span>
              <span className="font-sans font-medium text-[#0F766E] text-[0.72rem] flex items-center gap-1 mt-0.5">
                <Phone className="w-3 h-3" /> Ext: 301
              </span>
            </div>
          </div>
        </div>

        {/* ━━━ ZONE 3: RIGHT CONTENT AREA & FOOTER ━━━ */}
        <div className="flex-1 md:pl-[200px] p-6 overflow-y-auto">
          
          {/* MOBILE NAVIGATION TAB BAR (<768px) */}
          <div id="hostel-mobile-navbar" className="md:hidden flex gap-1.5 overflow-x-auto pb-3 mb-5 border-b border-white/5 scrollbar-none scroll-smooth">
            {[
              { id: "room", label: "Room" },
              { id: "attendance", label: "Attendance" },
              { id: "laundry", label: "Laundry" },
              { id: "mess", label: "Mess" },
              { id: "gate", label: "Gate Pass" },
              { id: "complaints", label: "Complaints" },
              { id: "notices", label: "Notices" },
              { id: "record", label: "Record" },
            ].map((tab) => {
              const isActive = activeSection === tab.id;
              let showBadge = tab.id === "notices" && unreadNoticesCount > 0;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/20"
                      : "bg-white/[0.03] text-white/60 hover:text-white"
                  }`}
                >
                  {tab.label}
                  {showBadge && (
                    <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.2 rounded-full font-bold">
                      {unreadNoticesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ACTIVE CONTENT VIEW SWITCHER */}
          <div className="w-full max-w-4xl mx-auto space-y-6">
            
            {/* ━━━ SECTION 1: MY ROOM (default) ━━━ */}
            {activeSection === "room" && (
              <div className="space-y-6 animate-fade-in">
                
                {/* AI ROOM ALLOCATION CARD */}
                <div className="relative overflow-hidden bg-white/[0.02] border border-white/10 border-l-4 border-l-[#0F766E] rounded-xl p-5 md:p-6 shadow-xl flex flex-col justify-between">
                  <div className="flex items-center justify-between w-full border-b border-white/5 pb-3">
                    <span className="font-orbitron font-semibold text-[0.9rem] text-white tracking-wide flex items-center gap-2">
                      <span className="text-yellow-400">✨</span> AI Allocated Room
                    </span>
                    <span className="font-sans font-light text-white/40 text-[0.75rem] text-right">
                      Allocated on 01 Jun 2026
                    </span>
                  </div>

                  {/* Centered Large Room display */}
                  <div className="py-6 text-center flex flex-col items-center">
                    <h3 className="font-orbitron font-black text-3xl md:text-4xl text-[#0F766E] tracking-tight transition-all uppercase mb-1">
                      Block B — Room 204
                    </h3>
                    <p className="font-sans font-normal text-white/70 text-sm md:text-base tracking-wide mb-2">
                      3rd Floor · AC Room · 3-Sharing
                    </p>
                    <p className="font-sans font-light text-white/45 text-xs italic">
                      Allocated by IRIS AI based on your preferences
                    </p>
                  </div>

                  {/* Pending transfer warning inside allocation container if active */}
                  {pendingTransfer && (
                    <div className="mt-3 p-4 bg-yellow-950/20 border border-yellow-500/25 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-pulse">
                      <div>
                        <div className="text-xs font-semibold text-yellow-500 flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5" /> Pending Room Transfer Request
                        </div>
                        <p className="text-[11px] text-white/60 mt-0.5">
                          Preference: {pendingTransfer.type} • Filed under reason: "{pendingTransfer.reason}"
                        </p>
                      </div>
                      <button 
                        onClick={handleWithdrawTransfer}
                        className="px-3 py-1.5 bg-red-950/40 border border-red-500/20 text-red-400 hover:bg-red-900/30 text-xs rounded transition-all cursor-pointer"
                      >
                        Withdraw Request
                      </button>
                    </div>
                  )}
                </div>

                {/* PREFERENCES USED CHIPS */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    Preferences Matched by IRIS AI
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      "✓ AC Room",
                      "✓ 3-Sharing",
                      "✓ Block B Preferred"
                    ].map((pref, i) => (
                      <span 
                        key={i} 
                        className="bg-[#0F766E]/15 border border-[#0F766E]/30 px-3.5 py-1.5 rounded-full text-xs font-medium text-white tracking-wide shadow-sm"
                      >
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ROOMMATES SECTION */}
                <div className="bg-white/[0.02]/40 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                  <h4 className="font-sans font-semibold text-[0.9rem] text-white tracking-wide border-b border-white/5 pb-2">
                    Your Roommates
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Roommate 1 */}
                    <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                      <div className="w-10 h-10 rounded-full bg-[#0F766E]/20 border border-[#0F766E]/40 flex items-center justify-center font-bold font-orbitron text-white text-sm select-none">
                        AM
                      </div>
                      <div>
                        <div className="font-sans font-semibold text-sm text-white leading-normal">
                          Arjun Mehra
                        </div>
                        <div className="text-[11px] text-white/50 space-x-1.5 flex items-center leading-normal mt-0.5">
                          <span className="font-light">B.Tech CSE</span>
                          <span className="text-white/20">•</span>
                          <span>2nd Year</span>
                        </div>
                      </div>
                    </div>

                    {/* Roommate 2 */}
                    <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                      <div className="w-10 h-10 rounded-full bg-[#0F766E]/20 border border-[#0F766E]/40 flex items-center justify-center font-bold font-orbitron text-white text-sm select-none">
                        RP
                      </div>
                      <div>
                        <div className="font-sans font-semibold text-sm text-white leading-normal">
                          Rohit Patel
                        </div>
                        <div className="text-[11px] text-white/50 space-x-1.5 flex items-center leading-normal mt-0.5">
                          <span className="font-light">B.Tech ECE</span>
                          <span className="text-white/20">•</span>
                          <span>2nd Year</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ROOM DETAILS (2-column glass card) */}
                <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                  <h4 className="font-sans font-semibold text-[0.9rem] text-white tracking-wide border-b border-white/5 pb-2">
                    Room Details
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Column 1 */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Room Number
                        </span>
                        <span className="font-sans font-semibold text-[0.875rem] text-white">
                          204
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Block Zone
                        </span>
                        <span className="font-sans font-semibold text-[0.875rem] text-white">
                          B
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Floor Level
                        </span>
                        <span className="font-sans font-semibold text-[0.875rem] text-white">
                          3rd Floor
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Chamber Type
                        </span>
                        <span className="font-sans font-semibold text-[0.875rem] text-white">
                          AC Room
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Occupancy Level
                        </span>
                        <span className="font-sans font-semibold text-[0.875rem] text-white">
                          3-Sharing
                        </span>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Hostel Building
                        </span>
                        <span className="font-sans font-medium text-[0.875rem] text-white">
                          Boys Hostel 1
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Warden Officer
                        </span>
                        <span className="font-sans font-medium text-[0.875rem] text-white">
                          Mr. R.K. Sharma
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5 animate-fade-in">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Mess Shift Timing
                        </span>
                        <span className="font-sans font-medium text-[0.875rem] text-[#0F766E] uppercase tracking-wide">
                          8AM | 1PM | 8PM
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Wi-Fi Network Zone
                        </span>
                        <span className="font-sans font-medium text-[0.875rem] text-white">
                          Zone B-3
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-white/[0.01] px-3.5 py-2.5 rounded-lg border border-white/5">
                        <span className="font-sans font-light text-[0.72rem] text-white/45 uppercase tracking-wider">
                          Laundry Cycle Day
                        </span>
                        <span className="font-sans font-medium text-[0.875rem] text-white">
                          Wednesday
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ROOM TRANSFER REQUEST (collapsible) */}
                <div id="room-transfer-section" className="bg-white/[0.01] border border-white/5 rounded-xl p-4 shadow-sm">
                  {!roomTransferFormOpen ? (
                    <button
                      onClick={() => setRoomTransferFormOpen(true)}
                      className="w-full py-3 border border-[#0F766E] hover:bg-[#0F766E]/5 text-white bg-transparent transition-all rounded-lg text-sm font-semibold tracking-wide cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>🔄</span> Request Room Transfer
                    </button>
                  ) : (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="font-sans font-semibold text-sm text-white">
                          Room Transfer Application
                        </span>
                        <button 
                          onClick={() => {
                            setRoomTransferFormOpen(false);
                            triggerToast("Request cancelled", "cancelled");
                          }}
                          className="p-1 hover:bg-white/5 text-white/40 hover:text-white rounded"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <form onSubmit={handleSubmitTransfer} className="space-y-4 text-left">
                        {/* Reason Dropdown */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Reason for Transfer</label>
                          <select 
                            value={transferReason}
                            onChange={(e) => setTransferReason(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-lg text-white px-3 py-2 outline-none text-sm focus:border-[#0F766E] transition-all cursor-pointer"
                          >
                            <option value="Roommate conflict">Roommate conflict</option>
                            <option value="Health issue">Health issue</option>
                            <option value="Prefer different floor">Prefer different floor</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        {/* Preferred room type (Radio cards) */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Preferred Chambership Type</label>
                          <div className="grid grid-cols-2 gap-3">
                            <div 
                              onClick={() => setTransferPreferredType("AC")}
                              className={`p-3.5 rounded-lg border cursor-pointer text-center md:text-left transition-all ${
                                transferPreferredType === "AC"
                                  ? "bg-[#0F766E]/15 border-[#0F766E] text-white"
                                  : "bg-white/[0.01] border-white/5 text-white/50 hover:bg-white/[0.03]"
                              }`}
                            >
                              <div className="font-semibold text-xs uppercase tracking-wider mb-0.5">AC Room</div>
                              <div className="text-[10px] opacity-60">Comfort climate luxury</div>
                            </div>

                            <div 
                              onClick={() => setTransferPreferredType("Non-AC")}
                              className={`p-3.5 rounded-lg border cursor-pointer text-center md:text-left transition-all ${
                                transferPreferredType === "Non-AC"
                                  ? "bg-[#0F766E]/15 border-[#0F766E] text-white"
                                  : "bg-white/[0.01] border-white/5 text-white/50 hover:bg-white/[0.03]"
                              }`}
                            >
                              <div className="font-semibold text-xs uppercase tracking-wider mb-0.5">Non-AC Room</div>
                              <div className="text-[10px] opacity-60">Standard ventilated unit</div>
                            </div>
                          </div>
                        </div>

                        {/* Note textarea */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium font-sans">Statement of Concern</label>
                          <textarea
                            value={transferNote}
                            onChange={(e) => setTransferNote(e.target.value)}
                            placeholder="Describe your concern or preference details..."
                            required
                            style={{ height: "60px" }}
                            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all resize-none"
                          />
                        </div>

                        {/* Submit Button Drawer Actions */}
                        <div className="flex gap-2.5 pt-2">
                          <button
                            type="submit"
                            className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center"
                          >
                            Submit Transfer Request
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRoomTransferFormOpen(false);
                              triggerToast("Request cancelled", "cancelled");
                            }}
                            className="px-4 py-2 bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] text-white font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>

                      {/* Footer warning helper */}
                      <p className="font-sans font-light text-[0.72rem] text-white/40 leading-relaxed italic border-t border-white/5 pt-2.5">
                        Transfer requests are reviewed by warden and processed by IRIS AI based on available room capacity.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ━━━ SECTION ADDITIONAL: ATTENDANCE ━━━ */}
            {activeSection === "attendance" && (
              <div className="space-y-6 animate-fade-in text-left">
                {/* Header */}
                <div className="text-left border-b border-white/5 pb-2">
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    Daily Attendance Tracker
                  </h3>
                  <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                    Track your evening biometrics/RFID check-in status.
                  </p>
                </div>

                {/* SUMMARY ROW */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                      <span className="font-sans text-sm text-white/70">Total Present</span>
                    </div>
                    <span className="font-orbitron font-bold text-lg text-white">13 Days</span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                      <span className="font-sans text-sm text-white/70">Total Absent</span>
                    </div>
                    <span className="font-orbitron font-bold text-lg text-white">2 Days</span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                      <span className="font-sans text-sm text-white/70">On Approved Leave</span>
                    </div>
                    <span className="font-orbitron font-bold text-lg text-white">2 Days</span>
                  </div>
                </div>

                {/* MONTHLY CALENDAR GRID */}
                <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="font-orbitron font-semibold text-[0.9rem] text-white tracking-wide">
                      June 2026
                    </span>
                    <span className="font-sans text-xs text-white/40">
                      Attendance Rate: <span className="font-semibold text-[#10B981]">86.6%</span>
                    </span>
                  </div>

                  {/* Days column headers */}
                  <div className="grid grid-cols-7 text-center font-orbitron text-[10px] font-bold text-white/40 uppercase tracking-widest pb-1">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                      <div key={d} className="py-1">{d}</div>
                    ))}
                  </div>

                  {/* Calendar main grid */}
                  <div className="grid grid-cols-7 gap-y-3 gap-x-2">
                    {/* Padding for May days (since June 1, 2026 is Mon, we offset by 1 empty cell) */}
                    <div className="aspect-square bg-transparent rounded-lg" />

                    {/* Days 1 to 30 */}
                    {Array.from({ length: 30 }).map((_, i) => {
                      const dayNumber = i + 1;
                      
                      let status: "present" | "absent" | "leave" | "upcoming" = "upcoming";
                      if (dayNumber < 17) {
                        if (dayNumber === 6 || dayNumber === 11) status = "absent";
                        else if (dayNumber === 13 || dayNumber === 14) status = "leave";
                        else status = "present";
                      } else if (dayNumber === 17) {
                        status = "present";
                      }

                      let dotColor = "";
                      let borderStyle = "border-white/5 bg-white/[0.005]";
                      let textStyle = "text-white/60";

                      if (status === "present") {
                        dotColor = "bg-[#10B981]";
                        borderStyle = "border-[#10B981]/20 bg-[#10B981]/5";
                        textStyle = "text-white font-medium";
                      } else if (status === "absent") {
                        dotColor = "bg-[#EF4444]";
                        borderStyle = "border-[#EF4444]/20 bg-[#EF4444]/5";
                        textStyle = "text-[#EF4444] font-medium";
                      } else if (status === "leave") {
                        dotColor = "bg-[#FBBF24]";
                        borderStyle = "border-[#FBBF24]/20 bg-[#FBBF24]/5";
                        textStyle = "text-[#FBBF24] font-medium";
                      } else {
                        textStyle = "text-white/30 font-light";
                      }

                      return (
                        <div 
                          key={dayNumber} 
                          className={`aspect-square rounded-lg border ${borderStyle} flex flex-col items-center justify-between p-1.5 transition-all relative hover:border-white/20`}
                        >
                          <span className={`${textStyle} text-xs`}>{dayNumber}</span>
                          
                          {dotColor ? (
                            <span className={`w-1.5 h-1.5 rounded-full ${dotColor} mb-0.5 animate-pulse`} />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-transparent mb-0.5" />
                          )}

                          {dayNumber === 17 && (
                            <span className="absolute -top-1.5 -right-1 flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F766E] opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F766E]"></span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Legend guide */}
                  <div className="flex justify-center items-center gap-6 pt-3 border-t border-white/5 text-[11px] text-white/50">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      <span>Present</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                      <span>Absent</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
                      <span>On Leave</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                      <span>Future Slot</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ━━━ SECTION ADDITIONAL: LAUNDRY ━━━ */}
            {activeSection === "laundry" && (
              <div className="space-y-6 animate-fade-in text-left">
                {/* Header */}
                <div className="text-left border-b border-white/5 pb-2">
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    laundry Slot Scheduler
                  </h3>
                  <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                    Reserve slots for automatic digital washer bins and check pickup/delivery tracks.
                  </p>
                </div>

                {/* AVAILABLE SLOTS */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    Available laundry slots
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {laundrySlots.map((slot) => (
                      <div 
                        key={slot.id}
                        className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg relative"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-orbitron font-semibold text-[0.85rem] text-white tracking-wide">
                              {slot.day}
                            </span>
                            {slot.booked ? (
                              <span className="px-2 py-0.5 text-[10px] font-semibold font-sans rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                Reserved
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 text-[10px] font-semibold font-sans rounded bg-white/5 text-white/40 border border-white/10">
                                Available
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-1.5 text-xs text-white/60 font-sans mb-4">
                            <Clock className="w-3.5 h-3.5 text-white/35" />
                            <span>{slot.time}</span>
                          </div>
                        </div>

                        {!slot.booked ? (
                          <button
                            onClick={() => handleBookLaundrySlot(slot.id)}
                            className="w-full py-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white rounded-lg font-orbitron text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md text-center"
                          >
                            Book Slot
                          </button>
                        ) : (
                          <div className="w-full py-2 bg-white/5 border border-white/5 text-white/30 rounded-lg font-orbitron text-[10px] font-bold uppercase tracking-wider text-center select-none">
                            Booking Confirmed
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* MY BOOKINGS */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    My Bookings History
                  </span>

                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse font-sans text-xs">
                        <thead>
                          <tr className="border-b border-white/5 text-white/40 uppercase font-orbitron text-[10px] font-bold tracking-wider">
                            <th className="pb-3 text-left font-semibold">Booking ID</th>
                            <th className="pb-3 text-left font-semibold">Drop Date</th>
                            <th className="pb-3 text-left font-semibold">Scheduled Slot</th>
                            <th className="pb-3 text-right font-semibold">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {laundryBookings.map((bk) => (
                            <tr key={bk.id} className="hover:bg-white/[0.01] transition-all">
                              <td className="py-3 text-left font-mono font-medium text-white/45">{bk.id.toUpperCase()}</td>
                              <td className="py-3 text-left text-white/80 font-medium">{bk.date}</td>
                              <td className="py-3 text-left text-white/70">{bk.slot}</td>
                              <td className="py-3 text-right">
                                <span className={`px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase rounded-full ${bk.badgeStyle}`}>
                                  {bk.status}
                                </span>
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

            {/* ━━━ SECTION ADDITIONAL: MESS ━━━ */}
            {activeSection === "mess" && (
              <div className="space-y-6 animate-fade-in text-left select-text">
                {/* Header */}
                <div className="text-left border-b border-white/5 pb-2">
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    Mess Schedule & Meal Opt-Outs
                  </h3>
                  <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                    View weekly gourmet dishes and configure your active dining exclusions.
                  </p>
                </div>

                {/* WEEKLY MENU TABLE */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    Weekly Mess Menu (Mon - Sun)
                  </span>
                  
                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse font-sans text-[11px] leading-relaxed">
                        <thead>
                          <tr className="border-b border-white/5 text-white/40 uppercase font-orbitron text-[9px] font-bold tracking-widest bg-white/[0.01]">
                            <th className="py-2.5 px-3 text-left border-r border-white/5 font-bold">Meal Block</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Mon</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Tue</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Wed</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Thu</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Fri</th>
                            <th className="py-2.5 px-3 text-center border-r border-white/5 font-semibold">Sat</th>
                            <th className="py-2.5 px-3 text-center font-semibold">Sun</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {/* BREAKFAST */}
                          <tr className="hover:bg-white/[0.015] transition-colors">
                            <td className="py-3 px-3 border-r border-white/5 font-orbitron font-semibold text-teal-400 uppercase tracking-wider bg-white/[0.005]">
                              Breakfast <br/><span className="text-[9px] font-sans font-light text-white/40">07:30 - 09:00 AM</span>
                            </td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Poha, Jalebi & Tea</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Idli Sambar & Coconut Chutney</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Spiced Aloo Paratha & Yogurt</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Upma, Sheera & Tea</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Bread-Butter Sprouts & Eggs</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Crispy Puri Sabji & Chai</td>
                            <td className="p-3 text-teal-300 text-center font-semibold">Spicy Chole Bhature & Lassi</td>
                          </tr>

                          {/* LUNCH */}
                          <tr className="hover:bg-white/[0.015] transition-colors">
                            <td className="py-3 px-3 border-r border-white/5 font-orbitron font-semibold text-teal-400 uppercase tracking-wider bg-white/[0.005]">
                              Veg Lunch <br/><span className="text-[9px] font-sans font-light text-white/40">12:30 - 02:00 PM</span>
                            </td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Rajma Masala & Steamed Rice</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Rajasthani Kadhi Pakoda, Roti</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Pindi Chole, Salad & Rice</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Veg Biryani & Mint Raita</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Dal Tadka & Mix Veg Sabji</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Khichdi & Aloo Bharta</td>
                            <td className="p-3 text-teal-300 text-center font-semibold">Paneer, Dal Makhani & Naan</td>
                          </tr>

                          {/* DINNER */}
                          <tr className="hover:bg-white/[0.015] transition-colors">
                            <td className="py-3 px-3 border-r border-white/5 font-orbitron font-semibold text-teal-400 uppercase tracking-wider bg-white/[0.005]">
                              Dinner <br/><span className="text-[9px] font-sans font-light text-white/40">07:45 - 09:30 PM</span>
                            </td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Mix Seasonal Veg, Moong Dal Fry</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Spiced Bhindi Do Pyaza, Chapati</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Paneer Bhurji & Butter Roti</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Lauki Kofta Curry & Steamed Rice</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">EGG CURRY / Special Veg Kolhapuri</td>
                            <td className="p-3 border-r border-white/5 text-white/80 text-center font-medium">Palak Paneer, Masoor Dal & Rice</td>
                            <td className="p-3 text-teal-300 text-center font-semibold">Special Pav Bhaji & Pulao</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* PER MEAL OPT-OUT TOGGLE */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    Upcoming Meal Opt-Outs
                  </span>

                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                    <div className="text-xs text-white/55 font-sans leading-relaxed pb-2 border-b border-white/5">
                      💡 Meals can be opted out/in up to <span className="text-teal-400 font-semibold">2 hours before delivery</span>. For every opted-out meal, a credit rebate of <span className="text-[#10B981] font-semibold">₹50</span> is stored and subtracted from your net payable mess bill at the end of the month.
                    </div>

                    <div className="space-y-3 pt-1">
                      {[
                        { id: "17-lunch", name: "Today's Lunch (17 Jun)", menu: "Rajma Masala & Steamed Rice" },
                        { id: "17-dinner", name: "Today's Dinner (17 Jun)", menu: "Mix Seasonal Veg, Moong Dal Fry" },
                        { id: "18-breakfast", name: "Tomorrow's Breakfast (18 Jun)", menu: "Upma, Sheera & Tea" },
                        { id: "18-lunch", name: "Tomorrow's Lunch (18 Jun)", menu: "Veg Biryani & Mint Raita" },
                        { id: "18-dinner", name: "Tomorrow's Dinner (18 Jun)", menu: "Lauki Kofta Curry & Steamed Rice" },
                      ].map((item) => {
                        const isOptedIn = optOutStatus[item.id];
                        return (
                          <div 
                            key={item.id}
                            className="flex items-center justify-between p-3 bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 rounded-xl transition-all"
                          >
                            <div>
                              <div className="font-sans font-semibold text-sm text-white mb-0.5">
                                {item.name}
                              </div>
                              <div className="text-xs text-white/40 font-light">
                                Menu: {item.menu}
                              </div>
                            </div>

                            <button
                              onClick={() => handleToggleMealOpt(item.id, item.name)}
                              className={`px-3 py-1.5 rounded-lg border font-orbitron text-[10px] uppercase tracking-wider font-bold cursor-pointer transition-all ${
                                isOptedIn 
                                  ? "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20 hover:bg-[#10B981]/20" 
                                  : "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20"
                              }`}
                            >
                              {isOptedIn ? "✓ Dining (Opted In)" : "✗ Skipping (Opted Out)"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* MONTHLY MEAL BALANCE SUMMARY */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 font-orbitron block">
                    Monthly Meal Balance Summary
                  </span>

                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 shadow-lg">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg">
                        <span className="text-[10px] uppercase tracking-widest text-white/40 block">Base Monthly Fee</span>
                        <span className="text-base font-orbitron font-bold text-white mt-1 block">₹{messBalance.monthlyFee}</span>
                      </div>
                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg">
                        <span className="text-[10px] uppercase tracking-widest text-white/40 block">Meals Availed</span>
                        <span className="text-base font-orbitron font-bold text-white mt-1 block">{messBalance.mealsAvailed} meals</span>
                      </div>
                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg">
                        <span className="text-[10px] uppercase tracking-widest text-[#FBBF24] block">Skipped Meals</span>
                        <span className="text-base font-orbitron font-bold text-[#FBBF24] mt-1 block">{messBalance.optOutsCount} times</span>
                      </div>
                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg">
                        <span className="text-[10px] uppercase tracking-widest text-[#10B981] block">Rebate Accrued</span>
                        <span className="text-base font-orbitron font-bold text-[#10B981] mt-1 block">-₹{messBalance.rebateAccrued}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center bg-white/[0.01] px-4 py-2.5 rounded-lg">
                      <span className="text-xs text-white/60 font-medium">Net Payable Mess Bill (June):</span>
                      <span className="text-lg font-orbitron font-extrabold text-teal-400">
                        ₹{messBalance.monthlyFee - messBalance.rebateAccrued}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ━━━ SECTION 2: GATE PASS ━━━ */}
            {activeSection === "gate" && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Section Header */}
                <div className="flex justify-between items-start flex-col sm:flex-row gap-2">
                  <div>
                    <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                      Gate Pass Requests
                    </h3>
                    <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                      Request permission for day out or home visit from warden.
                    </p>
                  </div>
                </div>

                {/* [+ New Gate Pass Request] trigger */}
                {!gatePassFormOpen ? (
                  <button
                    onClick={() => setGatePassFormOpen(true)}
                    className="w-full py-3 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white rounded-lg font-orbitron text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-[#0F766E]/15 flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> New Gate Pass Request
                  </button>
                ) : (
                  <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 shadow-xl space-y-4 animate-fade-in text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h4 className="font-orbitron font-semibold text-xs uppercase tracking-widest text-white">
                        Enter Leave Request Parameters
                      </h4>
                      <button 
                        onClick={() => {
                          setGatePassFormOpen(false);
                          triggerToast("Request cancelled", "cancelled");
                        }}
                        className="p-1 hover:bg-white/5 text-white/40 hover:text-white rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <form onSubmit={handleSubmitGatePass} className="space-y-4">
                      
                      {/* Pass Type (2 glass cards radio option) */}
                      <div className="space-y-1.5">
                        <label className="text-xs text-white/60 font-medium">Pass Class Type</label>
                        <div className="grid grid-cols-2 gap-3.5">
                          <div 
                            onClick={() => setPassType("Day Out")}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                              passType === "Day Out"
                                ? "bg-[#0F766E]/15 border-[#0F766E] text-white shadow-md shadow-[#0F766E]/10"
                                : "bg-white/[0.01]/30 border-white/5 text-white/45 hover:bg-white/[0.04]"
                            }`}
                          >
                            <div className="font-semibold text-sm">🌅 Day Out</div>
                            <div className="text-[11px] opacity-70 mt-0.5">Return same day by 9 PM</div>
                          </div>

                          <div 
                            onClick={() => setPassType("Home Visit")}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                              passType === "Home Visit"
                                ? "bg-[#0F766E]/15 border-[#0F766E] text-white shadow-md shadow-[#0F766E]/10"
                                : "bg-white/[0.01]/30 border-white/5 text-white/45 hover:bg-white/[0.04]"
                            }`}
                          >
                            <div className="font-semibold text-sm">🏠 Home Visit</div>
                            <div className="text-[11px] opacity-70 mt-0.5">Overnight or multi-day leave</div>
                          </div>
                        </div>
                      </div>

                      {/* Date details and Toggles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Leave Start Date</label>
                          <input 
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                          />
                        </div>

                        {passType === "Home Visit" && (
                          <div className="space-y-1.5 animate-fade-in">
                            <label className="text-xs text-white/60 font-medium">Planned Return Date</label>
                            <input 
                              type="date"
                              value={toDate}
                              onChange={(e) => setToDate(e.target.value)}
                              className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                            />
                          </div>
                        )}
                      </div>

                      {/* Exit and Return Times */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Exit Time From Campus</label>
                          <input 
                            type="text"
                            value={exitTime}
                            onChange={(e) => setExitTime(e.target.value)}
                            placeholder="e.g. 10:00 AM"
                            className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Expected Return Time</label>
                          <input 
                            type="text"
                            value={returnTime}
                            onChange={(e) => setReturnTime(e.target.value)}
                            placeholder="e.g. 09:00 PM"
                            className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                          />
                        </div>
                      </div>

                      {/* Destination & Contact */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Destination Venue</label>
                          <input 
                            type="text"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="e.g. Jaipur / City Mall"
                            required
                            className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Emergency Leave Contact Phone</label>
                          <input 
                            type="tel"
                            value={contactNumber}
                            onChange={(e) => setContactNumber(e.target.value)}
                            placeholder="Emergency contact number"
                            required
                            className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all"
                          />
                        </div>
                      </div>

                      {/* Reason Description */}
                      <div className="space-y-1.5">
                        <label className="text-xs text-white/60 font-medium">Purpose of Leave Visit</label>
                        <textarea 
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="Please provide explicit purpose of visit..."
                          required
                          style={{ height: "70px" }}
                          className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all resize-none"
                        />
                      </div>

                      {/* Form Actions */}
                      <div className="flex gap-3.5 pt-1">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center"
                        >
                          Submit Request
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setGatePassFormOpen(false);
                            triggerToast("Request cancelled", "cancelled");
                          }}
                          className="px-5 py-2.5 bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] text-white font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                    </form>
                  </div>
                )}

                {/* Filter tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5">
                  {(["All", "Pending", "Approved", "Rejected"] as const).map((tab) => {
                    const isActive = gatePassFilter === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setGatePassFilter(tab)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                          isActive
                            ? "bg-[#0F766E] text-white shadow-sm"
                            : "bg-white/[0.02] border border-white/5 text-white/50 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Requests list */}
                <div className="space-y-3.5">
                  {gatePasses
                    .filter(gp => gatePassFilter === "All" || gp.status === gatePassFilter)
                    .map((gp) => {
                      // Status left border and color
                      let borderClass = "border-l-[3px] border-l-[#10B981]";
                      let statusBadgeClass = "bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/15";
                      if (gp.status === "Pending") {
                        borderClass = "border-l-[3px] border-l-[#FF8C00]";
                        statusBadgeClass = "bg-[#FF8C00]/10 text-[#FF8C00] border border-[#FF8C00]/15";
                      } else if (gp.status === "Rejected") {
                        borderClass = "border-l-[3px] border-l-[#E31837]";
                        statusBadgeClass = "bg-[#E31837]/10 text-[#E31837] border border-[#E31837]/15";
                      }

                      return (
                        <div 
                          key={gp.id}
                          className={`p-4 bg-white/[0.02] border border-white/10 rounded-lg hover:border-white/15 transition-all shadow-sm flex flex-col gap-2.5 ${borderClass}`}
                        >
                          {/* Row 1 */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-sans font-bold text-xs bg-white/[0.03] px-2.5 py-1 rounded text-white/85">
                                {gp.type}
                              </span>
                              <span className="text-[11px] font-sans text-white/50">
                                {gp.dateRange}
                              </span>
                            </div>

                            <span className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full ${statusBadgeClass}`}>
                              {gp.status}
                            </span>
                          </div>

                          {/* Row 2 */}
                          <div className="text-left font-sans">
                            <div className="text-xs text-white/40 flex items-center gap-1.5">
                              <MapPin className="w-3 h-3 text-[#0F766E]" /> Destination: <span className="text-white font-medium">{gp.destination}</span>
                            </div>
                            <p className="text-xs text-white/70 line-clamp-1 mt-1 font-light">
                              {gp.reason}
                            </p>
                          </div>

                          {/* Row 3 */}
                          <div className="flex flex-col gap-1 text-[10px] text-white/35 font-sans border-t border-white/5 pt-2 text-left">
                            <div>Submitted: {gp.submittedDate} • Id: {gp.id}</div>
                            {gp.wardenResponse && (
                              <div className={`mt-1 font-medium ${gp.status === "Approved" ? "text-[#10B981]" : "text-[#E31837]"}`}>
                                {gp.wardenResponse}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 3: COMPLAINTS ━━━ */}
            {activeSection === "complaints" && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Header */}
                <div className="text-left">
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    Maintenance & Complaints
                  </h3>
                  <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                    Report room issues or hostel concerns to warden.
                  </p>
                </div>

                {/* [+ New Complaint] Trigger button */}
                {!complaintFormOpen ? (
                  <button
                    onClick={() => setComplaintFormOpen(true)}
                    className="w-full py-3 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white rounded-lg font-orbitron text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-[#0F766E]/15 flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> New Complaint
                  </button>
                ) : (
                  <div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 shadow-xl space-y-4 animate-fade-in text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h4 className="font-orbitron font-semibold text-xs uppercase tracking-widest text-white">
                        Enter Complaint Incident Details
                      </h4>
                      <button 
                        onClick={() => {
                          setComplaintFormOpen(false);
                          triggerToast("Request cancelled", "cancelled");
                        }}
                        className="p-1 hover:bg-white/5 text-white/40 hover:text-white rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <form onSubmit={handleSubmitComplaint} className="space-y-4">
                      
                      {/* Grid Category & Priority */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Category Dropdown */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-white/60 font-medium">Issue Category</label>
                          <select 
                            value={complaintCategory}
                            onChange={(e) => setComplaintCategory(e.target.value)}
                            className="w-full bg-black/45 border border-white/10 rounded-lg text-white px-3.5 py-2 outline-none text-sm focus:border-[#0F766E] transition-all cursor-pointer"
                          >
                            <option value="Electrical Issue">Electrical Issue</option>
                            <option value="Plumbing">Plumbing</option>
                            <option value="Furniture Damage">Furniture Damage</option>
                            <option value="WiFi/Internet">WiFi/Internet</option>
                            <option value="Cleanliness">Cleanliness</option>
                            <option value="Roommate Conflict">Roommate Conflict</option>
                            <option value="Food Quality">Food Quality</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        {/* Priority Toggles */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-xs text-white/60 font-medium">Priority Severity</label>
                          <div className="flex gap-2">
                            {(["Low", "Medium", "High"] as const).map((pri) => {
                              const isActive = complaintPriority === pri;
                              let dotCol = "bg-green-500";
                              if (pri === "Medium") dotCol = "bg-yellow-500";
                              if (pri === "High") dotCol = "bg-red-500";

                              return (
                                <button
                                  key={pri}
                                  type="button"
                                  onClick={() => setComplaintPriority(pri)}
                                  className={`flex-1 py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                    isActive
                                      ? "bg-[#0F766E]/15 border-[#0F766E] text-white"
                                      : "bg-white/[0.01]/30 border-white/5 text-white/50 hover:bg-white/[0.04]"
                                  }`}
                                >
                                  <span className={`w-2 h-2 rounded-full ${dotCol}`} />
                                  {pri}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                      </div>

                      {/* Description Textarea */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-xs text-white/60 font-medium font-sans">Statement of Complaint Issue</label>
                        <textarea 
                          value={complaintDescription}
                          onChange={(e) => setComplaintDescription(e.target.value)}
                          placeholder="Describe the issue in detail..."
                          required
                          style={{ height: "80px" }}
                          className="w-full bg-black/45 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#0F766E] transition-all resize-none"
                        />
                      </div>

                      {/* Warning or tip helper */}
                      <p className="font-sans font-light text-[0.72rem] text-white/40 italic text-left">
                        📸 Photos can be submitted to warden directly.
                      </p>

                      {/* Submit Actions */}
                      <div className="flex gap-3 pt-1">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:from-[#115E59] hover:to-[#0F766E] text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center"
                        >
                          Submit Complaint
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setComplaintFormOpen(false);
                            triggerToast("Request cancelled", "cancelled");
                          }}
                          className="px-5 py-2.5 bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] text-white font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                    </form>
                  </div>
                )}

                {/* Complaint Filters */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {(["All", "Open", "In Progress", "Resolved"] as const).map((tab) => {
                    const isActive = complaintFilter === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setComplaintFilter(tab)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                          isActive
                            ? "bg-[#0F766E] text-white shadow-sm"
                            : "bg-white/[0.02] border border-white/5 text-white/50 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Complaints List Cards */}
                <div className="space-y-3.5">
                  {complaints
                    .filter(c => complaintFilter === "All" || c.status === complaintFilter)
                    .map((comp) => {
                      // Status colors Open=#E31837 | In Progress=#FF8C00 | Resolved=#10B981
                      let sideBorder = "border-l-[#E31837]";
                      let pillColor = "bg-[#E31837]/10 text-[#E31837] border-[#E31837]/15";
                      if (comp.status === "In Progress") {
                        sideBorder = "border-l-[#FF8C00]";
                        pillColor = "bg-[#FF8C00]/10 text-[#FF8C00] border-[#FF8C00]/15";
                      } else if (comp.status === "Resolved") {
                        sideBorder = "border-l-[#10B981]";
                        pillColor = "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/15";
                      }

                      // Let's determine priority dot and color
                      let priColor = "text-[#10B981]";
                      if (comp.priority === "Medium") priColor = "text-[#FF8C00]";
                      if (comp.priority === "High") priColor = "text-[#E31837]";

                      return (
                        <div 
                          key={comp.id}
                          className={`p-4 bg-white/[0.02] border border-white/10 border-l-[3px] ${sideBorder} rounded-lg flex flex-col gap-2.5 text-left`}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="font-sans font-bold text-xs bg-white/[0.03] px-2.5 py-1 rounded text-[#0F766E]">
                                {comp.category}
                              </span>
                              <span className="text-[11px] font-sans text-white/55">
                                {comp.date}
                              </span>
                            </div>

                            <span className={`text-[9px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${pillColor}`}>
                              {comp.status}
                            </span>
                          </div>

                          <p className="font-sans font-normal text-white/70 text-[0.85rem] leading-relaxed select-text">
                            {comp.description}
                          </p>

                          <div className="flex flex-col gap-1.5 border-t border-white/5 pt-2 text-[10px] text-white/40">
                            <div className="flex justify-between items-center">
                              <div>Logged ID: {comp.id}</div>
                              <div className="flex items-center gap-1.5 font-sans font-medium">
                                <span className="inline-block w-2.5 h-2.5 rounded-full bg-current" style={{ color: comp.priority === "High" ? "#E31837" : comp.priority === "Medium" ? "#FF8C00" : "#10B981" }} />
                                <span className={priColor}>{comp.priority} Priority</span>
                              </div>
                            </div>

                            {comp.wardenUpdate && (
                              <p className="font-sans font-light text-white/50 mt-1 italic pl-1 border-l border-white/10">
                                Update: {comp.wardenUpdate}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 4: NOTICES ━━━ */}
            {activeSection === "notices" && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider flex items-center gap-1">
                      Warden Notices
                      {unreadNoticesCount > 0 && (
                        <span className="bg-red-600/90 text-[10px] text-white uppercase font-black px-2.5 py-0.5 rounded-full font-sans tracking-wide ml-2">
                          {unreadNoticesCount} Unread
                        </span>
                      )}
                    </h3>
                    <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                      Official updates and announcements from hostel management.
                    </p>
                  </div>
                </div>

                {/* Circular stacked notices cards */}
                <div className="space-y-4">
                  {notices.map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => handleNoticeClick(n.id)}
                      className={`relative overflow-hidden p-5 border border-white/10 rounded-xl transition-all text-left cursor-pointer hover:border-white/20 select-text flex flex-col gap-2.5 ${
                        n.isNew 
                          ? "bg-white/[0.05] shadow-md shadow-[#0F766E]/5" 
                          : "bg-white/[0.015]"
                      }`}
                    >
                      {/* Top row Category indicator & NEW badge */}
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span 
                            className="w-2.5 h-2.5 rounded-full animate-pulse" 
                            style={{ backgroundColor: n.categoryDot }}
                          />
                          <span className="font-sans font-bold text-[10px] uppercase tracking-wider text-white/60">
                            {n.category}
                          </span>
                        </div>

                        {n.isNew && (
                          <span className="bg-[#0F766E] text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase font-orbitron tracking-wider">
                            NEW
                          </span>
                        )}
                      </div>

                      {/* Title & Body */}
                      <div>
                        <h4 className="font-sans font-semibold text-white text-[0.95rem] tracking-wide mb-1 flex items-center gap-2">
                          {n.title}
                        </h4>
                        <p className="font-sans font-light text-white/65 text-[0.85rem] leading-relaxed">
                          {n.body}
                        </p>
                      </div>

                      {/* Bottom author details */}
                      <div className="flex items-center justify-between text-[11px] text-white/40 border-t border-white/5 pt-2.5 mt-1 font-sans">
                        <span>Date Filed: {n.date}</span>
                        <span>From: Warden R.K. Sharma</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 5: MY RECORD ━━━ */}
            {activeSection === "record" && (
              <div className="space-y-6 animate-fade-in select-text">
                
                {/* Header */}
                <div className="text-left border-b border-white/5 pb-2">
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    My Hostel Record
                  </h3>
                  <p className="font-sans font-light text-white/50 text-sm mt-0.5">
                    Complete history of your stay and activities.
                  </p>
                </div>

                {/* STAY SUMMARY (4 stats in a row) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  {/* Stat 1 */}
                  <div className="bg-white/[0.015] border border-white/10 rounded-xl p-4 flex flex-col justify-between text-center md:text-left shadow-inner">
                    <span className="font-orbitron font-bold text-white text-xl md:text-2xl tracking-wide">
                      01 Aug 2025
                    </span>
                    <span className="font-sans font-light text-white/40 text-[0.72rem] uppercase tracking-wider mt-1.5 block">
                      Check-in Date
                    </span>
                  </div>

                  {/* Stat 2 */}
                  <div className="bg-white/[0.015] border border-white/10 rounded-xl p-4 flex flex-col justify-between text-center md:text-left shadow-inner">
                    <span className="font-orbitron font-bold text-white text-xl md:text-2xl tracking-wide">
                      {totalDaysInHostel}
                    </span>
                    <span className="font-sans font-light text-white/40 text-[0.72rem] uppercase tracking-wider mt-1.5 block">
                      Days in Hostel
                    </span>
                  </div>

                  {/* Stat 3 */}
                  <div className="bg-white/[0.015] border border-[#0F766E]/20 rounded-xl p-4 flex flex-col justify-between text-center md:text-left shadow-inner">
                    <span className="font-orbitron font-bold text-white text-xl md:text-2xl tracking-wide text-[#0F766E]">
                      {totalGatePassesCount}
                    </span>
                    <span className="font-sans font-light text-white/40 text-[0.72rem] uppercase tracking-wider mt-1.5 block">
                      Gate Passes Used
                    </span>
                  </div>

                  {/* Stat 4 */}
                  <div className="bg-white/[0.015] border border-white/10 rounded-xl p-4 flex flex-col justify-between text-center md:text-left shadow-inner">
                    <span className="font-orbitron font-bold text-white text-xl md:text-2xl tracking-wide">
                      {totalComplaintsCount}
                    </span>
                    <span className="font-sans font-light text-white/40 text-[0.72rem] uppercase tracking-wider mt-1.5 block">
                      Complaints Filed
                    </span>
                  </div>

                </div>

                {/* GATE PASS HISTORY TABLE */}
                <div className="bg-white/[0.015] border border-white/10 rounded-xl p-5 shadow-lg space-y-3.5">
                  <h4 className="font-sans font-semibold text-sm text-white tracking-wide border-b border-white/5 pb-2 text-left flex items-center gap-1.5">
                    <DoorOpen className="w-4 h-4 text-[#0F766E]" /> Gate Pass History
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans">
                      <thead>
                        <tr className="border-b border-white/5 text-white/45">
                          <th className="py-2 px-3 font-normal uppercase select-none">Date Range</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Pass Type</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Destination</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Duration</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.03]">
                        {/* Current Gate passes in section 2 */}
                        {gatePasses.map((gp) => (
                          <tr key={gp.id} className="hover:bg-white/[0.01] transition-all">
                            <td className="py-2.5 px-3 font-medium text-white/90">{gp.dateRange}</td>
                            <td className="py-2.5 px-3 text-white/60">{gp.type}</td>
                            <td className="py-2.5 px-3 text-white/60">{gp.destination}</td>
                            <td className="py-2.5 px-3 text-white/60">
                              {gp.type === "Home Visit" ? "Multi-Day" : "Same-Day"}
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                gp.status === "Approved" ? "text-[#10B981] bg-[#10B981]/10" : 
                                gp.status === "Pending" ? "text-[#FF8C00] bg-[#FF8C00]/10" : 
                                "text-[#E31837] bg-[#E31837]/10"
                              }`}>
                                {gp.status}
                              </span>
                            </td>
                          </tr>
                        ))}

                        {/* Older Gate passes history */}
                        {olderGatePasses.map((old, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.01] transition-all text-white/50">
                            <td className="py-2.5 px-3">{old.dateRange}</td>
                            <td className="py-2.5 px-3">{old.type}</td>
                            <td className="py-2.5 px-3">{old.destination}</td>
                            <td className="py-2.5 px-3">{old.duration}</td>
                            <td className="py-2.5 px-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold text-[#10B981] bg-[#10B981]/10">
                                {old.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* COMPLAINTS HISTORY TABLE */}
                <div className="bg-white/[0.015] border border-white/10 rounded-xl p-5 shadow-lg space-y-3.5">
                  <h4 className="font-sans font-semibold text-sm text-white tracking-wide border-b border-white/5 pb-2 text-left flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-[#0F766E]" /> Complaint History
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans">
                      <thead>
                        <tr className="border-b border-white/5 text-white/45">
                          <th className="py-2 px-3 font-normal uppercase select-none">Date Logged</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Category</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Priority</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Current Status</th>
                          <th className="py-2 px-3 font-normal uppercase select-none">Resolution Update</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.03]">
                        {complaints.map((c) => (
                          <tr key={c.id} className="hover:bg-white/[0.01] transition-all">
                            <td className="py-2.5 px-3 font-medium text-white/90">{c.date}</td>
                            <td className="py-2.5 px-3 text-white/60">{c.category}</td>
                            <td className="py-2.5 px-3">
                              <span className={`font-semibold ${
                                c.priority === "High" ? "text-red-400" :
                                c.priority === "Medium" ? "text-yellow-400" :
                                "text-green-400"
                              }`}>
                                {c.priority}
                              </span>
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                c.status === "Resolved" ? "text-[#10B981] bg-[#10B981]/10" : 
                                c.status === "In Progress" ? "text-[#FF8C00] bg-[#FF8C00]/10" : 
                                "text-[#E31837] bg-[#E31837]/10"
                              }`}>
                                {c.status}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-white/50 max-w-xs truncate">
                              {c.wardenUpdate || <span className="italic text-white/20">—</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ROOM ALLOCATION HISTORY */}
                <div className="bg-white/[0.015] border border-white/10 rounded-xl p-5 shadow-lg space-y-3.5">
                  <h4 className="font-sans font-semibold text-sm text-white tracking-wide border-b border-white/5 pb-2 text-left flex items-center gap-1.5">
                    <History className="w-4 h-4 text-[#0F766E]" /> Room Allocation History
                  </h4>

                  <div className="space-y-3 text-left">
                    {/* Row 1: Current */}
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <div className="font-orbitron font-bold text-xs text-[#0F766E] uppercase tracking-wide">
                          Block B — Room 204
                        </div>
                        <div className="text-[11px] text-white/50 space-x-1.5 flex items-center mt-0.5">
                          <span>AC Room · 3-Sharing</span>
                          <span>•</span>
                          <span>Joined 01 Jun 2026</span>
                        </div>
                      </div>
                      <span className="bg-[#0F766E]/15 border border-[#0F766E]/30 text-white font-mono text-[9px] font-semibold tracking-wider text-center px-2 py-0.5 rounded self-start md:self-auto uppercase">
                        Current · AI Allocated
                      </span>
                    </div>

                    {/* Row 2: Previous */}
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-3 select-text">
                      <div>
                        <div className="font-orbitron font-medium text-xs text-white/50 uppercase tracking-wide">
                          Block A — Room 108
                        </div>
                        <div className="text-[11px] text-white/35 space-x-1.5 flex items-center mt-0.5">
                          <span>Non-AC · 4-Sharing</span>
                          <span>•</span>
                          <span>01 Aug 2025 – May 30 2026</span>
                        </div>
                      </div>
                      <span className="text-white/35 font-sans text-[11px] italic text-right">
                        Transferred on student request — AI reallocated
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Custom footer alignment info */}
            <div className="pt-8 text-center text-[11px] text-white/20 select-none border-t border-white/5">
              IRIS Hostel residential monitoring node • Secured by Antigravity Core 365
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
