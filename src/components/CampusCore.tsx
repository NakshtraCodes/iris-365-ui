import React, { useState, useEffect } from "react";
import { Student, ClassSchedule } from "../types";
import {
  Home,
  User,
  CheckSquare,
  BookOpen,
  Compass,
  MessageSquare,
  GraduationCap,
  Laptop,
  Calendar as CalendarIcon,
  Briefcase,
  HardDrive,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Clock,
  MapPin,
  FileText,
  CheckCircle2,
  Send,
  AlertCircle,
  Menu,
  ChevronRightSquare,
  X,
  Plus,
  Play,
  Sun,
  Moon
} from "lucide-react";

interface CampusCoreProps {
  students: Student[];
  onAddStudent: (newStudent: Omit<Student, "id">) => void;
  classes: ClassSchedule[];
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  onLogout?: () => void;
}

export default function CampusCore({ 
  students, 
  onAddStudent, 
  classes,
  theme = "dark",
  onToggleTheme,
  onLogout
}: CampusCoreProps) {
  // Navigation & UI state
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  
  // Custom states for interactiveness
  const [currentStudent, setCurrentStudent] = useState({
    name: "Shreyanshi jangid",
    rollNumber: "IRIS2026",
    enrollmentNo: "EN2026C1102",
    branch: "B.Tech CSE",
    semester: "IV",
    section: "C",
    admissionNo: "ADM2026001",
    dob: "2007-08-05",
    phone: "+91 9509158422",
    email: "aarav.sharma@institution.edu",
    linkedin: "https://www.linkedin.com/in/shreyanshi-jangid/",
    github: "https://github.com/shreyanshijangid",
    cgpa: 8.9,
    creditsEarned: 120,
    creditsTotal: 120,
    avatar: "https://t4.ftcdn.net/jpg/11/66/06/77/360_F_1166067709_2SooAuPWXp20XkGev7oOT7nuK1VThCsN.jpg"
  });

  // Edit Profile modal
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [profileEditForm, setProfileEditForm] = useState({ ...currentStudent });

  // Home Screen Posts with like/share indicators
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "MAIN CAMPUS",
      date: "05 May",
      title: "End Semester Examination Schedule Released",
      content: "The timetable for End Sem exams (May–June 2025) has been published. Download from the portal.",
      likes: 42,
      commentsCount: 8,
      liked: false,
      saved: false
    },
    {
      id: 2,
      author: "MAIN CAMPUS",
      date: "05 May",
      title: "Technovation 2025 — Annual Tech Fest",
      content: "Register your teams for hackathon, paper presentation, and robotics by May 15th.",
      likes: 89,
      commentsCount: 15,
      liked: false,
      saved: false
    },
    {
      id: 3,
      author: "MAIN CAMPUS",
      date: "05 May",
      title: "Fee Payment Deadline Extended",
      content: "The last date for semester fee submission has been extended to May 20, 2025.",
      likes: 12,
      commentsCount: 3,
      liked: false,
      saved: false
    }
  ]);

  const [homeFilter, setHomeFilter] = useState<"All" | "Saved" | "My">("All");

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New assignment uploaded in Machine Learning", time: "2 hours ago" },
    { id: 2, text: "Fees clearance approved for Sem IV registration", time: "1 day ago" },
    { id: 3, text: "Placement alert: NVIDIA Software Engineer hiring drive starts soon", time: "2 days ago" }
  ]);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);

  // Search filter query
  const [searchQuery, setSearchQuery] = useState("");

  // Countdown timer setup for next exam
  const [countdown, setCountdown] = useState({
    days: "11",
    hours: "04",
    minutes: "32",
    seconds: "08"
  });

  useEffect(() => {
    // Generate organic countdown ticking down
    const interval = setInterval(() => {
      const now = new Date();
      // Target next exam: May 20, 2025 (we can offset relative to current time to ensure active ticker always works!)
      const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 11, 9, 0, 0);
      const diff = target.getTime() - now.getTime();

      if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        setCountdown({
          days: d.toString().padStart(2, "0"),
          hours: h.toString().padStart(2, "0"),
          minutes: m.toString().padStart(2, "0"),
          seconds: s.toString().padStart(2, "0")
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Classrooms Virtual Enter State
  const [activeVirtualClass, setActiveVirtualClass] = useState<string | null>(null);
  const [forumPosts, setForumPosts] = useState<Array<{ id: number, text: string, sender: string, time: string }>>([
    { id: 1, text: "Can anyone clarify if Chapter 4 is included in the test?", sender: "Rahul Dev", time: "10 mins ago" },
    { id: 2, text: "I have uploaded the notes for lecture 6. Hope this helps!", sender: "Prof. Priya Sharma", time: "Yesterday" }
  ]);
  const [newForumInput, setNewForumInput] = useState("");

  // Online Exam Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const quizQuestions = [
    {
      id: 1,
      q: "Which data structure operates on a First-In-First-Out (FIFO) principle?",
      options: ["Stack", "Queue", "Binary Tree", "Hash Map"],
      correct: 1
    },
    {
      id: 2,
      q: "What does underfitting represent in Machine Learning?",
      options: ["High bias, low variance", "Low bias, high variance", "Perfect generalization", "Optimal learning rate"],
      correct: 0
    },
    {
      id: 3,
      q: "Compiler Optimization primarily acts on which representation?",
      options: ["Lexical analysis", "Abstract Syntax Tree", "Intermediate Representation (IR)", "Target Assembly"],
      correct: 2
    }
  ];

  // Placements state
  const [placements, setPlacements] = useState([
    { id: 1, company: "Google", role: "Software Engineer - Campus Grad", package: "$145,000 / yr", status: "Eligible", applied: false },
    { id: 2, company: "NVIDIA", role: "Deep Learning Research Intern", package: "$110,000 / yr", status: "In-Review", applied: true },
    { id: 3, company: "DeepMind", role: "AI Resident Researcher", package: "$165,000 / yr", status: "Eligible", applied: false },
    { id: 4, company: "Microsoft", role: "SDE Cloud Solutions", package: "$125,000 / yr", status: "Selected", applied: true }
  ]);

  // Feedbacks
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    subject: "Data Structures",
    faculty: "Dr. Priya Sharma",
    clarity: 5,
    materials: 4,
    grading: 5,
    comments: ""
  });

  // Course Registration List
  const [registeredCourses, setRegisteredCourses] = useState<string[]>([
    "Data Structures & Algorithms",
    "Machine Learning Fundamentals",
    "Computer Networks"
  ]);
  const availableElectives = [
    { code: "CS407", name: "Natural Language Processing", credits: 4, prof: "Dr. A. Verma" },
    { code: "CS408", name: "Deep Learning & Neural Networks", credits: 4, prof: "Prof. Priya Sharma" },
    { code: "E410", name: "Cyber Security & Cryptography", credits: 3, prof: "Dr. S. Nair" },
    { code: "MA403", name: "Numerical Methods & Optimization", credits: 3, prof: "Prof. M. Gupta" }
  ];

  // Drive downloads Simulation list
  const [downloads, setDownloads] = useState<Record<string, "idle" | "downloading" | "done">>({});

  const handleDownloadSim = (filename: string) => {
    setDownloads(prev => ({ ...prev, [filename]: "downloading" }));
    setTimeout(() => {
      setDownloads(prev => ({ ...prev, [filename]: "done" }));
    }, 1800);
  };

  // Profile Edit Submission
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStudent(profileEditForm);
    setIsEditProfileOpen(false);
  };

  // Like system
  const handleLike = (id: number) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === id) {
          return {
            ...p,
            likes: p.liked ? p.likes - 1 : p.likes + 1,
            liked: !p.liked
          };
        }
        return p;
      })
    );
  };

  // Toggle Save Post
  const handleToggleSavePost = (id: number) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === id) {
          return { ...p, saved: !p.saved };
        }
        return p;
      })
    );
  };

  // Render Sidebar Navigation link
  const renderSidebarLink = (label: string, icon: React.ReactNode) => {
    const isActive = activeTab === label;
    return (
      <button
        key={label}
        onClick={() => {
          setActiveTab(label);
          setIsMobileMenuOpen(false);
        }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
          isActive
            ? "bg-purple-950/50 text-[#C084FC] border-l-4 border-[#8A2BE2] font-semibold"
            : "text-gray-400 hover:bg-white/5 hover:text-white"
        }`}
      >
        <span className={`${isActive ? "text-[#C084FC]" : "text-gray-400"}`}>{icon}</span>
        {!isSidebarCollapsed && <span className="text-sm font-sans tracking-tight">{label}</span>}
      </button>
    );
  };

  return (
    <div id="student-portal-container" className="flex flex-col lg:flex-row min-h-[750px] bg-[#090317] border border-[#2D066B]/20 rounded-xl overflow-hidden font-sans text-gray-200">
      
      {/* 1. Hamburger header for Mobile devices */}
      <div className="flex lg:hidden items-center justify-between px-5 py-4 bg-[#05010B] border-b border-white/5">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-[#A855F7]" />
          <span className="font-display font-bold text-md text-white tracking-wide">Campus Core</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Direct view alert bell toggle */}
          <button 
            type="button"
            onClick={() => setShowNotificationMenu(!showNotificationMenu)}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-[#E11D48] rounded-full"></span>
          </button>

          {/* Dark/Light Theme Switching Option */}
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-[#C084FC]" />
            )}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 bg-white/5 border border-white/10 rounded"
          >
            <Menu className="w-5 h-5 text-purple-400" />
          </button>
        </div>
      </div>

      {/* 2. Main Navigation Sidebar */}
      <aside className={`
        ${isMobileMenuOpen ? "absolute inset-y-0 left-0 z-40 w-64 bg-[#110a24]" : "hidden lg:flex"}
        ${isSidebarCollapsed ? "w-20" : "w-[240px]"}
        flex-col shrink-0 bg-[#110a24] border-r border-[#4a2e8c]/50 transition-all duration-300
      `}>
        {/* Sidebar Header Info */}
        <div className="p-5 border-b border-[#2C1952]/30 flex items-center justify-between">
          {!isSidebarCollapsed ? (
            <div className="flex flex-col">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] font-bold">Campus Core</span>
              <span className="text-[10px] text-gray-400 uppercase font-sans mt-0.5">Student Portal</span>
            </div>
          ) : (
            <GraduationCap className="w-5 h-5 text-[#C084FC] mx-auto" />
          )}
          
          {isMobileMenuOpen && (
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Dynamic Nav List */}
        <div className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {renderSidebarLink("Home", <Home className="w-4 h-4" />)}
          {renderSidebarLink("Profile", <User className="w-4 h-4" />)}
          {renderSidebarLink("Attendance", <CheckSquare className="w-4 h-4" />)}
          {renderSidebarLink("Classroom", <BookOpen className="w-4 h-4" />)}
          {renderSidebarLink("Course Registration", <Compass className="w-4 h-4" />)}
          {renderSidebarLink("Feedback", <MessageSquare className="w-4 h-4" />)}
          {renderSidebarLink("Examinations", <GraduationCap className="w-4 h-4" />)}
          {renderSidebarLink("Online Exam", <Laptop className="w-4 h-4" />)}
          {renderSidebarLink("Calendar", <CalendarIcon className="w-4 h-4" />)}
          {renderSidebarLink("Placements", <Briefcase className="w-4 h-4" />)}
          {renderSidebarLink("Drive", <HardDrive className="w-4 h-4" />)}
        </div>

        {/* Collapse button & Sunil Kumar profile card */}
        <div className="p-4 border-t border-[#2C1952]/30 space-y-3 bg-[#05010B]/50">
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="hidden lg:flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white px-2 py-1 bg-white/5 rounded w-full justify-center transition-colors"
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span>Collapse Sidebar</span>
              </>
            )}
          </button>

          {/* Log Out Button */}
          {!isSidebarCollapsed && (
            <div className="px-1 pt-1">
              <button
                onClick={onLogout}
                className="w-full text-center py-1.5 px-3 rounded-lg bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 hover:border-red-500/40 text-red-500 hover:text-red-400 transition-all text-xs font-bold font-sans tracking-wide cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span> Log Out</span>
              </button>
            </div>
          )}

          {/* User Sunil Footer */}
          <div className="flex items-center gap-3 px-1">
            <img
              src={currentStudent.avatar}
              alt={currentStudent.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-purple-500/20"
            />
            {!isSidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate leading-tight">{currentStudent.name}</p>
                <p className="text-[10px] text-purple-400 truncate mt-0.5">{currentStudent.rollNumber}</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* 3. Primary Content Panel */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#080213]">
        
        {/* Global Inner Search / Notifications Header */}
        <header className="hidden lg:flex items-center justify-between px-8 py-5 bg-[#060210]/50 border-b border-[#2C1952]/30">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
            <input
              type="text"
              placeholder="Search Digiicampus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#140D26]/60 border border-white/5 focus:border-[#8A2BE2]/50 text-xs text-white px-9 py-2.5 rounded-full outline-none transition-all placeholder:text-gray-500"
            />
          </div>

          <div className="flex items-center gap-5">
            {/* Notification Bell Menu */}
            <div className="relative">
              <button
                onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                className="p-2 bg-[#120D23] border border-purple-500/10 hover:border-purple-500/30 rounded-full relative transition-all"
              >
                <Bell className="w-4 h-4 text-purple-300" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#F43F5E] rounded-full border border-[#080213]"></span>
              </button>

              {showNotificationMenu && (
                <div className="absolute right-0 mt-3 w-80 bg-[#120A24] border border-[#8A2BE2]/20 rounded-xl shadow-2xl p-4 z-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">Notifications</h4>
                    <button onClick={() => setShowNotificationMenu(false)} className="text-gray-500 hover:text-white text-xs">Clear</button>
                  </div>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className="p-2.5 bg-white/5 border border-white/5 hover:border-purple-500/10 rounded transition-colors text-xs text-start">
                        <p className="text-gray-200">{n.text}</p>
                        <span className="text-[9px] text-gray-500 block mt-1 font-mono">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar Trigger Header */}
            <div className="flex items-center gap-2 border-l border-white/10 pl-5">
              <img
                src={currentStudent.avatar}
                alt={currentStudent.name}
                className="w-8 h-8 rounded-full border border-[#8A2BE2]/40 object-cover"
              />
              <div className="text-start">
                <p className="text-xs font-semibold text-white">{currentStudent.name}</p>
                <span className="text-[9px] text-gray-400 block font-mono">{currentStudent.branch}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic tab contents container */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
          
          {/* ==================== SCREEN 1: HOME PAGE ==================== */}
          {activeTab === "Home" && (
            <div className="space-y-6 animate-fade-in text-start">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-purple-500/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-sans tracking-tight text-white">Campus Core Dashboard</h3>
                  <p className="text-xs text-gray-400 mt-1">Institutional information network, dietary rosters, and workshop status schedules.</p>
                </div>
                {/* Switchers */}
                <div className="flex items-center gap-1.5 bg-[#120826] p-1 rounded-lg border border-purple-500/10">
                  <button
                    onClick={() => setHomeFilter("All")}
                    className={`px-3 py-1 rounded text-xs font-mono transition-all ${homeFilter === "All" ? "bg-[#8A2BE2] text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    Show only
                  </button>
                  <button
                    onClick={() => setHomeFilter("Saved")}
                    className={`px-3 py-1 rounded text-xs font-mono transition-all ${homeFilter === "Saved" ? "bg-[#8A2BE2] text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    Saved Posts
                  </button>
                  <button
                    onClick={() => setHomeFilter("My")}
                    className={`px-3 py-1 rounded text-xs font-mono transition-all ${homeFilter === "My" ? "bg-[#8A2BE2] text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    My Posts
                  </button>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                
                {/* Announcement Cards center feed */}
                <div className="xl:col-span-2 space-y-4">
                  {posts
                    .filter(post => {
                      if (homeFilter === "Saved") return post.saved;
                      if (homeFilter === "My") return post.id === 1; // Simulated
                      return true;
                    })
                    .map(post => (
                      <article key={post.id} className="p-6 bg-[#130E26]/60 border border-purple-950/40 hover:border-[#8A2BE2]/30 rounded-xl space-y-4 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-purple-900/30 flex items-center justify-center border border-purple-500/20 text-[#C084FC]">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs font-mono uppercase tracking-widest text-purple-300 font-bold">{post.author}</h4>
                            <span className="text-[10px] text-gray-500 font-mono italic block mt-0.5">{post.date}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-base font-bold text-white tracking-tight hover:text-[#C084FC] transition-colors cursor-pointer">
                            {post.title}
                          </h4>
                          <p className="text-sm text-gray-300 leading-relaxed font-sans">{post.content}</p>
                        </div>

                        <div className="flex gap-4 pt-3 border-t border-purple-900/20 text-xs text-gray-400 font-mono">
                          <button
                            onClick={() => handleLike(post.id)}
                            className={`flex items-center gap-1.5 transition-colors ${post.liked ? "text-purple-400 font-semibold" : "hover:text-white"}`}
                          >
                            <span>❤️</span> 
                            <span>{post.likes} Likes</span>
                          </button>
                          
                          <button 
                            onClick={() => handleToggleSavePost(post.id)}
                            className={`flex items-center gap-1.5 transition-colors ${post.saved ? "text-[#C084FC]" : "hover:text-white"}`}
                          >
                            <span>🔖</span> 
                            <span>{post.saved ? "Unsave" : "Save"}</span>
                          </button>

                          <button 
                            className="flex items-center gap-1.5 hover:text-white transition-colors"
                            onClick={() => alert(`Broadcasting "${post.title}" to shared academic channel.`)}
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share</span>
                          </button>
                        </div>
                      </article>
                    ))}
                </div>

                {/* Right Widgets: Food & Classes */}
                <div className="space-y-5">
                  {/* Food Widget */}
                  <div className="p-5 bg-[#120F26]/80 border border-purple-950/40 rounded-xl space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">Mess Food 🍳</span>
                      </div>
                      <button 
                        onClick={() => alert("Daily Diet Roster: Breakfast: 8am-9am | Lunch: 12:30pm-2pm | Dinner: 7:30pm-9pm")}
                        className="text-[11px] font-mono text-[#C084FC] hover:underline"
                      >
                        View All
                      </button>
                    </div>

                    <div className="p-4 bg-purple-950/25 border border-purple-500/15 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-[13px] text-white">Breakfast (CAMPUS MESS)</h4>
                          <span className="text-[10px] text-purple-400 font-mono">8:00 AM - 9:00 AM</span>
                        </div>
                        <span className="text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-mono">
                          Availed
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 font-mono leading-normal border-t border-purple-900/30 pt-2">
                        • Tea, Coffee, Aloo Paratha, Curd
                      </p>
                    </div>
                  </div>

                  {/* Instructor Lectures checklist */}
                  <div className="p-5 bg-[#120F26]/80 border border-purple-950/40 rounded-xl space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-semibold tracking-wide text-white">Classes 📖</h4>
                      <button onClick={() => setActiveTab("Classroom")} className="text-[11px] font-mono text-[#C084FC] hover:underline">
                        View All
                      </button>
                    </div>

                    <div className="p-4 bg-purple-950/25 border border-purple-500/15 rounded-lg space-y-3 text-start">
                      <div className="space-y-1">
                        <h4 className="font-semibold text-[13px] text-white">In House training II Year</h4>
                        <span className="text-[10px] text-purple-400 font-mono block">7:15 AM - 9:30 AM</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-[#8A2BE2]/10 pt-2.5 font-mono text-gray-400">
                        <div>
                          <span className="text-gray-500 block">Type:</span> Workshop
                        </div>
                        <div>
                          <span className="text-gray-500 block">Faculty:</span> Dr. R. Sharma
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== SCREEN 2: PROFILE PAGE ==================== */}
          {activeTab === "Profile" && (
            <div className="space-y-7 animate-fade-in text-start">
              
              {/* Profile Main Banner */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#5B14B7] to-[#12072B] p-6 lg:p-8 flex flex-col md:flex-row items-center md:items-end gap-6 shadow-2xl">
                <div className="relative group shrink-0">
                  <img
                    src={currentStudent.avatar}
                    alt={currentStudent.name}
                    className="w-28 h-28 rounded-full border-4 border-white/10 shadow-lg object-cover transform hover:scale-105 transition-transform"
                  />
                </div>

                <div className="flex-1 text-center md:text-left space-y-2">
                  <h3 className="text-2xl font-bold font-sans text-white uppercase tracking-tight">{currentStudent.name}</h3>
                  <p className="text-[#D8B4FE] text-xs font-mono">{currentStudent.rollNumber} • {currentStudent.branch}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setProfileEditForm({ ...currentStudent });
                    setIsEditProfileOpen(true);
                  }}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  📝 Edit Profile
                </button>
              </div>

              {/* Information Cards grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                
                {/* Card 1: Personal info */}
                <div className="p-6 bg-[#130E26]/75 border border-purple-950/40 rounded-xl space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] border-b border-purple-500/10 pb-2">
                    Personal Information
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Full Name</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Date of Birth</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.dob}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Phone Number</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.phone}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Email Address</span>
                      <p className="text-white mt-1 text-[13px] truncate">{currentStudent.email}</p>
                    </div>
                    <div className="truncate">
                      <span className="text-gray-500 block uppercase text-[10px]">Linkedin</span>
                      <a 
                        href={currentStudent.linkedin.startsWith("http") ? currentStudent.linkedin : `https://${currentStudent.linkedin}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-purple-400 hover:underline mt-1 text-[13px] block"
                      >
                        {currentStudent.linkedin}
                      </a>
                    </div>
                    <div className="truncate">
                      <span className="text-gray-500 block uppercase text-[10px]">Github</span>
                      <a 
                        href={currentStudent.github.startsWith("http") ? currentStudent.github : `https://${currentStudent.github}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-purple-400 hover:underline mt-1 text-[13px] block"
                      >
                        {currentStudent.github}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card 2: Academic Details */}
                <div className="p-6 bg-[#130E26]/75 border border-purple-950/40 rounded-xl space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] border-b border-purple-500/10 pb-2">
                    Academic Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Roll Number</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.rollNumber}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Enrollment No.</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.enrollmentNo}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Branch / Specialty</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.branch}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Semester</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.semester}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Section</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.section}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Admission No.</span>
                      <p className="text-white mt-1 text-[13px]">{currentStudent.admissionNo}</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Lower Section: CGPA and ID Card */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                
                {/* Academic Summary and radial cgpa */}
                <div className="p-6 bg-[#130E26]/75 border border-purple-950/40 rounded-xl space-y-6">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] border-b border-purple-500/10 pb-2">
                    Academic Summary
                  </h4>

                  <div className="flex flex-col sm:flex-row items-center gap-8 py-2">
                    {/* Radial CGPA design */}
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="54" className="stroke-purple-950 fill-none" strokeWidth="10" />
                        <circle
                          cx="64"
                          cy="64"
                          r="54"
                          className="stroke-[#8A2BE2] fill-none transition-all duration-1000"
                          strokeWidth="10"
                          strokeDasharray="339.29"
                          /* 8.4 out of 10 matches 84% stroke dashoffset = 339.29 * (1 - 0.84) = 54.28 */
                          strokeDashoffset={339.29 * (1 - currentStudent.cgpa / 10)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold font-sans text-white">{currentStudent.cgpa}</span>
                        <span className="text-[9px] font-mono text-purple-400 uppercase">CGPA</span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-4 w-full">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-gray-400">
                          <span>Credits Earned</span>
                          <span className="text-white">{currentStudent.creditsEarned} / {currentStudent.creditsTotal}</span>
                        </div>
                        <div className="h-2 w-full bg-purple-950 rounded-full overflow-hidden">
                          <div 
                            className="bg-[#8A2BE2] h-full rounded-full transition-all duration-1000" 
                            style={{ width: `${(currentStudent.creditsEarned / currentStudent.creditsTotal) * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="text-xs text-gray-400 leading-relaxed font-mono">
                        You have completed <span className="text-white font-bold">{currentStudent.creditsEarned}</span> academic credits out of the mandatory grad threshold. Your academic standing is <span className="text-green-400 font-bold">Excellent</span>.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Student ID card preview */}
                <div className="p-6 bg-[#130E26]/75 border border-purple-950/40 rounded-xl space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] border-b border-purple-500/10 pb-2">
                    Student ID Card
                  </h4>

                  <div className="relative mx-auto max-w-[340px] aspect-[1.58/1] rounded-2xl bg-gradient-to-br from-[#120731] via-[#1C004F] to-[#0D0023] p-5 border border-purple-500/30 overflow-hidden shadow-2xl group flex flex-col justify-between">
                    {/* Glowing highlight effects */}
                    <div className="absolute -top-12 -left-12 w-28 h-28 bg-[#8A2BE2]/10 rounded-full filter blur-xl"></div>
                    
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {/* Custom visual initials medallion */}
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/20 flex items-center justify-center font-bold text-xs text-white">
                          SK
                        </div>
                        <div>
                          <h5 className="text-[10px] uppercase font-mono tracking-widest text-[#D8B4FE] font-black">IRIS Portal</h5>
                          <span className="text-[6px] font-mono text-gray-500 block uppercase">Identity Security Node</span>
                        </div>
                      </div>
                      
                      <div className="text-[8px] font-mono text-green-400 uppercase bg-green-500/5 border border-green-500/20 px-1.5 py-0.5 rounded">
                        Active Sem IV
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 my-3">
                      <img
                        src={currentStudent.avatar}
                        alt="Id portrait"
                        className="w-12 h-12 rounded-lg border border-white/10 object-cover"
                      />
                      <div className="space-y-0.5 text-left">
                        <h4 className="text-sm font-bold text-white tracking-wide uppercase leading-tight">{currentStudent.name}</h4>
                        <p className="text-[8px] text-gray-400 font-mono italic">{currentStudent.rollNumber}</p>
                        <p className="text-[8px] text-purple-300 font-mono uppercase tracking-tight">{currentStudent.branch}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[7px] font-mono text-gray-500 border-t border-purple-950 pt-2">
                      <span>DOC ID: #ID-{currentStudent.enrollmentNo}</span>
                      <span>SECURE CREDENTIAL</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Edit Profile Modal */}
              {isEditProfileOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                  <div className="w-full max-w-md bg-[#120822] border border-[#8A2BE2]/30 rounded-xl p-6 space-y-4 shadow-3xl text-start">
                    <div className="flex justify-between items-center border-b border-purple-950 pb-2">
                      <h4 className="text-sm font-mono uppercase tracking-widest text-white font-bold">Edit Student Credentials</h4>
                      <button onClick={() => setIsEditProfileOpen(false)} className="text-gray-400 hover:text-white">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleProfileSave} className="space-y-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Full Name</label>
                        <input
                          type="text"
                          required
                          value={profileEditForm.name}
                          onChange={(e) => setProfileEditForm({ ...profileEditForm, name: e.target.value })}
                          className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Date of Birth</label>
                          <input
                            type="date"
                            required
                            value={profileEditForm.dob}
                            onChange={(e) => setProfileEditForm({ ...profileEditForm, dob: e.target.value })}
                            className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Phone Number</label>
                          <input
                            type="text"
                            required
                            value={profileEditForm.phone}
                            onChange={(e) => setProfileEditForm({ ...profileEditForm, phone: e.target.value })}
                            className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Email Address</label>
                        <input
                          type="email"
                          required
                          value={profileEditForm.email}
                          onChange={(e) => setProfileEditForm({ ...profileEditForm, email: e.target.value })}
                          className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Linkedin Link</label>
                          <input
                            type="text"
                            value={profileEditForm.linkedin}
                            onChange={(e) => setProfileEditForm({ ...profileEditForm, linkedin: e.target.value })}
                            className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Github Link</label>
                          <input
                            type="text"
                            value={profileEditForm.github}
                            onChange={(e) => setProfileEditForm({ ...profileEditForm, github: e.target.value })}
                            className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Avatar image URL</label>
                        <input
                          type="text"
                          value={profileEditForm.avatar}
                          onChange={(e) => setProfileEditForm({ ...profileEditForm, avatar: e.target.value })}
                          className="w-full bg-white/5 border border-purple-900/30 rounded px-3 py-2 text-white outline-none focus:border-purple-500 text-[10px]"
                        />
                      </div>

                      <div className="flex gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => setIsEditProfileOpen(false)}
                          className="flex-1 py-2 bg-white/5 border border-purple-950/40 rounded text-gray-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-2 bg-[#8A2BE2] hover:bg-purple-500 rounded text-white font-bold"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ==================== SCREEN 3: ATTENDANCE SCREEN ==================== */}
          {activeTab === "Attendance" && (
            <div className="space-y-7 animate-fade-in text-start">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">My Attendance</h3>
                <p className="text-xs text-gray-400 mt-1">Track your subject-wise presence and verify semester eligibility requirements.</p>
              </div>

              {/* Semesters list selectors */}
              <div className="flex flex-wrap gap-2 border-b border-purple-500/10 pb-4">
                {["Sem I", "Sem II", "Sem III", "Sem IV", "Sem V", "Sem VI", "Sem VII", "Sem VIII"].map(sem => (
                  <button
                    key={sem}
                    className={`px-4 py-2 text-xs font-mono rounded-lg border transition-all ${
                      sem === "Sem IV"
                        ? "bg-[#8A2BE2] text-white border-[#8A2BE2] font-semibold"
                        : "bg-[#130E26]/40 text-gray-400 border-purple-950/40 hover:text-white"
                    }`}
                    onClick={() => sem !== "Sem IV" && alert(`Navigating historical roster records for ${sem}.`)}
                  >
                    {sem}
                  </button>
                ))}
              </div>

              {/* Overall aggregate big card */}
              <div className="p-6 bg-gradient-to-r from-[#1E0942] to-[#0A0318] border border-purple-500/15 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-[#D8B4FE] uppercase tracking-wider block">Overall Aggregate (Sem IV)</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl lg:text-5xl font-black text-[#F59E0B]">83%</span>
                    <span className="text-xs text-gray-400 font-mono">394 / 477 Classes Attended</span>
                  </div>
                  <p className="text-xs text-gray-400 font-mono leading-relaxed max-w-md">
                    Excellent attendance maintenance. You meet the <span className="text-green-400 font-bold">75% threshold</span> for formal academic examination clearance.
                  </p>
                </div>

                {/* Simulated circle indicator */}
                <div className="w-24 h-24 flex items-center justify-center bg-purple-950/50 rounded-full border border-purple-500/10 shadow-inner shrink-0">
                  <span className="text-sm font-mono font-bold text-[#F59E0B]">Cleared</span>
                </div>
              </div>

              {/* Detailed course attendance list */}
              <div className="bg-[#120F26]/60 border border-purple-950/40 rounded-xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#05010B] text-[#C084FC] text-[10px] uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Course Code</th>
                        <th className="px-6 py-4">Course Name</th>
                        <th className="px-6 py-4 text-center">Total Classes</th>
                        <th className="px-6 py-4 text-center">Attended</th>
                        <th className="px-6 py-4 text-right">Percentage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-950/30 text-start">
                      {[
                        { code: "CS401", name: "Data Structures & Algorithms", total: 37, attended: 28, pct: 76, barCol: "bg-[#F59E0B]" },
                        { code: "AI401", name: "Machine Learning Fundamentals", total: 41, attended: 34, pct: 83, barCol: "bg-[#F59E0B]" },
                        { code: "AI402", name: "Deep Learning & Neural Networks", total: 32, attended: 26, pct: 81, barCol: "bg-[#F59E0B]" },
                        { code: "CS402", name: "Software Engineering", total: 34, attended: 27, pct: 79, barCol: "bg-[#F59E0B]" },
                        { code: "MA401", name: "Engineering Mathematics IV", total: 35, attended: 28, pct: 80, barCol: "bg-[#F59E0B]" },
                        { code: "CS403", name: "Computer Networks", total: 49, attended: 46, pct: 94, barCol: "bg-[#10B981]" },
                        { code: "AI403", name: "Natural Language Processing", total: 47, attended: 37, pct: 79, barCol: "bg-[#F59E0B]" }
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-purple-950/15 transition-colors">
                          <td className="px-6 py-4 text-[#F43F5E] font-bold">{item.code}</td>
                          <td className="px-6 py-4 font-sans text-white font-medium">{item.name}</td>
                          <td className="px-6 py-4 text-center text-gray-300">{item.total}</td>
                          <td className="px-6 py-4 text-center text-gray-300">{item.attended}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-3 w-40 ml-auto">
                              <span className="font-bold text-white whitespace-nowrap">{item.pct}%</span>
                              <div className="w-20 h-1.5 bg-purple-950 rounded-full overflow-hidden block">
                                <div className={`h-full rounded-full ${item.barCol}`} style={{ width: `${item.pct}%` }}></div>
                              </div>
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

          {/* ==================== SCREEN 4: CLASSROOM INTERACTIVE ==================== */}
          {activeTab === "Classroom" && (
            <div className="space-y-6 animate-fade-in text-start">
              
              {!activeVirtualClass ? (
                <>
                  <div>
                    <h3 className="text-xl font-bold font-sans text-white">My Classrooms</h3>
                    <p className="text-xs text-gray-400 mt-1">Access virtual lectures instruction boards, milestones, and syllabus study grids.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    {[
                      { subject: "Data Structures", instructor: "Dr. Priya Sharma", code: "CSE-402", topics: ["Trees", "Heaps", "Hashing"] },
                      { subject: "Machine Learning", instructor: "Dr. Priya Sharma", code: "CSE-402", topics: ["SVM", "Decision Trees", "Ensembles"] },
                      { subject: "Compiler Design", instructor: "Dr. Priya Sharma", code: "CSE-402", topics: ["Parser", "Lexer", "Abstract Syntax Tree"] },
                      { subject: "Social Networks", instructor: "Dr. Priya Sharma", code: "CSE-402", topics: ["Link Prediction", "PageRank", "Small World"] }
                    ].map((cls, idx) => (
                      <div key={idx} className="p-6 bg-[#130E26]/60 border border-purple-950/40 hover:border-[#8A2BE2]/30 rounded-xl space-y-4 transition-all flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <h4 className="text-lg font-bold text-white font-sans">{cls.subject}</h4>
                            <span className="text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded font-mono">
                              {cls.code}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 font-mono">{cls.instructor}</p>
                          
                          <div className="flex flex-wrap gap-1 pt-2">
                            {cls.topics.map((t, i) => (
                              <span key={i} className="text-[9px] font-mono bg-white/5 text-gray-300 px-2 py-0.5 rounded">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => setActiveVirtualClass(cls.subject)}
                          className="w-full mt-4 py-2.5 bg-gradient-to-r from-purple-950 to-indigo-950 hover:from-purple-900 hover:to-indigo-900 border border-purple-500/20 rounded-lg text-xs font-semibold text-center text-[#D8B4FE] transition-all cursor-pointer"
                        >
                          Enter Class
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                /* Virtual Classroom Interface */
                <div className="space-y-6">
                  <div className="flex justify-between items-center bg-purple-950/20 border border-purple-500/20 rounded-xl p-4">
                    <div>
                      <span className="text-[10px] font-mono text-purple-400 uppercase">Virtual Classroom</span>
                      <h4 className="text-lg font-bold text-white font-sans mt-0.5">{activeVirtualClass} Lecture Hall</h4>
                    </div>
                    <button
                      onClick={() => setActiveVirtualClass(null)}
                      className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded border border-white/10"
                    >
                      ← Back to Classrooms
                    </button>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    {/* Left Column: Forum and live lesson */}
                    <div className="xl:col-span-2 space-y-4">
                      {/* Simulated Lecture Module video mockup */}
                      <div className="aspect-video w-full rounded-xl bg-black border border-purple-900/40 overflow-hidden relative flex flex-col justify-between p-4 bg-gradient-to-tr from-purple-950/10 via-black to-indigo-950/10">
                        {/* Fake Stream overhead overlay */}
                        <div className="flex justify-between text-[10px] font-mono text-red-500 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded w-fit uppercase font-semibold">
                          ● RECORDING DEPOSIT
                        </div>

                        <div className="text-center space-y-3 p-10">
                          <p className="text-white text-base font-bold">Lecture 14: Dynamic Programming & Binary Trees Optimization</p>
                          <p className="text-xs text-gray-400 font-mono">Published by Dr. Priya Sharma • Duration: 1hr 15m</p>
                          <button
                            onClick={() => alert("Streampack loading: Buffering offline media stream.")}
                            className="bg-[#8A2BE2] hover:bg-purple-500 text-white p-3 rounded-full inline-flex items-center justify-center mx-auto"
                          >
                            <Play className="w-5 h-5 fill-white" />
                          </button>
                        </div>

                        <div className="text-right text-[10px] font-mono text-gray-500">
                          Secure Academic Storage
                        </div>
                      </div>

                      {/* Live class chat/forum board */}
                      <div className="p-5 bg-[#120D23]/80 border border-purple-500/10 rounded-xl space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-[#C084FC]">Lecture Discussion Forum</h4>
                        
                        <div className="space-y-2.5 max-h-52 overflow-y-auto">
                          {forumPosts.map(p => (
                            <div key={p.id} className="p-2.5 bg-white/5 border border-white/5 rounded text-xs text-start">
                              <div className="flex justify-between font-mono text-[10px]">
                                <span className={p.sender.startsWith("Prof") ? "text-[#C084FC] font-bold" : "text-gray-400"}>{p.sender}</span>
                                <span className="text-gray-500">{p.time}</span>
                              </div>
                              <p className="text-white mt-1 font-sans">{p.text}</p>
                            </div>
                          ))}
                        </div>

                        {/* Post sender */}
                        <div className="flex gap-2 pt-2 border-t border-purple-950/45">
                          <input
                            type="text"
                            placeholder="Post message to professor and classroom..."
                            value={newForumInput}
                            onChange={(e) => setNewForumInput(e.target.value)}
                            className="flex-1 bg-black/40 border border-purple-900/40 rounded px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                if (!newForumInput) return;
                                setForumPosts(prev => [
                                  ...prev,
                                  { id: Date.now(), text: newForumInput, sender: "Sunil Kumar (You)", time: "Just now" }
                                ]);
                                setNewForumInput("");
                              }
                            }}
                          />
                          <button
                            onClick={() => {
                              if (!newForumInput) return;
                              setForumPosts(prev => [
                                ...prev,
                                { id: Date.now(), text: newForumInput, sender: "Sunil Kumar (You)", time: "Just now" }
                              ]);
                              setNewForumInput("");
                            }}
                            className="p-2 bg-[#8A2BE2] hover:bg-purple-500 text-white rounded cursor-pointer"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Right column sidebar inside class */}
                    <div className="space-y-5">
                      {/* Lecture index */}
                      <div className="p-4 bg-[#120B26]/90 border border-purple-500/10 rounded-xl space-y-3 text-start text-xs font-mono">
                        <h4 className="text-purple-300 font-bold uppercase tracking-wider text-[11px]">Syllabus Milestones</h4>
                        <div className="space-y-2">
                          <div className="p-2 bg-green-500/5 text-green-400 border border-green-500/20 rounded flex items-center gap-2">
                            <span>✓</span> Module 1: Complexity Analysis (Completed)
                          </div>
                          <div className="p-2 bg-green-500/5 text-green-400 border border-green-500/20 rounded flex items-center gap-2">
                            <span>✓</span> Module 2: Trees and AVL Maps (Completed)
                          </div>
                          <div className="p-2 bg-purple-500/5 text-[#D8B4FE] border border-[#8A2BE2]/20 rounded flex items-center gap-2">
                            <span>●</span> Module 3: Hashing & Heaps (Active)
                          </div>
                          <div className="p-2 bg-white/5 text-gray-500 rounded flex items-center gap-2">
                            <span>○</span> Module 4: Graph Algorithmic Structures
                          </div>
                        </div>
                      </div>

                      {/* Resources */}
                      <div className="p-4 bg-[#120B26]/90 border border-purple-500/10 rounded-xl space-y-3 text-start text-xs font-mono">
                        <h4 className="text-purple-300 font-bold uppercase tracking-wider text-[11px]">Chapter Slides & Slips</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-purple-950/20 border border-purple-950/50 rounded hover:bg-purple-900/10 cursor-pointer">
                            <span>📁 slides_heap_trees.pdf</span>
                            <Download className="w-3.5 h-3.5 text-purple-400" />
                          </div>
                          <div className="flex justify-between items-center p-2 bg-purple-950/20 border border-purple-950/50 rounded hover:bg-purple-900/10 cursor-pointer">
                            <span>📁 problem_set_3.zip</span>
                            <Download className="w-3.5 h-3.5 text-purple-400" />
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* ==================== SCREEN 5: COURSE REGISTRATION ==================== */}
          {activeTab === "Course Registration" && (
            <div className="space-y-6 animate-fade-in text-start">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Course Registration</h3>
                <p className="text-xs text-gray-400 mt-1">Select and add core or elective classes to lock your current semester timetable.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Available courses to elect list */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="p-5 bg-[#120C26]/80 border border-purple-500/10 rounded-xl space-y-4">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#C084FC]">Electives Offered for Sem IV</h4>
                    
                    <div className="space-y-3.5">
                      {availableElectives.map((item, idx) => {
                        const isRegistered = registeredCourses.some(c => c === item.name);
                        return (
                          <div key={idx} className="p-4 bg-purple-950/20 border border-purple-500/10 rounded-lg flex items-center justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs text-[#F43F5E] font-bold">{item.code}</span>
                                <h5 className="font-bold text-sm text-white font-sans">{item.name}</h5>
                              </div>
                              <p className="text-xs text-gray-400 font-mono">Prof: {item.prof} • Credits: {item.credits}</p>
                            </div>

                            <button
                              onClick={() => {
                                if (isRegistered) {
                                  setRegisteredCourses(prev => prev.filter(c => c !== item.name));
                                } else {
                                  setRegisteredCourses(prev => [...prev, item.name]);
                                }
                              }}
                              className={`px-4 py-2 text-xs font-mono rounded cursor-pointer transition-all uppercase font-bold tracking-tight ${
                                isRegistered
                                  ? "bg-purple-900/40 text-purple-300 border border-purple-500/30"
                                  : "bg-[#8A2BE2] text-white hover:bg-purple-500"
                              }`}
                            >
                              {isRegistered ? "Deselect" : "Select Course"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Left Card sidebar registered checkout info */}
                <div className="p-5 bg-[#120C26]/80 border border-purple-500/10 rounded-xl h-fit space-y-4 text-start">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C084FC] border-b border-purple-950/40 pb-2">
                    Registered Schedule
                  </h4>

                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {registeredCourses.map((c, idx) => (
                      <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded text-xs font-mono text-white flex justify-between items-center">
                        <div>
                          <p className="font-sans font-bold">{c}</p>
                          <span className="text-[10px] text-gray-500">Semester Core Module</span>
                        </div>
                        <button 
                          onClick={() => setRegisteredCourses(prev => prev.filter(item => item !== c))}
                          className="text-gray-500 hover:text-red-400 text-base font-bold"
                          title="Drop class"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-purple-950/30 p-3 rounded text-xs font-mono text-gray-400 space-y-1">
                    <div className="flex justify-between">
                      <span>Total Courses:</span>
                      <span className="text-white font-bold">{registeredCourses.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Credits:</span>
                      <span className="text-white font-bold">{registeredCourses.length * 4} Credits</span>
                    </div>
                  </div>

                  <button
                    onClick={() => alert("Verification Cleared: Sem IV courses locked into IRIS Institutional ledger.")}
                    className="w-full py-2.5 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 rounded-lg text-xs font-bold font-sans text-white text-center transition-all cursor-pointer"
                  >
                    Confirm & Publish Class registration
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ==================== SCREEN 6: FEEDBACK MODULE ==================== */}
          {activeTab === "Feedback" && (
            <div className="space-y-6 animate-fade-in text-start max-w-2xl mx-auto">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Course Feedback & Survey</h3>
                <p className="text-xs text-gray-400 mt-1">Submit confidential performance appraisals on courses, teaching style, and materials.</p>
              </div>

              {!feedbackSubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFeedbackSubmitted(true);
                  }}
                  className="p-6 bg-[#130E26]/60 border border-purple-500/10 rounded-xl space-y-5 text-xs text-start font-mono"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#C084FC] uppercase block">Select Subject</label>
                      <select
                        value={feedbackForm.subject}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, subject: e.target.value })}
                        className="w-full bg-[#120D23] border border-purple-900/30 text-white rounded px-3 py-2 outline-none focus:border-purple-500"
                      >
                        <option>Data Structures</option>
                        <option>Machine Learning</option>
                        <option>Compiler Design</option>
                        <option>Social Networks</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-[#C084FC] uppercase block">Instructor Name</label>
                      <input
                        type="text"
                        disabled
                        value={feedbackForm.faculty}
                        className="w-full bg-[#120D23]/50 border border-purple-900/30 text-gray-400 rounded px-3 py-2 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* Rating sets */}
                  <div className="space-y-4 pt-2">
                    {[
                      { key: "clarity", title: "Lecturing Clarity and Explanation" },
                      { key: "materials", title: "Quality of Classroom Exercises & Homework Notes" },
                      { key: "grading", title: "Fairness of Grading and Timely Evaluations" }
                    ].map((row) => (
                      <div key={row.key} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-gray-300 font-sans">{row.title}</span>
                          <span className="text-[#F59E0B] font-bold">{(feedbackForm as any)[row.key]} / 5</span>
                        </div>
                        <div className="flex gap-2.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFeedbackForm(prev => ({ ...prev, [row.key]: star }))}
                              className={`flex-1 py-1 px-3 border rounded text-center transition-colors font-bold ${
                                (feedbackForm as any)[row.key] >= star
                                  ? "bg-[#8A2BE2]/20 border-[#8A2BE2] text-white"
                                  : "bg-white/5 border-purple-950/40 text-gray-500 hover:text-white"
                              }`}
                            >
                              {star}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Comment */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#C084FC] block uppercase">Additional remarks (Highly confidential)</label>
                    <textarea
                      rows={3}
                      value={feedbackForm.comments}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, comments: e.target.value })}
                      placeholder="Discuss clarity pacing, lab assignments, or accessibility..."
                      className="w-full bg-[#120D23] border border-purple-900/30 text-white rounded px-3 py-2 outline-none focus:border-purple-500 font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#8A2BE2] hover:bg-purple-500 text-white uppercase tracking-wider font-bold rounded-lg transition-colors font-sans cursor-pointer"
                  >
                    Submit Appraisals Securely
                  </button>
                </form>
              ) : (
                <div className="p-8 bg-[#120B23]/70 border border-green-500/20 rounded-xl text-center space-y-4">
                  <span className="text-4xl text-green-400">✓</span>
                  <div>
                    <h4 className="text-white font-bold text-base">Feedback Transmitted Cleanly</h4>
                    <p className="text-xs text-gray-400 font-normal mt-1">Thank you. Your feedback is securely anonymized and logged into classroom analytics.</p>
                  </div>
                  <button
                    onClick={() => {
                      setFeedbackForm({ subject: "Data Structures", faculty: "Dr. Priya Sharma", clarity: 5, materials: 4, grading: 5, comments: "" });
                      setFeedbackSubmitted(false);
                    }}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-xs rounded text-white"
                  >
                    Submit another feedback Form
                  </button>
                </div>
              )}

            </div>
          )}

          {/* ==================== SCREEN 7: EXAMINATIONS SCHEDULE ==================== */}
          {activeTab === "Examinations" && (
            <div className="space-y-6 animate-fade-in text-start">
              
              {/* Header block with download button */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-purple-500/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-sans text-white uppercase tracking-tight">Exam Schedule – May–June 2025</h3>
                  <p className="text-xs text-gray-400 mt-1">End Semester Examinations checklist dates, schedules, and active hall cards.</p>
                </div>
                <button
                  type="button"
                  onClick={() => alert("Simulated Download: Your digital ADMIT CARD with secure cryptography hash has been compiled and saved to local files.")}
                  className="px-4 py-2 bg-[#8A2BE2] hover:bg-purple-500 text-xs font-bold text-white rounded-lg flex items-center gap-2 cursor-pointer uppercase transition-all"
                >
                  📥 Download Admit Card
                </button>
              </div>

              {/* Ticking live countdown widget */}
              <div className="p-6 bg-gradient-to-r from-[#210D49] to-[#0D0021] border border-purple-500/25 rounded-2xl flex flex-col xl:flex-row justify-between gap-6 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/5 rounded-full filter blur-xl"></div>
                
                <div className="space-y-2 relative">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-500 uppercase">
                    <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping"></span>
                    <span>Next Exam: Engineering Mathematics IV</span>
                  </div>
                  
                  {/* Countdown blocks row */}
                  <div className="flex items-center gap-4 pt-2">
                    <div className="text-center">
                      <span className="text-3xl lg:text-4xl font-extrabold text-white text-shadow-lg font-mono block leading-none">{countdown.days}</span>
                      <span className="text-[9px] text-gray-400 uppercase font-mono block mt-1.5">Days</span>
                    </div>
                    <span className="text-gray-600 font-extrabold text-2xl font-mono leading-none">:</span>
                    <div className="text-center">
                      <span className="text-3xl lg:text-4xl font-extrabold text-white font-mono block leading-none">{countdown.hours}</span>
                      <span className="text-[9px] text-gray-400 uppercase font-mono block mt-1.5">Hours</span>
                    </div>
                    <span className="text-gray-600 font-extrabold text-2xl font-mono leading-none">:</span>
                    <div className="text-center">
                      <span className="text-3xl lg:text-4xl font-extrabold text-white font-mono block leading-none">{countdown.minutes}</span>
                      <span className="text-[9px] text-gray-400 uppercase font-mono block mt-1.5">Mins</span>
                    </div>
                    <span className="text-gray-600 font-extrabold text-2xl font-mono leading-none">:</span>
                    <div className="text-center">
                      <span className="text-3xl lg:text-4xl font-extrabold text-white font-mono block leading-none">{countdown.seconds}</span>
                      <span className="text-[9px] text-gray-400 uppercase font-mono block mt-1.5">Secs</span>
                    </div>
                  </div>
                </div>

                {/* Right Details on Countdown */}
                <div className="flex flex-col justify-center text-xs font-mono text-gray-300 border-t xl:border-t-0 xl:border-l border-purple-950/70 pt-4 xl:pt-0 xl:pl-6 leading-relaxed space-y-1">
                  <div>
                    <span className="text-gray-500 block">Date & Time</span>
                    <p className="text-white font-bold text-[13px]">2025-05-20 • 09:00 AM</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <span className="text-gray-500 block">Room</span>
                      <p className="text-[#C084FC] font-semibold">E-101</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Duration</span>
                      <p className="text-gray-300">3 hrs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* TIMETABLE SPREADSHEEET TABLE */}
              <div className="bg-[#120F26]/60 border border-purple-950/40 rounded-xl overflow-hidden shadow-xl">
                <div className="p-4 bg-[#05010B] border-b border-purple-950/50 flex justify-between items-center">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#C084FC]">Examination Timetable</h4>
                  <span className="text-[9px] font-mono bg-purple-950/80 text-[#D8B4FE] border border-purple-500/20 px-2 py-0.5 rounded-full uppercase">
                    8 Upcoming
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#05010B]/30 text-purple-400 text-[10px] uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Day</th>
                        <th className="px-6 py-4">Subject</th>
                        <th className="px-6 py-4">Time</th>
                        <th className="px-6 py-4">Room</th>
                        <th className="px-6 py-4">Duration</th>
                        <th className="px-6 py-4 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-950/30 text-start">
                      {[
                        { date: "2025-05-20", day: "Tuesday", subject: "Engineering Mathematics IV", time: "09:00 AM", room: "E-101", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-05-22", day: "Thursday", subject: "Data Structures & Algorithms", time: "09:00 AM", room: "CS-201", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-05-24", day: "Saturday", subject: "Machine Learning Fundamentals", time: "02:00 PM", room: "AI-101", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-05-26", day: "Monday", subject: "Computer Networks", time: "09:00 AM", room: "E-203", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-05-28", day: "Wednesday", subject: "Software Engineering", time: "02:00 PM", room: "CS-301", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-05-30", day: "Friday", subject: "Deep Learning & Neural Networks", time: "09:00 AM", room: "AI-102", duration: "3 hrs", status: "UPCOMING" },
                        { date: "2025-06-02", day: "Monday", subject: "Database Management Systems", time: "02:00 PM", room: "CS-202", duration: "3 hrs", status: "UPCOMING" }
                      ].map((exam, idx) => (
                        <tr key={idx} className="hover:bg-purple-950/15 transition-colors">
                          <td className="px-6 py-4 text-[#F43F5E] font-bold">{exam.date}</td>
                          <td className="px-6 py-4 text-gray-400">{exam.day}</td>
                          <td className="px-6 py-4 text-white font-sans font-semibold">{exam.subject}</td>
                          <td className="px-6 py-4 text-gray-300">{exam.time}</td>
                          <td className="px-6 py-4 text-purple-300">{exam.room}</td>
                          <td className="px-6 py-4 text-gray-400">{exam.duration}</td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-[9px] bg-purple-500/10 text-[#C084FC] border border-purple-500/25 px-2 py-0.5 rounded-full font-bold">
                              {exam.status}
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

          {/* ==================== SCREEN 8: ONLINE EXAM ==================== */}
          {activeTab === "Online Exam" && (
            <div className="space-y-6 animate-fade-in text-start max-w-2xl mx-auto">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Online Exam Terminal</h3>
                <p className="text-xs text-gray-400 mt-1">Authenticate and attempt active classroom digital quizzes under institutional monitoring.</p>
              </div>

              {!quizStarted ? (
                /* Entrance state */
                <div className="p-6 bg-[#130E26]/60 border border-purple-500/10 rounded-xl space-y-4 font-mono text-xs text-start">
                  <h4 className="text-sm font-bold font-sans text-white border-b border-purple-950 pb-2">Active Assessments Available</h4>
                  
                  <div className="p-4 bg-purple-950/30 border border-purple-500/10 rounded-lg space-y-3.5 flex flex-col sm:flex-row justify-between sm:items-center">
                    <div className="space-y-1">
                      <h5 className="text-sm font-semibold text-white font-sans">Sem IV Mock Quiz (Algorithms & ML)</h5>
                      <p className="text-gray-400">Questions: 3 • Time Allowed: 2 mins • Weightage: 10% Attendance Bonus</p>
                    </div>
                    <button
                      onClick={() => setQuizStarted(true)}
                      className="px-5 py-2 hover:bg-purple-500 bg-[#8A2BE2] text-white uppercase font-bold rounded cursor-pointer leading-none text-center transform hover:scale-102 transition-all"
                    >
                      Launch Exam 🚀
                    </button>
                  </div>

                  <div className="p-3 bg-red-500/5 text-red-400 border border-red-500/10 rounded-md flex items-start gap-2 text-xs font-sans mt-2 leading-relaxed">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <p>
                      <strong>Security Mandate:</strong> Opening other tabs, minimizing the browser window, or capturing shortcuts may trip the automated proctoring telemetry system.
                    </p>
                  </div>
                </div>
              ) : quizScore === null ? (
                /* Run Active Quiz style */
                <div className="p-6 bg-[#120B24] border border-[#8A2BE2]/30 rounded-xl space-y-6 text-start">
                  <div className="flex justify-between items-center border-b border-purple-950 pb-3">
                    <h4 className="text-xs font-mono uppercase text-purple-300">Sem IV Assessment Terminal</h4>
                    <span className="text-[10px] font-mono bg-red-600/10 text-red-400 border border-red-600/20 px-2 py-0.5 rounded-full">
                      Telemetry Session Active
                    </span>
                  </div>

                  {/* Ask questions */}
                  <div className="space-y-6">
                    {quizQuestions.map((item, qIdx) => (
                      <div key={item.id} className="space-y-2.5 font-mono text-xs text-start">
                        <p className="font-sans text-sm font-bold text-white leading-relaxed">
                          Q{qIdx + 1}. {item.q}
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1.5">
                          {item.options.map((opt, optIdx) => {
                            const isSelected = quizAnswers[item.id] === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => setQuizAnswers(prev => ({ ...prev, [item.id]: optIdx }))}
                                className={`p-3 text-left rounded-lg border font-mono text-xs transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[#8A2BE2]/20 border-[#8A2BE2] text-white font-bold"
                                    : "bg-white/5 border-purple-950/40 text-gray-300 hover:bg-white/10"
                                }`}
                              >
                                <span className="opacity-40 mr-1">{String.fromCharCode(65 + optIdx)})</span> {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submit test button */}
                  <div className="flex gap-2.5 pt-4 border-t border-purple-950/40">
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizStarted(false);
                      }}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-xs text-gray-400 hover:text-white rounded font-sans"
                    >
                      Abstain Exam
                    </button>
                    <button
                      onClick={() => {
                        // Calculate score
                        let sc = 0;
                        quizQuestions.forEach(q => {
                          if (quizAnswers[q.id] === q.correct) sc++;
                        });
                        setQuizScore(sc);
                      }}
                      className="flex-1 py-2 bg-[#8A2BE2] hover:bg-purple-500 rounded text-xs font-bold font-sans text-white text-center transition-colors cursor-pointer"
                    >
                      Submit Exam Papers
                    </button>
                  </div>
                </div>
              ) : (
                /* Done scores */
                <div className="p-8 bg-[#120B24]/75 border border-purple-500/20 rounded-xl text-center space-y-4">
                  <span className="text-4xl">📊</span>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-base font-sans">Assessment Finalized</h4>
                    <p className="text-xs text-gray-400 font-mono">Your graded test has been logged under verification ledger.</p>
                  </div>

                  <div className="p-4 bg-purple-950/30 border border-purple-500/10 rounded-lg inline-block py-3 px-8 font-mono">
                    <span className="text-gray-500 text-xs uppercase block tracking-wider">Your Score</span>
                    <span className="text-3xl font-black text-[#F59E0B] block mt-1">{quizScore} / {quizQuestions.length}</span>
                    <span className="text-[10px] text-green-400 block mt-1">
                      {quizScore === 3 ? "Excellent (100%)" : quizScore >= 2 ? "Satisfactory (66%)" : "Needs Review"}
                    </span>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setQuizScore(null);
                        setQuizAnswers({});
                        setQuizStarted(false);
                      }}
                      className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-xs rounded-lg text-white"
                    >
                      Finish and Return
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ==================== SCREEN 9: CALENDAR EVENTS ==================== */}
          {activeTab === "Calendar" && (
            <div className="space-y-6 animate-fade-in text-start">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Student Calendar</h3>
                <p className="text-xs text-gray-400 mt-1">Monitor semester examinations, holidays, placement webinars, and research showcases.</p>
              </div>

              {/* Grid block layout calendar list */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { date: "May 10", title: "ML Guest Lecture by Nvidia Group", type: "Webinar", desc: "Interactive streaming on GPU architectures and cuDNN.", col: "border-l-4 border-blue-500" },
                  { date: "May 15", title: "Technovation Team Registration Closes", type: "Registration", desc: "Submit paper abstract/robotics blueprint.", col: "border-l-4 border-purple-500" },
                  { date: "May 20", title: "End Sem: Engineering Mathematics IV", type: "Examination", desc: "09:00 AM • Room E-101 • Weightage: 40% Final", col: "border-l-4 border-red-500" },
                  { date: "May 22", title: "End Sem: Data Structures & Algorithms", type: "Examination", desc: "09:00 AM • Room CS-201 • Written + Code Lab", col: "border-l-4 border-red-500" },
                  { date: "Jun 05", title: "Summer Placement Registry Starts", type: "Placement", desc: "Lock credits index and resume file uploads.", col: "border-l-4 border-green-500" },
                  { date: "Jun 12", title: "Summer Internship Orientation Session", type: "Introductory", desc: "Required for all B.Tech II & III Year students.", col: "border-l-4 border-teal-500" }
                ].map((ev, idx) => (
                  <div key={idx} className={`p-5 bg-[#130E26]/60 border border-purple-950/40 rounded-xl hover:border-purple-500/20 transition-all space-y-2.5 ${ev.col}`}>
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#C084FC] font-bold">{ev.date}</span>
                      <span className="text-gray-500 text-[10px] uppercase font-semibold">{ev.type}</span>
                    </div>

                    <h4 className="font-bold text-sm text-white font-sans">{ev.title}</h4>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">{ev.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ==================== SCREEN 10: PLACEMENTS ==================== */}
          {activeTab === "Placements" && (
            <div className="space-y-6 animate-fade-in text-start">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Placement Cell Terminal</h3>
                <p className="text-xs text-gray-400 mt-1">Review active job profiles of leading companies, salary packages, and apply for recruitment.</p>
              </div>

              <div className="p-4 bg-purple-950/15 border border-purple-500/10 rounded-xl space-y-2 text-xs font-mono">
                <p className="text-white font-bold">Eligibility Clearance Standing</p>
                <p className="text-gray-400">
                  Your GPA index is <span className="text-[#F59E0B] font-bold">{currentStudent.cgpa} CGPA</span>. You qualify for <span className="text-green-400 font-bold">All</span> corporate listings listed under Sem IV.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                {placements.map((plc) => (
                  <div key={plc.id} className="p-5 bg-[#130E22]/80 border border-purple-950/40 hover:border-[#8A2BE2]/30 rounded-xl space-y-4 transition-all text-start font-mono text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[#C084FC] uppercase block font-bold tracking-widest text-[10px]">RECRUITER</span>
                        <h4 className="text-lg font-bold text-white font-sans mt-0.5">{plc.company}</h4>
                      </div>
                      <span className="text-[10px] bg-purple-500/10 text-purple-200 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
                        {plc.package}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-gray-500 text-[10px] uppercase block">Position Offered</span>
                      <p className="text-gray-100 font-sans font-medium text-sm">{plc.role}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-purple-950/40">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        plc.status === "Selected" 
                          ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                          : plc.status === "In-Review"
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-purple-500/5 text-purple-300 border border-purple-500/10"
                      }`}>
                        {plc.status}
                      </span>

                      <button
                        onClick={() => {
                          if (plc.applied) {
                            alert("Already submitted formal profile for this corporate grad listing.");
                            return;
                          }
                          setPlacements(prev =>
                            prev.map(p => (p.id === plc.id ? { ...p, applied: true, status: "In-Review" } : p))
                          );
                          alert(`Success: Your academic transcript and resume have been indexed and sent to ${plc.company}'s HR node.`);
                        }}
                        className={`px-4 py-2 font-bold rounded cursor-pointer leading-none uppercase ${
                          plc.applied
                            ? "bg-purple-950/40 text-purple-400 border border-purple-900/40"
                            : "bg-[#8A2BE2] text-white hover:bg-purple-500"
                        }`}
                      >
                        {plc.applied ? "Applied" : "Apply Now"}
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ==================== SCREEN 11: STUDENT DRIVE ==================== */}
          {activeTab === "Drive" && (
            <div className="space-y-6 animate-fade-in text-start">
              <div>
                <h3 className="text-xl font-bold font-sans text-white">Student Drive</h3>
                <p className="text-xs text-gray-400 mt-1">Review, filter, and download important academic documents, lecture records, and syllabus materials.</p>
              </div>

              {/* Box of documents standard checklist */}
              <div className="p-6 bg-[#130E26]/60 border border-purple-950/40 rounded-xl space-y-4">
                <div className="space-y-3">
                  {[
                    "Notes_Sem4.pdf",
                    "Project_Report_v2.docx",
                    "Syllabus.pdf"
                  ].map((filename, idx) => {
                    const status = downloads[filename] || "idle";
                    return (
                      <div key={idx} className="p-4 bg-purple-950/20 border border-purple-500/10 hover:border-purple-500/35 rounded-xl transition-all flex items-center justify-between gap-4 font-mono text-xs">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">📄</span>
                          <div>
                            <p className="font-bold text-white text-[13px] font-sans">{filename}</p>
                            <span className="text-[10px] text-gray-400 block mt-0.5">Secure Document • 1.4 MB</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDownloadSim(filename)}
                          disabled={status === "downloading"}
                          className={`px-4 py-2 rounded font-bold uppercase transition-all tracking-tight cursor-pointer ${
                            status === "done"
                              ? "bg-green-500/10 text-green-400 border border-green-500/20"
                              : status === "downloading"
                              ? "bg-purple-900/40 border border-purple-900/40 text-purple-400 cursor-not-allowed"
                              : "bg-[#8A2BE2] hover:bg-purple-500 text-white"
                          }`}
                        >
                          {status === "done" ? (
                            <span className="flex items-center gap-1.5 font-bold">
                              ✓ Downloaded
                            </span>
                          ) : status === "downloading" ? (
                            <span className="flex items-center gap-1.5">
                              Saving...
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 font-sans justify-center">
                              Download
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

    </div>
  );
}
