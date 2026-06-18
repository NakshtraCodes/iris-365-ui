import React, { useState } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Calendar, CheckSquare, BookOpen, Clock, FileText, CheckCircle, Download,
  Trash2, Plus, FileUp, Video, Link, FileSpreadsheet, Edit3, Save, Users,
  Check, Send, ShieldAlert, AlertTriangle, ArrowLeft, ArrowRight, CornerDownLeft,
  Briefcase, Award, GraduationCap, MapPin, Phone, Mail, User, Shield, ChevronLeft,
  ChevronRight, LogOut, Sun, Moon, Sparkles, MessageSquare, Megaphone, CheckCircle2, Settings
} from "lucide-react";

interface FacultyDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

// Custom Badge Utility
const SectionBadge = ({ label, color = "purple" }: { label: string; color?: string }) => {
  const colors: Record<string, string> = {
    purple: "bg-[#8A2BE2]/10 text-purple-300 border-[#8A2BE2]/20",
    green: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    orange: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    blue: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    red: "bg-rose-500/10 text-rose-300 border-rose-500/20"
  };
  return (
    <span className={`px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded border ${colors[color] || colors.purple}`}>
      {label}
    </span>
  );
};

export default function FacultyDashboard({ userEmail, theme, setTheme, onLogout }: FacultyDashboardProps) {
  // Navigation State
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Global Dynamic Stats State
  const [avgAttendance, setAvgAttendance] = useState<number>(87);
  const [noticesCount, setNoticesCount] = useState<number>(3);
  const [pendingGradingCount, setPendingGradingCount] = useState<number>(12);

  // Global Toast Notification State
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });
  const triggerToast = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  // Section 2 Roster Modal/Open State
  const [expandedClassRoster, setExpandedClassRoster] = useState<string | null>(null);

  // Section 3 Attendance States
  const [selectedAttendanceClass, setSelectedAttendanceClass] = useState<string>("Compiler Design (CSE-402)");
  const [attendanceDate, setAttendanceDate] = useState<string>("2026-06-14");
  const [attendanceStudents, setAttendanceStudents] = useState([
    { roll: "CS22B1001", name: "Aarav Sharma", status: "Present" },
    { roll: "CS22B1002", name: "Aarushi Mehta", status: "Present" },
    { roll: "CS22B1003", name: "Vikram Sen", status: "Absent" },
    { roll: "CS22B1004", name: "David Miller", status: "Present" },
    { roll: "CS22B1005", name: "Elena Rostova", status: "Present" },
    { roll: "CS22B1006", name: "Rahul Deshmukh", status: "Present" },
    { roll: "CS22B1007", name: "Sneha Reddy", status: "Present" },
    { roll: "CS22B1008", name: "Tanya Kapoor", status: "Absent" },
  ]);
  const [attendanceHistory, setAttendanceHistory] = useState([
    { date: "June 12", class: "Compiler Design", present: 34, absent: 4, percent: "89%" },
    { date: "June 11", class: "Data Structures", present: 39, absent: 3, percent: "92%" },
    { date: "June 10", class: "Artificial Intelligence", present: 31, absent: 4, percent: "88%" },
    { date: "June 09", class: "Social Networks", present: 35, absent: 5, percent: "87%" },
    { date: "June 08", class: "Compiler Design", present: 32, absent: 6, percent: "84%" },
  ]);

  const handleToggleAttendance = (roll: string) => {
    setAttendanceStudents(prev =>
      prev.map(s => (s.roll === roll ? { ...s, status: s.status === "Present" ? "Absent" : "Present" } : s))
    );
  };

  const handleMarkAllPresent = () => {
    setAttendanceStudents(prev => prev.map(s => ({ ...s, status: "Present" })));
    triggerToast("All students marked Present");
  };

  const handleSubmitAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    const presentCount = attendanceStudents.filter(s => s.status === "Present").length;
    const absentCount = attendanceStudents.filter(s => s.status === "Absent").length;
    const percent = Math.round((presentCount / attendanceStudents.length) * 100);

    // Update stats
    setAvgAttendance(prev => Math.round((prev + percent) / 2));

    // Append history
    const classShort = selectedAttendanceClass.split(" (")[0];
    const newRecord = {
      date: "June 14",
      class: classShort,
      present: presentCount + 28, // Scaled for mock 38 size representation
      absent: absentCount + 2,
      percent: `${percent}%`
    };
    setAttendanceHistory(prev => [newRecord, ...prev]);
    triggerToast("Attendance submitted successfully ✓");
  };

  // Section 4 Course Materials States
  const [showUploadMaterial, setShowUploadMaterial] = useState<boolean>(false);
  const [selectedMaterialSubject, setSelectedMaterialSubject] = useState<string>("Compiler Design");
  const [materialTitle, setMaterialTitle] = useState<string>("");
  const [materialType, setMaterialType] = useState<string>("Notes");
  const [materialLinkUrl, setMaterialLinkUrl] = useState<string>("");
  const [coursesMaterials, setCoursesMaterials] = useState([
    { id: 1, title: "compiler_design_unit1.pdf", type: "PDF", subject: "Compiler Design", date: "June 10, 2026", downloads: 38 },
    { id: 2, title: "neural_networks_slides.ppt", type: "PPT", subject: "Artificial Intelligence", date: "June 08, 2026", downloads: 72 },
    { id: 3, title: "parsing_algorithms_lecture.mp4", type: "Video", subject: "Compiler Design", date: "June 05, 2026", downloads: 45 },
    { id: 4, title: "big_o_notation_reference.html", type: "Link", subject: "Data Structures", date: "June 04, 2026", downloads: 61 },
    { id: 5, title: "social_graphs_primer.pdf", type: "PDF", subject: "Social Networks", date: "June 02, 2026", downloads: 22 },
    { id: 6, title: "heap_sort_explained.txt", type: "Notes", subject: "Data Structures", date: "May 28, 2026", downloads: 83 },
  ]);

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialTitle.trim()) {
      triggerToast("Please provide a title");
      return;
    }
    const newMat = {
      id: Date.now(),
      title: materialTitle.endsWith(".pdf") || materialType !== "PDF" ? materialTitle : `${materialTitle}.pdf`,
      type: materialType,
      subject: selectedMaterialSubject,
      date: "Today",
      downloads: 0
    };
    setCoursesMaterials(prev => [newMat, ...prev]);
    setMaterialTitle("");
    setMaterialLinkUrl("");
    setShowUploadMaterial(false);
    triggerToast("Course material uploaded successfully");
  };

  const handleDeleteMaterial = (id: number) => {
    setCoursesMaterials(prev => prev.filter(m => m.id !== id));
    triggerToast("Material deleted");
  };

  // Section 5 Assignments & Quizzes States
  const [assignmentTab, setAssignmentTab] = useState<"active" | "drafts" | "past">("active");
  const [showCreateAssignment, setShowCreateAssignment] = useState<boolean>(false);
  const [newAsgnType, setNewAsgnType] = useState<"Assignment" | "Quiz">("Assignment");
  const [newAsgnTitle, setNewAsgnTitle] = useState<string>("");
  const [newAsgnSubject, setNewAsgnSubject] = useState<string>("Compiler Design");
  const [newAsgnDesc, setNewAsgnDesc] = useState<string>("");
  const [newAsgnDueDate, setNewAsgnDueDate] = useState<string>("2026-06-20");
  const [newAsgnTotalMarks, setNewAsgnTotalMarks] = useState<number>(100);
  
  // Quiz Question builder block
  const [quizQuestions, setQuizQuestions] = useState<Array<{ question: string; options: string[]; answer: string }>>([
    { question: "What is compiler parsing lookup runtime complexity?", options: ["O(1)", "O(log n)", "O(n)", "Depends on Grammar"], answer: "Depends on Grammar" }
  ]);
  const [newQuizQuestionText, setNewQuizQuestionText] = useState("");
  const [newQuizOptions, setNewQuizOptions] = useState(["", "", "", ""]);
  const [newQuizCorrect, setNewQuizCorrect] = useState("0");

  // Assignment List state
  const [assignments, setAssignments] = useState([
    { id: 101, title: "Parsing Algorithms Unit 2", subject: "Compiler Design", due: "June 18, 2026", status: "active", submissions: "24/38", total: 38 },
    { id: 102, title: "Social Net Graph Propagation Quiz", subject: "Social Networks", due: "June 20, 2026", status: "active", submissions: "18/40", total: 40 },
    { id: 103, title: "B-Trees Recursive Structuring", subject: "Data Structures", due: "June 22, 2026", status: "active", submissions: "30/42", total: 42 },
    { id: 104, title: "Finite State Automata PDF draft", subject: "Compiler Design", due: "June 30, 2026", status: "drafts", submissions: "0/38", total: 38 },
    { id: 105, title: "Asymptotic Array Limits Midterm", subject: "Data Structures", due: "June 05, 2026", status: "past", submissions: "41/42", total: 42 }
  ]);

  const [activeSubmissionsViewId, setActiveSubmissionsViewId] = useState<number | null>(null);
  const [gradingStudentRoll, setGradingStudentRoll] = useState<string | null>(null);
  const [gradingMarks, setGradingMarks] = useState<string>("");
  const [gradingFeedback, setGradingFeedback] = useState<string>("");

  const [sampleSubmissions, setSampleSubmissions] = useState([
    { name: "Rahul Deshmukh", roll: "CS22B1006", date: "June 12, 2026", status: "Pending", marks: "", feedback: "" },
    { name: "Aarushi Mehta", roll: "CS22B1002", date: "June 11, 2026", status: "Graded", marks: "92", feedback: "Excellent architectural layout!" },
    { name: "David Miller", roll: "CS22B1004", date: "June 11, 2026", status: "Pending", marks: "", feedback: "" },
    { name: "Elena Rostova", roll: "CS22B1005", date: "June 10, 2026", status: "Graded", marks: "85", feedback: "Good, note the syntax optimization limits." }
  ]);

  const handleAddQuestion = () => {
    if (!newQuizQuestionText.trim()) return;
    const correctAns = newQuizOptions[parseInt(newQuizCorrect)] || newQuizOptions[0];
    setQuizQuestions(prev => [...prev, {
      question: newQuizQuestionText,
      options: [...newQuizOptions],
      answer: correctAns
    }]);
    setNewQuizQuestionText("");
    setNewQuizOptions(["", "", "", ""]);
    triggerToast("Quiz question added to list");
  };

  const handleCreateAssignment = (publishStatus: "active" | "drafts") => {
    if (!newAsgnTitle.trim()) {
      triggerToast("Please provide a title");
      return;
    }
    const newAsgItem = {
      id: Date.now(),
      title: newAsgnTitle,
      subject: newAsgnSubject,
      due: newAsgnDueDate,
      status: publishStatus,
      submissions: `0/${newAsgnSubject === "Compiler Design" ? 38 : 40}`,
      total: newAsgnSubject === "Compiler Design" ? 38 : 40
    };
    setAssignments(prev => [newAsgItem, ...prev]);
    setNewAsgnTitle("");
    setNewAsgnDesc("");
    setQuizQuestions([]);
    setShowCreateAssignment(false);
    triggerToast(`Ecosystem entry saved as ${publishStatus === "active" ? "Published Alert" : "Draft"}`);
  };

  const handleSaveStudentGrade = (e: React.FormEvent) => {
    e.preventDefault();
    setSampleSubmissions(prev =>
      prev.map(sub => (sub.roll === gradingStudentRoll ? { ...sub, status: "Graded", marks: gradingMarks, feedback: gradingFeedback } : sub))
    );
    setPendingGradingCount(prev => Math.max(0, prev - 1));
    setGradingStudentRoll(null);
    setGradingMarks("");
    setGradingFeedback("");
    triggerToast("Grade score updated in registries ✓");
  };

  // Section 6 Gradebook States
  const [gradebookClass, setGradebookClass] = useState<string>("Compiler Design (CSE-402)");
  const [gradebookExam, setGradebookExam] = useState<string>("Quiz 2");
  const [gradebookStudents, setGradebookStudents] = useState([
    { roll: "CS22B1001", name: "Aarav Sharma", score: "88" },
    { roll: "CS22B1002", name: "Aarushi Mehta", score: "94" },
    { roll: "CS22B1003", name: "Vikram Sen", score: "45" },
    { roll: "CS22B1004", name: "David Miller", score: "82" },
    { roll: "CS22B1005", name: "Elena Rostova", score: "74" },
    { roll: "CS22B1006", name: "Rahul Deshmukh", score: "62" },
    { roll: "CS22B1007", name: "Sneha Reddy", score: "90" },
    { roll: "CS22B1008", name: "Tanya Kapoor", score: "78" },
  ]);

  const handleScoreChange = (roll: string, newVal: string) => {
    setGradebookStudents(prev =>
      prev.map(s => (s.roll === roll ? { ...s, score: newVal } : s))
    );
  };

  const calculateGradeLetter = (scoreStr: string) => {
    const num = parseFloat(scoreStr);
    if (isNaN(num)) return "--";
    if (num >= 90) return "A";
    if (num >= 80) return "B";
    if (num >= 70) return "C";
    if (num >= 60) return "D";
    return "F";
  };

  const handleSaveAllGradebookMarks = () => {
    triggerToast("All class exam marks recorded in the school registry");
  };

  // Section 7 Leave System States
  const [showApplyLeave, setShowApplyLeave] = useState<boolean>(false);
  const [leaveType, setLeaveType] = useState<string>("Casual Leaving");
  const [leaveFrom, setLeaveFrom] = useState<string>("2026-06-25");
  const [leaveTo, setLeaveTo] = useState<string>("2026-06-26");
  const [leaveReason, setLeaveReason] = useState<string>("");
  const [leaveRequests, setLeaveRequests] = useState([
    { from: "2026-06-25", to: "2026-06-26", type: "Casual Leaving", reason: "Personal family event relocation", status: "Pending", remark: "--" },
    { from: "2026-05-10", to: "2026-05-11", type: "Medical Leaving", reason: "Standard checkup & rest advice", status: "Approved", remark: "Get well soon." },
    { from: "2026-04-12", to: "2026-04-12", type: "Other Leaving", reason: "External thesis panel representative board", status: "Approved", remark: "Board duty letter attached" }
  ]);

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason.trim()) {
      triggerToast("Please provide a reason");
      return;
    }
    const newReq = {
      from: leaveFrom,
      to: leaveTo,
      type: leaveType,
      reason: leaveReason,
      status: "Pending",
      remark: "--"
    };
    setLeaveRequests(prev => [newReq, ...prev]);
    setLeaveReason("");
    setShowApplyLeave(false);
    triggerToast("Leave application filed with Registrar Admin ✓");
  };

  // Section 8 Announcement States
  const [announceClass, setAnnounceClass] = useState<string>("All My Classes");
  const [announceTitle, setAnnounceTitle] = useState<string>("");
  const [announceMsg, setAnnounceMsg] = useState<string>("");
  const [announcePriority, setAnnouncePriority] = useState<"Normal" | "Important">("Normal");
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: "Compiler Design Lab Viva rescheduled", target: "Compiler Design", date: "June 12", priority: "Important", text: "Please be aware that our lab validation viva scheduled for June 15 is moved to June 16, 02:00 PM due to external audits." },
    { id: 2, title: "Unit 3 materials uploaded online", target: "Data Structures", date: "June 10", priority: "Normal", text: "I have uploaded the whole set of slides and past examination keys for standard red-black tree trees rotation inside the Course Materials hub." },
    { id: 3, title: "No class tomorrow (Faculty board summit)", target: "All My Classes", date: "June 08", priority: "Normal", text: "Dear students, there won't be any physical course lectures tomorrow as I am attending the scientific board of review panel." }
  ]);

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announceTitle.trim() || !announceMsg.trim()) {
      triggerToast("Please fill all required announcement fields");
      return;
    }
    const newAnn = {
      id: Date.now(),
      title: announceTitle,
      target: announceClass,
      date: "Today",
      priority: announcePriority,
      text: announceMsg
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    setNoticesCount(prev => prev + 1);
    setAnnounceTitle("");
    setAnnounceMsg("");
    triggerToast("Announcement broadcasted successfully to student dashboards!");
  };

  return (
    <div className="relative min-h-screen bg-[#060010] text-[#E2E8F0] font-sans flex flex-col z-30 selection:bg-purple-600/30">
      
      {/* TOP HEADER STATUS BAR (56px) */}
      <header className="h-14 border-b border-white/8 bg-[#0D0020]/80 backdrop-blur-md z-[60] px-4 md:px-6 flex items-center justify-between sticky top-0">
        <div className="flex items-center gap-3">
          <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
          <div>
            <span className="font-orbitron font-extrabold text-[#E2E8F0] tracking-wider text-sm md:text-[1rem] flex items-center gap-1.5 leading-none">
              IRIS <span className="bg-gradient-to-r from-purple-400 to-[#8A2BE2] bg-clip-text text-transparent font-black">365</span>
              <span className="text-[10px] font-mono text-gray-400 px-2.5 py-0.5 rounded-full border border-white/8 bg-white/2 ml-1">
                Faculty Portal
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4 font-mono text-xs">
          <div className="hidden lg:block text-right">
            <span className="block text-[8px] uppercase tracking-widest text-gray-500 font-bold">Authorized Coordinator</span>
            <span className="block text-[10.5px] font-semibold text-purple-300">{userEmail}</span>
          </div>
        </div>
      </header>

      {/* BODY CONTENT CONTAINER (Sidebar + Right Scroll Viewport) */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        
        {/* MOBILE BOTTOM / TOP NAV TAB-SELECTOR (mobile only, visible when width < 768px) */}
        <div className="flex md:hidden bg-[#0A0019] border-b border-white/8 p-2 overflow-x-auto whitespace-nowrap gap-1 z-50 scrollbar-none sticky top-14">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "classes", label: "My Classes" },
            { id: "attendance", label: "Attendance" },
            { id: "materials", label: "Materials" },
            { id: "assignments", label: "Assignments" },
            { id: "gradebook", label: "Gradebook" },
            { id: "leave", label: "Leave Requests" },
            { id: "announcements", label: "Notices" },
            { id: "profile", label: "My Profile" },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeSection === item.id 
                  ? "bg-[#8A2BE2] border-[#8A2BE2] text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* LEFT COMPLIANT SIDEBAR (220px to 64px, hidden on mobile) */}
        <aside 
          className={`hidden md:flex flex-col border-r border-[#ffffff]/8 bg-[#060012]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[240px]" : "w-[68px]"
          }`}
        >
          {/* Collapse/Expand tab button */}
          <button 
            type="button"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0E011E] border border-white/8 flex items-center justify-center hover:bg-[#8A2BE2] hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Navigation Menu */}
          <nav className="flex-1 py-6 px-3 space-y-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: CheckCircle2 },
              { id: "classes", label: "My Classes", icon: BookOpen },
              { id: "attendance", label: "Attendance", icon: Users },
              { id: "materials", label: "Course Materials", icon: FileUp },
              { id: "assignments", label: "Assignments & Quizzes", icon: CheckSquare },
              { id: "gradebook", label: "Gradebook", icon: FileSpreadsheet },
              { id: "leave", label: "Leave & Attendance", icon: Calendar },
              { id: "announcements", label: "Announcements", icon: Megaphone },
              { id: "profile", label: "Profile", icon: User },
              { id: "settings", label: "Settings", icon: Settings }
            ].map(item => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                    isActive 
                      ? "bg-[#8A2BE2]/20 text-[#E2E8F0] border border-purple-500/20 font-bold" 
                      : "text-gray-400 hover:text-[#E2E8F0] hover:bg-white/2 border border-transparent"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? "text-purple-400" : "text-gray-400"}`} />
                  {sidebarExpanded && <span className="truncate">{item.label}</span>}
                  
                  {/* Anchor Active Left Tag */}
                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3.5px] bg-[#8A2BE2] rounded-r-md" />
                  )}

                  {/* Tooltip on Collapsed */}
                  {!sidebarExpanded && (
                    <span className="fixed left-20 bg-[#0E011E] border border-white/10 px-2 py-1 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 font-sans shadow-lg uppercase tracking-wide">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom Faculty ID Card */}
          <div className="p-3 border-t border-white/8">
            <div className={`p-2.5 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#5B14B7] to-[#8A2BE2] flex items-center justify-center text-white font-extrabold text-[13px] tracking-wide shadow-md uppercase scale-95 shrink-0">
                PS
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden">
                  <span className="block text-xs font-semibold text-[#E2E8F0] truncate">Dr. Priya Sharma</span>
                  <span className="block text-[9px] font-mono text-purple-400 uppercase truncate">CSE — Asst. Prof</span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT WORKPLACE CONTENT SCROLL VIEWPORT */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto z-10 max-w-full">
          
          {/* DYNAMIC SHIELD LAYER TO CATCH ERRORS AND NOTIFY SUCCESSES */}
          <div className="max-w-6xl mx-auto space-y-6">

            {/* ━━━ SECTION 1: DASHBOARD view row ━━━ */}
            {activeSection === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Title Segment */}
                <div>
                  <h2 className="text-2xl md:text-[1.65rem] font-bold font-orbitron text-white leading-tight">
                    Welcome, Dr. Priya Sharma
                  </h2>
                  <p className="text-xs text-gray-400 font-sans mt-0.5 font-light">
                    Faculty Center Operating Ledger • {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • You have <span className="text-purple-300 font-bold">4 classes today</span>
                  </p>
                </div>

                {/* 4 STAT CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Classes Scheduled", val: "4", desc: "No rescheduled slots", icon: Clock, color: "purple" },
                    { title: "Grading Queued", val: pendingGradingCount, desc: "Pending fast score-book", icon: CheckSquare, color: "orange" },
                    { title: "Weekly Avg Attendance", val: `${avgAttendance}%`, desc: "Stable state recorded", icon: Users, color: "green" },
                    { title: "Broadcasting Alerts", val: noticesCount, desc: "All system channels active", icon: Megaphone, color: "blue" }
                  ].map((st, i) => {
                    const StatIcon = st.icon;
                    return (
                      <div key={i} className="p-4 bg-white/2 border border-white/8 rounded-2xl relative overflow-hidden shadow-xl hover:bg-white/4 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider text-gray-400 block font-light">{st.title}</span>
                          <StatIcon className="w-4 h-4 text-purple-400 opacity-60" />
                        </div>
                        <span className="text-3xl font-bold font-orbitron text-white block mt-2">{st.val}</span>
                        <span className="text-[9px] font-mono text-purple-400 mt-1 block">{st.desc}</span>
                        {/* Gradient bottom bar accent */}
                        <div className="absolute bottom-0 left-0 h-[2.5px] w-full bg-[#8A2BE2]" />
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
                  {/* TODAY'S SCHEDULE */}
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="text-sm font-semibold uppercase tracking-wider font-orbitron text-purple-300 flex items-center gap-2">
                      <Calendar className="w-4.5 h-4.5" />
                      Today's Class Schedule
                    </h3>
                    <div className="divide-y divide-white/5 space-y-3 pt-2">
                      {[
                        { time: "09:00 AM - 10:30 AM", subject: "Compiler Design", section: "CSE-402", venue: "Room 401" },
                        { time: "11:00 AM - 12:30 PM", subject: "Social Networks Analysis", section: "CS-405", venue: "Auditorium-A" },
                        { time: "01:30 PM - 03:00 PM", subject: "Data Structures Lab", section: "CS-201", venue: "Server Lab-2" },
                        { time: "03:30 PM - 05:00 PM", subject: "Artificial Intelligence Seminar", section: "AI-301", venue: "B-Block R102" }
                      ].map((cl, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 first:pt-0">
                          <div>
                            <span className="text-xs text-purple-400 font-mono block">{cl.time}</span>
                            <span className="text-sm font-semibold text-white block">{cl.subject}</span>
                            <span className="text-[10px] text-gray-400">{cl.section} • {cl.venue}</span>
                          </div>
                          <div>
                            <button
                              onClick={() => {
                                setSelectedAttendanceClass(`${cl.subject} (${cl.section})`);
                                setActiveSection("attendance");
                              }}
                              className="px-3 py-1.5 rounded-lg border border-purple-500/20 hover:border-purple-500/60 bg-purple-950/20 text-xs font-semibold hover:bg-purple-900/30 text-purple-300 transition-colors cursor-pointer"
                            >
                              Mark Attendance
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PENDING ACTIONS */}
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="text-sm font-semibold uppercase tracking-wider font-orbitron text-amber-400 flex items-center gap-2">
                      <AlertTriangle className="w-4.5 h-4.5" />
                      Pending Action Board
                    </h3>
                    
                    <div className="space-y-3 pt-2">
                      {[
                        { text: "12 submissions to grade — Data Structures Quiz 2", border: "border-l-4 border-amber-500/80", route: "assignments" },
                        { text: "Upload notes for Compiler Design — Unit 4", border: "border-l-4 border-l-purple-500/80", route: "materials" },
                        { text: "Attendance not marked — Social Networks, 11 AM", border: "border-l-4 border-red-500/80", route: "attendance" },
                      ].map((item, idx) => (
                        <div key={idx} className={`p-3 bg-white/2 rounded-xl flex items-center justify-between gap-3 ${item.border}`}>
                          <p className="text-xs font-medium text-gray-200">{item.text}</p>
                          <button
                            onClick={() => {
                              if (item.route === "attendance") {
                                setSelectedAttendanceClass("Social Networks Analysis (CS-405)");
                              }
                              setActiveSection(item.route);
                            }}
                            className="bg-white/5 border border-white/10 hover:bg-[#8A2BE2] hover:text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer inline-flex items-center gap-1 shrink-0"
                          >
                            Go
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ━━━ SECTION 2: MY CLASSES view row ━━━ */}
            {activeSection === "classes" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Course Timetables & Classes</h2>
                    <p className="text-xs text-gray-400">Manage academic class grid coordinates and verify registered student indexes</p>
                  </div>
                </div>

                {/* TIMETABLE GRID */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                  <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-purple-300">Weekly Lecture Matrix</h3>
                  
                  <div className="overflow-x-auto w-full border border-white/10 rounded-xl">
                    <table className="w-full text-left font-mono border-collapse">
                      <thead>
                        <tr className="bg-[#0B0117] border-b border-white/10">
                          <th className="p-3 text-[10px] text-gray-500 font-bold uppercase">Time Node</th>
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                            <th key={d} className="p-3 text-[10px] text-gray-300 font-bold uppercase text-center">{d}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs">
                        {[
                          { time: "09:00 - 10:30 AM", mon: "Compiler (CSE-402)", tue: "--", wed: "Compiler (CSE-402)", thu: "--", fri: "Compiler (CSE-402)", sat: "Board Meeting" },
                          { time: "11:00 - 12:30 PM", mon: "--", tue: "Social Net (CS-405)", wed: "--", thu: "Social Net (CS-405)", fri: "--", sat: "Seminar" },
                          { time: "01:30 - 03:00 PM", mon: "Data Struct (CS-201)", tue: "--", wed: "Data Struct (CS-201)", thu: "--", fri: "Data Struct (CS-201)", sat: "--" },
                          { time: "03:30 - 05:00 PM", mon: "--", tue: "Artificial Int (AI-301)", wed: "--", thu: "Artificial Int (AI-301)", fri: "Academic R&D", sat: "--" }
                        ].map((row, i) => (
                          <tr key={i} className="hover:bg-white/2">
                            <td className="p-3 text-[#8A2BE2] bg-[#0A0015]/30 font-bold tracking-tight text-[10px]">{row.time}</td>
                            <td className="p-3 text-center"><span className={row.mon !== "--" ? "bg-purple-950/40 border border-purple-500/20 text-purple-300 px-2 py-1 rounded text-[10px] block" : "text-gray-600 font-light"}>{row.mon}</span></td>
                            <td className="p-3 text-center"><span className={row.tue !== "--" ? "bg-amber-950/40 border border-amber-500/20 text-amber-300 px-2 py-1 rounded text-[10px] block" : "text-gray-600 font-light"}>{row.tue}</span></td>
                            <td className="p-3 text-center"><span className={row.wed !== "--" ? "bg-purple-950/40 border border-purple-500/20 text-purple-300 px-2 py-1 rounded text-[10px] block" : "text-gray-600 font-light"}>{row.wed}</span></td>
                            <td className="p-3 text-center"><span className={row.thu !== "--" ? "bg-amber-950/40 border border-amber-500/20 text-amber-300 px-2 py-1 rounded text-[10px] block" : "text-gray-600 font-light"}>{row.thu}</span></td>
                            <td className="p-3 text-center"><span className={row.fri !== "--" ? "bg-purple-950/40 border border-purple-500/20 text-purple-300 px-2 py-1 rounded text-[10px] block" : "text-gray-600 font-light"}>{row.fri}</span></td>
                            <td className="p-3 text-center"><span className={row.sat !== "--" ? "bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 px-2 py-1 rounded text-[10px] block animate-pulse" : "text-gray-600 font-light"}>{row.sat}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* CLASS CARDS (4 classes) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "CSE-402", subject: "Compiler Design", section: "CSE-402", count: 38, icon: "💻" },
                    { id: "CS-201", subject: "Data Structures", section: "CS-201", count: 42, icon: "📊" },
                    { id: "AI-301", subject: "Artificial Intelligence", section: "AI-301", count: 35, icon: "🧠" },
                    { id: "CS-405", subject: "Social Networks Analysis", section: "CS-450", count: 40, icon: "🕸️" }
                  ].map(c => (
                    <div key={c.id} className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl flex flex-col justify-between space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest">{c.section}</span>
                          <h4 className="text-base font-bold text-white mt-1">{c.subject}</h4>
                          <span className="text-xs text-gray-400 mt-1 block">Registered Base: {c.count} Scholars</span>
                        </div>
                        <span className="text-2xl">{c.icon}</span>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                        <button
                          onClick={() => {
                            setExpandedClassRoster(expandedClassRoster === c.id ? null : c.id);
                          }}
                          className="text-xs font-semibold text-purple-300 hover:text-white transition-colors cursor-pointer select-none inline-flex items-center gap-1.5"
                        >
                          {expandedClassRoster === c.id ? "Minimize Registered List" : "View Registered Students"}
                          <ArrowRight className={`w-3.5 h-3.5 transition-transform ${expandedClassRoster === c.id ? "-rotate-90" : ""}`} />
                        </button>
                      </div>

                      {/* Expanded Student Roster Table inline */}
                      {expandedClassRoster === c.id && (
                        <div className="pt-4 mt-2 border-t border-purple-500/10 space-y-3">
                          <h5 className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">Scholar Roster Catalog</h5>
                          <div className="border border-white/5 rounded-lg overflow-hidden bg-black/40">
                            <table className="w-full text-left font-mono text-[11px]">
                              <thead className="bg-[#050011] border-b border-white/5 text-gray-500">
                                <tr>
                                  <th className="p-2">Roll No</th>
                                  <th className="p-2">Name</th>
                                  <th className="p-2 text-right">Avg Attendance</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/5 text-gray-300">
                                {[
                                  { roll: "CS22B1001", name: "Aarav Sharma", att: "94%" },
                                  { roll: "CS22B1002", name: "Aarushi Mehta", att: "89%" },
                                  { roll: "CS22B1003", name: "Vikram Sen", att: "74%" },
                                  { roll: "CS22B1004", name: "David Miller", att: "91%" },
                                  { roll: "CS22B1005", name: "Elena Rostova", att: "85%" },
                                ].map((sch, sIdx) => (
                                  <tr key={sIdx} className="hover:bg-white/2">
                                    <td className="p-2 text-purple-300 font-semibold">{sch.roll}</td>
                                    <td className="p-2">{sch.name}</td>
                                    <td className="p-2 text-right text-emerald-400 font-bold">{sch.att}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 3: ATTENDANCE view row ━━━ */}
            {activeSection === "attendance" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Daily Attendance Registers</h2>
                  <p className="text-xs text-gray-400">Mark daily present nodes and submit records directly into database registries</p>
                </div>

                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-6 shadow-xl">
                  {/* Select Configuration Block */}
                  <form onSubmit={handleSubmitAttendance} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Class Registry Group</label>
                      <select 
                        value={selectedAttendanceClass}
                        onChange={(e) => setSelectedAttendanceClass(e.target.value)}
                        className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                      >
                        <option value="Compiler Design (CSE-402)">Compiler Design (CSE-402)</option>
                        <option value="Data Structures (CS-201)">Data Structures (CS-201)</option>
                        <option value="Artificial Intelligence (AI-301)">Artificial Intelligence (AI-301)</option>
                        <option value="Social Networks Analysis (CS-405)">Social Networks (CS-405)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Date Point</label>
                      <input 
                        type="date"
                        value={attendanceDate}
                        onChange={(e) => setAttendanceDate(e.target.value)}
                        className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:border-[#8A2BE2] outline-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end w-full">
                      <button
                        type="button"
                        onClick={handleMarkAllPresent}
                        className="bg-white/5 border border-white/10 hover:bg-[#8A2BE2]/20 px-3.5 py-3 rounded-xl text-xs font-semibold text-purple-300 transition-colors cursor-pointer select-none"
                      >
                        Mark All Present
                      </button>
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 px-4 py-3 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer shadow-md inline-flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Submit Roll-Call
                      </button>
                    </div>
                  </form>

                  {/* ACTIVE COMPONENT ATTENDANCE ROSTER SHEET */}
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-center bg-black/35 px-4 py-2 rounded-lg border border-white/5">
                      <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-wider">Roster Attendance Control (8 Class Reps)</span>
                      <span className="text-[10px] font-mono text-purple-300">{selectedAttendanceClass}</span>
                    </div>

                    <div className="border border-white/10 rounded-xl overflow-hidden bg-black/20">
                      <table className="w-full text-left font-mono text-xs">
                        <thead className="bg-[#0B0117] border-b border-white/10">
                          <tr>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Roll ID</th>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">FullName</th>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase text-center">Status Flag</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {attendanceStudents.map(student => (
                            <tr key={student.roll} className="hover:bg-white/2">
                              <td className="p-3 font-semibold text-purple-400">{student.roll}</td>
                              <td className="p-3 text-white font-sans">{student.name}</td>
                              <td className="p-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => handleToggleAttendance(student.roll)}
                                  className={`px-3.5 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all border cursor-pointer ${
                                    student.status === "Present"
                                      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20 shadow-sm hover:bg-emerald-500/25"
                                      : "bg-rose-500/10 text-rose-300 border-rose-500/20 shadow-sm hover:bg-rose-500/25"
                                  }`}
                                >
                                  {student.status.toUpperCase()}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* ATTENDANCE HISTORY LOGS */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                  <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-gray-400">Class Submission History</h3>
                  
                  <div className="border border-white/5 rounded-xl overflow-hidden bg-black/40">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="bg-[#0B0117] border-b border-white/5 text-gray-500">
                        <tr>
                          <th className="p-3">Record Date</th>
                          <th className="p-3">Class Branch</th>
                          <th className="p-3 text-center">Present</th>
                          <th className="p-3 text-center">Absent</th>
                          <th className="p-3 text-right">Yield Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {attendanceHistory.map((rec, i) => (
                          <tr key={i} className="hover:bg-white/2 text-gray-300">
                            <td className="p-3 font-bold">{rec.date}</td>
                            <td className="p-3 font-sans text-white">{rec.class}</td>
                            <td className="p-3 text-center text-emerald-400">{rec.present} Scholars</td>
                            <td className="p-3 text-center text-rose-400">{rec.absent} Scholars</td>
                            <td className="p-3 text-right font-extrabold text-[#8A2BE2]">{rec.percent}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* ━━━ SECTION 4: COURSE MATERIALS view row ━━━ */}
            {activeSection === "materials" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Course Materials Workspace</h2>
                    <p className="text-xs text-gray-400">Distribute lecture assets, technical reference documents, and study guides</p>
                  </div>
                  <div>
                    <button
                      onClick={() => setShowUploadMaterial(!showUploadMaterial)}
                      className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer shadow-md inline-flex items-center gap-1.5"
                    >
                      {showUploadMaterial ? <ArrowLeft className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {showUploadMaterial ? "Dismiss Form" : "Upload Lecture Material"}
                    </button>
                  </div>
                </div>

                {/* EXPANDABLE UPLOAD FILE FORM */}
                {showUploadMaterial && (
                  <form onSubmit={handleUploadMaterial} className="p-6 bg-white/2 border border-purple-500/20 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-purple-300">Dispatch New Course Asset</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Course Discipline</label>
                        <select 
                          value={selectedMaterialSubject}
                          onChange={(e) => setSelectedMaterialSubject(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                        >
                          <option value="Compiler Design">Compiler Design</option>
                          <option value="Data Structures">Data Structures</option>
                          <option value="Artificial Intelligence">Artificial Intelligence</option>
                          <option value="Social Networks">Social Networks</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Asset Type</label>
                        <select 
                          value={materialType}
                          onChange={(e) => setMaterialType(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                        >
                          <option value="Notes">Notes / Text Doc</option>
                          <option value="PPT">PPT / Slides deck</option>
                          <option value="PDF">PDF Reference Guide</option>
                          <option value="Link">External Reference Link</option>
                          <option value="Video">Video / mp4 Lecture</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Document Title / File Name</label>
                      <input 
                        type="text"
                        required
                        value={materialTitle}
                        onChange={(e) => setMaterialTitle(e.target.value)}
                        placeholder="e.g. LL_parsing_table_exceptions_v2"
                        className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] outline-none"
                      />
                    </div>

                    {materialType === "Link" ? (
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Reference Domain URL Link</label>
                        <input 
                          type="url"
                          required
                          value={materialLinkUrl}
                          onChange={(e) => setMaterialLinkUrl(e.target.value)}
                          placeholder="https://example-academic-journal.org/principles"
                          className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] outline-none"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Asset Payload</label>
                        <div className="border border-dashed border-white/10 rounded-xl px-4 py-6 text-center bg-black/20 hover:border-purple-500/40 transition-colors cursor-pointer block">
                          <FileUp className="w-8 h-8 text-purple-400/80 mx-auto mb-2" />
                          <span className="text-xs text-gray-300 block">Click or Drag & Drop physical PDF / PPT file packets</span>
                          <span className="text-[9px] text-gray-500 font-mono mt-1 block">Maximum upload packet size: 28MB</span>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowUploadMaterial(false)}
                        className="bg-white/5 border border-white/10 hover:bg-white/8 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-[#8A2BE2] hover:bg-[#8A2BE2]/90 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                      >
                        Publish Asset
                      </button>
                    </div>
                  </form>
                )}

                {/* MATERIALS COLLECTION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {coursesMaterials.map((mat) => {
                    let MatIcon = FileText;
                    if (mat.type === "PPT") MatIcon = FileSpreadsheet;
                    else if (mat.type === "Video") MatIcon = Video;
                    else if (mat.type === "Link") MatIcon = Link;

                    return (
                      <div key={mat.id} className="p-4 bg-white/2 border border-white/8 rounded-2xl relative shadow-xl hover:bg-white/4 transition-colors flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 bg-purple-950/40 border border-purple-500/20 text-[#8A2BE2] text-[9px] font-mono rounded uppercase font-bold">
                              {mat.type}
                            </span>
                            <span className="text-[9px] font-mono text-gray-500">{mat.date}</span>
                          </div>

                          <div className="flex items-start gap-2.5 pt-1">
                            <MatIcon className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                            <div>
                              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-tight line-clamp-1 truncate select-text" title={mat.title}>
                                {mat.title}
                              </h4>
                              <span className="text-[10px] text-gray-400 font-sans block mt-0.5">{mat.subject}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 mt-4 border-t border-white/5 text-[9px] font-mono text-gray-500">
                          <span>Downloads: {mat.downloads + 2} hits</span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => triggerToast(`Downloaded ${mat.title} locally`)}
                              className="p-1.5 hover:bg-white/5 border border-transparent rounded-lg text-purple-300 hover:text-white hover:border-white/10 transition-colors"
                              title="Download Asset"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteMaterial(mat.id)}
                              className="p-1.5 hover:bg-rose-950/20 border border-transparent rounded-lg text-rose-400 hover:border-rose-500/20 transition-colors"
                              title="Delete Material"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 5: ASSIGNMENTS & QUIZZES view row ━━━ */}
            {activeSection === "assignments" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Assignments & Quizzes Hub</h2>
                    <p className="text-xs text-gray-400">Design exam/quiz modules, manage student submittal packets, and score rubrics</p>
                  </div>
                  <div>
                    <button
                      onClick={() => setShowCreateAssignment(!showCreateAssignment)}
                      className="bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:opacity-90 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer shadow-md inline-flex items-center gap-1.5"
                    >
                      {showCreateAssignment ? <ArrowLeft className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {showCreateAssignment ? "Dismiss Builder" : "Create Quiz or Task"}
                    </button>
                  </div>
                </div>

                {/* COMPACT CREATE FORM */}
                {showCreateAssignment && (
                  <div className="p-6 bg-white/2 border border-purple-500/20 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-purple-300">Evaluation Builder Terminal</h3>
                    
                    {/* Evaluator Type Switch */}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setNewAsgnType("Assignment")}
                        className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                          newAsgnType === "Assignment"
                            ? "bg-[#8A2BE2] border-[#8A2BE2] text-white"
                            : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        Descriptive Assignment
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewAsgnType("Quiz")}
                        className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                          newAsgnType === "Quiz"
                            ? "bg-[#8A2BE2] border-[#8A2BE2] text-white"
                            : "bg-white/2 border-white/10 text-gray-400 hover:text-white"
                        }`}
                      >
                        Automated MCQ Quiz
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Evaluation Name Title</label>
                        <input 
                          type="text"
                          required
                          value={newAsgnTitle}
                          onChange={(e) => setNewAsgnTitle(e.target.value)}
                          placeholder="e.g. Bottom-Up LR Parsing Task"
                          className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Class Branch</label>
                        <select 
                          value={newAsgnSubject}
                          onChange={(e) => setNewAsgnSubject(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                        >
                          <option value="Compiler Design">Compiler Design</option>
                          <option value="Data Structures">Data Structures</option>
                          <option value="Artificial Intelligence">Artificial Intelligence</option>
                          <option value="Social Networks">Social Networks</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Due Date Limit</label>
                        <input 
                          type="date"
                          value={newAsgnDueDate}
                          onChange={(e) => setNewAsgnDueDate(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:border-[#8A2BE2] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Total Rubric Marks</label>
                        <input 
                          type="number"
                          value={newAsgnTotalMarks}
                          onChange={(e) => setNewAsgnTotalMarks(parseInt(e.target.value))}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-[#8A2BE2] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Evaluation Prompt Description</label>
                      <textarea
                        rows={3}
                        value={newAsgnDesc}
                        onChange={(e) => setNewAsgnDesc(e.target.value)}
                        placeholder="Define clear deliverables, layout boundaries, or quiz dependencies..."
                        className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] outline-none"
                      />
                    </div>

                    {/* Dynamic Question Repeater block if Quiz type selected */}
                    {newAsgnType === "Quiz" && (
                      <div className="border border-purple-500/10 p-4 rounded-xl bg-purple-950/10 space-y-4">
                        <div className="flex justify-between items-center border-b border-purple-500/10 pb-2">
                          <span className="text-[10px] font-mono font-bold tracking-wider text-purple-300 uppercase">MCQ Quiz Question Assembler</span>
                          <span className="text-[9px] text-[#8A2BE2] font-mono">{quizQuestions.length} registered</span>
                        </div>

                        {/* List current added questions */}
                        {quizQuestions.length > 0 && (
                          <div className="space-y-2 text-xs font-sans">
                            {quizQuestions.map((q, qidx) => (
                              <div key={qidx} className="p-3 bg-black/30 rounded-lg">
                                <span className="font-bold text-white">Q{qidx + 1}: {q.question}</span>
                                <span className="block text-[10px] text-purple-400 font-mono mt-1">Ans: {q.answer}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="space-y-3 pt-2">
                          <input 
                            type="text" 
                            value={newQuizQuestionText}
                            onChange={(e) => setNewQuizQuestionText(e.target.value)}
                            placeholder="Enter MCQ inquiry..."
                            className="w-full bg-[#0E0025] border border-white/5 rounded-lg px-3.5 py-2 text-xs text-white placeholder-white/20 outline-none"
                          />
                          
                          <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                            {newQuizOptions.map((opt, oidx) => (
                              <input 
                                key={oidx}
                                type="text"
                                placeholder={`Choice Option ${oidx + 1}`}
                                value={opt}
                                onChange={(e) => {
                                  const cpy = [...newQuizOptions];
                                  cpy[oidx] = e.target.value;
                                  setNewQuizOptions(cpy);
                                }}
                                className="bg-[#0E0025] border border-white/5 rounded-lg px-3.5 py-2 text-white placeholder-white/25 outline-none"
                              />
                            ))}
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[9px] font-mono text-gray-400 capitalize">Select Correct Index:</span>
                            <select
                              value={newQuizCorrect}
                              onChange={(e) => setNewQuizCorrect(e.target.value)}
                              className="bg-[#0E0025] border border-white/10 text-[10px] text-white p-1 rounded font-mono"
                            >
                              <option value="0">Option 1</option>
                              <option value="1">Option 2</option>
                              <option value="2">Option 3</option>
                              <option value="3">Option 4</option>
                            </select>
                            <button
                              type="button"
                              onClick={handleAddQuestion}
                              className="px-3 py-1.5 bg-purple-900/40 hover:bg-purple-800 border border-purple-500/20 text-white rounded text-[10px] font-bold font-mono transition-colors ml-auto cursor-pointer"
                            >
                              + Add Question
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleCreateAssignment("drafts")}
                        className="bg-white/5 border border-white/10 hover:bg-white/8 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Save Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCreateAssignment("active")}
                        className="bg-gradient-to-r from-purple-700 to-[#8A2BE2] hover:opacity-95 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                      >
                        Publish Task
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB LIST TABS (Active, Drafts, Past) */}
                <div className="flex border-b border-white/8">
                  {[
                    { id: "active", label: "Active Evaluation alerts" },
                    { id: "drafts", label: "Draft Templates" },
                    { id: "past", label: "Closed Historical Lists" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setAssignmentTab(tab.id as "active" | "drafts" | "past")}
                      className={`px-4 py-3 text-xs uppercase font-bold tracking-wider font-orbitron border-b-2 transition-colors cursor-pointer ${
                        assignmentTab === tab.id
                          ? "border-[#8A2BE2] text-white"
                          : "border-transparent text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* EVALUATION LIST (3 cards) */}
                <div className="space-y-4">
                  {assignments
                    .filter(asg => asg.status === assignmentTab)
                    .map(item => (
                      <div key={item.id} className="p-5 bg-white/2 border border-white/8 rounded-2xl relative shadow-xl hover:bg-white/4 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-mono text-[#8A2BE2] uppercase tracking-wider font-bold">{item.subject}</span>
                            <h3 className="text-base font-bold text-white mt-1">{item.title}</h3>
                            <span className="text-xs text-gray-400 block mt-1 font-mono">Limit target: {item.due}</span>
                          </div>

                          <div className="space-y-2 text-right shrink-0">
                            <div className="text-xs text-purple-300 font-mono">
                              Submittals recorded: <span className="font-bold text-white">{item.submissions}</span>
                            </div>
                            
                            {/* Submission Progress bar */}
                            <div className="w-[140px] h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/5 ml-auto">
                              <div 
                                className="bg-[#8A2BE2] h-full" 
                                style={{ width: `${(parseInt(item.submissions.split("/")[0]) / item.total) * 100}%` }}
                              />
                            </div>

                            {assignmentTab === "active" && (
                              <button
                                onClick={() => {
                                  setActiveSubmissionsViewId(activeSubmissionsViewId === item.id ? null : item.id);
                                }}
                                className="px-3.5 py-1.5 bg-purple-950/30 hover:bg-[#8A2BE2] hover:text-white border border-purple-500/20 rounded-lg text-[10px] font-bold text-purple-300 transition-all cursor-pointer font-mono"
                              >
                                {activeSubmissionsViewId === item.id ? "Close Packet" : "Score Submissions"}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* SUBMISSIONS LISTING EXPANDED PANEL */}
                        {activeSubmissionsViewId === item.id && (
                          <div className="mt-5 pt-4 border-t border-purple-500/10 space-y-4">
                            <h4 className="font-orbitron text-xs font-bold uppercase text-purple-400">Class Submittal Packets</h4>
                            
                            <div className="border border-white/5 rounded-xl bg-black/30 overflow-hidden">
                              <table className="w-full text-left font-mono text-xs">
                                <thead className="bg-[#090114] text-gray-400 border-b border-white/5">
                                  <tr>
                                    <th className="p-3">Scholar Name</th>
                                    <th className="p-3">Roll No</th>
                                    <th className="p-3">Submittal Date</th>
                                    <th className="p-3 text-center">Ecosystem Status</th>
                                    <th className="p-3 text-center">Evaluation Action</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                  {sampleSubmissions.map((sub, sIdx) => (
                                    <React.Fragment key={sub.roll}>
                                      <tr className="hover:bg-white/2 text-gray-300">
                                        <td className="p-3 font-sans text-white font-semibold">{sub.name}</td>
                                        <td className="p-3 text-purple-300">{sub.roll}</td>
                                        <td className="p-3 font-light">{sub.date}</td>
                                        <td className="p-3 text-center">
                                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                            sub.status === "Graded" 
                                              ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" 
                                              : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                                          }`}>
                                            {sub.status} {sub.marks ? `[${sub.marks} pts]` : ""}
                                          </span>
                                        </td>
                                        <td className="p-3 text-center">
                                          <button
                                            onClick={() => setGradingStudentRoll(gradingStudentRoll === sub.roll ? null : sub.roll)}
                                            className="px-3 py-1 bg-white/5 rounded-lg text-[10px] hover:bg-[#8A2BE2] hover:text-white transition-all cursor-pointer font-bold inline-flex items-center gap-1"
                                          >
                                            <Edit3 className="w-3 h-3" />
                                            {sub.status === "Graded" ? "Override Grade" : "Score Sheet"}
                                          </button>
                                        </td>
                                      </tr>

                                      {/* Inline Score entry Form */}
                                      {gradingStudentRoll === sub.roll && (
                                        <tr>
                                          <td colSpan={5} className="p-4 bg-[#0A0017] border-y border-purple-500/10 text-left">
                                            <form onSubmit={handleSaveStudentGrade} className="max-w-md space-y-3 font-sans">
                                              <h5 className="font-mono text-[10px] text-purple-300 font-bold uppercase tracking-wide">Enter Grade Coordinates for {sub.name}</h5>
                                              <div className="flex gap-3">
                                                <div className="w-[120px]">
                                                  <label className="text-[9px] font-mono text-gray-400 block mb-1">Marks Obtained</label>
                                                  <input 
                                                    type="number" 
                                                    required 
                                                    value={gradingMarks}
                                                    onChange={(e) => setGradingMarks(e.target.value)}
                                                    placeholder="/100"
                                                    className="w-full bg-white/5 border border-white/15 px-3 py-1.5 text-xs text-white rounded outline-none"
                                                  />
                                                </div>
                                                <div className="flex-1">
                                                  <label className="text-[9px] font-mono text-gray-400 block mb-1">Feedback Remarks</label>
                                                  <input 
                                                    type="text" 
                                                    value={gradingFeedback}
                                                    onChange={(e) => setGradingFeedback(e.target.value)}
                                                    placeholder="e.g. Robust logic blocks."
                                                    className="w-full bg-white/5 border border-white/15 px-3 py-1.5 text-xs text-rose-50 rounded outline-none"
                                                  />
                                                </div>
                                              </div>
                                              <div className="flex justify-end gap-2 pt-1">
                                                <button
                                                  type="button"
                                                  onClick={() => setGradingStudentRoll(null)}
                                                  className="px-2.5 py-1 bg-white/5 text-[10px] text-gray-400 rounded outline-none"
                                                >
                                                  Cancel
                                                </button>
                                                <button
                                                  type="submit"
                                                  className="px-3.5 py-1 bg-gradient-to-r from-purple-600 to-[#8A2BE2] text-[10px] text-white font-bold rounded shadow outline-none"
                                                >
                                                  Save Score Link
                                                </button>
                                              </div>
                                            </form>
                                          </td>
                                        </tr>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 6: GRADEBOOK view row ━━━ */}
            {activeSection === "gradebook" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Consolidated Gradebook</h2>
                  <p className="text-xs text-gray-400">Class grade sheet registries and overall distribution statistics report</p>
                </div>

                {/* SELECTORS GRID */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-6 shadow-xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Class Registry Group</label>
                      <select 
                        value={gradebookClass}
                        onChange={(e) => setGradebookClass(e.target.value)}
                        className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                      >
                        <option value="Compiler Design (CSE-402)">Compiler Design (CSE-402)</option>
                        <option value="Data Structures (CS-201)">Data Structures (CS-201)</option>
                        <option value="Artificial Intelligence (AI-301)">Artificial Intelligence (AI-301)</option>
                        <option value="Social Networks (CS-405)">Social Networks (CS-405)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Evaluation Scope Exam</label>
                      <select 
                        value={gradebookExam}
                        onChange={(e) => setGradebookExam(e.target.value)}
                        className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                      >
                        <option value="Quiz 2">Quiz 2 (Weightage 10%)</option>
                        <option value="Midterm Exam">Midterm Exam (Weightage 30%)</option>
                        <option value="Final Project Packet">Final Project (Weightage 40%)</option>
                        <option value="Class Homework Loop">Homework Loop (Weightage 20%)</option>
                      </select>
                    </div>
                  </div>

                  {/* MARKS EDITOR TABLE */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-black/40 px-3.5 py-2.5 rounded-xl border border-white/5 text-[11px] font-mono">
                      <span className="text-gray-400 font-bold uppercase tracking-wider">Overall Marks Entry Catalog</span>
                      <span className="text-[#8A2BE2] font-semibold">{gradebookClass} • {gradebookExam}</span>
                    </div>

                    <div className="border border-white/10 rounded-xl overflow-hidden bg-black/10">
                      <table className="w-full text-left font-mono text-xs">
                        <thead className="bg-[#0B0117] border-b border-white/10">
                          <tr>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Roll No</th>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Scholar Name</th>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase text-center">Marks Score</th>
                            <th className="p-3 text-[10px] text-gray-400 font-bold uppercase text-right">Ecosystem Grade</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {gradebookStudents.map(student => (
                            <tr key={student.roll} className="hover:bg-white/2">
                              <td className="p-3 font-semibold text-purple-400">{student.roll}</td>
                              <td className="p-3 text-white font-sans font-medium">{student.name}</td>
                              <td className="p-3 text-center">
                                <input 
                                  type="text"
                                  value={student.score}
                                  onChange={(e) => handleScoreChange(student.roll, e.target.value)}
                                  className="w-[60px] bg-white/5 border border-white/10 rounded font-semibold text-center text-white outline-none focus:border-[#8A2BE2] py-1"
                                />
                                <span className="text-[10px] text-gray-500 ml-1.5">/100</span>
                              </td>
                              <td className="p-3 text-right">
                                <span className={`px-2 py-1 rounded font-black font-mono text-xs ${
                                  calculateGradeLetter(student.score) === "A" 
                                    ? "text-emerald-400 bg-emerald-950/20" 
                                    : calculateGradeLetter(student.score) === "F" 
                                      ? "text-rose-400 bg-rose-950/20 animate-pulse" 
                                      : "text-purple-300 bg-purple-950/20"
                                }`}>
                                  {calculateGradeLetter(student.score)}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleSaveAllGradebookMarks}
                        className="bg-gradient-to-r from-purple-700 to-[#8A2BE2] hover:opacity-95 px-5 py-3 rounded-xl text-xs font-bold text-white transition-opacity select-none cursor-pointer inline-flex items-center gap-1.5 shadow"
                      >
                        <Save className="w-4 h-4" />
                        Record Gradebook Changes
                      </button>
                    </div>
                  </div>
                </div>

                {/* PERFORMANCE DISTRIBUTION */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-purple-300">Grade distribution index</h3>
                    <span className="text-[9px] font-mono text-gray-500">Live Census Analytics</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center font-mono py-2">
                    <div className="p-3 bg-black/25 border border-white/5 rounded-xl">
                      <span className="text-[10px] text-gray-500 block">Class Average</span>
                      <span className="text-xl font-bold text-white block mt-1">78.3%</span>
                    </div>
                    <div className="p-3 bg-black/25 border border-white/5 rounded-xl">
                      <span className="text-[10px] text-gray-500 block">Highest Achiever</span>
                      <span className="text-xl font-bold text-emerald-400 block mt-1">96 pts</span>
                    </div>
                    <div className="p-3 bg-black/25 border border-white/5 rounded-xl">
                      <span className="text-[10px] text-gray-500 block">Lowest Bound</span>
                      <span className="text-xl font-bold text-rose-400 block mt-1">42 pts</span>
                    </div>
                    <div className="p-3 bg-black/25 border border-white/5 rounded-xl">
                      <span className="text-[10px] text-gray-500 block">Rubric Scale Range</span>
                      <span className="text-xl font-bold text-purple-300 block mt-1">A - F Ledger</span>
                    </div>
                  </div>

                  {/* CUSTOM CSS GRAPH Distribution */}
                  <div className="pt-4 space-y-3 font-mono">
                    <span className="text-[10px] uppercase text-gray-400 tracking-wide font-bold">Rubric Distribution Density</span>
                    
                    <div className="space-y-2 pt-2">
                      {[
                        { grade: "A (90-100 score)", count: 2, percent: 25, color: "bg-emerald-500" },
                        { grade: "B (80-89 score)", count: 3, percent: 38, color: "bg-purple-500" },
                        { grade: "C (70-79 score)", count: 2, percent: 25, color: "bg-amber-500" },
                        { grade: "D/F (0-69 score)", count: 1, percent: 12, color: "bg-rose-500" },
                      ].map((item, i) => (
                        <div key={i} className="space-y-1.5 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300 font-sans font-medium">{item.grade}</span>
                            <span className="font-bold text-white">{item.count} Scholars ({item.percent}%)</span>
                          </div>
                          <div className="w-full h-3 bg-black/40 rounded overflow-hidden border border-white/5 flex">
                            <div className={`${item.color} h-full rounded transition-all duration-500`} style={{ width: `${item.percent}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ━━━ SECTION 7: LEAVE & MY ATTENDANCE view row ━━━ */}
            {activeSection === "leave" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Leave & Attendance Records</h2>
                    <p className="text-xs text-gray-400">File department leave requests and track personal monthly calendar presence</p>
                  </div>
                  <div>
                    <button
                      onClick={() => setShowApplyLeave(!showApplyLeave)}
                      className="bg-[#8A2BE2] hover:opacity-90 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-opacity cursor-pointer shadow inline-flex items-center gap-1.5"
                    >
                      {showApplyLeave ? <ArrowLeft className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      {showApplyLeave ? "Dismiss Form" : "Request Institutional Leave"}
                    </button>
                  </div>
                </div>

                {/* MY ATTENDANCE AND HEATMAP */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Heatmap Card */}
                  <div className="lg:col-span-2 p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-purple-300">Personal Monthly Presence Matrix</h3>
                      <span className="text-[10px] font-mono text-emerald-400">This Month: 22/24 days present</span>
                    </div>

                    {/* Minimal Heatmap matrix similar to standard gate/checkin charts */}
                    <div className="pt-2 font-mono">
                      <div className="grid grid-cols-7 gap-2 text-center text-[9px] font-bold text-gray-500">
                        {["M", "T", "W", "T", "F", "S", "S"].map(d => <span key={d}>{d}</span>)}
                      </div>
                      
                      <div className="grid grid-cols-7 gap-2 pt-2">
                        {Array.from({ length: 28 }).map((_, idx) => {
                          let bg = "bg-white/5 border border-white/5";
                          let label = "Off Node";
                          if (idx < 24) {
                            if (idx === 4 || idx === 11) {
                              bg = "bg-rose-500/20 border border-rose-500/30"; // Absent day
                              label = "Absent Node";
                            } else if (idx === 6 || idx === 13 || idx === 20) {
                              bg = "bg-black/40 border border-white/5"; // Sunday / Holiday
                              label = "Closed Node";
                            } else {
                              bg = "bg-emerald-500/30 border border-emerald-500/20"; // Present day
                              label = "Active Node";
                            }
                          }
                          return (
                            <div 
                              key={idx} 
                              title={`Day Point ${idx+1} — ${label}`}
                              className={`h-7 rounded flex items-center justify-center text-[10px] text-white hover:border-purple-500/50 transition-colors ${bg}`}
                            >
                              {idx+1}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Quick Profile stats */}
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl flex flex-col justify-between shadow-xl">
                    <div className="space-y-4">
                      <h3 className="font-orbitron font-semibold text-xs text-purple-300 uppercase tracking-widest">Active Leave Quota Balance</h3>
                      <div className="space-y-3 font-mono text-xs text-gray-300 pt-2">
                        <div className="flex justify-between">
                          <span>Casual leave:</span>
                          <span className="font-bold text-white">8/12 days left</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Medical leave:</span>
                          <span className="font-bold text-white">10/12 days left</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Duty/Academic Board:</span>
                          <span className="font-bold text-emerald-400">Unlimited (Special)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-gray-500">
                      <span>Sync updated: today</span>
                    </div>
                  </div>
                </div>

                {/* LEAVE CREATE APPLICATION FORM */}
                {showApplyLeave && (
                  <form onSubmit={handleApplyLeave} className="p-6 bg-white/2 border border-purple-500/20 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-purple-300">File Leave Application</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Leave Classification</label>
                        <select 
                          value={leaveType}
                          onChange={(e) => setLeaveType(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                        >
                          <option value="Casual Leaving">Casual Leaving</option>
                          <option value="Medical Leaving">Medical Leaving (Requires document voucher)</option>
                          <option value="Other Leaving">Other / Academic Leave duty</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">From Date Node</label>
                        <input 
                          type="date"
                          value={leaveFrom}
                          onChange={(e) => setLeaveFrom(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:border-[#8A2BE2] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">To Date Node</label>
                        <input 
                          type="date"
                          value={leaveTo}
                          onChange={(e) => setLeaveTo(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:border-[#8A2BE2] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Detailed Reason / Case Statement</label>
                      <textarea
                        rows={3}
                        required
                        value={leaveReason}
                        onChange={(e) => setLeaveReason(e.target.value)}
                        placeholder="State academic coverage plans, duty summaries, or emergency case statements..."
                        className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] outline-none"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowApplyLeave(false)}
                        className="bg-white/5 border border-white/10 hover:bg-white/8 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-purple-700 to-[#8A2BE2] hover:opacity-95 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                      >
                        Submit to Academic Admin
                      </button>
                    </div>
                  </form>
                )}

                {/* HISTORICAL LEAVE REQUESTS PILLS */}
                <div className="space-y-4">
                  <h3 className="font-orbitron font-semibold text-xs tracking-wider text-gray-400 pt-2">Submitted Leave Logs</h3>
                  
                  {leaveRequests.map((req, i) => (
                    <div key={i} className="p-4 bg-white/2 border border-white/8 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm font-mono">{req.from} to {req.to}</span>
                          <span className="px-2 py-0.5 bg-purple-950/40 text-purple-300 text-[9px] font-mono uppercase font-bold border border-purple-500/20 rounded">
                            {req.type}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 font-sans mt-1.5 text-rose-50 font-light truncate max-w-xl select-text">
                          Statement: "{req.reason}"
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg border ${
                          req.status === "Approved" 
                            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" 
                            : req.status === "Rejected" 
                              ? "bg-rose-500/10 text-rose-300 border-rose-500/20" 
                              : "bg-amber-500/10 text-amber-300 border-amber-500/20"
                        }`}>
                          {req.status}
                        </span>
                        <span className="block text-[9px] font-mono text-gray-500 mt-1.5">Remark: {req.remark}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 8: ANNOUNCEMENTS view row ━━━ */}
            {activeSection === "announcements" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Announcement Dispatch</h2>
                  <p className="text-xs text-gray-400">Broadcast warning updates, curriculum circulars, and reminders to connected student nodes</p>
                </div>

                {/* DISPATCH FORM ELEMENT */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                  <h3 className="font-orbitron font-bold text-xs text-purple-300 uppercase tracking-widest">Publish New Broadcast Alert</h3>
                  
                  <form onSubmit={handleSendAnnouncement} className="space-y-4 font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Broadcast Target</label>
                        <select 
                          value={announceClass}
                          onChange={(e) => setAnnounceClass(e.target.value)}
                          className="w-full bg-[#0D0022] border border-white/10 rounded-xl px-4 py-3 text-xs text-white uppercase font-mono focus:border-[#8A2BE2] outline-none"
                        >
                          <option value="All My Classes">All My Classes (General Dispatch)</option>
                          <option value="Compiler Design">Compiler Design (CSE-402)</option>
                          <option value="Data Structures">Data Structures (CS-201)</option>
                          <option value="Artificial Intelligence">Artificial Intelligence (AI-301)</option>
                          <option value="Social Networks Analysis">Social Networks (CS-405)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Priority Classification</label>
                        <div className="flex gap-4 items-center h-[46px] bg-white/2 border border-white/10 rounded-xl px-4">
                          <label className="flex items-center gap-1.5 text-xs text-white select-none capitalize cursor-pointer">
                            <input 
                              type="radio" 
                              name="priority" 
                              checked={announcePriority === "Normal"}
                              onChange={() => setAnnouncePriority("Normal")}
                              className="accent-[#8A2BE2]"
                            />
                            Normal priority
                          </label>
                          <label className="flex items-center gap-1.5 text-xs text-rose-400 select-none font-bold capitalize cursor-pointer">
                            <input 
                              type="radio" 
                              name="priority" 
                              checked={announcePriority === "Important"}
                              onChange={() => setAnnouncePriority("Important")}
                              className="accent-rose-500"
                            />
                            Emergency / Urgent Alert
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Notice Heading Title</label>
                      <input 
                        type="text"
                        required
                        value={announceTitle}
                        onChange={(e) => setAnnounceTitle(e.target.value)}
                        placeholder="e.g. Mandatory Lab Submission resubmittal guidelines"
                        className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] focus:ring-1 focus:ring-[#8A2BE2] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Broadcast Message Content</label>
                      <textarea
                        rows={4}
                        required
                        value={announceMsg}
                        onChange={(e) => setAnnounceMsg(e.target.value)}
                        placeholder="Provide deep architectural overview warnings, timetable relocations, or assignment keys details..."
                        className="w-full bg-white/2 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:border-[#8A2BE2] outline-none"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-purple-700 to-[#8A2BE2] hover:opacity-95 px-5 py-3 rounded-xl text-xs font-bold text-white transition-opacity inline-flex items-center gap-1.5 shadow"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Transmit Broadcast Alert
                      </button>
                    </div>
                  </form>
                </div>

                {/* CURRENT DISPATCH LIST */}
                <div className="space-y-4">
                  <h3 className="font-orbitron font-semibold text-xs tracking-wider text-gray-400 pt-2">Active Broadcast Archives</h3>
                  
                  {announcements.map((ann) => (
                    <div key={ann.id} className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-3 hover:bg-white/4 transition-colors">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="px-2 py-0.5 bg-black/40 text-purple-300 text-[9px] font-mono uppercase font-bold border border-white/5 rounded">
                            {ann.target}
                          </span>
                          <span className="text-[9px] font-mono text-gray-500">{ann.date}</span>
                        </div>

                        <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase border ${
                          ann.priority === "Important" 
                            ? "bg-rose-500/10 text-rose-300 border-rose-500/20 animate-pulse" 
                            : "bg-white/5 text-gray-400 border-white/10"
                        }`}>
                          {ann.priority}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white uppercase font-mono tracking-tight">{ann.title}</h4>
                        <p className="text-xs text-gray-300 font-sans mt-2 leading-relaxed text-rose-50 select-text">
                          "{ann.text}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 9: PROFILE view row ━━━ */}
            {activeSection === "profile" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Visual profile hero block similar to student profile styles */}
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B0117] via-[#0F0126] to-[#04000C] overflow-hidden shadow-2xl relative">
                  
                  {/* Glowing background shapes */}
                  <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-500/5 blur-3xl rounded-full" />
                  
                  <div className="p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 relative z-10">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#5B14B7] to-[#8A2BE2] shadow-2xl border border-purple-400/40 flex items-center justify-center text-white text-3xl font-extrabold uppercase shrink-0">
                      PS
                    </div>

                    <div className="text-center sm:text-left space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[8.5px] uppercase tracking-wider bg-purple-950/40 text-purple-300 border border-[#8A2BE2]/25 rounded-md">
                        Registered Ecosystem Faculty Code: FAC-CSE402
                      </div>
                      <h2 className="text-2xl md:text-3xl font-orbitron font-extrabold text-white pt-1">
                        Dr. Priya Sharma
                      </h2>
                      <p className="text-xs text-purple-300 font-mono">
                        CSE Department — Senior Assistant Professor (Algorithms Lead)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dual Columns detail sheets */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Sheet 1: Personal Coordinates */}
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-purple-300 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Ecosystem Personal Details
                    </h3>

                    <div className="divide-y divide-white/5 text-xs font-mono space-y-3 pt-2">
                      <div className="flex justify-between py-2 first:pt-0">
                        <span className="text-gray-500">Gender Identity:</span>
                        <span className="text-white font-bold text-right">Female</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Fast Contact Phone:</span>
                        <span className="text-white font-bold text-right">+1 (555) 790-9510</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Ecosystem Mail:</span>
                        <span className="text-purple-300 hover:underline font-bold text-right text-xs select-text">{userEmail}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Office Room Venue:</span>
                        <span className="text-white font-bold text-right">Block A - Room 402B</span>
                      </div>
                    </div>
                  </div>

                  {/* Sheet 2: Academic Achievements / stats */}
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-purple-300 flex items-center gap-2">
                      <GraduationCap className="w-4.5 h-4.5" />
                      Academic & Teaching Credentials
                    </h3>

                    <div className="divide-y divide-white/5 text-xs font-mono space-y-3 pt-2">
                      <div className="flex justify-between py-2 first:pt-0">
                        <span className="text-gray-500">Principal Disciplines:</span>
                        <span className="text-white font-bold text-right font-sans">Compiler Design, Graphs Theory</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Ecosystem Experience:</span>
                        <span className="text-white font-bold text-right">8.5 Academic Cycles</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Degrees Vouched:</span>
                        <span className="text-white font-bold text-right">Ph.D. in Computer Science (MIT)</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-500">Scholars Under Advisory:</span>
                        <span className="text-white font-bold text-right">155 Global Scholars</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {activeSection === "settings" && (
              <div className="space-y-6 animate-fade-in text-left max-w-4xl">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-[#8A2BE2]" /> Faculty Console Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem configurations, visual terminal custom mode, and security authorization.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-[#060012]/60 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Set preferred viewing style for the entire workspace.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Ecosystem switched to Dark Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Ecosystem switched to Light Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "light" ? "bg-purple-950 border-purple-500/40 text-purple-200" : "bg-black/20 border-[#ffffff]/5 text-gray-400 hover:bg-[#ffffff]/5"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Mode
                    </button>
                  </div>
                </div>

                {/* Change credentials */}
                <div className="p-5 bg-[#060012]/60 border border-[#ffffff]/5 rounded-2xl space-y-4">
                  <div>
                    <span className="font-bold text-white block text-sm">Change Coordinator Password</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication token for the Faculty session.</p>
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
                        className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPasswordInput}
                        onChange={e => setNewPasswordInput(e.target.value)}
                        className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#aeaeae] uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm New Password"
                        value={confirmPasswordInput}
                        onChange={e => setConfirmPasswordInput(e.target.value)}
                        className="w-full bg-[#110522] border border-purple-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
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
                      setPasswordSuccess("Faculty coordinator credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-[#8A2BE2] hover:bg-[#9D4EDD] text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    REKEY COORDINATOR CREDENTIALS
                  </button>
                </div>

                {/* Logout Option */}
                <div className="p-5 bg-red-950/15 border border-red-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-red-400 block text-sm">Terminate Faculty Session</span>
                    <p className="text-gray-400 text-xs">Instantly flush and disconnect the current Faculty portal session.</p>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-5 py-2.5 bg-red-950/30 border border-red-500/30 hover:bg-red-600 text-white rounded-lg font-mono font-bold uppercase transition-all cursor-pointer text-xs"
                  >
                    Disconnect active session
                  </button>
                </div>
              </div>
            )}

          </div>
        </main>

      </div>

      {/* FLOAT FLOATING SUCCESS STATUS TOAST (Bottom-right) */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 p-4 bg-[#0A0018]/95 border border-purple-500/40 text-purple-200 z-[9000] rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl animate-bounce">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold font-mono tracking-wide">{toast.message}</span>
        </div>
      )}

    </div>
  );
}
