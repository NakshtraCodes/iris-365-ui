import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Clock, Bell, ChevronLeft, ChevronRight, LayoutDashboard, Calendar,
  TrendingUp, Compass, LogOut, Award, AlertTriangle, FileText,
  MapPin, CheckCircle, Info, ChevronDown, RefreshCw, Star, X, Settings, Moon, Sun
} from "lucide-react";

interface ParentDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

// Data structures for the dashboard modules
interface AttendanceAlert {
  subject: string;
  attendance: number;
}

interface SemesterResult {
  subject: string;
  maxMarks: number;
  obtainedMarks: number;
  grade: string;
  result: "Pass" | "Fail";
}

interface GateRecord {
  date: string;
  day: string;
  entryTime: string;
  exitTime: string;
  duration: string;
  status: "Normal" | "Holiday" | "Absent" | "Ongoing";
}

interface ExamItem {
  date: string;
  day: string;
  subject: string;
  time: string;
  room: string;
  duration: string;
  status: "UPCOMING" | "COMPLETED";
}

interface NoticeItem {
  id: string;
  category: "Important" | "General" | "Info";
  title: string;
  body: string;
  date: string;
  isNew: boolean;
}

export default function ParentDashboard({
  userEmail,
  theme,
  setTheme,
  onLogout
}: ParentDashboardProps) {
  // NAVIGATION & COLLAPSIBLE SIDEBAR
  const [activeTab, setActiveTab] = useState<"dashboard" | "results" | "bus" | "gate" | "exam" | "notices" | "settings">("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // SECTION STATES & FILTERS
  const [selectedSemester, setSelectedSemester] = useState<"Sem I" | "Sem II" | "Sem III" | "Sem IV">("Sem IV");
  const [gateFilter, setGateFilter] = useState<"Today" | "This Week" | "This Month">("This Month");
  const [busSimulatorState, setBusSimulatorState] = useState<"On Time" | "Delayed" | "Breakdown">("On Time");

  // TOAST SUCCESS NOTIFICATIONS
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "info" }>({
    show: false,
    msg: "",
    type: "success"
  });

  const triggerToast = (msg: string, type: "success" | "info" = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 2500);
  };

  // NOTICES INSTANCES (6 items)
  const [notices, setNotices] = useState<NoticeItem[]>([
    {
      id: "not-1",
      category: "Important",
      title: "End Semester Examination Schedule Released",
      body: "The timetable for End Sem exams (May–June 2026) has been published. Students can download from the portal.",
      date: "09 Jun",
      isNew: true
    },
    {
      id: "not-2",
      category: "General",
      title: "Fee Payment Deadline Extended",
      body: "The last date for semester fee submission has been extended to May 20, 2026. Pay via the student portal.",
      date: "08 Jun",
      isNew: true
    },
    {
      id: "not-3",
      category: "Important",
      title: "Mandatory Parent-Teacher Meeting",
      body: "A PTM is scheduled for June 20, 2026 at 10:00 AM in the Main Auditorium. Attendance is mandatory for all parents.",
      date: "06 Jun",
      isNew: true
    },
    {
      id: "not-4",
      category: "Info",
      title: "Summer Internship Registration Open",
      body: "Students can register for summer internships through the Placements section of IRIS Campus Core.",
      date: "04 Jun",
      isNew: false
    },
    {
      id: "not-5",
      category: "General",
      title: "Technovation 2026 — Annual Tech Fest",
      body: "Register your ward's teams for hackathon and paper presentation by May 15th.",
      date: "02 Jun",
      isNew: false
    },
    {
      id: "not-6",
      category: "Info",
      title: "Library Hours Extended",
      body: "Library will remain open till 10 PM during exam season starting May 15, 2026.",
      date: "28 May",
      isNew: false
    }
  ]);

  // UNREAD NOTICES COUNT
  const unreadNoticesCount = notices.filter(n => n.isNew).length;

  const handleReadNotice = (id: string, title: string) => {
    const notice = notices.find(n => n.id === id);
    if (notice && notice.isNew) {
      setNotices(prev => prev.map(n => n.id === id ? { ...n, isNew: false } : n));
      triggerToast(`Notice marked read: "${title.slice(0, 25)}..."`, "info");
    }
  };

  // SYSTEM CLOCK
  const [currentTime, setCurrentTime] = useState<string>("");
  useEffect(() => {
    const timer = setInterval(() => {
      const d = new Date();
      setCurrentTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    return () => clearInterval(timer);
  }, []);

  // EXAMS COUNTDOWN (Targets June 20th 2026, 09:00 AM)
  const [countdown, setCountdown] = useState({ days: 6, hours: 5, mins: 49, secs: 59 });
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

  // SUBJECT-WISE ATTENDANCE (SW Engineering is 73% matching trigger trigger Alert)
  const subjectsAttendance = [
    { name: "Data Structures", percent: 76, color: "#FF8C00" },
    { name: "Machine Learning", percent: 83, color: "#10B981" },
    { name: "Software Engineering", percent: 73, color: "#E31837", alert: true },
    { name: "Computer Networks", percent: 94, color: "#10B981" },
    { name: "NLP", percent: 79, color: "#10B981" }
  ];

  // SECTOR WISE GRADES & PERFORMANCE FOR ACADEMIC LOGS
  const sgpaMapping = {
    "Sem IV": { sgpa: 8.6, cgpa: 8.4, credits: "96/120", rank: "12/68", results: [
      { subject: "Data Structures", maxMarks: 100, obtainedMarks: 82, grade: "B+", result: "Pass" },
      { subject: "Machine Learning", maxMarks: 100, obtainedMarks: 88, grade: "A", result: "Pass" },
      { subject: "Software Engineering", maxMarks: 100, obtainedMarks: 74, grade: "B", result: "Pass" },
      { subject: "Computer Networks", maxMarks: 100, obtainedMarks: 91, grade: "A+", result: "Pass" },
      { subject: "Deep Learning", maxMarks: 100, obtainedMarks: 85, grade: "A", result: "Pass" },
      { subject: "Engineering Mathematics", maxMarks: 100, obtainedMarks: 78, grade: "B+", result: "Pass" },
      { subject: "NLP", maxMarks: 100, obtainedMarks: 80, grade: "B+", result: "Pass" }
    ]},
    "Sem III": { sgpa: 8.7, cgpa: 8.3, credits: "72/120", rank: "10/68", results: [
      { subject: "Operating Systems", maxMarks: 100, obtainedMarks: 90, grade: "A", result: "Pass" },
      { subject: "Object Oriented Programming", maxMarks: 100, obtainedMarks: 84, grade: "B+", result: "Pass" },
      { subject: "Database Management Systems", maxMarks: 100, obtainedMarks: 89, grade: "A", result: "Pass" },
      { subject: "Discrete Mathematics", maxMarks: 100, obtainedMarks: 76, grade: "B", result: "Pass" },
      { subject: "Computer Organization", maxMarks: 100, obtainedMarks: 82, grade: "B+", result: "Pass" },
      { subject: "Environmental Science", maxMarks: 100, obtainedMarks: 92, grade: "A+", result: "Pass" }
    ]},
    "Sem II": { sgpa: 8.4, cgpa: 8.1, credits: "48/120", rank: "14/68", results: [
      { subject: "Basic Electronics", maxMarks: 100, obtainedMarks: 81, grade: "B+", result: "Pass" },
      { subject: "Data Communication", maxMarks: 100, obtainedMarks: 85, grade: "A", result: "Pass" },
      { subject: "Programming in C++", maxMarks: 100, obtainedMarks: 78, grade: "B+", result: "Pass" },
      { subject: "Applied Physics", maxMarks: 100, obtainedMarks: 72, grade: "B", result: "Pass" },
      { subject: "Professional Communication", maxMarks: 100, obtainedMarks: 88, grade: "A", result: "Pass" }
    ]},
    "Sem I": { sgpa: 7.8, cgpa: 7.8, credits: "24/120", rank: "18/68", results: [
      { subject: "Engineering Chemistry", maxMarks: 100, obtainedMarks: 75, grade: "B", result: "Pass" },
      { subject: "Computer Programming", maxMarks: 100, obtainedMarks: 82, grade: "B+", result: "Pass" },
      { subject: "Calculus & Matrix Algebra", maxMarks: 100, obtainedMarks: 70, grade: "C", result: "Pass" },
      { subject: "Basic Electrical Eng", maxMarks: 100, obtainedMarks: 78, grade: "B+", result: "Pass" },
      { subject: "English & Speech", maxMarks: 100, obtainedMarks: 85, grade: "A", result: "Pass" }
    ]}
  };

  // BUS STOPS TIMETABLE
  const busRouteStops = [
    { name: "Hostel Gate", time: "7:15 AM", completed: true },
    { name: "Sector 5", time: "7:22 AM", completed: true },
    { name: "Ratanada Circle", time: "7:30 AM", completed: true, isCurrent: true },
    { name: "Paota", time: "7:38 AM", completed: false },
    { name: "Sojati Gate", time: "7:45 AM", completed: false },
    { name: "Residency Road", time: "7:52 AM", completed: false },
    { name: "University Road", time: "7:58 AM", completed: false },
    { name: "JIET Campus", time: "8:00 AM", completed: false }
  ];

  // GATE LOG HISTORY TABLE (15 Rows)
  const fullGateRecords: GateRecord[] = [
    { date: "14 Jun", day: "Tue", entryTime: "08:45 AM", exitTime: "—", duration: "Ongoing", status: "Ongoing" },
    { date: "13 Jun", day: "Mon", entryTime: "09:15 AM", exitTime: "05:45 PM", duration: "8h 30m", status: "Normal" },
    { date: "12 Jun", day: "Sun", entryTime: "Holiday", exitTime: "—", duration: "—", status: "Holiday" },
    { date: "11 Jun", day: "Sat", entryTime: "09:00 AM", exitTime: "01:30 PM", duration: "4h 30m", status: "Normal" },
    { date: "10 Jun", day: "Fri", entryTime: "08:30 AM", exitTime: "07:00 PM", duration: "10h 30m", status: "Normal" },
    { date: "09 Jun", day: "Thu", entryTime: "09:45 AM", exitTime: "06:00 PM", duration: "8h 15m", status: "Normal" },
    { date: "08 Jun", day: "Wed", entryTime: "08:40 AM", exitTime: "05:30 PM", duration: "8h 50m", status: "Normal" },
    { date: "07 Jun", day: "Tue", entryTime: "—", exitTime: "—", duration: "Absent", status: "Absent" },
    { date: "06 Jun", day: "Mon", entryTime: "08:55 AM", exitTime: "06:15 PM", duration: "9h 20m", status: "Normal" },
    { date: "05 Jun", day: "Sun", entryTime: "Holiday", exitTime: "—", duration: "—", status: "Holiday" },
    { date: "04 Jun", day: "Sat", entryTime: "09:10 AM", exitTime: "12:45 PM", duration: "3h 35m", status: "Normal" },
    { date: "03 Jun", day: "Fri", entryTime: "08:35 AM", exitTime: "06:45 PM", duration: "10h 10m", status: "Normal" },
    { date: "02 Jun", day: "Thu", entryTime: "08:50 AM", exitTime: "05:55 PM", duration: "9h 05m", status: "Normal" },
    { date: "01 Jun", day: "Wed", entryTime: "09:30 AM", exitTime: "06:10 PM", duration: "8h 40m", status: "Normal" },
    { date: "31 May", day: "Tue", entryTime: "08:45 AM", exitTime: "06:00 PM", duration: "9h 15m", status: "Normal" }
  ];

  // Filter gate log records
  const getFilteredGateRecords = () => {
    if (gateFilter === "Today") {
      return fullGateRecords.slice(0, 1);
    } else if (gateFilter === "This Week") {
      return fullGateRecords.slice(0, 7);
    }
    return fullGateRecords;
  };

  // EXAM SCHEDULE (8 items matching Campus Core)
  const examTimetable: ExamItem[] = [
    { date: "20 May", day: "Wed", subject: "Engineering Mathematics IV", time: "09:00 AM", room: "E-101", duration: "3 hrs", status: "UPCOMING" },
    { date: "22 May", day: "Fri", subject: "Data Structures & Algorithms", time: "09:00 AM", room: "E-101", duration: "3 hrs", status: "UPCOMING" },
    { date: "25 May", day: "Mon", subject: "Machine Learning", time: "09:00 AM", room: "E-103", duration: "3 hrs", status: "UPCOMING" },
    { date: "27 May", day: "Wed", subject: "Software Engineering", time: "09:00 AM", room: "E-105", duration: "3 hrs", status: "UPCOMING" },
    { date: "29 May", day: "Fri", subject: "Computer Networks", time: "09:00 AM", room: "E-103", duration: "3 hrs", status: "UPCOMING" },
    { date: "01 Jun", day: "Mon", subject: "Deep Learning", time: "09:00 AM", room: "E-201", duration: "3 hrs", status: "UPCOMING" },
    { date: "03 Jun", day: "Wed", subject: "Natural Language Processing", time: "09:00 AM", room: "E-201", duration: "3 hrs", status: "UPCOMING" },
    { date: "05 Jun", day: "Fri", subject: "Professional Aptitude Lab", time: "01:30 PM", room: "LH-02", duration: "2 hrs", status: "UPCOMING" }
  ];

  return (
    <div className="relative min-h-screen bg-[#070014] text-[#F1F5F9] font-sans flex flex-col z-[40]">
      
      {/* CUSTOM SCROLL ACTIONS AND STYLES */}
      <style>{`
        /* Custom scrollbar 6px thumb #5B14B7 to #8A2BE2 */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(13, 0, 32, 0.4);
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #5B14B7 0%, #8A2BE2 100%);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #8A2BE2;
        }
      `}</style>

      {/* TOAST SUCCESS COMPONENT */}
      {toast.show && (
        <div id="parent-toast" className="fixed bottom-6 right-6 z-[9999] p-4 rounded-xl border border-[#8A2BE2]/20 bg-[#0F0126]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 animate-slide-in max-w-sm">
          <div className="w-3.5 h-10 rounded shrink-0 bg-gradient-to-b from-[#5B14B7] to-[#8A2BE2]" />
          <p className="text-xs font-mono text-gray-200">{toast.msg}</p>
        </div>
      )}

      {/* ━━━ TOP HEADER BAR (56px) ━━━ */}
      <header id="parent-top-header" className="h-[56px] min-h-[56px] border-b border-white/[0.08] bg-[#0A011A]/90 backdrop-blur-lg px-4 md:px-6 flex items-center justify-between sticky top-0 z-[80]">
        
        {/* Left Side Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <span className="font-orbitron font-extrabold text-[#F1F5F9] tracking-wider text-sm">
              IRIS 365 <span className="text-xs font-light text-purple-400 font-sans tracking-tight">— Parent Portal</span>
            </span>
          </div>
        </div>

        {/* Right Side Options & Info */}
        <div className="flex items-center gap-4">
          
          {/* Unread Alerts indicator bell */}
          <div className="relative p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer" 
               onClick={() => setActiveTab("notices")}
               title="Official supervisor alerts log">
            <Bell className="w-4 h-4 text-purple-300" />
            {unreadNoticesCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-600 animate-ping" />
            )}
          </div>

          <div className="h-4 w-px bg-white/10" />

          {/* Connected Parent initials layout */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#5B14B7] to-[#8A2BE2] flex items-center justify-center text-white font-extrabold text-[11px] tracking-wide shrink-0 border border-purple-400/20">
              PK
            </div>
            <span className="text-xs font-semibold text-gray-200 hidden md:block">Kamlesh Kumar</span>
          </div>
        </div>
      </header>

      {/* DUAL WORKSPACE SIDEBAR + CENTRAL PORTAL */}
      <div className="flex-1 flex flex-col md:flex-row relative">

        {/* RESPONSIVE MOBILE TAB TRAIL (<768px visible only) */}
        <div className="flex md:hidden bg-[#0C0121] border-b border-white/[0.08] p-2 overflow-x-auto whitespace-nowrap gap-1.5 z-50 sticky top-[56px] scrollbar-none">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "results", label: "Results" },
            { id: "bus", label: "Bus Tracking" },
            { id: "gate", label: "Gate Log" },
            { id: "exam", label: "Exams" },
            { id: "notices", label: `Notices (${unreadNoticesCount})` },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeTab === item.id 
                  ? "bg-[#8A2BE2] border-[#8A2BE2] text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* COMPACT COLLAPSIBLE LEFT SIDEBAR */}
        <aside 
          id="parent-sidebar" 
          className={`hidden md:flex flex-col border-r border-[#8A2BE2]/10 bg-[#050010]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[220px]" : "w-[68px]"
          }`}
        >
          {/* Fold action anchor */}
          <button 
            type="button"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#080116] border border-white/8 flex items-center justify-center hover:bg-[#8A2BE2] hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {/* System navigational links */}
          <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {sidebarExpanded && (
              <div className="font-orbitron font-normal text-[0.62rem] text-purple-300/40 uppercase tracking-[0.16em] px-3 mb-4 select-none">
                SUPERVISOR MENU
              </div>
            )}

            <nav className="space-y-1">
              {[
                { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                { id: "results", label: "Academic Results", icon: Award },
                { id: "bus", label: "Bus Tracking", icon: MapPin },
                { id: "gate", label: "Campus Gate Log", icon: CheckCircle },
                { id: "exam", label: "Exam Schedule", icon: Calendar },
                { id: "notices", label: "Institution Notices", icon: FileText, unread: unreadNoticesCount },
                { id: "settings", label: "Settings", icon: Settings }
              ].map(item => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                      isActive 
                        ? "bg-[#8A2BE2]/15 text-white border-l-2 border-l-[#8A2BE2] font-semibold" 
                        : "text-[#9E9BA8] hover:text-white hover:bg-[#201040]/10 border-l-2 border-l-transparent"
                    }`}
                  >
                    <IconComp className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#8A2BE2] scale-105" : "text-gray-400"}`} />
                    {sidebarExpanded && <span className="truncate">{item.label}</span>}
                    
                    {item.unread !== undefined && item.unread > 0 && sidebarExpanded && (
                      <span className="ml-auto bg-red-600 text-[9px] text-white font-extrabold px-1.5 py-0.2 rounded-full font-mono">
                        {item.unread}
                      </span>
                    )}

                    {sidebarExpanded && isActive && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#8A2BE2] animate-ping" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Under supervisor ward details section */}
          <div className="p-3 border-t border-white/[0.08]">
            <div className={`p-2.5 rounded-2xl bg-[#140C26]/20 border border-purple-500/10 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-8 h-8 rounded-full bg-[#5B14B7] flex items-center justify-center text-white font-extrabold text-[12px] tracking-wider shrink-0 transition-transform hover:scale-105">
                SK
              </div>
              {sidebarExpanded && (
                <div className="text-left overflow-hidden">
                  <span className="block text-[11px] font-bold text-white truncate">Sunil Kumar</span>
                  <span className="block text-[9px] font-mono text-gray-400 mt-0.5 truncate">B.Tech CSE (AIML) • IV</span>
                  <span className="block text-[9px] font-semibold text-[#8A2BE2] mt-0.5 font-mono">JIET2024001</span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* WORKSPACE CENTRAL WRAPPER SCREEN */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-full z-10 text-left">
          <div className="max-w-5xl mx-auto space-y-6">

            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 1: MAIN PORTAL SUMMARY ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading details */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                      Welcome, Mr. Kamlesh Kumar
                    </h2>
                    <p className="text-xs text-purple-400 font-mono mt-1 tracking-wider uppercase font-medium">
                      Monitoring: Sunil Kumar • Student ID: JIET2024001 • Date: {new Date().toLocaleDateString([], { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* CRITICAL LOW ATTENDANCE ALERTS BANNER MODULE */}
                {subjectsAttendance.some(s => s.percent < 75) && (
                  <div className="p-5 bg-red-950/20 border border-red-500/20 rounded-2xl border-l-4 border-l-[#E31837] flex gap-4 text-left shadow-lg animate-pulse">
                    <span className="text-2xl shrink-0">⚠️</span>
                    <div className="space-y-1">
                      <h4 className="font-orbitron font-semibold text-[0.9rem] text-[#E31837]">
                        Attendance Alert
                      </h4>
                      <p className="text-xs text-white/80 font-sans leading-relaxed">
                        Sunil's attendance in <span className="font-bold text-white">Software Engineering</span> has dropped to <span className="font-extrabold text-[#E31837] font-mono">73%</span> — which is below the institution's mandatory 75% threshold.
                      </p>
                      <p className="text-[11px] text-white/50 font-light italic">
                        Action required: Please ensure regular attendance to avoid exam debarment.
                      </p>
                    </div>
                  </div>
                )}

                {/* 4 GRAND STAT CONSOLES GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* card 1 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-colors relative text-left">
                    <div className="absolute top-2.5 right-2.5 text-[#10B981]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.635 2.407-1.607 3.1A5.962 5.962 0 0115 18a5.962 5.962 0 01-4.393-1.9C9.635 15.407 9 14.268 9 13a5.962 5.962 0 011.607-3.1A5.961 5.961 0 0115 8c1.642 0 3.136.662 4.223 1.734z" />
                      </svg>
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">Overall Attendance</span>
                    <span className="text-2xl font-orbitron font-extrabold block text-[#10B981] mt-2.5">
                      83%
                    </span>
                    <span className="text-[10px] text-gray-500 font-sans mt-1.5 block">Required minimum standard: 75%</span>
                  </div>

                  {/* card 2 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-colors relative text-left">
                    <div className="absolute top-2.5 right-2.5 text-[#8A2BE2]">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">Current CGPA</span>
                    <span className="text-2xl font-orbitron font-extrabold block text-[#8A2BE2] mt-2.5">
                      8.4
                    </span>
                    <span className="text-[10px] text-gray-500 font-sans mt-1.5 block">Semester IV performance logs</span>
                  </div>

                  {/* card 3 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-colors relative text-left">
                    <div className="absolute top-2.5 right-2.5 text-[#10B981]">
                      {busSimulatorState === "On Time" ? (
                        <span className="text-xs bg-[#10B981]/15 text-[#10B981] px-2 py-0.5 rounded-full font-bold">On Time</span>
                      ) : busSimulatorState === "Delayed" ? (
                        <span className="text-xs bg-amber-500/15 text-amber-500 px-2 py-0.5 rounded-full font-bold">Delayed</span>
                      ) : (
                        <span className="text-xs bg-rose-500/15 text-rose-500 px-2 py-0.5  rounded-full font-bold">Alert</span>
                      )}
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">Bus Status</span>
                    <span className={`text-2xl font-orbitron font-extrabold block mt-2.5 ${
                      busSimulatorState === "On Time" ? "text-[#10B981]" : busSimulatorState === "Delayed" ? "text-amber-400" : "text-[#E31837]"
                    }`}>
                      {busSimulatorState === "On Time" ? "On Time" : busSimulatorState === "Delayed" ? "Delayed 10m" : "Breakdown"}
                    </span>
                    <span className="text-[10px] text-gray-500 font-sans mt-1.5 block">Route 4 transport allocation</span>
                  </div>

                  {/* card 4 */}
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-colors relative text-left">
                    <div className="absolute top-2.5 right-2.5 flex items-center">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">Today's Gate Status</span>
                    <span className="text-2xl font-orbitron font-extrabold block text-[#10B981] mt-2.5">
                      Inside Campus
                    </span>
                    <span className="text-[10px] text-gray-500 font-sans mt-1.5 block">Main Entry recorded 08:45 AM</span>
                  </div>

                </div>

                {/* QUICK TWO CARD SUMMARIES ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left: Overall ward status overview */}
                  <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      <Info className="w-4 h-4 text-purple-400" />
                      Today's Overview logs
                    </h3>

                    <div className="space-y-3.5 pt-2 font-sans text-xs">
                      {[
                        { icon: "🚌", label: "Bus Status", val: `Route 4 — ${busSimulatorState === "On Time" ? "On Time" : busSimulatorState === "Delayed" ? "Delayed 10 MINS" : "MECHANICAL BREAKDOWN"} — Departs 7:15 AM` },
                        { icon: "🏫", label: "Campus Entry", val: "08:45 AM — Main Gate Security Log" },
                        { icon: "📚", label: "Classes Today", val: "4 scheduled lectures (AIML Syllabus)" },
                        { icon: "📝", label: "Next Examination", val: "Engineering Mathematics IV — 20 May Scheduled" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex gap-3 items-center p-2.5 rounded-xl bg-white/2 hover:bg-white/4 border border-white/5 transition-all text-left">
                          <span className="text-lg">{item.icon}</span>
                          <div className="flex-1 overflow-hidden">
                            <span className="block text-[10px] uppercase text-gray-500 font-mono tracking-wider">{item.label}</span>
                            <span className="block text-gray-200 mt-0.5 truncate font-medium">{item.val}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Subject bar statistics summary */}
                  <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-purple-400">
                      Subject-wise Attendance
                    </h3>

                    <div className="space-y-3.5 pt-2">
                      {subjectsAttendance.map((item, idx) => (
                        <div key={idx} className="space-y-1 text-left">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-gray-300 font-medium">{item.name}</span>
                            <span className={`font-mono font-bold ${
                              item.percent < 75 
                                ? "text-[#E31837]" 
                                : item.percent < 80 
                                  ? "text-orange-400" 
                                  : "text-[#10B981]"
                            }`}>
                              {item.percent}%
                            </span>
                          </div>
                          
                          {/* Outer frame */}
                          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-500"
                              style={{ 
                                width: `${item.percent}%`,
                                backgroundColor: item.color 
                              }}
                            />
                          </div>

                          {item.percent < 75 && (
                            <span className="text-[9px] text-[#E31837] font-semibold block mt-0.5 font-mono">
                              ⚠️ Below required 75% supervisor threshold
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 2: ACADEMIC RESULTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "results" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading details */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Academic Results
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Verified grades and performance metrics for Sunil Kumar
                  </p>
                </div>

                {/* Interactive Semester pill tabs */}
                <div className="flex border-b border-white/10 pb-px overflow-x-auto whitespace-nowrap gap-6 font-mono text-xs">
                  {["Sem I", "Sem II", "Sem III", "Sem IV"].map(sem => (
                    <button
                      key={sem}
                      onClick={() => setSelectedSemester(sem as any)}
                      className={`pb-3 font-bold uppercase relative transition-all cursor-pointer ${
                        selectedSemester === sem ? "text-purple-400" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {sem}
                      {selectedSemester === sem && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#8A2BE2]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Sem SPI / CGPA info lock */}
                <div className="p-6 bg-white/2 border border-white/[0.08] border-l-4 border-l-[#8A2BE2] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl text-left">
                  <div className="text-center sm:text-left">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-purple-400">Weighted Averages</span>
                    <h3 className="text-4xl font-orbitron font-extrabold text-[#8A2BE2] mt-1">
                      CGPA {sgpaMapping[selectedSemester].cgpa}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 font-serif italic">
                      Cumulative performance statistics up to {selectedSemester}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-6 text-center shrink-0">
                    <div className="p-2 border border-white/5 bg-white/2 rounded-xl min-w-[90px]">
                      <span className="text-lg font-orbitron font-bold block text-white">
                        {sgpaMapping[selectedSemester].sgpa}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 block mt-0.5">SPI Metric</span>
                    </div>

                    <div className="p-2 border border-white/5 bg-white/2 rounded-xl min-w-[90px]">
                      <span className="text-lg font-orbitron font-bold block text-white">
                        {sgpaMapping[selectedSemester].credits}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 block mt-0.5">Credits Earned</span>
                    </div>

                    <div className="p-2 border border-white/5 bg-white/2 rounded-xl min-w-[90px]">
                      <span className="text-lg font-orbitron font-bold block text-white">
                        {sgpaMapping[selectedSemester].rank}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-500 block mt-0.5">Class Rank</span>
                    </div>
                  </div>
                </div>

                {/* MARKS TABLES CARD */}
                <div className="p-5 bg-white/2 border border-white/10 rounded-2xl space-y-4 shadow-xl text-left">
                  <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-gray-200">
                    {selectedSemester} — Subject-wise Marks Status
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px] font-sans text-left">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-500 font-mono text-[9px] uppercase font-bold text-left">
                          <th className="pb-3 text-left">Subject Course</th>
                          <th className="pb-3 text-center">Max Marks</th>
                          <th className="pb-3 text-center">Marks Obtained</th>
                          <th className="pb-3 text-center">Letter Grade</th>
                          <th className="pb-3 text-right">Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {sgpaMapping[selectedSemester].results.map((res, idx) => (
                          <tr key={idx} className="hover:bg-white/2 transition-all">
                            <td className="py-3 font-semibold text-gray-200 text-left">{res.subject}</td>
                            <td className="py-3 text-center text-gray-400 font-mono">{res.maxMarks}</td>
                            <td className="py-3 text-center text-gray-200 font-bold font-mono">{res.obtainedMarks}</td>
                            <td className="py-3 text-center">
                              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${
                                res.grade.startsWith("A") 
                                  ? "bg-emerald-950 text-emerald-400 border border-emerald-800/40" 
                                  : res.grade.startsWith("B") 
                                    ? "bg-blue-950 text-[#3B82F6] border border-blue-800/40" 
                                    : "bg-amber-950 text-amber-500 border border-amber-800/40"
                              }`}>
                                {res.grade}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <span className={`text-[9.5px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                                res.result === "Pass" 
                                  ? "bg-emerald-950 text-emerald-400" 
                                  : "bg-rose-950 text-rose-500"
                              }`}>
                                {res.result}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-[10px] text-gray-500 italic font-light pt-2">
                    * Final academic classification declared on 25 May 2026 by the Controller of Examinations.
                  </div>
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 3: BUS GPS TRACKER ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "bus" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading locks */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                      Live Bus Tracking
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Real-time path metrics of student supervisor routine bus route 4
                    </p>
                  </div>

                  {/* Simulator controller (Parent has dynamic mock interaction to demo change update) */}
                  <div className="flex items-center gap-2 p-1.5 bg-[#14012A] border border-[#8A2BE2]/10 rounded-xl">
                    <span className="text-[9px] font-mono font-bold text-purple-400 px-2 uppercase shrink-0">Simulator:</span>
                    <button
                      onClick={() => { setBusSimulatorState("On Time"); triggerToast("Simulation updated: On Time status", "info"); }}
                      className={`text-[10px] font-semibold px-2 py-1 rounded transition-colors cursor-pointer ${
                        busSimulatorState === "On Time" ? "bg-[#10B981] text-white font-bold" : "bg-white/2 hover:bg-white/10 text-gray-400"
                      }`}
                    >
                      On Time
                    </button>
                    <button
                      onClick={() => { setBusSimulatorState("Delayed"); triggerToast("Simulation updated: Delayed status", "info"); }}
                      className={`text-[10px] font-semibold px-2 py-1 rounded transition-colors cursor-pointer ${
                        busSimulatorState === "Delayed" ? "bg-amber-500 text-black font-bold" : "bg-white/2 hover:bg-white/10 text-gray-400"
                      }`}
                    >
                      Delay
                    </button>
                    <button
                      onClick={() => { setBusSimulatorState("Breakdown"); triggerToast("Simulation updated: Engine breakdown", "info"); }}
                      className={`text-[10px] font-semibold px-2 py-1 rounded transition-colors cursor-pointer ${
                        busSimulatorState === "Breakdown" ? "bg-red-600 text-white font-bold" : "bg-white/2 hover:bg-white/10 text-gray-400"
                      }`}
                    >
                      Breakdown
                    </button>
                  </div>
                </div>

                {/* LIVE DYNAMIC STATUS BANNERS */}
                <div className={`p-4 bg-white/2 border rounded-2xl border-l-4 shadow-md ${
                  busSimulatorState === "On Time" 
                    ? "border-emerald-500" 
                    : busSimulatorState === "Delayed" 
                      ? "border-amber-500" 
                      : "border-red-500"
                }`}>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${
                        busSimulatorState === "On Time" 
                          ? "bg-[#10B981] animate-pulse" 
                          : busSimulatorState === "Delayed" 
                            ? "bg-amber-500 animate-pulse" 
                            : "bg-red-500"
                      }`} />
                      <h3 className="font-orbitron font-extrabold text-[#F1F5F9] text-xs uppercase tracking-wider">
                        {busSimulatorState === "On Time" 
                          ? "🟢 Route 4 — On Time Schedule" 
                          : busSimulatorState === "Delayed" 
                            ? "🟡 Route 4 — Delayed 10 mins" 
                            : "🔴 Route 4 — Mechanical Breakdown Reported"}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">Last updated: 2 mins ago</span>
                  </div>
                </div>

                {/* BUS DRIVER INFO ROW */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3.5 text-left text-xs font-sans">
                    <h3 className="font-orbitron font-extrabold text-[11px] text-purple-400 uppercase tracking-wider">Vehicle specifications</h3>
                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-gray-200">
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Bus Number:</span> RJ-19-PA-4521</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Assigned Route:</span> Route 4 (Ratanada sector)</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Driver In-Charge:</span> Mahesh Kumar</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Contact Details:</span> 📞 Ext: 410</div>
                    </div>
                  </div>

                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3.5 text-left text-xs font-sans">
                    <h3 className="font-orbitron font-extrabold text-[11px] text-purple-400 uppercase tracking-wider">Estimated chronologies</h3>
                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-gray-200">
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Departure Epoch:</span> 07:15 AM</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Current Stop Spot:</span> {busSimulatorState === "Breakdown" ? "Sojati Gate Crossing" : "Ratanada Circle"}</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Est Campus Arrival:</span> {busSimulatorState === "Delayed" ? "08:10 AM" : busSimulatorState === "Breakdown" ? "Pending Repair" : "08:00 AM"}</div>
                      <div><span className="text-gray-500 block text-[10px] uppercase font-mono">Assigned Seats:</span> 42 Seats (General)</div>
                    </div>
                  </div>
                </div>

                {/* DYNAMIC GPS VECTOR SIMULATION PLACEHOLDER MAP */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#050013] p-5 h-[230px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
                  
                  {/* Subtle vector grid lines (CSS overlay) */}
                  <div className="absolute inset-0 pointer-events-none opacity-20" style={{
                    backgroundImage: 'radial-gradient(ellipse at center, transparent 20%, #000 100%), repeating-linear-gradient(0deg, #120126, #120126 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, #120126, #120126 1px, transparent 1px, transparent 20px)'
                  }} />

                  {/* Left Side labeling */}
                  <div className="flex justify-between items-start z-10 font-mono text-[10px]">
                    <span className="text-emerald-400 flex items-center gap-1.5 bg-emerald-950/40 p-1.5 px-3 rounded-lg border border-emerald-500/20">
                      <span>🚉 Start Point:</span> Hostel Gate
                    </span>
                    
                    <span className="text-purple-400 flex items-center gap-1.5 bg-purple-950/40 p-1.5 px-3 rounded-lg border border-purple-500/20">
                      <span>🎓 Institution:</span> JIET Campus
                    </span>
                  </div>

                  {/* Animated horizontally looped progress train */}
                  <div className="w-full h-8 relative flex items-center z-10 px-6">
                    {/* Dashed line background */}
                    <div className="absolute left-6 right-6 h-px border-t border-dashed border-white/20 z-0" />
                    
                    {/* Animated dot representation */}
                    <div className="h-full relative flex items-center w-full">
                      <style>{`
                        @keyframes mockTrain {
                          0% { left: 0%; }
                          100% { left: 100%; }
                        }
                        .shuttle-dot-animate {
                          animation: mockTrain 12s linear infinite;
                        }
                      `}</style>
                      
                      {/* Pulsing signal bullet */}
                      <div className="absolute -translate-x-1/2 -top-1 shuttle-dot-animate flex flex-col items-center">
                        <span className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-600 to-[#8A2BE2] shadow-xl shadow-purple-500 flex items-center justify-center border border-white">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        </span>
                        <span className="text-[9px] font-bold font-mono text-[#8A2BE2] bg-[#0C0120] border border-[#8A2BE2]/30 px-1.5 py-0.5 rounded mt-3 whitespace-nowrap shadow-md">
                          🚍 BUS ON ROUTE
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-end z-10 font-mono text-[9px] text-gray-500">
                    <span>GPS Signal status: ACTIVE (10 Hz feed)</span>
                    <span className="animate-pulse text-[#8A2BE2]">• LIVE VECTOR RADAR SIMULATOR</span>
                  </div>
                </div>

                {/* TRIP STAGES AND TIMELINES CHRONOLOGY */}
                <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl text-left space-y-4">
                  <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-gray-200">
                    Stop Progression — Route 4 Outline
                  </h3>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 overflow-y-auto">
                    {busRouteStops.map((stop, sidx) => (
                      <div key={sidx} className="flex-1 flex gap-3 md:flex-col md:items-center relative">
                        {/* Connecting visual bars */}
                        {sidx < busRouteStops.length - 1 && (
                          <div className="hidden md:block absolute left-1/2 top-4 w-full h-[2px] bg-white/10 z-0" />
                        )}

                        {/* Dot indicator */}
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border z-10 relative bg-black">
                          {stop.completed ? (
                            <span className="text-[10px] text-emerald-400">✓</span>
                          ) : stop.isCurrent ? (
                            <span className="w-3.5 h-3.5 rounded-full bg-[#8A2BE2] animate-pulse" />
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-gray-600" />
                          )}
                        </div>

                        {/* Text descriptions */}
                        <div className="md:text-center text-left space-y-0.5">
                          <span className={`block text-xs font-semibold ${stop.isCurrent ? "text-purple-400" : "text-gray-200"}`}>{stop.name}</span>
                          <span className="block text-[10px] font-mono text-gray-500">{stop.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DELAY OR REPAIR BREAKDOWN NOTIFICATION OVERLAYS */}
                {busSimulatorState !== "On Time" && (
                  <div className={`p-5 rounded-2xl border bg-red-950/10 ${
                    busSimulatorState === "Delayed" ? "border-amber-500/30" : "border-red-500/30"
                  }`}>
                    <div className="flex gap-4">
                      <span className="text-2xl mt-1">⚠️</span>
                      <div className="space-y-1">
                        <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-[#FF8C00]">
                          {busSimulatorState === "Delayed" ? "Bus Schedule Alert: Weather / Traffic Delay" : "Emergency Mechanics Dispatch Service"}
                        </h4>
                        <p className="text-xs text-gray-300">
                          {busSimulatorState === "Delayed" 
                            ? "Route 4 is facing extreme congestion around the Ratanada Circle roundabout. Delay is expected to be under 12 minutes." 
                            : "Bus 4 has reported an administrative radiator seal leak near the Sojati Gate crossing. A replacement transit bus route has been dispatched."}
                        </p>
                        <p className="text-[10px] font-mono text-gray-500 pt-2">
                          Estimated Revised Arrival Time at Main Campus Gate: {busSimulatorState === "Delayed" ? "08:12 AM" : "08:35 AM"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 4: GATE LOG TIMELINE ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "gate" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Campus Gate Log
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Electronic RFID entry sensor records of Sunil Kumar
                  </p>
                </div>

                {/* LARGE VISUAL STAT BOX */}
                <div className="p-6 bg-white/2 border border-white/[0.08] rounded-3xl shadow-2xl relative overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10 text-left">
                    
                    {/* entry console */}
                    <div className="space-y-2 pb-4 md:pb-0">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold block">🟢 Entered Campus</span>
                      <h3 className="text-4xl font-orbitron font-black text-white">08:45 AM</h3>
                      <p className="text-xs text-gray-400 font-mono">
                        Main Gate Security Post • 14 Jun 2026
                      </p>
                    </div>

                    {/* Exit log details */}
                    <div className="space-y-2 pt-4 md:pt-0 md:pl-6">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-purple-400 font-bold block">Current Location Tracker</span>
                      <h3 className="text-4xl font-orbitron font-black text-purple-400 flex items-center gap-2">
                        Still Inside
                        <span className="w-3.5 h-3.5 rounded-full bg-[#8A2BE2] animate-ping" />
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">
                        No exit event registered on smart sensors
                      </p>
                    </div>

                  </div>
                </div>

                {/* PERIOD TAB CHIPS */}
                <div className="flex gap-2">
                  {["Today", "This Week", "This Month"].map(tabOption => (
                    <button
                      key={tabOption}
                      onClick={() => setGateFilter(tabOption as any)}
                      className={`font-semibold font-mono text-[10px] uppercase px-4 py-1.5 rounded-full border transition-all cursor-pointer ${
                        gateFilter === tabOption 
                          ? "bg-[#8A2BE2] border-[#8A2BE2] text-white" 
                          : "bg-white/2 border-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {tabOption}
                    </button>
                  ))}
                </div>

                {/* LOG HISTORY GRID TABLES */}
                <div className="p-5 bg-white/2 border border-white/10 rounded-2xl shadow-xl text-left">
                  <div className="font-orbitron text-xs font-bold text-gray-200 uppercase tracking-widest pb-4">
                    Sensor Activity Records — {gateFilter}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans text-[11px]">
                      <thead>
                        <tr className="border-b border-white/10 font-mono text-[9px] uppercase font-bold text-gray-500">
                          <th className="pb-3">Calendar Date</th>
                          <th className="pb-3 text-center">Day</th>
                          <th className="pb-3 text-center">RFID Entry Epoch</th>
                          <th className="pb-3 text-center">RFID Exit Epoch</th>
                          <th className="pb-3 text-right">Logged Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {getFilteredGateRecords().map((rec, idx) => (
                          <tr key={idx} className="hover:bg-white/2 transition-colors">
                            <td className="py-2.5 font-bold text-gray-200">{rec.date}</td>
                            <td className="py-2.5 text-center text-gray-400">{rec.day}</td>
                            
                            {rec.status === "Holiday" ? (
                              <td colSpan={3} className="py-2.5 text-center text-gray-500 italic font-mono uppercase tracking-widest text-[10px]">
                                Holiday / No Institutional Sessions
                              </td>
                            ) : rec.status === "Absent" ? (
                              <>
                                <td className="py-2.5 text-center text-gray-500 font-mono">Not Recorded</td>
                                <td className="py-2.5 text-center text-gray-500 font-mono">Not Recorded</td>
                                <td className="py-2.5 text-right">
                                  <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-red-950 text-red-500 border border-red-800/10">
                                    Absent
                                  </span>
                                </td>
                              </>
                            ) : (
                              <>
                                <td className="py-2.5 text-center text-gray-300 font-mono">{rec.entryTime}</td>
                                <td className="py-2.5 text-center font-mono">
                                  {rec.exitTime === "—" ? (
                                    <span className="text-purple-400 flex items-center justify-center gap-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                                      Still Inside
                                    </span>
                                  ) : (
                                    <span className="text-gray-300">{rec.exitTime}</span>
                                  )}
                                </td>
                                <td className={`py-2.5 text-right font-mono font-bold ${rec.status === "Ongoing" ? "text-purple-400" : "text-gray-400"}`}>
                                  {rec.duration}
                                </td>
                              </>
                            )}

                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 5: EXAMS TIMETABLES ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "exam" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Exam Schedule
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    End-semester academic session examinations outline
                  </p>
                </div>

                {/* LIVE COUNTDOWN METRIC BOX */}
                <div className="p-5 bg-white/2 border border-white/[0.08] border-l-4 border-l-red-500 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl text-left">
                  
                  <div className="space-y-1 text-center lg:text-left">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#E31837] font-extrabold flex items-center gap-1.5 justify-center lg:justify-start">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      Next Exam: Engineering Mathematics IV
                    </span>
                    <h3 className="text-xl font-orbitron font-extrabold text-white">
                      Countdown to Paper Entry
                    </h3>
                  </div>

                  {/* Countdown grid boxes */}
                  <div className="flex gap-4 font-mono">
                    
                    <div className="text-center p-3 bg-red-950/20 border border-red-500/20 rounded-xl min-w-[70px]">
                      <span className="text-2.5xl font-orbitron font-black text-[#E31837] block leading-none">
                        {String(countdown.days).padStart(2, "0")}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block mt-1.5">Days</span>
                    </div>

                    <div className="text-center p-3 bg-red-950/20 border border-red-500/20 rounded-xl min-w-[70px]">
                      <span className="text-2.5xl font-orbitron font-black text-[#E31837] block leading-none">
                        {String(countdown.hours).padStart(2, "0")}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block mt-1.5">Hrs</span>
                    </div>

                    <div className="text-center p-3 bg-red-950/20 border border-red-500/20 rounded-xl min-w-[70px]">
                      <span className="text-2.5xl font-orbitron font-black text-[#E31837] block leading-none">
                        {String(countdown.mins).padStart(2, "0")}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block mt-1.5">Mins</span>
                    </div>

                    <div className="text-center p-3 bg-red-950/20 border border-red-500/20 rounded-xl min-w-[70px]">
                      <span className="text-2.5xl font-orbitron font-black text-[#E31837] block leading-none">
                        {String(countdown.secs).padStart(2, "0")}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block mt-1.5">Secs</span>
                    </div>

                  </div>

                  <div className="text-center lg:text-right text-xs text-gray-400 shrink-0 space-y-1">
                    <div><span className="text-gray-500">Date:</span> 20 May · 09:00 AM</div>
                    <div><span className="text-gray-500">Room:</span> E-101 (Block D)</div>
                    <div><span className="text-gray-500">Duration:</span> 3 Hours Paper</div>
                  </div>

                </div>

                {/* TIMETABLE GRIDS CARD */}
                <div className="p-5 bg-white/2 border border-white/10 rounded-2xl shadow-xl text-left">
                  <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-gray-200 pb-4">
                    Full Final Examination Schedule Timetable
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans text-[11px]">
                      <thead>
                        <tr className="border-b border-white/10 font-mono text-[9px] uppercase font-bold text-gray-500 text-left">
                          <th className="pb-3 text-left">Calendar Date</th>
                          <th className="pb-3 text-center">Day</th>
                          <th className="pb-3 text-left">Target Subject</th>
                          <th className="pb-3 text-center font-mono">Time Index</th>
                          <th className="pb-3 text-center">Room Allocation</th>
                          <th className="pb-3 text-center">Duration</th>
                          <th className="pb-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {examTimetable.map((item, idx) => (
                          <tr key={idx} className="hover:bg-white/2 transition-all">
                            <td className="py-3 font-bold text-red-500 text-left">{item.date}</td>
                            <td className="py-3 text-center text-gray-400">{item.day}</td>
                            <td className="py-3 font-semibold text-gray-200 text-left">{item.subject}</td>
                            <td className="py-3 text-center font-mono text-gray-400">{item.time}</td>
                            <td className="py-3 text-center text-gray-300 font-mono">{item.room}</td>
                            <td className="py-3 text-center text-gray-400">{item.duration}</td>
                            <td className="py-3 text-right">
                              <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-500/10">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* PARENT SPECIFIC NOTICES BAR */}
                <div className="p-4 bg-white/2 border border-[#8A2BE2]/10 border-l-4 border-l-[#8A2BE2] rounded-2xl text-left text-xs italic text-gray-400">
                  💡 Ensure your ward is well-prepared. Results will be updated in the Results section after declaration.
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MODULE 6: NOTICES ANNOUNCEMENTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "notices" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading locks */}
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Institution Notices
                  </h2>
                  {unreadNoticesCount > 0 && (
                    <span className="bg-red-600 text-white font-mono text-[10px] font-extrabold px-2.5 py-0.5 rounded-full animate-bounce">
                      {unreadNoticesCount} Unread
                    </span>
                  )}
                </div>

                {/* NOTICES LIST (6 items) */}
                <div className="space-y-4">
                  {notices.map(item => (
                    <div
                      key={item.id}
                      onClick={() => handleReadNotice(item.id, item.title)}
                      className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 relative cursor-pointer ${
                        item.isNew 
                          ? "bg-[#180C2E]/30 hover:bg-[#180C2E]/50 border-purple-500/30 scale-[1.01] shadow-md shadow-purple-900/10" 
                          : "bg-white/2 hover:bg-white/4 border-white/5 opacity-80"
                      }`}
                    >
                      {/* NEW state indicator badge */}
                      {item.isNew && (
                        <span className="absolute top-4 right-4 bg-teal-500 text-white font-mono font-bold text-[9px] uppercase px-2 py-0.5 rounded-lg select-none animate-pulse">
                          NEW
                        </span>
                      )}

                      {/* category locks */}
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          item.category === "Important" 
                            ? "bg-[#E31837]" 
                            : item.category === "General" 
                              ? "bg-orange-500" 
                              : "bg-[#0F766E]"
                        }`} />
                        <span className={`text-[10px] uppercase font-mono font-bold tracking-widest ${
                          item.category === "Important" 
                            ? "text-[#E31837]" 
                            : item.category === "General" 
                              ? "text-orange-400" 
                              : "text-teal-400"
                        }`}>
                          {item.category}
                        </span>
                      </div>

                      {/* Main notice heading & context */}
                      <h4 className="font-semibold text-sm text-white mt-2.5">{item.title}</h4>
                      <p className="text-xs text-white/70 font-sans mt-2.5 leading-relaxed font-light">{item.body}</p>

                      <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500">
                        <span>Published Date: {item.date}</span>
                        <span className="italic">From: JIET Administration Security Panel</span>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6 animate-fade-in text-left max-w-4xl" id="settings-view-strip">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-purple-400" /> Parent Portal Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem Configurations, Live Luminance modes, and Parent authentication control.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-purple-950/10 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Configure the dark and light styles across the Parent panel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Theme updated to Dark Mode", "success"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Theme updated to Light Mode", "success"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "light" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Mode
                    </button>
                  </div>
                </div>

                {/* Form pass change */}
                <div className="p-5 bg-purple-950/10 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <span className="font-bold text-white block text-sm">Update Parent Credentials</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication tokens to secure the active Parent-Supervisor Portal panel.</p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg text-rose-300 font-mono text-xs">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                     <div className="p-3 bg-emerald-950/20 border border-purple-500/30 rounded-lg text-[#8A2BE2] font-mono text-xs">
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
                        className="w-full bg-[#0a101d] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPasswordInput}
                        onChange={e => setNewPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#aeaeae] uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPasswordInput}
                        onChange={e => setConfirmPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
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
                      setPasswordSuccess("Parent authorization credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    Rekey Parent Password
                  </button>
                </div>

                {/* Terminate Session */}
                <div className="p-5 bg-rose-950/15 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-rose-400 block text-sm">Disconnect Parent Session</span>
                    <p className="text-gray-400 text-xs">Instantly terminate and clear the active Parent security session.</p>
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
