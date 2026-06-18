import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Users, Briefcase, Clock, AlertTriangle, LogOut, Check, ChevronLeft, ChevronRight, Bell, Search, Edit, Key, Trash, Eye, Settings, FileText, Send, CheckCircle2, X, Plus, ShieldCheck, Database, Calendar, ShieldAlert, Cpu, Layers, HelpCircle, CornerDownLeft, Volume2, ArrowLeft, ArrowRight, UserPlus, FileDown, CheckCircle, RefreshCcw, Landmark, CreditCard, Activity, GraduationCap, MapPin, Mail, Phone, CalendarRange, Filter, Award, TrendingUp, Sparkles, BookOpen, Sun, Moon
} from "lucide-react";
import {
  initialPendingApprovals,
  initialRecentActivities,
  initialAdminUsers,
  initialCourses,
  initialEnrollments,
  initialCalendarEntries,
  initialFeeStructures,
  initialPayments,
  initialDueStudents,
  initialFacultyMembers,
  initialLeaveRequests,
  initialAnnouncements,
  staticReports,
  initialAuditLogs,
  backupHistories,
  AdminUserItem,
  CourseItem,
  FacultyItem,
  AdminAnnouncement
} from "./AdminData";

interface AdminDashboardProps {
  userEmail: string;
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  onLogout: () => void;
}

export default function AdminDashboard({ userEmail, theme, setTheme, onLogout }: AdminDashboardProps) {
  // Sidebar expanded / collapsed
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  
  // Section router
  const [activeTab, setActiveTab] = useState<string>(
    userEmail === "placement@iris365.edu" ? "placement" : "dashboard"
  );
  
  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Notification system
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });
  const triggerToast = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  // Clock
  const [currentTime, setCurrentTime] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const live = new Date();
      setCurrentTime(live.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Live Campus Pulse Simulator state
  const [campusPulse, setCampusPulse] = useState({ inside: 847, library: 36, gym: 24, buses: 6 });
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setCampusPulse(p => ({
        inside: Math.min(1247, Math.max(700, p.inside + (Math.random() > 0.5 ? 5 : -5))),
        library: Math.min(60, Math.max(10, p.library + (Math.random() > 0.5 ? 2 : -2))),
        gym: Math.min(40, Math.max(5, p.gym + (Math.random() > 0.5 ? 1 : -1))),
        buses: Math.min(8, Math.max(4, p.buses + (Math.random() > 0.7 ? 1 : Math.random() > 0.8 ? -1 : 0)))
      }));
    }, 30000);
    return () => clearInterval(pulseTimer);
  }, []);

  // Core system entity states
  const [pendingApprovals, setPendingApprovals] = useState(initialPendingApprovals);
  const [recentActivities, setRecentActivities] = useState(initialRecentActivities);
  const [users, setUsers] = useState<AdminUserItem[]>(initialAdminUsers);
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [calendarEntries, setCalendarEntries] = useState(initialCalendarEntries);
  const [feeStructures, setFeeStructures] = useState(initialFeeStructures);
  const [payments, setPayments] = useState(initialPayments);
  const [dueStudents, setDueStudents] = useState(initialDueStudents);
  const [facultyMembers, setFacultyMembers] = useState<FacultyItem[]>(initialFacultyMembers);
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [announcements, setAnnouncements] = useState<AdminAnnouncement[]>(initialAnnouncements);
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
  const [backups, setBackups] = useState(backupHistories);

  // Search, Filters & Toggles
  const [placementTab, setPlacementTab] = useState("drives");
  const [adminPlacements, setAdminPlacements] = useState([
    { id: 1, company: "Google", role: "Software Engineer - Campus Grad", package: "₹45 LPA", cutoff: "8.5 CGPA", applicants: 24, status: "Open", location: "Bangalore" },
    { id: 2, company: "NVIDIA", role: "Deep Learning Research Intern", package: "₹38 LPA", cutoff: "8.0 CGPA", applicants: 18, status: "Open", location: "Pune" },
    { id: 3, company: "DeepMind", role: "AI Resident Researcher", package: "₹52 LPA", cutoff: "9.0 CGPA", applicants: 9, status: "Open", location: "London / Remote" },
    { id: 4, company: "Microsoft", role: "SDE Cloud Solutions", package: "₹32 LPA", cutoff: "7.5 CGPA", applicants: 42, status: "Closed", location: "Hyderabad" },
    { id: 5, company: "Adobe", role: "Product Engineer - Frontend", package: "₹28 LPA", cutoff: "8.0 CGPA", applicants: 15, status: "Open", location: "Noida" }
  ]);
  const [placementApplicants, setPlacementApplicants] = useState([
    { id: "app-1", name: "Amit Sharma", dept: "CSE", cgpa: "8.9", company: "Google", role: "Software Engineer", status: "Shortlisted" },
    { id: "app-2", name: "Sneha Reddy", dept: "ECE", cgpa: "8.2", company: "NVIDIA", role: "Deep Learning Research Intern", status: "In-Review" },
    { id: "app-3", name: "Rahul Verma", dept: "CSE", cgpa: "9.3", company: "DeepMind", role: "AI Resident Researcher", status: "Selected" },
    { id: "app-4", name: "Priya Nair", dept: "IT", cgpa: "7.8", company: "Microsoft", role: "SDE Cloud Solutions", status: "Applied" },
    { id: "app-5", name: "Vikram Rathore", dept: "CSE", cgpa: "8.1", company: "Adobe", role: "Product Engineer", status: "In-Review" },
    { id: "app-6", name: "Ananya Sen", dept: "CSE", cgpa: "8.6", company: "Google", role: "Software Engineer", status: "Applied" }
  ]);
  const [showAddDriveForm, setShowAddDriveForm] = useState(false);
  const [newPlaceDrive, setNewPlaceDrive] = useState({ company: "", role: "", package: "", cutoff: "8.0", location: "", status: "Open" });
  
  const [trainingPrograms, setTrainingPrograms] = useState([
    { id: "tr-1", title: "FAANG Coding Bootcamp", mentor: "Dr. S. Mehta", date: "June 18, 2026", time: "10:00 AM", status: "Upcoming", type: "Coding" },
    { id: "tr-2", title: "AI/ML Masterclass with NVIDIA", mentor: "Prof. R. Krishna", date: "June 20, 2026", time: "02:00 PM", status: "Upcoming", type: "Technical" },
    { id: "tr-3", title: "Resume Building & Pitch Clinic", mentor: "Hrishikesh Sen", date: "June 22, 2026", time: "11:00 AM", status: "Scheduled", type: "Soft Skills" }
  ]);
  const [showAddTrainingForm, setShowAddTrainingForm] = useState(false);
  const [newTraining, setNewTraining] = useState({ title: "", mentor: "", date: "", time: "09:00 AM", type: "Coding" });

  const [userTab, setUserTab] = useState<string>("All Users");
  const [userSearch, setUserSearch] = useState("");
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Student" as any, department: "", status: "Active" as any });

  const [academicTab, setAcademicTab] = useState("Courses");
  const [showAddCourseForm, setShowAddCourseForm] = useState(false);
  const [newCourse, setNewCourse] = useState({ code: "", name: "", dept: "", credits: 3, semester: "Sem IV", faculty: "Dr. S. Mehta" });

  const [feeTab, setFeeTab] = useState("Fee Setup Matrix");
  const [showAddFeeForm, setShowAddFeeForm] = useState(false);
  const [newFee, setNewFee] = useState({ branch: "CSE", semester: "Sem IV", tuition: 60000, hostel: 25000, transport: 10000 });
  const [gatewaySettings, setGatewaySettings] = useState({
    provider: "Stripe",
    merchantId: "mid_iris_95847",
    sandbox: true,
    apiKeyStatus: "Configured (Hidden)"
  });
  const [showOnlyDefaulters, setShowOnlyDefaulters] = useState(false);

  const [showAddFacultyForm, setShowAddFacultyForm] = useState(false);
  const [newFaculty, setNewFaculty] = useState({ name: "", email: "", dept: "CSE", designation: "Assistant Professor", subjects: "", phone: "", joiningDate: "14-Jun-2026" });

  const [activeModuleConfig, setActiveModuleConfig] = useState<string | null>(null);
  const [activeModuleSettings, setActiveModuleSettings] = useState<any>({
    core: { year: "2026", term: "Even", thresh: "75%" },
    canteen: { hrs: "08:00 - 21:00", limit: "1500", penalty: "50" },
    fitzone: { cap: "40", maxSlots: "2", duration: "60 mins" },
    events: { cap: "150", autoIss: true, points: "25" },
    hostel: { totalRooms: "120", share: "2-Sharing", gateNotify: true },
    library: { maxBks: "4", period: "15 days", fine: "10" },
    transport: { routes: "8", sos: "+91 99999 00000", interval: "30s" },
    gate: { entry: "06:00 AM", late: "09:15 PM", smsAlerts: true },
    chatbot: { name: "IRIS AI", welcome: "Greetings from campus terminal! How may I assist you?", faq: "Academic schedule, canteen order query, gate pass tracking." },
    system: { inst: "JIET Campus", termName: "Summer Term 2026", color: "Purple" }
  });

  const [newAnnouncement, setNewAnnouncement] = useState({ category: "General" as any, title: "", body: "", priority: "Normal" as any });
  const [activeApprovalsTab, setActiveApprovalsTab] = useState("All");

  const [reportResultTab, setReportResultTab] = useState<string | null>(null);
  const [auditLogFilter, setAuditLogFilter] = useState({ module: "All", action: "All" });

  const [settingsTab, setSettingsTab] = useState("General");
  const [generalInst, setGeneralInst] = useState("JIET Campus and Technology");
  const [securityMfa, setSecurityMfa] = useState(true);
  const [notifGateNotify, setNotifGateNotify] = useState(true);

  // Approval actions
  const handleApprovePending = (id: string, desc: string, section?: string) => {
    setPendingApprovals(prev => prev.filter(p => p.id !== id));
    setRecentActivities(prev => [{ time: "Just now", description: `Approved request: ${desc}` }, ...prev]);
    triggerToast(`Approved: ${desc} ✓`);
    
    // Increment audit logs
    const logId = Math.random().toString();
    const newLogItem = { id: logId, timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19), user: "Admin User", role: "Admin", module: section || "Core", action: "Approve" as any, details: `Approved registration request ${desc}`, ip: "172.16.4.15" };
    setAuditLogs(prev => [newLogItem, ...prev]);
  };

  const handleRejectPending = (id: string, desc: string) => {
    setPendingApprovals(prev => prev.filter(p => p.id !== id));
    setRecentActivities(prev => [{ time: "Just now", description: `Rejected: ${desc}` }, ...prev]);
    triggerToast(`Rejected: ${desc} ✖`);
  };

  // Add items functionality
  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;
    const item: AdminUserItem = {
      id: "usr-" + (users.length + 1),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      department: newUser.department || "General",
      status: "Active",
      lastLogin: "Never"
    };
    setUsers(prev => [item, ...prev]);
    setRecentActivities(prev => [{ time: "Just now", description: `Added new user ${newUser.name}` }, ...prev]);
    triggerToast(`${newUser.role} "${newUser.name}" added successfully!`);
    setShowAddUserForm(false);
    setNewUser({ name: "", email: "", role: "Student", department: "", status: "Active" });
  };

  const handleAddCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.code || !newCourse.name) return;
    const item: CourseItem = {
      code: newCourse.code,
      name: newCourse.name,
      dept: newCourse.dept || "CSE",
      credits: Number(newCourse.credits),
      semester: newCourse.semester,
      faculty: newCourse.faculty,
      studentsEnrolled: 0
    };
    setCourses(prev => [item, ...prev]);
    triggerToast(`Course "${newCourse.code}: ${newCourse.name}" registered!`);
    setShowAddCourseForm(false);
    setNewCourse({ code: "", name: "", dept: "", credits: 3, semester: "Sem IV", faculty: "Dr. S. Mehta" });
  };

  const handleAddFacultySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaculty.name || !newFaculty.email) return;
    const item: FacultyItem = {
      id: "fac-" + (facultyMembers.length + 1),
      name: newFaculty.name,
      email: newFaculty.email,
      dept: newFaculty.dept,
      designation: newFaculty.designation,
      subjects: newFaculty.subjects ? newFaculty.subjects.split(",") : ["Core Elective"],
      phone: newFaculty.phone || "+91 99999 12345",
      joiningDate: newFaculty.joiningDate,
      attendance: 100,
      status: "Active"
    };
    setFacultyMembers(prev => [item, ...prev]);
    triggerToast(`Faculty Dr./Prof. ${newFaculty.name} registered successfully!`);
    setShowAddFacultyForm(false);
    setNewFaculty({ name: "", email: "", dept: "CSE", designation: "Assistant Professor", subjects: "", phone: "", joiningDate: "14-Jun-2026" });
  };

  const handleAddFeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeeStructures(prev => [...prev, newFee]);
    triggerToast(`Fee structure added for ${newFee.branch} - ${newFee.semester}!`);
    setShowAddFeeForm(false);
    setNewFee({ branch: "CSE", semester: "Sem IV", tuition: 60000, hostel: 25000, transport: 10000 });
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.title || !newAnnouncement.body) return;
    const item: AdminAnnouncement = {
      id: "ann-" + (announcements.length + 1),
      category: newAnnouncement.category,
      title: newAnnouncement.title,
      body: newAnnouncement.body,
      target: "All Batch Groups",
      recipientsCount: 1247,
      sentDate: "14-Jun-2026",
      priority: newAnnouncement.priority
    };
    setAnnouncements(prev => [item, ...prev]);
    triggerToast(`Announcement broadcasted to 1,247 registered ecosystem users!`);
    setNewAnnouncement({ category: "General", title: "", body: "", priority: "Normal" });
  };

  const handleTriggerBackup = () => {
    triggerToast("Executing system backup sequence...");
    setTimeout(() => {
      const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
      setBackups(prev => [{ date: nowStr, size: "46.2 MB", status: "Successful" }, ...prev]);
      triggerToast("System backup compiled and mirrored to AWS S3 Glacier storage securely! ✓");
    }, 1500);
  };

  const notifyCanteen = () => {
    triggerToast("Canteen suppliers notified of Paneer inventory bounds! ✓");
  };

  return (
    <div id="admin-outer-container" className="relative min-h-screen bg-[#070114] text-[#F1F5F9] font-sans flex flex-col z-[30] md:rounded-3xl overflow-hidden border-none md:border md:border-white/5 shadow-none md:shadow-2xl">
      <style>{`
        /* Deep brand styling */
        #admin-central-panel ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        #admin-central-panel ::-webkit-scrollbar-track {
          background: rgba(13, 0, 32, 0.4);
        }
        #admin-central-panel ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #5B14B7 0%, #8A2BE2 100%);
          border-radius: 4px;
        }
        #admin-central-panel ::-webkit-scrollbar-thumb:hover {
          background: #8A2BE2;
        }

        /* Dynamic Light/Dark overrides for Admin Dashboard */
        ${theme === "light" ? `
          #admin-outer-container {
            background-color: #f8fafc !important;
            color: #0f172a !important;
            border-color: #cbd5e1 !important;
          }
          #admin-top-header {
            background-color: #ffffff !important;
            border-bottom-color: #cbd5e1 !important;
            color: #0f172a !important;
          }
          #admin-top-header span, #admin-top-header font, #admin-top-header p, #admin-top-header div, #admin-top-header h1 {
            color: #1e293b !important;
          }
          #admin-sidebar {
            background-color: #f1f5f9 !important;
            border-right-color: #cbd5e1 !important;
          }
          #admin-sidebar nav button {
            color: #475569 !important;
          }
          #admin-sidebar nav button:hover {
            background-color: #cbd5e1 !important;
            color: #000000 !important;
          }
          #admin-sidebar nav button[class*="bg-"] {
            background-color: rgba(138, 43, 226, 0.12) !important;
            color: #8A2BE2 !important;
            border-left-color: #8A2BE2 !important;
          }
          main h2, main h3, main h4, main font, main span, main p, main th, main d, main label {
            color: #0f172a !important;
          }
          main h2, main h3, main h4, main span, main p, main th, main td, main label, main strong, main b, main selectOption {
            color: #0f172a !important;
          }
          /* Override panels background to card white */
          main div[class*="bg-[#130E22]"], main div[class*="bg-[#0f0a1e]"], main div[class*="bg-white/2"], main div[class*="bg-white/4"], main div[class*="bg-[#140625]"], main form[class*="bg-purple-950/15"], main div[class*="bg-white/[0.01]"], main div[class*="bg-black/40"] {
            background-color: #ffffff !important;
            border-color: #e2e8f0 !important;
            color: #0f172a !important;
            box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03) !important;
          }
          main div[class*="bg-[#110522]/40"], main div[class*="bg-[#130E22]/80"] {
            background-color: #ffffff !important;
            border-color: #e2e8f0 !important;
          }
          main table thead {
            background-color: #f1f5f9 !important;
            color: #8A2BE2 !important;
          }
          main table tbody tr:hover {
            background-color: #f8fafc !important;
          }
          main table tbody tr td, main table tbody tr td span {
            color: #334155 !important;
          }
          main input, main select, main textarea {
            background-color: #ffffff !important;
            border-color: #cbd5e1 !important;
            color: #0f172a !important;
          }
          main p[class*="text-gray-400"], main span[class*="text-[#9E9BA8]"], main p[class*="text-[#9E9BA8]"], main label[class*="text-gray-400"] {
            color: #475569 !important;
          }
          main div[class*="text-purple-300"], main span[class*="text-purple-300"] {
            color: #6d28d9 !important;
          }
          main span[class*="text-gray-400"], main p[class*="text-gray-400"], main span[class*="text-gray-500"] {
            color: #64748b !important;
          }
          /* Stats cards background details */
          main div[class*="bg-[#110522]"] {
            background-color: #f1f5f9 !important;
            border-color: #cbd5e1 !important;
          }
          main th {
            color: #475569 !important;
            background-color: #f1f5f9 !important;
          }
          #admin-toast {
            background-color: #ffffff !important;
            border-color: #cbd5e1 !important;
            color: #1e293b !important;
          }
          #admin-toast p {
            color: #1e293b !important;
          }
          #admin-mobile-nav {
            background-color: #ffffff !important;
            border-bottom-color: #cbd5e1 !important;
          }
          #admin-mobile-nav button {
            background-color: #f1f5f9 !important;
            border-color: #cbd5e1 !important;
            color: #475569 !important;
          }
          #admin-mobile-nav button[class*="bg-[#8A2BE2]"] {
            background-color: #8A2BE2 !important;
            border-color: #8A2BE2 !important;
            color: #ffffff !important;
          }
          main select option {
            background-color: #ffffff !important;
            color: #0f172a !important;
          }
        ` : ""}
      `}</style>

      {/* DYNAMIC NOTIFICATIONS FLOATER */}
      {toast.show && (
        <div id="admin-toast" className="fixed bottom-6 right-6 z-[99999] p-4 rounded-xl border border-purple-500/35 bg-[#0F0126]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 space-x-2 animate-slide-in max-w-sm">
          <div className="w-3.5 h-10 rounded shrink-0 bg-gradient-to-b from-[#5B14B7] to-[#8A2BE2]" />
          <p className="text-xs font-mono text-gray-200">{toast.message}</p>
        </div>
      )}

      {/* TOP HEADER BAR (60px) */}
      <header id="admin-top-header" className="h-14 md:h-[60px] min-h-14 md:min-h-[60px] border-b border-white/[0.08] bg-[#0A011A]/95 backdrop-blur-lg px-4 md:px-6 flex items-center justify-between sticky top-0 z-[80]">
        
        {/* Logo and title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <span className="font-orbitron font-extrabold text-[#F1F5F9] tracking-wider text-sm flex items-center gap-1.5">
              IRIS 365 <span className="text-[10px] uppercase font-light text-[#8A2BE2] font-sans tracking-tight bg-purple-950/40 p-1 px-2.5 rounded-full border border-purple-500/20">Admin Console</span>
            </span>
          </div>
        </div>

        {/* Header interactive block */}
        <div className="flex items-center gap-4 text-xs font-mono">
          
          <div className="hidden sm:flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-300 animate-pulse" />
            <span className="bg-[#8A2BE2] text-[10px] text-white p-0.5 px-2 font-bold rounded-full">{pendingApprovals.length} Pending</span>
          </div>

          <div className="h-4 w-px bg-white/10" />

          {/* Admin User Profile */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#5B14B7] flex items-center justify-center text-white font-extrabold text-[12px] tracking-wider border border-purple-400/25 shrink-0">
              AD
            </div>
            <span className="text-xs font-semibold text-gray-200 hidden lg:inline">Admin User</span>
          </div>
        </div>
      </header>

      {/* WORKSPACE DIVIDER SIDERBAR + CONTENT GATES */}
      <div id="admin-central-panel" className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        
        {/* MOBILE HORIZONTAL NAVIGATION SCREEN (<768px only) */}
        <div id="admin-mobile-nav" className="flex md:hidden bg-[#0C0121] border-b border-white/[0.08] p-2 overflow-x-auto whitespace-nowrap gap-1.5 z-55 sticky top-0 scrollbar-none">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "users", label: "Users" },
            { id: "academics", label: "Academics" },
            { id: "fees", label: "Fees" },
            { id: "faculty", label: "Faculty" },
            { id: "placement", label: "Placements" },
            { id: "modules", label: "Modules" },
            { id: "announcements", label: "Announcements" },
            { id: "approvals", label: "Approvals Center" },
            { id: "reports", label: "Reports" },
            { id: "audit", label: "Audit" },
            { id: "settings", label: "System settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeTab === item.id 
                  ? "bg-[#8A2BE2] border-[#8A2BE2] text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* LEFT COMPACT SIDEBAR (240px to 64px) */}
        <aside 
          id="admin-sidebar" 
          className={`hidden md:flex flex-col border-r border-white/5 bg-[#050010]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-30 ${
            sidebarExpanded ? "w-[240px]" : "w-[64px]"
          }`}
        >
          {/* Toggle button */}
          <button 
            type="button"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#080116] border border-white/10 flex items-center justify-center hover:bg-[#8A2BE2] hover:text-white text-gray-400 transition-all cursor-pointer z-50 shadow-md shadow-black"
          >
            {sidebarExpanded ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {/* Navigation Links */}
          <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
            {sidebarExpanded && (
              <div className="font-orbitron font-normal text-[0.62rem] text-purple-400/50 uppercase tracking-[0.2em] px-3 mb-4 select-none">
                ADMIN MENU
              </div>
            )}

            <nav className="space-y-1.5">
              {[
                { id: "dashboard", label: "Dashboard", icon: Landmark },
                { id: "users", label: "User Management", icon: Users },
                { id: "academics", label: "Academic Management", icon: GraduationCap },
                { id: "fees", label: "Fee Management", icon: CreditCard },
                { id: "faculty", label: "Faculty Management", icon: Briefcase },
                { id: "placement", label: "Placement Cell", icon: Award },
                { id: "modules", label: "Module Controls", icon: Layers },
                { id: "announcements", label: "Announcements", icon: Volume2 },
                { id: "approvals", label: "Approvals Center", icon: ChevronRight, badge: pendingApprovals.length },
                { id: "reports", label: "Reports", icon: FileText },
                { id: "audit", label: "Audit Logs", icon: Activity },
                { id: "settings", label: "System Settings", icon: Settings }
              ].map(item => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setActiveModuleConfig(null);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                      isActive 
                        ? "bg-[#5B14B7]/20 text-white border-l-2 border-l-[#8A2BE2] font-semibold" 
                        : "text-[#9E9BA8] hover:text-white hover:bg-white/2 border-l-2 border-l-transparent"
                    }`}
                  >
                    <IconComp className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#8A2BE2] scale-105" : "text-gray-400 group-hover:scale-105"}`} />
                    {sidebarExpanded && <span className="truncate">{item.label}</span>}
                    
                    {item.badge !== undefined && item.badge > 0 && sidebarExpanded && (
                      <span className="ml-auto bg-amber-500 text-[9.5px] text-black font-extrabold px-1.5 py-0.2 rounded-full font-mono">
                        {item.badge}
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

          {/* Admin info card footer bottom of sidebar */}
          <div className="p-3 border-t border-white/[0.08]">
            <div className={`p-2.5 rounded-xl bg-white/2 border border-white/5 flex items-center gap-2.5 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-8 h-8 rounded-full bg-[#5B14B7] flex items-center justify-center text-white font-extrabold text-[12px] tracking-wider shrink-0 transition-transform hover:scale-105">
                AD
              </div>
              {sidebarExpanded && (
                <div className="text-left overflow-hidden">
                  <span className="block text-[11px] font-bold text-white truncate">Admin User</span>
                  <span className="block text-[9px] font-mono text-gray-400 mt-0.5 truncate">System Administrator</span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* CONTAINER VIEWPORTS PORTAL */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-full z-10 text-left">
          <div className="max-w-5xl mx-auto space-y-6">

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 1: DASHBOARD / CONSOLE ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading blocks */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Admin Console</h2>
                  <p className="text-xs text-purple-400 font-mono mt-1 uppercase tracking-wider font-semibold">
                    IRIS Ecosystem Central Controls • Date: {new Date().toLocaleDateString([], { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* Stat cards console */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Total Active Students", val: "1,247", icon: Users, color: "text-[#5B14B7]" },
                    { title: "Total Faculty", val: facultyMembers.length.toString(), icon: Briefcase, color: "text-[#8A2BE2]" },
                    { title: "Pending Approvals", val: pendingApprovals.length.toString(), icon: Clock, color: "text-[#FF8C00]" },
                    { title: "System Alerts", val: "2", icon: AlertTriangle, color: "text-[#E31837]" }
                  ].map((card, idx) => {
                    const CardIcon = card.icon;
                    return (
                      <div key={idx} className="p-4 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-all relative text-left">
                        <div className={`absolute top-4 right-4 ${card.color}`}>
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

                {/* LIVE CAMPUS PULSE GAUGE CARD */}
                <div className="p-4 bg-[#140625] border border-purple-500/20 rounded-2xl text-left space-y-3.5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase font-mono tracking-widest text-purple-300 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      Live Campus Status — active terminal feed
                    </span>
                    <span className="text-[10px] text-gray-500">Refreshes dynamically</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1 font-sans">
                    {[
                      { val: campusPulse.inside, max: 1247, label: "Students Inside Campus", prefix: "🏫 ", color: "text-emerald-400" },
                      { val: campusPulse.library, max: 60, label: "Library Occupancy", prefix: "📚 ", color: "text-amber-400" },
                      { val: campusPulse.gym, max: 40, label: "Gym Active", prefix: "🏋 ", color: "text-purple-400" },
                      { val: campusPulse.buses, max: 8, label: "Buses Running", prefix: "🚌 ", color: "text-emerald-400" }
                    ].map((met, i) => (
                      <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-xl">
                        <span className="text-[9.5px] text-gray-400 font-medium block truncate mb-1">{met.label}</span>
                        <div className="flex items-baseline gap-1">
                          <span className={`${met.color} text-lg font-bold font-mono`}>{met.prefix}{met.val}</span>
                          <span className="text-gray-600 text-xs">/ {met.max}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PENDING APPROVAL_ACTIONS QUEUE OVERVIEW */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-widest text-[#8A2BE2] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-purple-400" />
                      Outstanding Approvals Queue
                    </h3>
                    <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-mono leading-none">
                      {pendingApprovals.length} Actions Required
                    </span>
                  </div>

                  <div className="max-h-[240px] overflow-y-auto space-y-2.5 pr-1 text-xs">
                    {pendingApprovals.map((req, idx) => (
                      <div key={idx} className="p-3 bg-white/2 hover:bg-white/4 border border-white/5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                        <div className="flex items-center gap-3">
                          <span className={`p-1 px-2 text-[9px] rounded font-bold font-mono text-xs ${
                            req.category === "Faculty Leave" ? "bg-red-950 text-red-400" :
                            req.category === "Fee Waiver (>₹5,000)" ? "bg-amber-950 text-amber-400" :
                            req.category === "Module Activation" ? "bg-purple-950 text-purple-400" : "bg-blue-950 text-blue-400"
                          }`}>
                            {req.category}
                          </span>
                          <div>
                            <span className="font-semibold text-white block">{req.description}</span>
                            <span className="text-[10px] text-gray-500 font-mono block mt-0.5">Submitted {req.timeAgo}</span>
                          </div>
                        </div>

                        {/* Approval trigger links */}
                        <div className="flex gap-2 font-mono text-[10px] sm:self-center">
                          <button
                            type="button"
                            onClick={() => handleApprovePending(req.id, req.description, req.category)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectPending(req.id, req.description)}
                            className="px-2.5 py-1 bg-red-950 hover:bg-red-900 border border-red-500/25 text-red-400 font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                    {pendingApprovals.length === 0 && (
                      <div className="py-8 text-center text-gray-500 italic">Excellent! Approvals backlog cleared.</div>
                    )}
                  </div>
                </div>

                {/* TWO-COLUMN DETAILS ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left col - system alerts */}
                  <div className="p-5 bg-white/2 border border-white/5 border-l-4 border-l-red-600 rounded-2xl space-y-4">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-red-400 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      Critical System Alerts
                    </h3>
                    
                    <div className="space-y-4 text-xs font-sans">
                      <div className="p-3 bg-red-950/10 border border-red-500/10 rounded-xl space-y-2 text-left">
                        <div className="flex items-start gap-2.5">
                          <span className="text-red-500 font-extrabold">⚠️</span>
                          <p className="text-gray-300 leading-snug">Canteen inventory: Paneer levels dropping below structural safety threshold (2kg remaining on ledger).</p>
                        </div>
                        <button
                          type="button"
                          onClick={notifyCanteen}
                          className="px-2 py-1.5 rounded bg-red-900/20 text-red-400 font-mono text-[9px] hover:bg-red-900/40 border border-red-500/20 font-bold transition-colors cursor-pointer block"
                        >
                          Send Alert to Vendor
                        </button>
                      </div>

                      <div className="p-3 bg-amber-950/20 border border-amber-500/10 rounded-xl space-y-2 text-left">
                        <div className="flex items-start gap-2.5">
                          <span className="text-amber-500 font-extrabold">🚨</span>
                          <p className="text-gray-300 leading-snug">GPS Tracking: Bus Route #2 reported mechanical delay — transit vehicle coordinator notified.</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => triggerToast("Transit fleet GPS tracking map updated!")}
                          className="px-2 py-1.5 rounded bg-amber-900/20 text-amber-400 font-mono text-[9px] hover:bg-amber-900/40 border border-amber-500/20 font-bold transition-colors cursor-pointer block"
                        >
                          View Live GPS Track
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right col - Recent activity logs */}
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-4">
                    <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-gray-300 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#8A2BE2]" />
                      Audit Trail Overview
                    </h3>

                    <div className="space-y-3 pt-1 text-xs">
                      {recentActivities.slice(0, 5).map((act, i) => (
                        <div key={i} className="flex gap-3 text-left">
                          <span className="text-[10px] text-gray-500 font-mono shrink-0 pt-0.5">{act.time}</span>
                          <p className="text-gray-300 leading-tight font-sans">{act.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION: TRAINING AND PLACEMENT CELL ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "placement" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Training & Placement Cell Hub</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Manage institutional hiring pipelines, register corporate recruitments, review student status queues, and organize mock bootcamp programs.
                  </p>
                </div>

                {/* PLACEMENT OPERATION KPIN STRIPS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Placement Rate", val: "86.4%", desc: "+3.2% from last cycle", icon: TrendingUp, color: "text-emerald-400" },
                    { title: "Highest Package", val: "₹52.0 LPA", desc: "Offered by DeepMind AI", icon: Award, color: "text-purple-400" },
                    { title: "Active Registrants", val: "342 candidates", desc: "98.4% eligibility match", icon: Users, color: "text-[#8A2BE2]" },
                    { title: "Recruitment Drives", val: adminPlacements.length.toString(), desc: "Partners in pipeline", icon: Landmark, color: "text-amber-400" }
                  ].map((card, idx) => {
                    const CardIcon = card.icon;
                    return (
                      <div key={idx} className="p-4 bg-white/2 border border-white/5 rounded-2xl relative text-left">
                        <div className={`absolute top-4 right-4 ${card.color}`}>
                          <CardIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#9E9BA8]">{card.title}</span>
                        <span className={`text-2xl font-orbitron font-extrabold block mt-2 ${card.color}`}>
                          {card.val}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono mt-1 block">{card.desc}</span>
                      </div>
                    );
                  })}
                </div>

                {/* MODULAR OPERATION TABS LINK */}
                <div className="p-2 bg-white/2 border border-white/5 rounded-2xl flex flex-wrap justify-between items-center gap-3">
                  <div className="flex gap-1.5 font-sans text-xs">
                    {[
                      { id: "drives", label: "Active Jobs & Drives" },
                      { id: "applicants", label: `Applicants Deck (${placementApplicants.length})` },
                      { id: "training", label: `Preparatory Bootcamps (${trainingPrograms.length})` }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPlacementTab(tab.id)}
                        className={`px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                          placementTab === tab.id
                            ? "bg-[#5B14B7] border-[#8A2BE2] text-white font-extrabold"
                            : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    {placementTab === "drives" && (
                      <button
                        type="button"
                        onClick={() => setShowAddDriveForm(!showAddDriveForm)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        Launch Drive
                      </button>
                    )}
                    {placementTab === "training" && (
                      <button
                        type="button"
                        onClick={() => setShowAddTrainingForm(!showAddTrainingForm)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        Create Program
                      </button>
                    )}
                  </div>
                </div>

                {/* COLLAPSIBLE ADD PLACEMENT DRIVE FORM */}
                {placementTab === "drives" && showAddDriveForm && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newPlaceDrive.company || !newPlaceDrive.role || !newPlaceDrive.package) {
                        triggerToast("Please populate all required corporate registry elements.");
                        return;
                      }
                      const driveObj = {
                        id: adminPlacements.length + 1,
                        company: newPlaceDrive.company,
                        role: newPlaceDrive.role,
                        package: newPlaceDrive.package,
                        cutoff: newPlaceDrive.cutoff + " CGPA",
                        applicants: 0,
                        status: newPlaceDrive.status,
                        location: newPlaceDrive.location || "On-Campus"
                      };
                      setAdminPlacements(prev => [...prev, driveObj]);
                      triggerToast(`Corporate Hiring drive initiated for ${newPlaceDrive.company}! ✓`);
                      setNewPlaceDrive({ company: "", role: "", package: "", cutoff: "8.0", location: "", status: "Open" });
                      setShowAddDriveForm(false);
                    }}
                    className="p-5 bg-purple-950/15 border border-purple-500/20 rounded-2xl text-xs space-y-4 animate-fade-in text-left"
                  >
                    <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#8A2BE2]">Initiate Corporate Drive Profile</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Company Partner Name</label>
                        <input
                          type="text" required placeholder="e.g. OpenAI Inc."
                          value={newPlaceDrive.company}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, company: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Position/Internship Role</label>
                        <input
                          type="text" required placeholder="e.g. Research Software Engineer"
                          value={newPlaceDrive.role}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, role: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Compensation package</label>
                        <input
                          type="text" required placeholder="e.g. ₹42 LPA / $120,000 yr"
                          value={newPlaceDrive.package}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, package: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Eligibility Cutoff CGPA</label>
                        <select
                          value={newPlaceDrive.cutoff}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, cutoff: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        >
                          {["6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0"].map(cg => (
                            <option key={cg} value={cg}>{cg} CGPA</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium font-sans">Corporate Work Placement</label>
                        <input
                          type="text" placeholder="e.g. Bangalore / Remote"
                          value={newPlaceDrive.location}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, location: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Status Gateway</label>
                        <select
                          value={newPlaceDrive.status}
                          onChange={e => setNewPlaceDrive(p => ({ ...p, status: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                        >
                          <option value="Open">Open (Taking Applications)</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 bg-[#8A2BE2] text-white font-bold rounded-lg">Register Drive</button>
                      <button type="button" onClick={() => setShowAddDriveForm(false)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-400">Cancel</button>
                    </div>
                  </form>
                )}

                {/* COLLAPSIBLE ADD TRAINING SLOT FORM */}
                {placementTab === "training" && showAddTrainingForm && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newTraining.title || !newTraining.mentor || !newTraining.date) {
                        triggerToast("Please populate all training program elements.");
                        return;
                      }
                      const trainingObj = {
                        id: "tr-" + (trainingPrograms.length + 1),
                        title: newTraining.title,
                        mentor: newTraining.mentor,
                        date: newTraining.date,
                        time: newTraining.time,
                        status: "Upcoming",
                        type: newTraining.type
                      };
                      setTrainingPrograms(prev => [...prev, trainingObj]);
                      triggerToast(`Training Session "${newTraining.title}" Scheduled successfully! ✓`);
                      setNewTraining({ title: "", mentor: "", date: "", time: "09:00 AM", type: "Coding" });
                      setShowAddTrainingForm(false);
                    }}
                    className="p-5 bg-purple-950/15 border border-purple-500/20 rounded-2xl text-xs space-y-4 animate-fade-in text-left"
                  >
                    <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#8A2BE2]">Schedule Preparation Bootcamp Slot</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Session Title / Program Name</label>
                        <input
                          type="text" required placeholder="e.g. System Design Interview Crashcourse"
                          value={newTraining.title}
                          onChange={e => setNewTraining(p => ({ ...p, title: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium font-sans">Authorized Mentor Name</label>
                        <input
                          type="text" required placeholder="To be hosted by Professor or Lead..."
                          value={newTraining.mentor}
                          onChange={e => setNewTraining(p => ({ ...p, mentor: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Track Category</label>
                        <select
                          value={newTraining.type}
                          onChange={e => setNewTraining(p => ({ ...p, type: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                        >
                          <option value="Coding">💻 Data Structures & Coding</option>
                          <option value="Technical">⚙️ Core Engineering Design</option>
                          <option value="Soft Skills">🤝 HR Resume Pitching</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium font-sans">Date scheduled</label>
                        <input
                          type="date" required
                          value={newTraining.date}
                          onChange={e => setNewTraining(p => ({ ...p, date: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium font-sans">Time Stamp</label>
                        <input
                          type="text" placeholder="e.g. 11:30 AM"
                          value={newTraining.time}
                          onChange={e => setNewTraining(p => ({ ...p, time: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 bg-[#8A2BE2] text-white font-bold rounded-lg">Publish Training Schedule</button>
                      <button type="button" onClick={() => setShowAddTrainingForm(false)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-400">Cancel</button>
                    </div>
                  </form>
                )}

                {/* MODULE 1: ACTIVE JOBS DRIVES GRID */}
                {placementTab === "drives" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {adminPlacements.map((drive) => (
                      <div key={drive.id} className="p-5 bg-white/2 border border-white/5 hover:border-purple-500/20 rounded-2xl relative text-left flex flex-col justify-between gap-4 font-sans text-xs">
                        <span className={`absolute top-4 right-4 text-[9.5px] font-bold font-mono px-2 py-0.5 rounded leading-none ${
                          drive.status === "Open" ? "bg-emerald-950 text-emerald-400 border border-emerald-500/15" : "bg-red-950 text-red-400"
                        }`}>
                          {drive.status}
                        </span>

                        <div className="space-y-2 text-left">
                          <div>
                            <span className="text-[10px] text-purple-400 uppercase font-mono tracking-widest font-bold">COGNIZANT PARTNER</span>
                            <h4 className="font-bold text-white text-base mt-0.5 leading-snug">{drive.company}</h4>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 text-[10.5px] pt-1">
                            <div>
                              <span className="text-gray-500 block uppercase font-mono text-[9px]">Compensation</span>
                              <strong className="text-gray-200 block">{drive.package}</strong>
                            </div>
                            <div>
                              <span className="text-gray-500 block uppercase font-mono text-[9px]">Academic cutoff</span>
                              <strong className="text-[#F59E0B] block">{drive.cutoff}</strong>
                            </div>
                          </div>

                          <div className="pt-2">
                            <span className="text-gray-500 block uppercase font-mono text-[9px]">Location Mapping</span>
                            <span className="text-gray-300 font-medium block">{drive.location}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center bg-black/40 p-3 rounded-xl mt-1 text-[10.5px]">
                          <span className="text-gray-400 font-mono">Applied: <strong className="text-purple-300 font-bold">{drive.applicants} candidates</strong></span>
                          
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setAdminPlacements(prev =>
                                  prev.map(p => (p.id === drive.id ? { ...p, status: p.status === "Open" ? "Closed" : "Open" } : p))
                                );
                                triggerToast(`Drive status toggled for ${drive.company}`);
                              }}
                              className="text-[#8A2BE2] hover:underline hover:text-purple-300 font-mono font-bold"
                            >
                              Toggle Status
                            </button>
                            <span className="text-gray-600">|</span>
                            <button
                              type="button"
                              onClick={() => {
                                setAdminPlacements(prev => prev.filter(p => p.id !== drive.id));
                                triggerToast(`Corporate drive for ${drive.company} removed from ecosystem logs.`);
                              }}
                              className="text-red-400 hover:underline hover:text-red-300 font-mono"
                            >
                              Revoke
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* MODULE 2: APPLICANTS QUEUE BOARD */}
                {placementTab === "applicants" && (
                  <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden shadow-xl text-xs font-sans">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-[#120721]/60 font-mono text-[10px] uppercase text-purple-300 tracking-wider">
                          <tr>
                            <th className="p-3.5 pl-5">Student Candidate</th>
                            <th className="p-3.5">Department</th>
                            <th className="p-3.5">CGPA Index</th>
                            <th className="p-3.5">Target Corporate</th>
                            <th className="p-3.5">Target Position</th>
                            <th className="p-3.5">Recruitment Status</th>
                            <th className="p-3.5 pr-5">T&P Process Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 whitespace-nowrap text-gray-300">
                          {placementApplicants.map((app) => (
                            <tr key={app.id} className="hover:bg-white/[0.01] transition-colors">
                              <td className="p-3.5 pl-5 font-bold text-white">{app.name}</td>
                              <td className="p-3.5">{app.dept}</td>
                              <td className="p-3.5 font-mono text-[#F59E0B] font-bold">{app.cgpa}</td>
                              <td className="p-3.5 text-purple-300 font-semibold">{app.company}</td>
                              <td className="p-3.5">{app.role}</td>
                              <td className="p-3.5">
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase tracking-wider ${
                                  app.status === "Selected" ? "bg-green-950 text-green-400 border border-green-500/15" :
                                  app.status === "Shortlisted" ? "bg-blue-950 text-blue-400" :
                                  app.status === "Rejected" ? "bg-red-950 text-red-500" : "bg-amber-950 text-amber-400"
                                }`}>
                                  {app.status}
                                </span>
                              </td>
                              <td className="p-3.5 pr-5 font-mono text-[9px] flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPlacementApplicants(prev => prev.map(a => a.id === app.id ? { ...a, status: "Shortlisted" } : a));
                                    triggerToast(`Candidate ${app.name} Shortlisted for interviewer round! ✓`);
                                  }}
                                  className="text-blue-400 hover:underline"
                                >
                                  Shortlist
                                </button>
                                <span className="text-gray-600">|</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPlacementApplicants(prev => prev.map(a => a.id === app.id ? { ...a, status: "Selected" } : a));
                                    triggerToast(`Ecosystem updated: ${app.name} has been marked Hired! 🎓`);
                                  }}
                                  className="text-green-400 hover:underline font-extrabold"
                                >
                                  Mark Hired
                                </button>
                                <span className="text-gray-600">|</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPlacementApplicants(prev => prev.map(a => a.id === app.id ? { ...a, status: "Rejected" } : a));
                                    triggerToast(`Candidate status updated as Rejected for ${app.company}`);
                                  }}
                                  className="text-red-400 hover:underline"
                                >
                                  Reject
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* MODULE 3: BOOTCAMPS & TRAININGS LIST */}
                {placementTab === "training" && (
                  <div className="space-y-4">
                    {trainingPrograms.map((tr) => (
                      <div key={tr.id} className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-sans">
                        <div className="space-y-1.5 flex-1 text-left">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold font-mono uppercase tracking-wider ${
                            tr.type === "Coding" ? "bg-purple-950 text-purple-400" :
                            tr.type === "Technical" ? "bg-amber-950 text-amber-400" : "bg-blue-950 text-blue-400"
                          }`}>
                            {tr.type}
                          </span>
                          <h4 className="text-white text-sm font-bold leading-snug">{tr.title}</h4>
                          <span className="text-[10px] text-gray-500 block">Mentor: <strong className="text-gray-300 font-semibold">{tr.mentor}</strong> • Date: {tr.date} • {tr.time}</span>
                        </div>

                        <div className="flex gap-2 self-end sm:self-center font-mono text-[9.5px]">
                          <span className="text-emerald-400 font-bold px-2 py-1 bg-emerald-950/20 rounded border border-emerald-500/10">
                            Status: Active Live
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setTrainingPrograms(prev => prev.filter(p => p.id !== tr.id));
                              triggerToast(`Training Bootcamp canceled.`);
                            }}
                            className="text-red-400 hover:underline p-1 px-2 border border-white/5 hover:border-red-500/20 rounded bg-white/2"
                          >
                            Cancel Slot ✖
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 2: USER MANAGEMENT ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "users" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">User Directory</h2>
                    <p className="text-xs text-gray-400 mt-1">Manage institutional credentials, account levels, and connection mappings.</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddUserForm(!showAddUserForm)}
                      className="px-4 py-2 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:scale-105 transition-transform text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      Add Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerToast("Successfully compiled users directory CSV spreadsheet!")}
                      className="px-3 py-2 border border-white/10 text-gray-300 hover:text-white rounded-xl text-xs flex items-center gap-1.5"
                    >
                      Bulk Import
                    </button>
                  </div>
                </div>

                {/* ADD USER FORM (Collapsible widget) */}
                {showAddUserForm && (
                  <form onSubmit={handleAddUserSubmit} className="p-5 bg-purple-950/15 border border-purple-500/20 rounded-2xl text-xs space-y-4 text-left animate-fade-in">
                    <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#8A2BE2]">Add Operational Member Profile</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">User Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sen"
                          value={newUser.name}
                          onChange={e => setNewUser(p => ({ ...p, name: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Academic Email ID</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. rahul@iris365.edu"
                          value={newUser.email}
                          onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">System Role</label>
                        <select
                          value={newUser.role}
                          onChange={e => setNewUser(p => ({ ...p, role: e.target.value as any }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        >
                          {["Student", "Faculty", "Staff", "Parent", "Warden", "Driver", "Librarian", "Admin"].map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Dept/Module Group</label>
                        <input
                          type="text"
                          placeholder="e.g. ECE / Hostel"
                          value={newUser.department}
                          onChange={e => setNewUser(p => ({ ...p, department: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none focus:border-[#8A2BE2]"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg font-bold">Register User</button>
                      <button type="button" onClick={() => setShowAddUserForm(false)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-400">Cancel</button>
                    </div>
                  </form>
                )}

                {/* FILTER CONTROLS */}
                <div className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  {/* Category tabs */}
                  <div className="flex overflow-x-auto whitespace-nowrap gap-1.5 scrollbar-none font-sans text-xs">
                    {["All Users", "Students", "Faculty", "Staff", "Parents"].map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setUserTab(tab)}
                        className={`px-3.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                          userTab === tab
                            ? "bg-[#5B14B7] border-[#8A2BE2] text-white font-extrabold"
                            : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Search query */}
                  <div className="relative max-w-sm w-full font-sans text-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={userSearch}
                      onChange={e => setUserSearch(e.target.value)}
                      className="w-full bg-[#0C0121] border border-white/15 rounded-xl pl-9 pr-4 py-2 outline-none focus:border-[#8A2BE2] text-white"
                    />
                  </div>
                </div>

                {/* DIRECTORY TABLE LISTING (Glass surface) */}
                <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden shadow-xl text-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-[#120721]/60 font-mono text-[10px] uppercase text-purple-300 tracking-wider">
                        <tr>
                          <th className="p-3.5 pl-5">Operational Profile Member</th>
                          <th className="p-3.5">Access Role</th>
                          <th className="p-3.5">Assigned Dep’ts</th>
                          <th className="p-3.5">Biometric Status</th>
                          <th className="p-3.5">Active Logging</th>
                          <th className="p-3.5 pr-5">Ecosystem Operations</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-sans whitespace-nowrap">
                        {users
                          .filter(usr => {
                            if (userTab === "Students") return usr.role === "Student";
                            if (userTab === "Faculty") return usr.role === "Faculty";
                            if (userTab === "Staff") return ["Staff", "Warden", "Driver", "Librarian", "Gym Manager"].includes(usr.role);
                            if (userTab === "Parents") return usr.role === "Parent";
                            return true;
                          })
                          .filter(usr => {
                            return usr.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                                   usr.email.toLowerCase().includes(userSearch.toLowerCase()) || 
                                   usr.department.toLowerCase().includes(userSearch.toLowerCase());
                          })
                          .map((u, i) => (
                            <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                              <td className="p-3.5 pl-5">
                                <span className="font-bold text-white block">{u.name}</span>
                                <span className="text-[10px] text-gray-500 font-mono mt-0.5">{u.email}</span>
                              </td>
                              <td className="p-3.5">
                                <span className={`px-2.5 py-0.5 rounded text-[8.5px] font-bold font-mono tracking-wide uppercase ${
                                  u.role === "Student" ? "bg-purple-950 text-purple-400" :
                                  u.role === "Faculty" ? "bg-blue-950 text-blue-400" :
                                  u.role === "Parent" ? "bg-teal-950 text-teal-400" :
                                  u.role === "Warden" ? "bg-emerald-950 text-emerald-400" :
                                  u.role === "Admin" ? "bg-pink-950 text-pink-400" : "bg-orange-950 text-orange-400"
                                }`}>
                                  {u.role}
                                </span>
                              </td>
                              <td className="p-3.5 text-gray-300 font-medium">{u.department}</td>
                              <td className="p-3.5">
                                <span className={`flex items-center gap-1.5 font-semibold text-[11px] ${
                                  u.status === "Active" ? "text-emerald-400" : u.status === "Suspended" ? "text-red-400" : "text-gray-500"
                                }`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-emerald-500" : u.status === "Suspended" ? "bg-red-500" : "bg-gray-500"}`} />
                                  {u.status}
                                </span>
                              </td>
                              <td className="p-3.5 text-gray-400 font-mono text-[10.5px]">{u.lastLogin}</td>
                              <td className="p-3.5 pr-5">
                                <div className="flex gap-2 text-[10px] font-mono">
                                  <button onClick={() => triggerToast(`Locking system configs for ${u.name}`)} className="text-purple-400 hover:underline">Edit ✏</button>
                                  <button onClick={() => triggerToast(`Emailed secure password reset token to ${u.email} ✓`)} className="text-amber-400 hover:underline">Reset 🔑</button>
                                  <button onClick={() => {
                                    setUsers(prev => prev.map(m => m.id === u.id ? { ...m, status: (m.status === "Active" ? "Suspended" : "Active") } : m));
                                    triggerToast(`Toggled operational clearance for ${u.name}`);
                                  }} className="text-red-400 hover:underline">Clearance</button>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 3: ACADEMIC MANAGEMENT ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "academics" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Academic Panel</h2>
                    <p className="text-xs text-gray-400 mt-1">Configure syllabi, dynamic semester slots, timelines, and matriculation.</p>
                  </div>

                  <div className="flex bg-white/2 p-1 rounded-xl border border-white/5 font-sans text-xs">
                    {["Courses", "Timetable", "Enrollment", "Academic Calendar"].map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setAcademicTab(tab)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                          academicTab === tab
                            ? "bg-[#8A2BE2] text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CONTENT NESTED BASED ON TABS */}
                {academicTab === "Courses" && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="flex justify-between items-center">
                      <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-purple-400">Curriculum Logs</h4>
                      <button
                        type="button"
                        onClick={() => setShowAddCourseForm(!showAddCourseForm)}
                        className="px-3.5 py-1.5 bg-[#8A2BE2] hover:bg-purple-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Course
                      </button>
                    </div>

                    {showAddCourseForm && (
                      <form onSubmit={handleAddCourseSubmit} className="p-4 bg-purple-950/10 border border-purple-500/20 rounded-xl space-y-3 text-xs text-left">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Code e.g. CS-405"
                            required
                            value={newCourse.code}
                            onChange={e => setNewCourse(p => ({ ...p, code: e.target.value }))}
                            className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                          />
                          <input
                            type="text"
                            placeholder="Course Title"
                            required
                            value={newCourse.name}
                            onChange={e => setNewCourse(p => ({ ...p, name: e.target.value }))}
                            className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                          />
                          <select
                            value={newCourse.dept}
                            onChange={e => setNewCourse(p => ({ ...p, dept: e.target.value }))}
                            className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                          >
                            <option value="CSE">Computer Science</option>
                            <option value="ECE">Electronics</option>
                            <option value="ME">Mechanical</option>
                            <option value="MBA">Business Admin</option>
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button type="submit" className="px-3 py-1.5 bg-purple-600 rounded text-white font-bold">Save Course</button>
                          <button type="button" onClick={() => setShowAddCourseForm(false)} className="px-3 py-1.5 border border-white/5 rounded">Cancel</button>
                        </div>
                      </form>
                    )}

                    <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden font-sans text-xs">
                      <table className="w-full text-left">
                        <thead className="bg-[#120721]/60 font-mono text-[9.5px] uppercase tracking-wider text-purple-300">
                          <tr>
                            <th className="p-3 pl-5">Course Code</th>
                            <th className="p-3">Course Name</th>
                            <th className="p-3">Department</th>
                            <th className="p-3">Credits</th>
                            <th className="p-3">Assigned Professor</th>
                            <th className="p-3 pr-5">Enrollment Density</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                          {courses.map((crs, i) => (
                            <tr key={i} className="hover:bg-white/[0.01]">
                              <td className="p-3 pl-5 font-mono text-[11px] font-bold text-purple-400">{crs.code}</td>
                              <td className="p-3 font-semibold text-white">{crs.name}</td>
                              <td className="p-3">{crs.dept}</td>
                              <td className="p-3 font-bold font-mono">{crs.credits} L-T-P</td>
                              <td className="p-3">{crs.faculty}</td>
                              <td className="p-3 pr-5 font-mono">{crs.studentsEnrolled} Active Students</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {academicTab === "Timetable" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 animate-fade-in text-xs font-sans">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Dynamic Semester Grid (CSE - Semester IV)</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day} className="p-3 bg-black/40 border border-white/5 rounded-xl space-y-2">
                          <span className="text-amber-500 font-mono text-[10px] font-extrabold uppercase">{day}</span>
                          <div className="space-y-1.5">
                            <div className="p-1.5 bg-purple-950/20 border border-purple-500/10 rounded">
                              <p className="font-bold text-white text-[10px] truncate">CS-401 DBMS</p>
                              <p className="text-[8px] text-gray-500">09:00 AM • L3</p>
                            </div>
                            <div className="p-1.5 bg-blue-950/20 border border-blue-500/10 rounded">
                              <p className="font-bold text-white text-[10px] truncate">EC-402 Signals</p>
                              <p className="text-[8px] text-gray-500">11:00 AM • L1</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {academicTab === "Enrollment" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 animate-fade-in text-xs font-sans">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Student Enrollment Verification Index</h4>
                    
                    <div className="space-y-2.5">
                      {enrollments.map((en, idx) => (
                        <div key={idx} className="p-3 bg-white/2 border border-white/5 rounded-xl flex items-center justify-between text-left">
                          <div>
                            <span className="font-bold text-white block">{en.studentName}</span>
                            <span className="text-[10px] font-mono text-gray-500">{en.branch} — {en.semester}</span>
                          </div>

                          <div className="flex gap-2 font-mono text-[9px]">
                            {en.status === "Pending Verified" ? (
                              <>
                                <button
                                  onClick={() => {
                                    setEnrollments(prev => prev.map(m => m.id === en.id ? { ...m, status: "Verified" } : m));
                                    triggerToast(`Student credentials validated for ${en.studentName}`);
                                  }}
                                  className="px-2 py-1 bg-emerald-600 text-white rounded font-bold"
                                >
                                  Validate Profile
                                </button>
                                <button
                                  onClick={() => {
                                    setEnrollments(prev => prev.map(m => m.id === en.id ? { ...m, status: "Rejected" } : m));
                                    triggerToast(`Repudiated registration of ${en.studentName}`);
                                  }}
                                  className="px-2 py-1 bg-red-950 text-red-400 rounded"
                                >
                                  Reject
                                </button>
                              </>
                            ) : (
                              <span className={`px-2 py-1 rounded font-bold ${en.status === "Verified" ? "text-emerald-400" : "text-red-400"}`}>
                                {en.status}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {academicTab === "Academic Calendar" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 animate-fade-in text-xs font-sans">
                    <h4 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Campuses Year Schedule Calendar</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {calendarEntries.map((cal, idx) => (
                        <div key={idx} className="p-3 bg-black/40 border-l-4 border-l-purple-500 border border-white/5 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-wide text-amber-500 font-extrabold">{cal.type}</span>
                            <span className="block font-bold text-white text-[11.5px] mt-0.5">{cal.event}</span>
                            <span className="text-[10px] text-gray-500 mt-1 block">📅 Date: {cal.date}</span>
                          </div>
                          <button
                            onClick={() => triggerToast(`Add calendar sync event alert for ${cal.event}`)}
                            className="p-1 rounded bg-white/5 text-gray-400 hover:text-white"
                          >
                            📅
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 4: FEE MANAGEMENT ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "fees" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Fee Management Desk</h2>
                    <p className="text-xs text-gray-400 mt-1">Manage institutional fee grids, process direct invoices, audit dues, and configure payment APIs.</p>
                  </div>

                  <div className="flex bg-white/2 p-1 rounded-xl border border-white/5 font-sans text-xs">
                    {["Fee Setup Matrix", "Student Fee Status", "Payment Gateway Config"].map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFeeTab(tab)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                          feeTab === tab
                            ? "bg-[#8A2BE2] text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stat block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-xs">
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl">
                    <span className="text-[#9E9BA8] block">Total Collected to Date</span>
                    <span className="text-xl font-orbitron font-extrabold text-emerald-400 block mt-1.5">₹48.2 Lakhs</span>
                  </div>
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl">
                    <span className="text-[#9E9BA8] block">Pending Institutional Dues</span>
                    <span className="text-xl font-orbitron font-extrabold text-red-500 block mt-1.5">₹6.8 Lakhs</span>
                  </div>
                  <div className="p-4 bg-white/2 border border-white/5 rounded-2xl">
                    <span className="text-[#9E9BA8] block">Total Active Defaulters</span>
                    <span className="text-xl font-orbitron font-extrabold text-amber-500 block mt-1.5">84 Students</span>
                  </div>
                </div>

                {feeTab === "Fee Setup Matrix" && (
                  <div className="space-y-4 animate-fade-in text-left text-xs font-sans">
                    <div className="flex justify-between items-center">
                      <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-[#8A2BE2]">Terminal Fee Maps</h4>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            triggerToast("Core Invoice Engine boot initiated... Compiling student logs... Bulk invoices emailed to 1,247 active students! ✓");
                          }}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold uppercase tracking-wide cursor-pointer transition"
                        >
                          Generate Invoices
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddFeeForm(!showAddFeeForm)}
                          className="px-3.5 py-1.5 bg-[#8A2BE2] hover:bg-purple-600 text-white rounded-xl text-xs font-semibold cursor-pointer transition"
                        >
                          {showAddFeeForm ? "Hide Form" : "+ Add Structure"}
                        </button>
                      </div>
                    </div>

                    {showAddFeeForm && (
                      <form onSubmit={handleAddFeeSubmit} className="p-4 bg-purple-950/10 border border-purple-500/20 rounded-xl space-y-3 font-sans">
                        <h4 className="font-bold text-white uppercase text-[10px] tracking-wide text-purple-400">Add Course/Semester Fee Plan</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input type="text" placeholder="Branch e.g. CSE" className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white" value={newFee.branch} onChange={e => setNewFee(p => ({ ...p, branch: e.target.value }))} />
                          <input type="text" placeholder="Semester e.g. Sem IV" className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white" value={newFee.semester} onChange={e => setNewFee(p => ({ ...p, semester: e.target.value }))} />
                          <input type="number" placeholder="Tuition Fee amount" className="bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white" value={newFee.tuition} onChange={e => setNewFee(p => ({ ...p, tuition: Number(e.target.value) }))} />
                        </div>
                        <button type="submit" className="px-3.5 py-1.5 bg-purple-600 rounded font-bold text-white hover:bg-purple-500 transition">Save Structure</button>
                      </form>
                    )}

                    <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden font-sans">
                      <table className="w-full text-left">
                        <thead className="bg-[#120721]/60 font-mono text-[9px] uppercase tracking-wider text-purple-300">
                          <tr>
                            <th className="p-3 pl-5">Branch Group</th>
                            <th className="p-3">Semester</th>
                            <th className="p-3">Tuition Fee</th>
                            <th className="p-3">Hostel Charges</th>
                            <th className="p-3">Transit Route Charges</th>
                            <th className="p-3 pr-5">Total Sum</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                          {feeStructures.map((fee, i) => (
                            <tr key={i} className="hover:bg-white/[0.01]">
                              <td className="p-3 pl-5 font-bold text-white">{fee.branch}</td>
                              <td className="p-3">{fee.semester}</td>
                              <td className="p-3 font-mono">₹{fee.tuition.toLocaleString()}</td>
                              <td className="p-3 font-mono">₹{fee.hostel.toLocaleString()}</td>
                              <td className="p-3 font-mono">₹{fee.transport.toLocaleString()}</td>
                              <td className="p-3 pr-5 font-mono text-purple-400 font-extrabold">₹{(fee.tuition + fee.hostel + fee.transport).toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {feeTab === "Student Fee Status" && (
                  <div className="space-y-4 animate-fade-in text-left text-xs font-sans">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-purple-950/5 p-3 rounded-xl border border-white/5">
                      <div>
                        <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-[#8A2BE2]">Student Audit Ledger</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">Operate reminders or write off manual status entries.</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setShowOnlyDefaulters(!showOnlyDefaulters);
                            triggerToast(showOnlyDefaulters ? "Showing all ledger items" : "Filtered: displaying overdue > 30 days only");
                          }}
                          className={`px-3 py-1.5 rounded-lg font-bold border font-mono transition text-[10px] ${
                            showOnlyDefaulters 
                              ? "bg-amber-600/20 border-amber-500/40 text-amber-300"
                              : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                          }`}
                        >
                          ⚠️ {showOnlyDefaulters ? "Showing Overdue >30d (Active)" : "Show Overdue >30d Defaults Only"}
                        </button>
                        <button
                          onClick={() => triggerToast("Broadcasted billing reminders across all 84 defaulter portals! ✓")}
                          className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold transition"
                        >
                          Bulk Remind All
                        </button>
                      </div>
                    </div>

                    <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden font-sans">
                      <table className="w-full text-left">
                        <thead className="bg-[#120721]/60 font-mono text-[9px] uppercase tracking-wider text-purple-300">
                          <tr>
                            <th className="p-3 pl-5">Student / Roll Number</th>
                            <th className="p-3">Category Threshold</th>
                            <th className="p-3">Amount Due</th>
                            <th className="p-3">Current Status</th>
                            <th className="p-3 pr-5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                          {dueStudents
                            .filter(d => !showOnlyDefaulters || d.daysOverdue > 30)
                            .map((d, i) => (
                              <tr key={i} className="hover:bg-white/[0.01]">
                                <td className="p-3 pl-5">
                                  <span className="font-bold text-white block">{d.student}</span>
                                  <span className="text-[10px] text-gray-500 font-mono">{d.rollNo}</span>
                                </td>
                                <td className="p-3">
                                  <span className={`text-[10px] font-mono ${d.daysOverdue > 30 ? "text-red-400 font-extrabold" : "text-gray-400"}`}>
                                    Overdue {d.daysOverdue} Days
                                  </span>
                                </td>
                                <td className="p-3 font-mono text-purple-300 font-bold">{d.amount}</td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${d.daysOverdue > 30 ? "bg-red-950/40 text-red-400 border border-red-500/10" : "bg-amber-950 text-amber-500"}`}>
                                    {d.daysOverdue > 30 ? "Critical Default" : "Pending"}
                                  </span>
                                </td>
                                <td className="p-3 pr-5 text-right space-x-2">
                                  <button
                                    onClick={() => triggerToast(`Ecosystem billing reminder dispatch success for ${d.student} ✓`)}
                                    className="px-2.5 py-1 rounded border border-purple-500/35 text-purple-300 hover:bg-[#8A2BE2] hover:text-white transition-all text-[9.5px]"
                                  >
                                    Send Reminder
                                  </button>
                                  <button
                                    onClick={() => {
                                      setDueStudents(prev => prev.filter(student => student.id !== d.id));
                                      triggerToast(`Fee ledger reconciled! Marks ${d.student} as Paid. Verified deposit entry ✓`);
                                    }}
                                    className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold transition-all text-[9.5px]"
                                  >
                                    Mark Paid
                                  </button>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {feeTab === "Payment Gateway Config" && (
                  <div className="p-6 bg-[#110522]/40 border border-purple-500/20 rounded-2xl space-y-5 animate-fade-in text-xs text-left">
                    <div>
                      <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-[#8A2BE2]">Terminal Payment Gateway Infrastructure</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Directly synchronize ecosystem transactions with standard card payment APIs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-gray-300 font-bold uppercase text-[9px]">API Gateway Merchant ID</label>
                        <input
                          type="text"
                          value={gatewaySettings.merchantId}
                          onChange={e => setGatewaySettings(p => ({ ...p, merchantId: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white font-mono text-xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-300 font-bold uppercase text-[9px]">Active Provider Integration</label>
                        <select
                          value={gatewaySettings.provider}
                          onChange={e => setGatewaySettings(p => ({ ...p, provider: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs font-semibold"
                        >
                          <option value="Stripe">Stripe Premium Gateways</option>
                          <option value="Razorpay">Razorpay Unified Payments</option>
                          <option value="Paytm">Paytm Merchant API Key</option>
                        </select>
                      </div>

                      <div className="p-4 bg-purple-950/20 border border-purple-500/25 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-white font-bold block">Sandbox Dev Sandbox Mode</span>
                          <span className="text-[10px] text-gray-500 block">Routes transactions through artificial billing test cards.</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={gatewaySettings.sandbox}
                          onChange={e => setGatewaySettings(p => ({ ...p, sandbox: e.target.checked }))}
                          className="w-5 h-5 accent-purple-500 rounded border bg-[#110522] cursor-pointer"
                        />
                      </div>

                      <div className="p-4 bg-[#0a0212] border border-white/5 rounded-xl">
                        <span className="text-gray-400 uppercase text-[9px] block">Global Credentials Crypt state</span>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-mono text-emerald-400 font-bold">{gatewaySettings.apiKeyStatus}</span>
                          <button
                            onClick={() => triggerToast("API certificates successfully rotated and secured in IRIS Crypt! ✓")}
                            className="text-[9.5px] font-mono text-purple-400 underline hover:text-white"
                          >
                            Rotate Keys
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex justify-end">
                      <button
                        onClick={() => triggerToast("System settings saved! Re-established secure handshake with Payment Gateway APIs ✓")}
                        className="px-4 py-2 bg-[#8A2BE2] hover:bg-purple-600 text-white rounded-lg font-bold"
                      >
                        Save Configurations
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 5: FACULTY MANAGEMENT ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "faculty" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Faculty Management</h2>
                    <p className="text-xs text-gray-400 mt-1">Access professor details, active timetables, and approve leave requests.</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddFacultyForm(!showAddFacultyForm)}
                    className="px-4 py-2 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Register Faculty Profile
                  </button>
                </div>

                {showAddFacultyForm && (
                  <form onSubmit={handleAddFacultySubmit} className="p-5 bg-purple-950/15 border border-purple-500/20 rounded-2xl text-xs space-y-4 text-left animate-fade-in font-sans">
                    <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#8A2BE2]">New Faculty Entry</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Faculty Full Name</label>
                        <input
                          type="text" required placeholder="Dr. S. K. Bose" value={newFaculty.name}
                          onChange={e => setNewFaculty(p => ({ ...p, name: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium font-mono">Ecosystem Email</label>
                        <input
                          type="email" required placeholder="bose.sk@iris365.edu" value={newFaculty.email}
                          onChange={e => setNewFaculty(p => ({ ...p, email: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Department Code</label>
                        <select
                          value={newFaculty.dept}
                          onChange={e => setNewFaculty(p => ({ ...p, dept: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-[#9A9A9A]"
                        >
                          {["CSE", "ECE", "ME", "MBA"].map(deptCode => (
                            <option key={deptCode} value={deptCode}>{deptCode}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Designation Rank</label>
                        <input
                          type="text" placeholder="Associate Professor" value={newFaculty.designation}
                          onChange={e => setNewFaculty(p => ({ ...p, designation: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg font-bold">Save Profile</button>
                      <button type="button" onClick={() => setShowAddFacultyForm(false)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-400">Cancel</button>
                    </div>
                  </form>
                )}

                {/* FACULTY MEMBERS MATRIX */}
                <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden font-sans text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-[#120721]/60 font-mono text-[9px] uppercase tracking-wider text-purple-300">
                      <tr>
                        <th className="p-3 pl-5">Academician Profile</th>
                        <th className="p-3">Department Map</th>
                        <th className="p-3">Current Rank</th>
                        <th className="p-3">Taught Courses</th>
                        <th className="p-3">Ecosystem Attendance</th>
                        <th className="p-3 pr-5">Biometrics Clearance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {facultyMembers.map((fac, i) => (
                        <tr key={i}>
                          <td className="p-3 pl-5">
                            <span className="font-bold text-white block">{fac.name}</span>
                            <span className="text-[10px] text-gray-500 font-mono">{fac.email}</span>
                          </td>
                          <td className="p-3 font-semibold text-purple-300">{fac.dept}</td>
                          <td className="p-3">{fac.designation}</td>
                          <td className="p-3">
                            <div className="flex flex-wrap gap-1">
                              {fac.subjects.map((sub, sidx) => (
                                <span key={sidx} className="bg-white/5 border border-white/10 p-0.5 px-1.5 rounded text-[9px] font-mono text-gray-400">{sub}</span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 font-bold font-mono text-[11px]">{fac.attendance}% Lectures Logged</td>
                          <td className="p-3 pr-5 text-emerald-400 font-semibold">{fac.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* LEAVE APPLICATIONS */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 text-xs font-sans">
                  <h4 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Faculty Leave Applications Backlog</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {leaveRequests.map((lv, k) => (
                      <div key={k} className="p-3.5 bg-black/40 border border-white/5 border-l-4 border-l-purple-500 rounded-xl space-y-2">
                        <div className="flex justify-between items-center text-left">
                          <span className="font-bold text-white block">{lv.facultyName}</span>
                          <span className="text-[9px] font-mono bg-[#8A2BE2]/10 text-[#8A2BE2] px-2 py-0.5 rounded">{lv.type}</span>
                        </div>
                        <p className="text-gray-400 leading-snug">Dates: <span className="text-gray-200">{lv.dates}</span> <br /> Reason: "{lv.reason}"</p>
                        <div className="flex justify-end gap-2 font-mono text-[9px] pt-1">
                          <button
                            onClick={() => {
                              setLeaveRequests(prev => prev.filter(p => p.id !== lv.id));
                              triggerToast(`Leave request approved for ${lv.facultyName}`);
                            }}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-semibold rounded"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => {
                              setLeaveRequests(prev => prev.filter(p => p.id !== lv.id));
                              triggerToast(`Denied leave request of ${lv.facultyName}`);
                            }}
                            className="px-2.5 py-1 bg-red-950 text-red-400 rounded"
                          >
                            Deny
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 6: MODULE CONTROLS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "modules" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">IRIS Module Controls</h2>
                  <p className="text-xs text-gray-400 mt-1">Directly control system properties, fine metrics, and security gates across 10 operational modules.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "core", name: "Campus Core Config", icon: Landmark, desc: "Academic thresholds, attendance triggers", flag: "Core Engine" },
                    { id: "canteen", name: "Canteen Operational Config", icon: CreditCard, desc: "Tuckshop meal timings, fine bounds", flag: "E-Wallet" },
                    { id: "fitzone", name: "FitZone Wellness Configuration", icon: Search, desc: "Gym slot configurations, daily limitations", flag: "Scheduling" },
                    { id: "events", name: "Events Syndicate Settings", icon: Calendar, desc: "Capacity parameters, automatic certificates", flag: "Public Hub" },
                    { id: "hostel", name: "Hostel & Blocks Configurations", icon: Clock, desc: "Accommodation details, curfew pass clearances", flag: "Residential" },
                    { id: "library", name: "Library Circulation Config", icon: Landmark, desc: "Lending durations, late penalty indexing", flag: "Lending Logs" },
                    { id: "transport", name: "Transport Fleet Settings", icon: Landmark, desc: "Safety triggers, fleet routing metrics", flag: "Transit Maps" },
                    { id: "gate", name: "Lock Security Gate", icon: Landmark, desc: "Gate entrance timing parameters, alerts dispatcher", flag: "Gatekeeper" },
                    { id: "chatbot", name: "AI Chatbot Parameters", icon: Cpu, desc: "Virtual assistant defaults, faq mapping", flag: "IRIS AI" },
                    { id: "system", name: "System-wide Parameters", icon: Settings, desc: "Institution name presets, display themes", flag: "Full Shell" }
                  ].map(mod => {
                    const ModIcon = mod.icon;
                    return (
                      <div key={mod.id} className="p-4 bg-white/2 hover:border-[#8A2BE2]/30 border border-white/5 rounded-2xl flex items-center justify-between transition-all text-left">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-[#8A2BE2]/10 rounded-xl text-[#8A2BE2]">
                            <ModIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-wider text-purple-400 font-extrabold">{mod.flag}</span>
                            <h4 className="font-bold text-white text-xs mt-0.5">{mod.name}</h4>
                            <p className="text-[10px] text-gray-500 mt-1 leading-snug">{mod.desc}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveModuleConfig(mod.id)}
                          className="px-3 py-1.5 bg-[#8A2BE2]/20 hover:bg-[#8A2BE2] text-purple-300 hover:text-white transition-colors border border-purple-500/25 rounded-xl font-mono text-[10px] font-bold"
                        >
                          Configure
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* COLLAPSIBLE DETAILED PREVIEW CONFIGURATION PANEL */}
                {activeModuleConfig && (
                  <div className="p-5 bg-purple-950/15 border border-purple-500/20 rounded-2xl text-xs space-y-4 text-left animate-fade-in font-sans">
                    <div className="flex justify-between items-center">
                      <span className="text-xs uppercase font-orbitron font-extrabold text-[#8A2BE2]">
                        ⚙️ Adjust parameters: {activeModuleConfig.toUpperCase()} MODULE
                      </span>
                      <button onClick={() => setActiveModuleConfig(null)} className="p-1 rounded hover:bg-white/5">
                        <X className="w-4 h-4 text-gray-400 hover:text-white" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeModuleConfig === "core" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Academic Year</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.core.year} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, core: { ...p.core, year: e.target.value } }))} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Biometrics Attendance Threshold Alert</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.core.thresh} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, core: { ...p.core, thresh: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "canteen" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Operating Hours</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.canteen.hrs} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, canteen: { ...p.canteen, hrs: e.target.value } }))} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Daily Debit Wallet Limit (INR)</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.canteen.limit} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, canteen: { ...p.canteen, limit: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "fitzone" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Gym Capacity Limit</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.fitzone.cap} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, fitzone: { ...p.fitzone, cap: e.target.value } }))} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Duration Option Slots</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.fitzone.duration} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, fitzone: { ...p.fitzone, duration: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "events" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Max Event Reservation Seat</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.events.cap} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, events: { ...p.events, cap: e.target.value } }))} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Dynamic Leaderboard Engagement Point Trigger</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.events.points} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, events: { ...p.events, points: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "hostel" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Hostel Sharing Setup</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.hostel.share} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, hostel: { ...p.hostel, share: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "library" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium font-mono">Fine Index Multiplier per Overdue day (INR)</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.library.fine} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, library: { ...p.library, fine: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "transport" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Emergency Transport SOS Contact</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.transport.sos} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, transport: { ...p.transport, sos: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "gate" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Curfew Late Entrance Hour Limit</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.gate.late} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, gate: { ...p.gate, late: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "chatbot" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium font-mono">AI Virtual Assistant Welcome String</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.chatbot.welcome} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, chatbot: { ...p.chatbot, welcome: e.target.value } }))} />
                          </div>
                        </>
                      )}

                      {activeModuleConfig === "system" && (
                        <>
                          <div className="space-y-1">
                            <label className="text-gray-400 font-medium">Default Accent Label</label>
                            <input type="text" className="w-full bg-[#110522] border border-purple-500/20 rounded p-2 text-white" value={activeModuleSettings.system.inst} onChange={e => setActiveModuleSettings((p: any) => ({ ...p, system: { ...p.system, inst: e.target.value } }))} />
                          </div>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        triggerToast(`Module configuration parameters locked in securely! ✓`);
                        setActiveModuleConfig(null);
                      }}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg font-sans"
                    >
                      Save Configuration parameters
                    </button>
                  </div>
                )}

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 7: ANNOUNCEMENTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "announcements" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Compose Form */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4">
                  <h3 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2] tracking-widest">Compose Global Announcement Broadcast</h3>
                  
                  <form onSubmit={handleSendAnnouncement} className="space-y-3 text-xs font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-gray-400 font-medium">Category</label>
                        <select
                          value={newAnnouncement.category}
                          onChange={e => setNewAnnouncement(p => ({ ...p, category: e.target.value as any }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none"
                        >
                          <option value="Important">⚠️ Important</option>
                          <option value="General">📘 General</option>
                          <option value="Info">ℹ️ Info</option>
                        </select>
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-gray-400 font-medium">Announcement Headline</label>
                        <input
                          type="text" required placeholder="Academic Term Paper Extension"
                          value={newAnnouncement.title}
                          onChange={e => setNewAnnouncement(p => ({ ...p, title: e.target.value }))}
                          className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2 text-white outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-gray-400 font-medium">Detailed Message Text</label>
                      <textarea
                        required rows={3} placeholder="Compose detailed body text parameters of this broadcast..."
                        value={newAnnouncement.body}
                        onChange={e => setNewAnnouncement(p => ({ ...p, body: e.target.value }))}
                        className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white outline-none"
                      />
                    </div>

                    <div className="flex justify-between items-center bg-black/40 p-3 rounded-xl">
                      <label className="flex items-center gap-2 cursor-pointer text-[#8A2BE2] font-semibold">
                        <input
                          type="checkbox" defaultChecked
                          className="w-4 h-4 accent-[#8A2BE2]"
                        />
                        Send Push Alert To Parents also
                      </label>
                      <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] text-white font-bold rounded-xl flex items-center gap-2">
                        <Send className="w-3.5 h-3.5" />
                        Broadcast
                      </button>
                    </div>
                  </form>
                </div>

                {/* HISTORIC LOG LIST */}
                <div className="space-y-3.5">
                  <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-purple-400">Sent Announcements Log</h4>
                  {announcements.map((ann, idx) => (
                    <div key={idx} className="p-4 bg-white/2 border border-white/5 rounded-2xl text-left space-y-3 relative">
                      <span className={`absolute top-4 right-4 text-[8.5px] font-bold px-2 py-0.5 rounded ${
                        ann.category === "Important" ? "bg-red-950 text-red-400" : "bg-blue-950 text-blue-400"
                      }`}>
                        {ann.category}
                      </span>
                      <div>
                        <span className="text-[10px] text-gray-500 font-mono">📅 Broadcasted: {ann.sentDate} • Target: {ann.target}</span>
                        <h4 className="font-bold text-white text-sm mt-1 leading-snug">{ann.title}</h4>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">{ann.body}</p>
                      <div className="flex justify-between items-center pt-2 border-t border-white/5 font-mono text-[9.5px] text-gray-500">
                        <span>Dispatched successfully to: <strong className="text-purple-300 font-bold">{ann.recipientsCount} profiles</strong></span>
                        <button
                          onClick={() => {
                            setAnnouncements(prev => prev.filter(p => p.id !== ann.id));
                            triggerToast("Announcement deleted from institutional logs");
                          }}
                          className="text-red-400 font-medium hover:underline"
                        >
                          Revoke / Delete ✖
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 8: APPROVALS CENTER ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "approvals" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Ecosystem Approvals</h2>
                    <p className="text-xs text-gray-400 mt-1">Multi-role administrative clearance deck monitoring faculty leaves, fee waivers, module activations, and staff accounts.</p>
                  </div>

                  {/* Filter tabs */}
                  <div className="flex overflow-x-auto whitespace-nowrap gap-1.5 scrollbar-none font-sans text-xs">
                    {["All", "Faculty Leaves", "Fee Waivers (>₹5k)", "Module Activations", "Staff Accounts"].map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveApprovalsTab(tab)}
                        className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                          activeApprovalsTab === tab
                            ? "bg-[#8A2BE2] border-[#8A2BE2] text-white font-extrabold"
                            : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5">
                  {pendingApprovals
                    .filter(req => {
                      if (activeApprovalsTab === "All") return true;
                      if (activeApprovalsTab === "Faculty Leaves" && req.category === "Faculty Leave") return true;
                      if (activeApprovalsTab === "Fee Waivers (>₹5k)" && req.category === "Fee Waiver (>₹5,000)") return true;
                      if (activeApprovalsTab === "Module Activations" && req.category === "Module Activation") return true;
                      if (activeApprovalsTab === "Staff Accounts" && req.category === "Staff Account") return true;
                      return false;
                    })
                    .map((req, i) => (
                      <div key={i} className="p-4 bg-[#110522]/40 border border-white/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                        <div className="space-y-1.5">
                          <span className="p-1 px-2.5 text-[8.5px] rounded bg-[#8A2BE2]/10 text-[#8A2BE2] font-mono font-bold uppercase tracking-wider">
                            {req.category}
                          </span>
                          <h4 className="text-white text-sm font-bold leading-snug pt-0.5">{req.description}</h4>
                          <span className="text-[10px] text-gray-500 font-mono block">Submitted timestamp tracker: {req.timeAgo}</span>
                        </div>
                        <div className="flex gap-2 font-mono text-[10px] self-end sm:self-center">
                          <button
                            onClick={() => handleApprovePending(req.id, req.description, req.category)}
                            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-lg transition-transform"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleRejectPending(req.id, req.description)}
                            className="px-3.5 py-1.5 bg-red-950 border border-red-500/25 text-red-400 rounded-lg font-bold"
                          >
                            Reject with Reason
                          </button>
                        </div>
                      </div>
                    ))}
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 9: REPORTS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "reports" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Institutional Reports</h2>
                  <p className="text-xs text-gray-400 mt-1">Audit active institutional vectors, generate printable report cards, and run compliance checkers.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {staticReports.map((rep, idx) => (
                    <div key={idx} className="p-4 bg-white/2 hover:border-[#8A2BE2]/40 border border-white/5 rounded-2xl flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[11px] text-[#8A2BE2] block">📈 Compliance report</span>
                        <h4 className="font-bold text-white text-xs leading-snug">{rep.name}</h4>
                        <p className="text-[10px] text-gray-500 leading-relaxed font-sans">{rep.description}</p>
                      </div>

                      <div className="flex gap-2 font-mono text-[9px] pt-1 border-t border-white/5">
                        <button
                          onClick={() => {
                            setReportResultTab(rep.id);
                            triggerToast(`Compiling live analytical dataset: "${rep.name}"`);
                          }}
                          className="p-1.5 bg-[#8A2BE2]/20 hover:bg-[#8A2BE2] text-purple-300 hover:text-white rounded border border-purple-500/20 font-bold transition-transform cursor-pointer"
                        >
                          Generate List
                        </button>
                        <button onClick={() => triggerToast(`CSV file generated successfully! Downloading...`)} className="p-1.5 hover:underline text-gray-400">CSV</button>
                        <button onClick={() => triggerToast(`PDF file generated successfully! Downloading...`)} className="p-1.5 hover:underline text-gray-400">PDF</button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* INLINE REPORT GENERATOR OUTPUT */}
                {reportResultTab && (
                  <div className="p-5 bg-[#0A0216] border border-[#8A2BE2]/30 rounded-2xl space-y-4 text-xs font-sans text-left animate-fade-in relative z-10">
                    <div className="flex justify-between items-center border-b border-white/15 pb-2">
                      <span className="font-orbitron font-extrabold text-[#8A2BE2]">
                        📑 COMPILATION PREVIEW: {staticReports.find(r => r.id === reportResultTab)?.name.toUpperCase()}
                      </span>
                      <button onClick={() => setReportResultTab(null)} className="p-1 rounded hover:bg-white/5">
                        <X className="w-4 h-4 text-gray-400 hover:text-white" />
                      </button>
                    </div>

                    <div className="p-4 bg-white/2 border border-white/5 rounded-xl space-y-1 font-mono text-[11px] text-gray-300">
                      <p className="text-amber-500 font-bold">// Dynamic Ecosystem report compiler active state</p>
                      <p>Date-log range parameters: 01-Jun-2026 to 14-Jun-2026</p>
                      <p>Institutional record counts analyzed: 1,247 student logs</p>
                      <p>Operational status: Complete dataset validated. No anomalies detected.</p>
                      <br />
                      <p className="text-[#8A2BE2]">Result codes: [SUCCESS 200 OK]</p>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 10: AUDIT LOGS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "audit" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">Audit Logs</h2>
                    <p className="text-xs text-gray-400 mt-1">Real-time system transaction logs tracking logins, deletions, parameter edits, and clearances.</p>
                  </div>

                  <button
                    onClick={() => triggerToast(`Successful CSV mirror download of audit dataset! ✓`)}
                    className="px-4 py-2 border border-white/10 text-gray-300 hover:text-white rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <FileDown className="w-4 h-4 text-purple-400" />
                    Export Log
                  </button>
                </div>

                {/* Audit filter logs */}
                <div className="p-4 bg-white/2 border border-white/5 rounded-2xl flex flex-col sm:flex-row gap-3 text-xs font-sans">
                  <div className="flex-1 flex gap-2">
                    <div className="space-y-1 flex-1">
                      <label className="text-gray-500 text-[9.5px] uppercase font-mono block">Module Sector</label>
                      <select
                        value={auditLogFilter.module}
                        onChange={e => setAuditLogFilter(p => ({ ...p, module: e.target.value }))}
                        className="w-full bg-[#110522] border border-white/10 rounded p-1.5 text-white"
                      >
                        <option value="All">All Modules</option>
                        <option value="Gate">Gate Passes</option>
                        <option value="Faculty">Faculty Directory</option>
                        <option value="Canteen">Canteen meal</option>
                        <option value="Core">Campus Core System</option>
                      </select>
                    </div>

                    <div className="space-y-1 flex-1">
                      <label className="text-gray-500 text-[9.5px] uppercase font-mono block">Action Category</label>
                      <select
                        value={auditLogFilter.action}
                        onChange={e => setAuditLogFilter(p => ({ ...p, action: e.target.value }))}
                        className="w-full bg-[#110522] border border-[#ffffff]/10 rounded p-1.5 text-white"
                      >
                        <option value="All">All Actions</option>
                        <option value="Create">Create (POST)</option>
                        <option value="Approve">Approve (PUT)</option>
                        <option value="Update">Update (PATCH)</option>
                        <option value="Login">Login authentication</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* LOOPS AUDIT LOGS GRAPHIC */}
                <div className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden font-sans text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-[#120721]/60 font-mono text-[9px] uppercase tracking-wider text-purple-300">
                      <tr>
                        <th className="p-3 pl-5">Log Date & Time</th>
                        <th className="p-3">User Email info</th>
                        <th className="p-3">Sector</th>
                        <th className="p-3">Action code</th>
                        <th className="p-3">Description transaction</th>
                        <th className="p-3 pr-5">Client IP address</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300 font-mono text-[10.5px]">
                      {auditLogs
                        .filter(log => {
                          if (auditLogFilter.module !== "All" && log.module !== auditLogFilter.module) return false;
                          if (auditLogFilter.action !== "All" && log.action !== auditLogFilter.action) return false;
                          return true;
                        })
                        .map((log, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.01]">
                            <td className="p-3 pl-5 text-gray-500">{log.timestamp}</td>
                            <td className="p-3 font-semibold text-white">{log.user}</td>
                            <td className="p-3 text-purple-400 font-bold">{log.module}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                                log.action === "Create" ? "bg-emerald-950 text-emerald-400" :
                                log.action === "Approve" ? "bg-teal-950 text-teal-400" :
                                log.action === "Delete" ? "bg-red-950 text-red-400" : "bg-purple-950 text-purple-400"
                              }`}>
                                {log.action}
                              </span>
                            </td>
                            <td className="p-3 text-gray-400">{log.details}</td>
                            <td className="p-3 pr-5 text-gray-600">{log.ip}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 11: SYSTEM SETTINGS ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "settings" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">System Settings</h2>
                    <p className="text-xs text-gray-400 mt-1">Ecosystem preferences, SMS gateways, security constraints, and data backups.</p>
                  </div>

                  <div className="flex bg-white/2 p-1 rounded-xl border border-white/5 font-sans text-xs overflow-x-auto whitespace-nowrap">
                    {["General", "Notifications", "Account & Appearance", "Security", "Integrations", "Backup"].map(tab => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSettingsTab(tab)}
                        className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                          settingsTab === tab
                            ? "bg-[#8A2BE2] text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* INNER CONFIGS NESTED */}
                {settingsTab === "Account & Appearance" && (
                  <div className="p-6 bg-white/2 border border-white/5 rounded-2xl text-left space-y-6 text-xs font-sans animate-fade-in">
                    <div>
                      <h3 className="font-orbitron font-bold text-sm uppercase text-[#8A2BE2]">Visual & Console Preferences</h3>
                      <p className="text-gray-400 text-[11px] mt-0.5">Toggle interface themes and manage secure account authorization.</p>
                    </div>

                    {/* Dark/Light mode switch */}
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="font-bold text-white block text-sm">Visual Theme Mode</span>
                        <span className="text-gray-400 text-[11px]">Select your preferred interface viewing style.</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setTheme("dark")}
                          className={`px-4 py-2 font-mono font-bold uppercase rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                            theme === "dark" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                          }`}
                        >
                          <Moon className="w-3.5 h-3.5" /> Dark Mode
                        </button>
                        <button
                          type="button"
                          onClick={() => setTheme("light")}
                          className={`px-4 py-2 font-mono font-bold uppercase rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                            theme === "light" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                          }`}
                        >
                          <Sun className="w-3.5 h-3.5" /> Light Mode
                        </button>
                      </div>
                    </div>

                    {/* Password change option */}
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-4">
                      <div>
                        <span className="font-bold text-white block text-sm">Change console password</span>
                        <span className="text-gray-400 text-[11px]">Deploy security tokens after credential update.</span>
                      </div>

                      {passwordError && (
                        <div className="p-3 bg-red-950/20 border border-red-500/30 rounded-lg text-red-300 font-mono text-[11px]">
                          {passwordError}
                        </div>
                      )}
                      {passwordSuccess && (
                        <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-lg text-emerald-300 font-mono text-[11px]">
                          {passwordSuccess}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Old Password</label>
                          <input
                            type="password"
                            placeholder="Current Password"
                            value={oldPasswordInput}
                            onChange={e => setOldPasswordInput(e.target.value)}
                            className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white outline-none font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                          <input
                            type="password"
                            placeholder="New Password"
                            value={newPasswordInput}
                            onChange={e => setNewPasswordInput(e.target.value)}
                            className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white outline-none font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                          <input
                            type="password"
                            placeholder="Confirm New Password"
                            value={confirmPasswordInput}
                            onChange={e => setConfirmPasswordInput(e.target.value)}
                            className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white outline-none font-mono"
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
                          setPasswordSuccess("Ecosystem authority token successfully redeployed ✓");
                          setPasswordError("");
                          setOldPasswordInput("");
                          setNewPasswordInput("");
                          setConfirmPasswordInput("");
                        }}
                        className="px-4 py-2 bg-[#8A2BE2] hover:bg-[#9D4EDD] text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer"
                      >
                        REKEY CREDENTIALS
                      </button>
                    </div>

                    {/* Log out option */}
                    <div className="p-4 bg-red-950/15 border border-red-500/10 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="font-bold text-red-400 block text-sm">Terminate Active Session</span>
                        <span className="text-gray-400 text-[11px]">Logout safely and flush terminal temporary states.</span>
                      </div>
                      <button
                        type="button"
                        onClick={onLogout}
                        className="px-5 py-2.5 bg-red-950/30 border border-red-500/30 hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-600 text-red-200 hover:text-white rounded-lg font-mono font-bold uppercase transition-all cursor-pointer"
                      >
                        Disconnect Terminal
                      </button>
                    </div>
                  </div>
                )}

                {settingsTab === "General" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 text-xs font-sans animate-fade-in">
                    <h3 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">General Presets</h3>
                    
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-gray-400 font-medium">Institution Name</label>
                        <input
                          type="text"
                          value={generalInst}
                          onChange={e => setGeneralInst(e.target.value)}
                          className="w-full max-w-md bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-400 font-medium font-mono">System-wide Language</label>
                        <select className="bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-[#AEAEAE]">
                          <option>English US (Default)</option>
                          <option>Hindi (Localized)</option>
                        </select>
                      </div>

                      <button
                        onClick={() => triggerToast("General settings variables compiled successfully! ✓")}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg"
                      >
                        Save Configuration Variables
                      </button>
                    </div>
                  </div>
                )}

                {settingsTab === "Notifications" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 text-xs font-sans animate-fade-in">
                    <h3 className="font-orbitron font-bold text-xs text-[#8A2BE2]">SMS Dispatch & Alerts Dispatcher</h3>
                    
                    <div className="space-y-4">
                      {[
                        { label: "Attendance alerts to parents", desc: "Instantly dispatch warning notifications via SMS parameters once attendance rates drop below 75%" },
                        { label: "Automatic billing due logs reminder SMS dispatcher", desc: "Publish digital due reports to parent mobile endpoints automatically" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-xl text-left">
                          <div className="max-w-md">
                            <span className="font-bold text-white block">{item.label}</span>
                            <span className="text-[10px] text-gray-500 block leading-tight mt-1">{item.desc}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setNotifGateNotify(!notifGateNotify);
                              triggerToast("Updated SMS dispatcher active state!");
                            }}
                            className={`p-1.5 rounded-lg border font-mono font-bold text-[10px] ${
                              notifGateNotify ? "bg-emerald-950 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-gray-500 border-white/10"
                            }`}
                          >
                            {notifGateNotify ? "ACTIVE ON" : "PAUSED OFF"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {settingsTab === "Security" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 text-xs font-sans animate-fade-in">
                    <h3 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Authentication constraints</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-black/40 border border-white/5 rounded-xl">
                        <div>
                          <span className="font-bold text-white block">Multi-Factor Authentication (MFA) Verification</span>
                          <span className="text-gray-500 text-[10px]">Require digital access tokens on login logins for Admin/Staff level</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSecurityMfa(!securityMfa);
                            triggerToast("Dual authenticating gate altered!");
                          }}
                          className={`p-1.5 rounded-lg border font-mono font-bold text-[10px] ${
                            securityMfa ? "bg-emerald-950 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-gray-500 border-white/10"
                          }`}
                        >
                          {securityMfa ? "MANDATORY" : "OPTIONAL"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {settingsTab === "Integrations" && (
                  <div className="p-5 bg-white/2 border border-white/5 rounded-2xl text-left space-y-4 text-xs font-sans animate-fade-in">
                    <h3 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">SMS & API Gateway Indexes</h3>
                    
                    <div className="space-y-3.5">
                      {[
                        { name: "Twilio SMS Gateway API", role: "Broker", state: "Active Connected", color: "text-emerald-400" },
                        { name: "Smtp Mail System Broker", role: "Mail Server", state: "Active Connected", color: "text-emerald-400" },
                        { name: "Razorpay Sandbox payment engine", role: "Secured Checkout", state: "Active Connected", color: "text-emerald-400" }
                      ].map((gate, idx) => (
                        <div key={idx} className="p-3 bg-[#110522]/30 border border-white/10 rounded-xl flex items-center justify-between text-left">
                          <div>
                            <span className="font-bold text-white block">{gate.name}</span>
                            <span className="text-[10px] text-gray-400 font-mono mt-0.5">Integration: {gate.role}</span>
                          </div>
                          <span className={`text-[10px] font-mono font-bold uppercase ${gate.color}`}>{gate.state}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {settingsTab === "Backup" && (
                  <div className="p-5 bg-white/2 border border-[#ffffff]/5 rounded-2xl text-left space-y-4 text-xs font-sans animate-fade-in">
                    <div className="flex justify-between items-center text-left">
                      <div>
                        <h3 className="font-orbitron font-bold text-xs uppercase text-[#8A2BE2]">Cloud Mirror Backup</h3>
                        <p className="text-gray-500 text-[10.5px]">Direct compile, encrypt, and save full database transaction parameters</p>
                      </div>
                      <button
                        onClick={handleTriggerBackup}
                        className="px-4 py-2 bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:scale-105 transition-transform text-white font-bold rounded-xl"
                      >
                        ⚡ Run Standalone Backup Now
                      </button>
                    </div>

                    <div className="bg-black/40 border border-white/5 rounded-xl p-4 space-y-3">
                      <span className="font-mono text-purple-400 text-[10.5px] uppercase font-bold tracking-wider">Historical Logs Backups</span>
                      <div className="space-y-2.5">
                        {backups.map((bk, i) => (
                          <div key={i} className="flex justify-between font-mono text-[10px] text-gray-400 border-b border-white/5 pb-2">
                            <span>📅 Record Time: {bk.date}</span>
                            <span>Scale: {bk.size}</span>
                            <span className="text-emerald-400 font-extrabold">{bk.status} ✓</span>
                          </div>
                        ))}
                      </div>
                    </div>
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
