import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Clock, Bell, ChevronLeft, ChevronRight, LayoutDashboard, Home, Key, CheckSquare,
  FileText, ShieldAlert, Check, X, Search, Filter, AlertTriangle, MessageSquare,
  Send, User, Moon, Sun, ArrowRight, CornerDownRight, Phone, Users, CheckCircle,
  HelpCircle, ChevronDown, ChevronUp, MapPin, Mail, Award, Calendar, Settings
} from "lucide-react";

interface WardenDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

// Interfaces
interface RoomOccupant {
  name: string;
  course: string;
  year: string;
  contact: string;
  email: string;
  parentContact: string;
}

interface Room {
  roomNo: string;
  floor: string;
  type: "AC" | "Non-AC";
  sharing: "2-Sharing" | "3-Sharing" | "4-Sharing";
  occupants: RoomOccupant[];
  capacity: number;
}

interface TransferRequest {
  id: string;
  studentName: string;
  currentRoom: string;
  reason: string;
  preferredType: "AC" | "Non-AC";
  date: string;
  status: "Pending" | "Approved" | "Rejected";
}

interface GatePass {
  id: string;
  studentName: string;
  roomNo: string;
  passType: "Day Out" | "Home Visit";
  dates: string;
  times: string;
  destination: string;
  reason: string;
  contact: string;
  status: "Pending" | "Approved" | "Rejected";
  rejectionReason?: string;
}

interface Complaint {
  id: string;
  studentName: string;
  roomNo: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  date: string;
  description: string;
  status: "Open" | "In Progress" | "Resolved";
  wardenNote?: string;
}

interface Notice {
  id: string;
  category: "Important" | "General" | "Info";
  title: string;
  message: string;
  target: string;
  date: string;
}

export default function WardenDashboard({
  userEmail,
  theme,
  setTheme,
  onLogout
}: WardenDashboardProps) {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"dashboard" | "allocation" | "gatepass" | "complaints" | "residents" | "settings">("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Sub-tabs State
  const [allocationSubTab, setAllocationSubTab] = useState<"all" | "transfers" | "vacant">("all");
  const [noticesSubTab, setNoticesSubTab] = useState<"send" | "directory">("send");

  // Filter States
  const [gatePassFilter, setGatePassFilter] = useState<"Pending" | "Approved" | "Rejected" | "All">("Pending");
  const [complaintsFilter, setComplaintsFilter] = useState<"Open" | "In Progress" | "Resolved" | "All">("Open");

  // Search & Filters Inside Tabs
  const [roomSearch, setRoomSearch] = useState<string>("");
  const [roomFloorFilter, setRoomFloorFilter] = useState<string>("All");
  const [residentSearch, setResidentSearch] = useState<string>("");
  const [residentRoomFilter, setResidentRoomFilter] = useState<string>("");

  // Expended Rooms (View details)
  const [expandedRooms, setExpandedRooms] = useState<Record<string, boolean>>({});

  // Active / Selected Student Profile Modal State
  const [selectedStudent, setSelectedStudent] = useState<RoomOccupant | null>(null);

  // Reassignment Dropdown Target ID
  const [reassigningRequestId, setReassigningRequestId] = useState<string | null>(null);
  const [selectedReassignRoom, setSelectedReassignRoom] = useState<string>("");

  // Assign Student inside Vacant Beds
  const [assigningRoomNo, setAssigningRoomNo] = useState<string | null>(null);
  const [selectedAssignee, setSelectedAssignee] = useState<string>("");

  // Rejection note
  const [rejectingGatePassId, setRejectingGatePassId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string>("");

  // Live Clock State
  const [currentTime, setCurrentTime] = useState<string>("");
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    return () => clearInterval(timer);
  }, []);

  // Toast System
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "danger" | "warning" }>({
    show: false,
    msg: "",
    type: "success"
  });

  const triggerToast = (msg: string, type: "success" | "danger" | "warning" = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // ROOM DATA
  const [rooms, setRooms] = useState<Room[]>([
    {
      roomNo: "204", floor: "3rd Floor", type: "AC", sharing: "3-Sharing", capacity: 3,
      occupants: [
        { name: "Arjun Mehra", course: "B.Tech CSE", year: "3rd Year", contact: "9876543210", email: "arjun@iris365.edu", parentContact: "9112233445" },
        { name: "Karan Shah", course: "B.Tech AI-ML", year: "3rd Year", contact: "9090909090", email: "karan.s@iris365.edu", parentContact: "9223344556" },
        { name: "Rohit Patel", course: "B.Tech CSE", year: "3rd Year", contact: "9112345678", email: "rohit.p@iris365.edu", parentContact: "9334455667" }
      ]
    },
    {
      roomNo: "205", floor: "3rd Floor", type: "AC", sharing: "3-Sharing", capacity: 3,
      occupants: [
        { name: "Sunny Juneja", course: "B.Tech IT", year: "3rd Year", contact: "8888777766", email: "sunny@iris365.edu", parentContact: "9445566778" },
        { name: "Kartik Goyal", course: "MBA", year: "2nd Year", contact: "9565656565", email: "kartik@iris365.edu", parentContact: "9556677889" }
      ]
    },
    {
      roomNo: "108", floor: "1st Floor", type: "Non-AC", sharing: "4-Sharing", capacity: 4,
      occupants: [
        { name: "Hardik Sen", course: "B.Sc Physics", year: "1st Year", contact: "7676767676", email: "hardik@iris365.edu", parentContact: "9667788990" },
        { name: "Vinay Vyas", course: "B.Tech ECE", year: "2nd Year", contact: "8989898989", email: "vinay@iris365.edu", parentContact: "9778899001" },
        { name: "Priya Nair", course: "B.Tech ME", year: "2nd Year", contact: "9988776655", email: "priya@iris365.edu", parentContact: "9889900112" },
        { name: "Sumit Rathore", course: "BBA", year: "1st Year", contact: "9123412340", email: "sumit@iris365.edu", parentContact: "9990011223" }
      ]
    },
    {
      roomNo: "110", floor: "1st Floor", type: "Non-AC", sharing: "4-Sharing", capacity: 4,
      occupants: [
        { name: "Ayush Saxena", course: "BCA", year: "2nd Year", contact: "8383838383", email: "ayush@iris365.edu", parentContact: "9001122334" },
        { name: "Devansh Mali", course: "B.Tech CSE", year: "1st Year", contact: "7272727272", email: "devansh@iris365.edu", parentContact: "9112233445" },
        { name: "Mukul Soni", course: "MBA Tech", year: "1st Year", contact: "9414012345", email: "mukul@iris365.edu", parentContact: "9223344556" }
      ]
    },
    {
      roomNo: "301", floor: "3rd Floor", type: "AC", sharing: "2-Sharing", capacity: 2,
      occupants: [
        { name: "Karan Singh", course: "M.Tech CSE", year: "2nd Year", contact: "9090912345", email: "karan.singh@iris365.edu", parentContact: "9334455667" },
        { name: "Tushar Gupta", course: "B.Tech EE", year: "4th Year", contact: "9829012345", email: "tushar@iris365.edu", parentContact: "9445566778" }
      ]
    },
    {
      roomNo: "302", floor: "3rd Floor", type: "AC", sharing: "2-Sharing", capacity: 2,
      occupants: [
        { name: "Nitin Purohit", course: "B.Tech CSE", year: "4th Year", contact: "8003123456", email: "nitin@iris365.edu", parentContact: "9556677889" }
      ]
    },
    {
      roomNo: "112", floor: "1st Floor", type: "Non-AC", sharing: "4-Sharing", capacity: 4,
      occupants: [
        { name: "Bharat Joshi", course: "M.Sc Chem", year: "1st Year", contact: "7014123456", email: "bharat@iris365.edu", parentContact: "9667788990" },
        { name: "Gopal Ojha", course: "B.Tech Civil", year: "2nd Year", contact: "8003023456", email: "gopal@iris365.edu", parentContact: "9778899001" },
        { name: "Vijay Trivedi", course: "B.Tech CSE", year: "2nd Year", contact: "9829123456", email: "vijay@iris365.edu", parentContact: "9889900112" },
        { name: "Raman Vyas", course: "B.Com", year: "1st Year", contact: "9414123456", email: "raman@iris365.edu", parentContact: "9990011223" }
      ]
    },
    {
      roomNo: "206", floor: "3rd Floor", type: "AC", sharing: "3-Sharing", capacity: 3,
      occupants: [
        { name: "Manish Solanki", course: "B.Tech CSE", year: "3rd Year", contact: "9636123456", email: "manish@iris365.edu", parentContact: "9001122334" },
        { name: "Vikrate Singh", course: "B.Tech ME", year: "3rd Year", contact: "9785123456", email: "vikrate@iris365.edu", parentContact: "9112233445" },
        { name: "Pratap Jodha", course: "B.Tech IT", year: "3rd Year", contact: "9549123456", email: "pratap@iris365.edu", parentContact: "9223344556" }
      ]
    }
  ]);

  // UNASSIGNED STUDENTS FOR VACANT BEDS LIST
  const [unassignedList, setUnassignedList] = useState<RoomOccupant[]>([
    { name: "Rahul Sharma", course: "B.Tech CSE", year: "1st Year", contact: "9191919191", email: "rahul.sh@iris365.edu", parentContact: "8112233445" },
    { name: "Vivek Gupta", course: "MBA IT", year: "1st Year", contact: "9292929292", email: "vivek.g@iris365.edu", parentContact: "8223344556" },
    { name: "Sanjay Jha", course: "BCA Tech", year: "1st Year", contact: "9393939393", email: "sanjay.jh@iris365.edu", parentContact: "8334455667" }
  ]);

  // TRANSFER REQUESTS DATA
  const [transferRequests, setTransferRequests] = useState<TransferRequest[]>([
    {
      id: "tr-1",
      studentName: "Arjun Mehra",
      currentRoom: "204",
      reason: "Roommate conflict",
      preferredType: "Non-AC",
      date: "12 Jun 2026",
      status: "Pending"
    }
  ]);

  // GATE PASS DATA
  const [gatePasses, setGatePasses] = useState<GatePass[]>([
    { id: "gp-1", studentName: "Arjun Mehra", roomNo: "204", passType: "Home Visit", dates: "14 Jun - 16 Jun 2026", times: "Exit: 02:00 PM | Return: 08:00 AM", destination: "Jodhpur", reason: "Family function", contact: "98765xxxxx", status: "Pending" },
    { id: "gp-2", studentName: "Rohit Patel", roomNo: "204", passType: "Day Out", dates: "12 Jun 2026", times: "Exit: 04:00 PM | Return: 08:00 PM", destination: "City Mall", reason: "Personal work", contact: "91234xxxxx", status: "Pending" },
    { id: "gp-3", studentName: "Priya Nair", roomNo: "110", passType: "Home Visit", dates: "15 Jun - 17 Jun 2026", times: "Exit: 10:00 AM | Return: 05:00 PM", destination: "Udaipur", reason: "Sister's wedding", contact: "99887xxxxx", status: "Pending" },
    { id: "gp-4", studentName: "Karan Singh", roomNo: "301", passType: "Day Out", dates: "11 Jun 2026", times: "Exit: 05:00 PM | Return: 09:30 PM", destination: "Railway Station", reason: "Pickup family member", contact: "90909xxxxx", status: "Pending" }
  ]);

  // COMPLAINTS DATA
  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: "comp-1", studentName: "Arjun Mehra", roomNo: "204", category: "Electrical Issue", priority: "High", date: "08 Jun 2026", description: "Room fan not working since 3 days", status: "Open" },
    { id: "comp-2", studentName: "Rohit Patel", roomNo: "204", category: "WiFi/Internet", priority: "Low", date: "28 May 2026", description: "Internet very slow", status: "In Progress", wardenNote: "Router being replaced" },
    { id: "comp-3", studentName: "Karan Singh", roomNo: "301", category: "Cleanliness", priority: "Low", date: "10 May 2026", description: "Common area not cleaned", status: "Resolved", wardenNote: "Cleaned on 10 May" }
  ]);

  // NOTICES DATA
  const [notices, setNotices] = useState<Notice[]>([
    { id: "n-1", category: "Important", title: "Mess Timings Rescheduled", message: "Mess timings have been adjusted due to summer vacation tests. Breakfast will begin at 07:45 AM instead of 08:30 AM.", target: "All Residents", date: "12 Jun 2026" },
    { id: "n-2", category: "General", title: "Air Conditioner Maintenance Program", message: "Technicians will visit Rooms 301-310 on Wednesday for routine filter cleansing. Kindly keep your rooms accessible.", target: "Block B — 3rd Floor", date: "10 Jun 2026" },
    { id: "n-3", category: "Info", title: "Sports Tournament Registrations", message: "Hostel league cricket matches begin next weekend. Get registration sheets from the reception desk.", target: "All Residents", date: "08 Jun 2026" }
  ]);

  // NOTICE FORM STATE
  const [noticeCategory, setNoticeCategory] = useState<"Important" | "General" | "Info">("Important");
  const [noticeTitle, setNoticeTitle] = useState<string>("");
  const [noticeBody, setNoticeBody] = useState<string>("");
  const [noticeTarget, setNoticeTarget] = useState<string>("All Residents");

  // COMPLAINT UPDATE FORM STATES
  const [updatingComplaintId, setUpdatingComplaintId] = useState<string | null>(null);
  const [complaintTempStatus, setComplaintTempStatus] = useState<"Open" | "In Progress" | "Resolved">("Open");
  const [complaintWardenNote, setComplaintWardenNote] = useState<string>("");

  // Statistics derived states
  const totalSlotsBeds = rooms.flat().reduce((acc, r) => acc + r.capacity, 0);
  const totalOccupiedBeds = rooms.flat().reduce((acc, r) => acc + r.occupants.length, 0);
  const occupancyPercentage = Math.round((totalOccupiedBeds / totalSlotsBeds) * 100);

  const pendingPassesCount = gatePasses.filter(p => p.status === "Pending").length;
  const openComplaintsCount = complaints.filter(c => c.status === "Open" || c.status === "In Progress").length;

  // Toggle View occupants inside table rows
  const toggleExpandedRoom = (roomNo: string) => {
    setExpandedRooms(prev => ({ ...prev, [roomNo]: !prev[roomNo] }));
  };

  // ROOM ALLOCATION BEHAVIORS
  // Handle Reassignment Approve
  const handleConfirmReassign = (requestId: string) => {
    if (!selectedReassignRoom) {
      triggerToast("Kindly specify a valid room destination.", "warning");
      return;
    }

    const request = transferRequests.find(r => r.id === requestId);
    if (!request) return;

    // Find student in current room and migrate to new room
    let studentToMove: RoomOccupant | null = null;
    
    // 1. Remove from source room
    const updatedRooms = rooms.map(room => {
      if (room.roomNo === request.currentRoom) {
        studentToMove = room.occupants.find(occ => occ.name === request.studentName) || null;
        return {
          ...room,
          occupants: room.occupants.filter(occ => occ.name !== request.studentName)
        };
      }
      return room;
    });

    if (!studentToMove) {
      // Fallback build a mock/placeholder occupant based on request if not found
      studentToMove = {
        name: request.studentName,
        course: "B.Tech Tech",
        year: "3rd Year",
        contact: "9001122334",
        email: `${request.studentName.toLowerCase().replace(" ", "")}@iris365.edu`,
        parentContact: "9112233445"
      };
    }

    // 2. Add to destination room
    let succeeded = false;
    const finalRooms = updatedRooms.map(room => {
      if (room.roomNo === selectedReassignRoom) {
        if (room.occupants.length >= room.capacity) {
          triggerToast(`Room ${room.roomNo} is already at peak occupancy capacity!`, "danger");
          return room;
        }
        succeeded = true;
        return {
          ...room,
          occupants: [...room.occupants, studentToMove!]
        };
      }
      return room;
    });

    if (succeeded) {
      setRooms(finalRooms);
      setTransferRequests(prev => prev.filter(req => req.id !== requestId));
      setReassigningRequestId(null);
      setSelectedReassignRoom("");
      triggerToast(`Student reassigned to Room ${selectedReassignRoom} ✓`, "success");
    }
  };

  // Reject transfer request
  const handleRejectTransfer = (id: string) => {
    setTransferRequests(prev => prev.filter(req => req.id !== id));
    triggerToast("Transfer request declined successfully", "warning");
  };

  // Assign Student to Vacant Bed
  const handleConfirmAssign = (roomNo: string) => {
    if (!selectedAssignee) {
      triggerToast("Please pick a student to place.", "warning");
      return;
    }

    const studentToAssign = unassignedList.find(un => un.name === selectedAssignee);
    if (!studentToAssign) return;

    const finalRooms = rooms.map(room => {
      if (room.roomNo === roomNo) {
        return {
          ...room,
          occupants: [...room.occupants, studentToAssign]
        };
      }
      return room;
    });

    setRooms(finalRooms);
    setUnassignedList(prev => prev.filter(un => un.name !== selectedAssignee));
    setAssigningRoomNo(null);
    setSelectedAssignee("");
    triggerToast(`Assigned ${studentToAssign.name} to Room ${roomNo} ✓`, "success");
  };

  // GATE PASS ACTIONS
  const handleGatePassStatus = (id: string, status: "Approved" | "Rejected", reasonTxt?: string) => {
    setGatePasses(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, status, rejectionReason: reasonTxt };
      }
      return p;
    }));
    
    setRejectingGatePassId(null);
    setRejectReason("");
    triggerToast(`Gate Pass request ${status} ✓`, status === "Approved" ? "success" : "warning");
  };

  // COMPLAINT UPDATE
  const handleSaveComplaintUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updatingComplaintId) return;

    setComplaints(prev => prev.map(c => {
      if (c.id === updatingComplaintId) {
        return {
          ...c,
          status: complaintTempStatus,
          wardenNote: complaintWardenNote.trim() || undefined
        };
      }
      return c;
    }));

    if (complaintTempStatus === "Resolved") {
      triggerToast("Complaint marked resolved — student notified ✓", "success");
    } else {
      triggerToast("Review status and administrative notes logged ✓", "success");
    }

    setUpdatingComplaintId(null);
  };

  // SEND NOTICE BEHAVIOR
  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeBody.trim()) {
      triggerToast("Please complete both the notice heading and message body.", "warning");
      return;
    }

    const newObj: Notice = {
      id: `n-${Date.now()}`,
      category: noticeCategory,
      title: noticeTitle.trim(),
      message: noticeBody.trim(),
      target: noticeTarget,
      date: new Date().toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })
    };

    setNotices(prev => [newObj, ...prev]);
    setNoticeTitle("");
    setNoticeBody("");
    
    // Count theoretical targets
    const studentCountWord = noticeTarget === "All Residents" ? "138" : "32";
    triggerToast(`Notice sent to ${studentCountWord} residents ✓`, "success");
  };

  // Helper styles
  const categoryAccentMap = {
    Important: "bg-rose-500",
    General: "bg-amber-500",
    Info: "bg-[#0F766E]"
  };

  return (
    <div className="relative min-h-screen bg-[#060B13] text-[#F1F5F9] font-sans flex flex-col z-[40]">
      
      {/* SUCCESS/DANGER POPUP TOAST NOTIFICATIONS */}
      {toast.show && (
        <div id="toast-notify" className="fixed bottom-6 right-6 z-[9999] p-4 rounded-xl border border-white/10 bg-[#0A101D]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 animate-slide-in max-w-sm">
          <div className={`w-3 h-10 rounded shrink-0 ${
            toast.type === "success" 
              ? "bg-gradient-to-b from-[#10B981] to-[#0F766E]" 
              : toast.type === "danger" 
                ? "bg-gradient-to-b from-rose-600 to-rose-900" 
                : "bg-gradient-to-b from-amber-500 to-amber-700"
          }`} />
          <p className="text-xs font-mono text-gray-200">{toast.msg}</p>
        </div>
      )}

      {/* TOP HEADER COMMAND STRIP (56px) */}
      <header id="warden-nav-strip" className="h-[56px] border-b border-white/8 bg-[#0B1324]/85 backdrop-blur-md z-[80] px-4 md:px-6 flex items-center justify-between sticky top-0">
        
        {/* Left Side: logo badge | "IRIS Hostel — Warden Console" */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 px-2 py-0.5 rounded">
              IRIS HOSTEL
            </span>
          </div>

          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          <h1 className="font-orbitron font-bold text-sm text-white tracking-wide hidden sm:block">
            IRIS Hostel — Warden Console
          </h1>
        </div>

        {/* Right Side: notification bell with badge | avatar initials */}
        <div className="flex items-center gap-4">
          
          {/* Notification Bell with alert badge */}
          <div className="relative p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer" title="Notifications log">
            <Bell className="w-4 h-4 text-gray-300" />
            {(pendingPassesCount + openComplaintsCount) > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            )}
          </div>

          <div className="h-5 w-px bg-white/10" />

          {/* Avatar Initials */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#0F766E] to-[#10B981] flex items-center justify-center text-white font-extrabold text-xs tracking-wider border border-teal-300/25">
              RS
            </div>
            <span className="text-xs font-semibold text-gray-200 hidden md:block">R.K. Sharma</span>
          </div>
        </div>
      </header>

      {/* COMPLIANT LAYOUT WRAPPER */}
      <div className="flex-1 flex flex-col md:flex-row relative">

        {/* MOBILE HORIZONTAL NAVIGATION CARDS */}
        <div className="flex md:hidden bg-[#070D18] border-b border-white/8 p-2 overflow-x-auto whitespace-nowrap gap-1 z-50 scrollbar-none sticky top-14">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "allocation", label: "Room Allocations" },
            { id: "gatepass", label: `Passes (${pendingPassesCount})` },
            { id: "complaints", label: `Complaints (${openComplaintsCount})` },
            { id: "residents", label: "Notices & Directory" },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeTab === item.id 
                  ? "bg-[#0F766E] border-teal-500 text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* HOSTEL SIDEBAR */}
        <aside 
          id="warden-sidebar"
          className={`hidden md:flex flex-col border-r border-white/8 bg-[#050B12]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[220px]" : "w-[68px]"
          }`}
        >
          {/* Fold Switch Node */}
          <button 
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#081220] border border-white/8 flex items-center justify-center hover:bg-[#0F766E] hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Navigation Links list */}
          <nav className="flex-1 py-6 px-3 space-y-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "allocation", label: "Room Allocation", icon: Key },
              { id: "gatepass", label: "Gate Pass Approvals", icon: CheckSquare, badge: pendingPassesCount },
              { id: "complaints", label: "Complaints", icon: AlertTriangle, badge: openComplaintsCount },
              { id: "residents", label: "Notices & Residents", icon: FileText },
              { id: "settings", label: "Settings", icon: Settings }
            ].map(item => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                    isActive 
                      ? "bg-teal-500/10 text-white border border-teal-500/25 font-bold" 
                      : "text-gray-400 hover:text-white hover:bg-white/2 border border-transparent"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 shrink-0 col-span-1 ${isActive ? "text-teal-400" : "text-gray-400"}`} />
                  {sidebarExpanded && <span className="truncate">{item.label}</span>}
                  
                  {item.badge !== undefined && item.badge > 0 && sidebarExpanded && (
                    <span className="ml-auto bg-[#10B981] text-xs text-black font-extrabold px-1.5 py-0.2 rounded-full font-mono min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}

                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3.5px] bg-[#10B981] rounded-r-md" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Warden Info Footer Card */}
          <div className="p-3 border-t border-white/8">
            <div className={`p-2.5 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0F766E] to-[#10B981] flex items-center justify-center text-white font-extrabold text-[13px] tracking-wide shrink-0">
                RS
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden">
                  <span className="block text-xs font-bold text-white truncate">R.K. Sharma</span>
                  <span className="inline-block mt-0.5 text-[8px] font-mono bg-teal-950 text-teal-400 border border-teal-500/20 px-1.5 py-0.5 rounded uppercase font-black tracking-wider">
                    Warden — Block B
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* SCROLLABLE MAIN DATA PANEL */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-full z-10">
          <div className="max-w-5xl mx-auto space-y-6">

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 1: DASHBOARD view ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 text-left animate-fade-in" id="dashboard-warden-view">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Warden Console — Block B
                  </h2>
                  <p className="text-xs text-teal-400 font-sans mt-0.5 font-light tracking-wide uppercase font-semibold">
                    IRIS Hostel System • {new Date().toLocaleDateString([], { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* 4 STAT CARDS GRID */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Residents", count: "138", icon: Users, desc: "Active Hostelers", color: "text-[#10B981]" },
                    { label: "Occupancy Rate", count: `${occupancyPercentage}%`, val: `${totalOccupiedBeds}/${totalSlotsBeds} beds`, icon: Home, desc: "Active load index", color: "text-teal-400" },
                    { label: "Pending Gate Passes", count: pendingPassesCount.toString(), desc: "Needs manual sign-off", icon: CheckSquare, color: "text-amber-400", alert: pendingPassesCount > 0 },
                    { label: "Open Complaints", count: openComplaintsCount.toString(), desc: "Maintenance queue", icon: AlertTriangle, color: "text-rose-500", alert: openComplaintsCount > 0 }
                  ].map((stat, idx) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 space-y-1.5 hover:bg-white/4 transition-all hover:translate-y-[-1px] relative overflow-hidden group">
                        {stat.alert && (
                          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        )}
                        <span className="text-[9px] uppercase tracking-wider font-mono text-gray-500 block">{stat.label}</span>
                        <div className="flex items-baseline gap-2">
                          <span className={`text-2xl font-orbitron font-extrabold ${stat.color}`}>{stat.count}</span>
                          {stat.val && <span className="text-[10px] text-gray-400 font-mono">({stat.val})</span>}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <IconComponent className="w-3.5 h-3.5 text-gray-400 group-hover:text-teal-400 transition-colors" />
                          <span className="text-[10px] text-gray-400 truncate">{stat.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* TWO COLUMN GRID DETAILS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column (2 spans): PENDING ACTIONS */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-4 lg:col-span-2 text-left">
                    <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                      <CheckSquare className="w-4 h-4 text-[#10B981]" />
                      High Priority Pending Action Log
                    </h3>
                    
                    <div className="divide-y divide-white/5 space-y-3.5">
                      {/* Item 1 */}
                      <div className="flex items-center justify-between gap-4 pt-3 first:pt-0">
                        <div className="flex items-start gap-3">
                          <span className="p-2 rounded bg-amber-500/10 text-amber-400 mt-0.5 shrink-0 text-xs">🎫</span>
                          <div>
                            <span className="block text-xs font-bold text-white">Pending Gate Pass Signoffs</span>
                            <span className="block text-[11px] text-gray-400 mt-0.5">{pendingPassesCount} gate pass requests awaiting approval right now</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab("gatepass")}
                          className="px-3 py-1.5 rounded-lg border border-white/5 hover:border-teal-500 hover:text-white text-gray-400 transition-all text-[11px] font-mono cursor-pointer bg-white/2"
                        >
                          Review
                        </button>
                      </div>

                      {/* Item 2 */}
                      <div className="flex items-center justify-between gap-4 pt-3.5">
                        <div className="flex items-start gap-3">
                          <span className="p-2 rounded bg-teal-500/10 text-teal-400 mt-0.5 shrink-0 text-xs">🔑</span>
                          <div>
                            <span className="block text-xs font-bold text-white">Room Swap Requests</span>
                            <span className="block text-[11px] text-gray-400 mt-0.5">1 room transfer request — Room 204 requires re-verification</span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setActiveTab("allocation");
                            setAllocationSubTab("transfers");
                          }}
                          className="px-3 py-1.5 rounded-lg border border-white/5 hover:border-teal-500 hover:text-white text-gray-400 transition-all text-[11px] font-mono cursor-pointer bg-white/2"
                        >
                          Review
                        </button>
                      </div>

                      {/* Item 3 */}
                      <div className="flex items-center justify-between gap-4 pt-3.5">
                        <div className="flex items-start gap-3">
                          <span className="p-2 rounded bg-rose-500/10 text-rose-400 mt-0.5 shrink-0 text-xs">⚠️</span>
                          <div>
                            <span className="block text-xs font-bold text-white">Critical Electrical Failure</span>
                            <span className="block text-[11px] text-gray-400 mt-0.5">1 complaint marked High priority — Room 108 fan outage reported</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab("complaints")}
                          className="px-3 py-1.5 rounded-lg border border-white/5 hover:border-teal-500 hover:text-white text-gray-400 transition-all text-[11px] font-mono cursor-pointer bg-white/2"
                        >
                          Review
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Right Column (1 span): OCCUPANCY OVERVIEW */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-4 lg:col-span-1 text-left">
                    <h3 className="font-orbitron font-semibold text-xs uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                      <Home className="w-4 h-4 text-teal-400" />
                      Occupancy Floor Spread
                    </h3>

                    <div className="space-y-4 pt-2">
                      {[
                        { name: "Ground Floor", occ: 32, cap: 36 },
                        { name: "1st Floor", occ: 35, cap: 36 },
                        { name: "2nd Floor", occ: 33, cap: 36 },
                        { name: "3rd Floor", occ: 34, cap: 36 }
                      ].map((fl, flIdx) => {
                        const score = Math.round((fl.occ / fl.cap) * 100);
                        return (
                          <div key={flIdx} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-mono">
                              <span className="text-gray-300 font-medium">{fl.name}</span>
                              <span className="text-teal-400 font-bold">{fl.occ}/{fl.cap} beds</span>
                            </div>
                            
                            {/* CSS progress bar */}
                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-[#0F766E] to-[#10B981] rounded-full" 
                                style={{ width: `${score}%` }} 
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 2: ROOM ALLOCATION view ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "allocation" && (
              <div className="space-y-6 text-left animate-fade-in" id="allocation-view-strip">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Room Allocation Management
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    View AI-allocated rooms, inspect room occupant databases, and handle transfer requests
                  </p>
                </div>

                {/* Sub navigation Tabs */}
                <div className="flex border-b border-white/10 pb-px gap-6">
                  {[
                    { id: "all", label: "All Rooms" },
                    { id: "transfers", label: `Transfer Requests (${transferRequests.length})` },
                    { id: "vacant", label: "Vacant Beds Tracker" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setAllocationSubTab(tab.id as any)}
                      className={`pb-3 text-xs font-mono tracking-wider font-extrabold uppercase relative transition-all cursor-pointer ${
                        allocationSubTab === tab.id 
                          ? "text-teal-400" 
                          : "text-gray-500 hover:text-white"
                      }`}
                    >
                      {tab.label}
                      {allocationSubTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 to-[#10B981]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* TAB CONTENT: ALL ROOMS */}
                {allocationSubTab === "all" && (
                  <div className="space-y-4">
                    {/* Search & filters bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      
                      <div className="relative">
                        <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search Room Number..."
                          value={roomSearch}
                          onChange={(e) => setRoomSearch(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-teal-500"
                        />
                      </div>

                      <div>
                        <select
                          value={roomFloorFilter}
                          onChange={(e) => setRoomFloorFilter(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
                        >
                          <option value="All">All Floors</option>
                          <option value="1st Floor">1st Floor (Non-AC)</option>
                          <option value="3rd Floor">3rd Floor (AC)</option>
                        </select>
                      </div>

                      <div className="text-right flex items-center justify-end text-xs text-gray-500 font-mono">
                        Showing {rooms.length} matching rooms
                      </div>

                    </div>

                    {/* TABLE */}
                    <div className="bg-[#0A101D] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                              <th className="py-3.5 px-4 font-bold">Room No</th>
                              <th className="py-3.5 px-4 font-bold">Block / Floor</th>
                              <th className="py-3.5 px-4 font-bold">Type</th>
                              <th className="py-3.5 px-4 font-bold">Sharing Type</th>
                              <th className="py-3.5 px-4 font-bold">Occupancy</th>
                              <th className="py-3.5 px-4 font-bold">Status</th>
                              <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {rooms
                              .filter(r => {
                                const matchSearch = r.roomNo.includes(roomSearch);
                                const matchFloor = roomFloorFilter === "All" ? true : r.floor === roomFloorFilter;
                                return matchSearch && matchFloor;
                              })
                              .map((room) => {
                                const isFull = room.occupants.length >= room.capacity;
                                const isExpanded = !!expandedRooms[room.roomNo];
                                return (
                                  <React.Fragment key={room.roomNo}>
                                    <tr className="hover:bg-white/2 transition-colors">
                                      <td className="py-4 px-4 font-orbitron font-extrabold text-white">{room.roomNo}</td>
                                      <td className="py-4 px-4 text-gray-300 font-mono">Block B / {room.floor}</td>
                                      <td className="py-4 px-4 text-gray-300">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${room.type === "AC" ? "bg-cyan-950 text-cyan-400 border border-cyan-800/30" : "bg-teal-950 text-teal-400 border border-teal-800/30"}`}>
                                          {room.type}
                                        </span>
                                      </td>
                                      <td className="py-4 px-4 text-gray-400 font-mono">{room.sharing}</td>
                                      <td className="py-4 px-4 text-white font-semibold font-mono">
                                        {room.occupants.length} / {room.capacity}
                                      </td>
                                      <td className="py-4 px-4">
                                        <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider font-bold ${isFull ? "text-rose-400" : "text-emerald-400"}`}>
                                          <span className={`w-1.5 h-1.5 rounded-full ${isFull ? "bg-rose-500 animate-pulse" : "bg-emerald-400 animate-pulse"}`} />
                                          {isFull ? "Full" : "Available"}
                                        </span>
                                      </td>
                                      <td className="py-4 px-4 text-right">
                                        <button
                                          type="button"
                                          onClick={() => toggleExpandedRoom(room.roomNo)}
                                          className="px-3.5 py-1 rounded bg-white/2 hover:bg-teal-500/10 border border-white/5 hover:border-teal-500/40 text-gray-400 hover:text-white transition-all text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                                        >
                                          <span>{isExpanded ? "Collapse" : "View"}</span>
                                          {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                                        </button>
                                      </td>
                                    </tr>

                                    {/* EXPANDED ROW SHOWING OCCUPANTS DETAILS */}
                                    {isExpanded && (
                                      <tr className="bg-white/[0.01]">
                                        <td colSpan={7} className="py-3 px-5 border-t border-b border-white/5">
                                          <div className="space-y-2 text-left pl-4 pb-2">
                                            <span className="text-[10px] uppercase font-mono font-bold text-teal-400 block tracking-wider">Room Occupants Directory</span>
                                            
                                            {room.occupants.length === 0 ? (
                                              <span className="text-gray-500 font-mono text-xs italic block">No students currently placed in this room.</span>
                                            ) : (
                                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1.5">
                                                {room.occupants.map((occ, oIdx) => (
                                                  <div 
                                                    key={oIdx} 
                                                    onClick={() => setSelectedStudent(occ)}
                                                    className="p-3 rounded-xl bg-white/2 border border-white/5 hover:border-teal-500/40 transition-all cursor-pointer space-y-1.5"
                                                  >
                                                    <div className="flex items-start justify-between">
                                                      <span className="block font-bold text-[#f1f1f1] text-[13px]">{occ.name}</span>
                                                      <span className="text-[9px] bg-teal-950 text-teal-400 px-1 py-0.2 rounded font-mono uppercase">{occ.year}</span>
                                                    </div>
                                                    <span className="block text-[11px] text-gray-400 font-mono">{occ.course}</span>
                                                    
                                                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500">
                                                      <span className="flex items-center gap-1 font-mono">
                                                        <Phone className="w-3 h-3 text-teal-500" />
                                                        {occ.contact}
                                                      </span>
                                                      <span className="text-[10px] text-blue-400 hover:underline">Full Card →</span>
                                                    </div>
                                                  </div>
                                                ))}
                                              </div>
                                            )}
                                          </div>
                                        </td>
                                      </tr>
                                    )}
                                  </React.Fragment>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: TRANSFER REQUESTS */}
                {allocationSubTab === "transfers" && (
                  <div className="space-y-4">
                    {transferRequests.length === 0 ? (
                      <div className="p-12 text-center bg-[#0A101D] border border-white/5 rounded-2xl space-y-2">
                        <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                        <h4 className="text-sm font-bold text-white">No Pending Transfer Requests</h4>
                        <p className="text-xs text-gray-500">All room swap or transfer requests are currently resolved.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {transferRequests.map((req) => (
                          <div key={req.id} className="p-5 bg-[#0A101D] border-l-4 border-l-[#10B981] border border-white/8 rounded-2xl shadow-xl space-y-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <span className="block text-base font-orbitron font-bold text-white">{req.studentName}</span>
                                <span className="block text-xs font-mono text-gray-400 mt-0.5">Current Allocated Room: <strong className="text-white">{req.currentRoom}</strong></span>
                              </div>
                              <span className="bg-[#10B981]/15 text-[#10B981] text-[9px] uppercase font-mono px-2.5 py-0.5 rounded-full border border-[#10B981]/30 font-bold">
                                TRANSFER REQUEST
                              </span>
                            </div>

                            <div className="p-3 bg-white/2 rounded-xl border border-white/5 space-y-1.5 text-xs">
                              <div>
                                <span className="text-gray-500 font-mono">Reason for swap:</span>
                                <p className="text-gray-200 font-medium italic">"{req.reason}"</p>
                              </div>
                              <div className="flex items-center gap-4 pt-1.5 border-t border-white/5">
                                <div>
                                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Preference Type</span>
                                  <span className="text-xs font-bold text-[#10B981]">{req.preferredType} Room</span>
                                </div>
                                <div className="border-l border-white/10 h-7" />
                                <div>
                                  <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Submission Date</span>
                                  <span className="text-xs text-gray-300 font-semibold">{req.date}</span>
                                </div>
                              </div>
                            </div>

                            {/* TRIGGER REASSIGNMENT FLOW DROPDOWNS */}
                            {reassigningRequestId === req.id ? (
                              <div className="p-3.5 bg-[#081220] border border-teal-500/30 rounded-xl space-y-3.5 animate-slide-in">
                                <div>
                                  <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Select Available Bed Destination</label>
                                  <select
                                    value={selectedReassignRoom}
                                    onChange={(e) => setSelectedReassignRoom(e.target.value)}
                                    className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-mono"
                                  >
                                    <option value="">-- Choose Vacant Room --</option>
                                    {rooms
                                      .filter(r => r.occupants.length < r.capacity && (req.preferredType === r.type))
                                      .map(r => (
                                        <option key={r.roomNo} value={r.roomNo}>
                                          Room {r.roomNo} ({r.floor}) — {r.capacity - r.occupants.length} bed left
                                        </option>
                                      ))}
                                  </select>
                                </div>

                                <div className="flex justify-end gap-2 text-xs">
                                  <button
                                    type="button"
                                    onClick={() => setReassigningRequestId(null)}
                                    className="px-3 py-1.5 rounded-lg text-gray-400 hover:text-white"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmReassign(req.id)}
                                    className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 font-bold text-white shadow font-sans"
                                  >
                                    Confirm Reassignment
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 pt-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReassigningRequestId(req.id);
                                    setSelectedReassignRoom("");
                                  }}
                                  className="flex-1 py-2 text-xs font-bold text-white font-orbitron bg-gradient-to-r from-teal-700 to-[#0F766E] hover:opacity-90 rounded-xl shadow cursor-pointer transition-opacity text-center flex items-center justify-center gap-1"
                                >
                                  Approve & Reassign
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRejectTransfer(req.id)}
                                  className="px-4 py-2 border border-white/8 hover:border-rose-500 text-xs font-semibold text-gray-400 hover:text-rose-500 rounded-xl bg-white/2 transition-all cursor-pointer"
                                >
                                  Reject
                                </button>
                              </div>
                            )}

                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB CONTENT: VACANT BEDS */}
                {allocationSubTab === "vacant" && (
                  <div className="space-y-4">
                    
                    <div className="p-4 bg-teal-950/15 border border-teal-500/20 rounded-xl flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-teal-400">
                        <Info className="w-4 h-4 shrink-0" />
                        <span>Available unplaced students waiting in queue: <strong>{unassignedList.length}</strong></span>
                      </div>
                      <span className="font-mono text-gray-500 text-[10px]">AI MATRICULATED</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {rooms
                        .filter(r => r.occupants.length < r.capacity)
                        .map(r => {
                          const bedsLeft = r.capacity - r.occupants.length;
                          return (
                            <div key={r.roomNo} className="p-4 rounded-xl bg-[#0A101D] border border-white/5 flex flex-col justify-between space-y-4 shadow-md">
                              <div>
                                <div className="flex items-center justify-between">
                                  <span className="text-base font-orbitron font-extrabold text-white">Room {r.roomNo}</span>
                                  <span className="text-[10px] font-mono text-teal-300 font-bold px-2 py-0.5 rounded border border-teal-500/10 bg-teal-950/20">
                                    {bedsLeft} bed available
                                  </span>
                                </div>
                                <span className="block text-[11px] text-gray-400 font-mono mt-1">{r.floor} • {r.type} Code</span>
                                <span className="block text-[11px] text-gray-500 font-mono mt-0.5">{r.sharing} layout</span>
                              </div>

                              {/* Student assignment interface drop */}
                              {assigningRoomNo === r.roomNo ? (
                                <div className="space-y-2 mt-2 pt-2 border-t border-white/5 animate-slide-in">
                                  <select
                                    value={selectedAssignee}
                                    onChange={(e) => setSelectedAssignee(e.target.value)}
                                    className="w-full bg-black/60 border border-white/12 text-xs text-white rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500 font-mono"
                                  >
                                    <option value="">-- Select Student --</option>
                                    {unassignedList.map(un => (
                                      <option key={un.name} value={un.name}>{un.name} ({un.course})</option>
                                    ))}
                                  </select>
                                  
                                  <div className="flex gap-1.5 justify-end">
                                    <button 
                                      type="button" 
                                      onClick={() => setAssigningRoomNo(null)}
                                      className="px-2 py-1 text-[10px] text-gray-400 hover:text-white"
                                    >
                                      Cancel
                                    </button>
                                    <button 
                                      type="button" 
                                      onClick={() => handleConfirmAssign(r.roomNo)}
                                      className="px-3 py-1 bg-teal-600 hover:bg-teal-500 text-[10px] rounded text-white font-bold"
                                    >
                                      Assign
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={unassignedList.length === 0}
                                  onClick={() => {
                                    setAssigningRoomNo(r.roomNo);
                                    setSelectedAssignee(unassignedList[0]?.name || "");
                                  }}
                                  className={`w-full py-2 text-center text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                                    unassignedList.length === 0 
                                      ? "bg-white/2 border-white/5 text-gray-600 cursor-not-allowed" 
                                      : "bg-white/2 border-white/10 text-teal-400 hover:bg-[#10B981]/10 hover:border-teal-500/40 hover:text-white"
                                  }`}
                                >
                                  Assign Student
                                </button>
                              )}
                            </div>
                          );
                        })}
                    </div>

                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 3: GATE PASS APPROVALS view ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "gatepass" && (
              <div className="space-y-6 text-left animate-fade-in" id="gate-pass-approvals-view">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Gate Pass Requests
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5 animate-pulse">
                    Review and authorize campus exit slips and weekend home outing permissions
                  </p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {["Pending", "Approved", "Rejected", "All"].map((tab) => {
                      const isActive = gatePassFilter === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setGatePassFilter(tab as any)}
                          className={`text-xs font-semibold font-mono tracking-wider px-4 py-2 hover:bg-teal-950/25 transition-all duration-200 border rounded-full cursor-pointer ${
                            isActive 
                              ? "bg-[#0F766E] border-teal-500 text-white shadow-md shadow-teal-950/30" 
                              : "bg-white/2 border-white/10 text-white/70"
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-xs text-gray-500 font-mono shrink-0">
                    {gatePasses.filter(p => gatePassFilter === "All" || p.status === gatePassFilter).length} requests listed
                  </span>
                </div>

                {/* CARDS LIST CONTAINER */}
                <div className="space-y-4">
                  {gatePasses
                    .filter(p => gatePassFilter === "All" || p.status === gatePassFilter)
                    .map((pass) => {
                      const leftBorderColor = 
                        pass.status === "Approved" 
                          ? "border-l-emerald-500" 
                          : pass.status === "Rejected" 
                            ? "border-l-rose-500" 
                            : "border-l-amber-500";

                      return (
                        <div key={pass.id} className={`p-5 bg-[#0A101D] border-l-4 ${leftBorderColor} border-t border-r border-b border-white/8 rounded-2xl shadow-lg relative overflow-hidden`}>
                          
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-base font-orbitron font-extrabold text-white">{pass.studentName}</span>
                                <span className="text-xs text-gray-400 font-mono">• Room {pass.roomNo}</span>
                              </div>
                              <span className="block text-[11px] text-gray-500 font-mono mt-0.5">Contact Link: {pass.contact}</span>
                            </div>

                            <span className={`self-start text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                              pass.passType === "Home Visit" 
                                ? "bg-cyan-950 text-cyan-400 border-cyan-800/20" 
                                : "bg-purple-950 text-purple-400 border-purple-800/20"
                            }`}>
                              {pass.passType}
                            </span>
                          </div>

                          {/* Date details Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3.5 bg-white/2 border border-white/5 rounded-xl text-xs mt-4">
                            <div>
                              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Duration Date Range</span>
                              <span className="text-gray-200 mt-1 block font-semibold">{pass.dates}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Dispatch Timings</span>
                              <span className="text-gray-200 mt-1 block font-mono">{pass.times}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-gray-500 block uppercase font-mono tracking-wider">Destination</span>
                              <span className="text-gray-200 mt-1 block font-semibold">{pass.destination}</span>
                            </div>
                          </div>

                          <div className="mt-3.5 space-y-1.5 text-xs text-left">
                            <span className="text-gray-500 font-mono block">Outing Purpose description:</span>
                            <p className="text-gray-300 font-medium italic">"{pass.reason}"</p>
                          </div>

                          {/* EXPLICIT REJECTION REASON DISPLAY */}
                          {pass.status === "Rejected" && pass.rejectionReason && (
                            <div className="mt-3.5 p-2.5 bg-rose-950/20 border border-rose-500/20 rounded-xl space-y-1 text-xs">
                              <span className="text-rose-400 font-mono uppercase text-[9px] tracking-wider font-bold block">Reason For Rejection:</span>
                              <p className="text-gray-300">"{pass.rejectionReason}"</p>
                            </div>
                          )}

                          {/* ACTION BUTTONS FOR PENDING STATUS */}
                          {pass.status === "Pending" && (
                            <div className="pt-4 border-t border-white/5 mt-4">
                              {rejectingGatePassId === pass.id ? (
                                <div className="space-y-3 animate-slide-in">
                                  <div>
                                    <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-rose-400 block mb-1">Reason for Rejection (Required)</label>
                                    <input
                                      type="text"
                                      placeholder="e.g. Unsanctioned dates, pending hostel check, parents not verified"
                                      value={rejectReason}
                                      onChange={(e) => setRejectReason(e.target.value)}
                                      className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-red-500"
                                      required
                                    />
                                  </div>

                                  <div className="flex justify-end gap-2 text-xs font-mono">
                                    <button 
                                      type="button" 
                                      onClick={() => setRejectingGatePassId(null)}
                                      className="px-3 py-1.5 rounded-lg text-gray-400 hover:text-white"
                                    >
                                      Cancel
                                    </button>
                                    <button 
                                      type="button" 
                                      onClick={() => {
                                        if (!rejectReason.trim()) {
                                          triggerToast("Please describe the rejection reason.", "warning");
                                          return;
                                        }
                                        handleGatePassStatus(pass.id, "Rejected", rejectReason);
                                      }}
                                      className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold"
                                    >
                                      Confirm Rejection
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-center justify-end gap-2.5 text-xs">
                                  <button
                                    type="button"
                                    onClick={() => handleGatePassStatus(pass.id, "Approved")}
                                    className="px-4 py-2 bg-gradient-to-r from-teal-700 to-[#10B981] hover:opacity-90 rounded-xl text-white font-bold shadow font-orbitron cursor-pointer flex items-center gap-1.5"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setRejectingGatePassId(pass.id)}
                                    className="px-4 py-2 border border-white/10 hover:border-rose-500 text-xs font-semibold text-gray-400 hover:text-rose-500 rounded-xl bg-white/2 transition-all cursor-pointer flex items-center gap-1.5"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                    Reject
                                  </button>
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      );
                    })}
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 4: COMPLAINTS view ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "complaints" && (
              <div className="space-y-6 text-left animate-fade-in" id="complaints_warden_interface">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Maintenance & Complaints
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Address residential maintenance requests, electrical faults, and room WiFi concerns
                  </p>
                </div>

                {/* Tabs filter */}
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {["Open", "In Progress", "Resolved", "All"].map((tab) => {
                      const isActive = complaintsFilter === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setComplaintsFilter(tab as any)}
                          className={`text-xs font-semibold font-mono tracking-wider px-4 py-2 hover:bg-teal-950/25 transition-all duration-200 border rounded-full cursor-pointer ${
                            isActive 
                              ? "bg-[#0F766E] border-teal-500 text-white shadow-md shadow-teal-950/30" 
                              : "bg-white/2 border-white/10 text-white/70"
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-xs text-gray-500 font-mono">
                    {complaints.filter(c => complaintsFilter === "All" || c.status === complaintsFilter).length} logs found
                  </span>
                </div>

                {/* COMPLAINTS LIST */}
                <div className="space-y-4">
                  {complaints
                    .filter(c => complaintsFilter === "All" || c.status === complaintsFilter)
                    .map((comp) => {
                      // Left border color according to priority
                      const prColorClass = 
                        comp.priority === "High" 
                          ? "border-l-rose-500" 
                          : comp.priority === "Medium" 
                            ? "border-l-amber-500" 
                            : "border-l-emerald-500";

                      return (
                        <div key={comp.id} className={`p-5 bg-[#0A101D] border-l-4 ${prColorClass} border-t border-r border-b border-white/8 rounded-2xl shadow-md space-y-4 relative overflow-hidden`}>
                          
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-white/5 pb-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-white block">{comp.studentName}</span>
                                <span className="text-xs text-gray-400 font-mono">Room {comp.roomNo}</span>
                              </div>
                              <span className="text-[10px] text-gray-500 font-mono mt-0.5">Registered: {comp.date}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              {/* Category Pill */}
                              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded border border-white/10 bg-white/4 text-gray-300">
                                {comp.category}
                              </span>

                              {/* Priority badge */}
                              <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                                comp.priority === "High" 
                                  ? "bg-rose-950 text-rose-400 border border-rose-800/30" 
                                  : comp.priority === "Medium"
                                    ? "bg-amber-950 text-amber-400 border border-amber-800/30"
                                    : "bg-emerald-950 text-emerald-400 border border-emerald-800/30"
                              }`}>
                                {comp.priority} PRIORITY
                              </span>
                            </div>
                          </div>

                          {/* description */}
                          <div className="text-xs space-y-1">
                            <span className="text-gray-500 font-mono text-[10px] block font-bold">Issue Description Narrative:</span>
                            <p className="text-gray-200 leading-relaxed italic">"{comp.description}"</p>
                          </div>

                          {/* WARDEN NOTE INPUT AND RETRO STATUS DISPLAY */}
                          {comp.wardenNote && (
                            <div className="p-3 bg-white/2 rounded-xl border border-white/5 space-y-1.5 text-xs text-left">
                              <span className="text-[10px] uppercase font-mono font-bold text-teal-400 block tracking-wider">Official Warden Log Update</span>
                              <p className="text-gray-300 text-[11px] font-light">"{comp.wardenNote}"</p>
                            </div>
                          )}

                          {/* LOG STATUS UPDATE ROW */}
                          {updatingComplaintId === comp.id ? (
                            <form onSubmit={handleSaveComplaintUpdate} className="p-3 bg-[#0B1324] border border-white/10 rounded-xl space-y-3 animate-slide-in text-xs">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Mark Execution Status</label>
                                  <select
                                    value={complaintTempStatus}
                                    onChange={(e) => setComplaintTempStatus(e.target.value as any)}
                                    className="w-full bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-mono"
                                  >
                                    <option value="Open">Open</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                  </select>
                                </div>

                                <div>
                                  <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Administrative Note / Update Comment</label>
                                  <input
                                    type="text"
                                    placeholder="Add update for student..."
                                    value={complaintWardenNote}
                                    onChange={(e) => setComplaintWardenNote(e.target.value)}
                                    className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-sans"
                                  />
                                </div>
                              </div>

                              <div className="flex justify-end gap-1.5 pt-1">
                                <button
                                  type="button"
                                  onClick={() => setUpdatingComplaintId(null)}
                                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  className="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 font-bold text-white shadow font-sans cursor-pointer"
                                >
                                  Save Update
                                </button>
                              </div>
                            </form>
                          ) : (
                            <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-4 text-xs">
                              <div className="flex items-center gap-1.5 font-mono text-[11px] text-gray-500">
                                <span>Current Phase:</span>
                                <span className={`uppercase font-bold ${
                                  comp.status === "Resolved" 
                                    ? "text-emerald-400" 
                                    : comp.status === "In Progress" 
                                      ? "text-amber-400" 
                                      : "text-rose-400"
                                }`}>
                                  {comp.status}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setUpdatingComplaintId(comp.id);
                                  setComplaintTempStatus(comp.status);
                                  setComplaintWardenNote(comp.wardenNote || "");
                                }}
                                className="px-3 py-1.5 rounded bg-white/2 hover:bg-teal-500/10 border border-white/5 hover:border-teal-500/40 text-gray-400 hover:text-white transition-all text-xs font-semibold cursor-pointer"
                              >
                                Modify Status Update
                              </button>
                            </div>
                          )}

                        </div>
                      );
                    })}
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 5: NOTICES & RESIDENTS view ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "residents" && (
              <div className="space-y-6 text-left animate-fade-in" id="notices_and_residents_directory">
                
                {/* Heading Segment */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white leading-tight">
                    Notices & Resident Directory
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Distribute notices and messages to specific floors, block sectors, and review students files
                  </p>
                </div>

                {/* Sub horizontal tabs */}
                <div className="flex border-b border-white/10 pb-px gap-6">
                  {[
                    { id: "send", label: "Send Notice" },
                    { id: "directory", label: "Resident Directory" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setNoticesSubTab(tab.id as any)}
                      className={`pb-3 text-xs font-mono tracking-wider font-extrabold uppercase relative transition-all cursor-pointer ${
                        noticesSubTab === tab.id 
                          ? "text-teal-400" 
                          : "text-gray-500 hover:text-white"
                      }`}
                    >
                      {tab.label}
                      {noticesSubTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 to-[#10B981]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* TAB 1: SEND NOTICE */}
                {noticesSubTab === "send" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Left Grid: Send Form */}
                    <form onSubmit={handleSendNotice} className="p-5 bg-[#0A101D] border border-white/8 rounded-2xl md:col-span-1.5 space-y-4 shadow-xl">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-teal-400 block border-b border-white/5 pb-2">Publish Campus Announcement Bulletin</span>
                      
                      <div className="grid grid-cols-1 gap-4 text-xs font-mono">
                        <div>
                          <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Notice Category Classification</label>
                          <select
                            value={noticeCategory}
                            onChange={(e) => setNoticeCategory(e.target.value as any)}
                            className="w-full bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-mono"
                          >
                            <option value="Important">🔴 Important Alert Note</option>
                            <option value="General">🟠 General Info Note</option>
                            <option value="Info">🟢 Information Notification</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Target Distribution Scope Audience</label>
                          <select
                            value={noticeTarget}
                            onChange={(e) => setNoticeTarget(e.target.value)}
                            className="w-full bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500"
                          >
                            <option value="All Residents">All Hostel B Residents</option>
                            <option value="Block B — 1st Floor">Block B — 1st Floor Sector</option>
                            <option value="Block B — 2nd Floor">Block B — 2nd Floor Sector</option>
                            <option value="Block B — 3rd Floor">Block B — 3rd Floor Sector</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Announcement Header Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Mandatory Health Check or Water Supply maintenance"
                            value={noticeTitle}
                            onChange={(e) => setNoticeTitle(e.target.value)}
                            className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-sans"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Notice Narrative Message Body</label>
                          <textarea
                            rows={4}
                            placeholder="Detail descriptions to disperse..."
                            value={noticeBody}
                            onChange={(e) => setNoticeBody(e.target.value)}
                            className="bg-black/60 border border-white/12 text-xs text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:border-teal-500 font-sans"
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-gradient-to-r from-teal-700 to-[#0F766E] hover:opacity-95 font-orbitron text-xs font-bold uppercase text-white rounded-xl shadow cursor-pointer transition-opacity text-center flex items-center justify-center gap-2"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send Notice Bulletin
                        </button>
                      </div>
                    </form>

                    {/* Right Grid: Recent Announcements */}
                    <div className="md:col-span-1.5 space-y-4">
                      <span className="text-[10px] uppercase font-mono font-bold text-gray-500 block">Outbox Live Announcements (Sent Log)</span>

                      <div className="space-y-3.5">
                        {notices.map((not) => (
                          <div key={not.id} className="p-4 bg-white/2 border border-white/5 rounded-2xl relative overflow-hidden space-y-3 shadow shadow-md text-left">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs">
                                <span className={`w-2.5 h-2.5 rounded-full ${categoryAccentMap[not.category]}`} />
                                <span className="font-bold text-[#fafafa] font-sans truncate max-w-[200px]">{not.title}</span>
                              </div>
                              <span className="text-[9px] font-mono text-teal-300 font-medium px-2 py-0.5 rounded border border-teal-500/10 bg-teal-950/20">
                                {not.date}
                              </span>
                            </div>

                            <p className="text-[11px] text-gray-300 leading-relaxed font-light italic mt-1 font-sans">
                              "{not.message}"
                            </p>

                            <div className="flex items-center justify-between text-[9px] text-gray-500 border-t border-white/5 pt-2.5 font-mono">
                              <span>Target distribution: <strong className="text-gray-300">{not.target}</strong></span>
                              <span className="text-[8px] tracking-wide text-teal-400">IRIS_OS ✓</span>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>

                  </div>
                )}

                {/* TAB 2: RESIDENT DIRECTORY */}
                {noticesSubTab === "directory" && (
                  <div className="space-y-4">
                    
                    {/* Search residents bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="relative">
                        <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search Resident Name..."
                          value={residentSearch}
                          onChange={(e) => setResidentSearch(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                        />
                      </div>

                      <div className="relative">
                        <Filter className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Room Filter (e.g. 204)..."
                          value={residentRoomFilter}
                          onChange={(e) => setResidentRoomFilter(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
                        />
                      </div>

                      <div className="text-right flex items-center justify-end text-xs text-gray-500 font-mono">
                        Hostel Roster Database Directory
                      </div>
                    </div>

                    {/* TABLE ROSTER */}
                    <div className="bg-[#0A101D] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                              <th className="py-3 px-4 font-bold">Room No</th>
                              <th className="py-3 px-4 font-bold">Student Name</th>
                              <th className="py-3 px-4 font-bold">Course Info</th>
                              <th className="py-3 px-4 font-bold">Academic Year</th>
                              <th className="py-3 px-4 font-bold">Student Line</th>
                              <th className="py-3 px-4 font-bold">Parent Contact</th>
                              <th className="py-3 px-4 font-bold text-right">Roster Card</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {rooms.flatMap(r => r.occupants.map(occ => ({ ...occ, roomNo: r.roomNo })))
                              .filter(stu => {
                                const matchName = stu.name.toLowerCase().includes(residentSearch.toLowerCase());
                                const matchRoom = residentRoomFilter ? stu.roomNo.includes(residentRoomFilter) : true;
                                return matchName && matchRoom;
                              })
                              .map((stu, stuIdx) => (
                                <tr key={stuIdx} className="hover:bg-white/2 transition-colors">
                                  <td className="py-3.5 px-4 font-orbitron font-extrabold text-teal-400">{stu.roomNo}</td>
                                  <td className="py-3.5 px-4 font-bold text-white">{stu.name}</td>
                                  <td className="py-3.5 px-4 text-gray-300 font-mono">{stu.course}</td>
                                  <td className="py-3.5 px-4 text-gray-400">{stu.year}</td>
                                  <td className="py-3.5 px-4 text-gray-300 font-mono">{stu.contact}</td>
                                  <td className="py-3.5 px-4 text-gray-400 font-mono">{stu.parentContact}</td>
                                  <td className="py-3.5 px-4 text-right">
                                    <button
                                      type="button"
                                      onClick={() => setSelectedStudent(stu)}
                                      className="px-2 py-1 rounded bg-teal-950 hover:bg-teal-900 border border-teal-800/30 text-teal-400 hover:text-white transition-all text-[11px] cursor-pointer font-bold leading-none"
                                    >
                                      Profile Profile
                                    </button>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ MULTIPURPOSE STUDENT DETAIL MODAL ━━━━━━━━━━━━━━━━━━━━ */}
            {selectedStudent && (
              <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fade-in">
                <div className="p-6 bg-[#0E1624] border border-white/10 rounded-2xl w-full max-w-md shadow-2xl relative space-y-4 text-left animate-scale-up">
                  
                  {/* Close Cross */}
                  <button 
                    type="button" 
                    onClick={() => setSelectedStudent(null)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                    <div className="w-12 h-12 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold text-lg border border-teal-500/20">
                      {selectedStudent.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h4 className="text-base font-orbitron font-extrabold text-white">{selectedStudent.name}</h4>
                      <span className="text-xs text-teal-400 font-mono block uppercase">{selectedStudent.course} • Block B</span>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="p-2.5 rounded bg-white/2 border border-white/5">
                        <span className="text-[10px] text-gray-500 block font-mono font-bold uppercase">Enrollment Year</span>
                        <span className="text-gray-200 mt-1 block font-medium">{selectedStudent.year}</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/2 border border-white/5">
                        <span className="text-[10px] text-gray-500 block font-mono font-bold uppercase">Blood Group</span>
                        <span className="text-rose-400 mt-1 block font-bold">O Positive (O+)</span>
                      </div>
                    </div>

                    <div className="p-3 rounded bg-white/2 border border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500 font-mono">Academic Email:</span>
                        <span className="font-semibold text-gray-300">{selectedStudent.email}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500 font-mono">Student Phone Num:</span>
                        <span className="font-semibold text-gray-300 font-mono">{selectedStudent.contact}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500 font-mono">Emergency Parent Phone:</span>
                        <span className="font-semibold text-gray-300 font-mono">{selectedStudent.parentContact}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-400 block font-mono font-bold uppercase">Hostel Permitted Registered Location Address:</span>
                      <p className="text-gray-300 font-light italic">"74, JDA Sector Road Area, Downtown Crossing Junction Main Road, Jodhpur NCR"</p>
                    </div>

                  </div>

                  <div className="pt-2 border-t border-white/5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedStudent(null)}
                      className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 hover:opacity-95 text-xs font-bold font-orbitron uppercase text-white rounded-xl shadow cursor-pointer transition-colors"
                    >
                      Close Card File
                    </button>
                  </div>

                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6 animate-fade-in text-left max-w-4xl" id="settings-view-strip">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-[#10B981]" /> Warden Console Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem Configurations, Live Luminance modes, and Warden authentication control.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-teal-950/10 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Configure the dark and light styles across the Warden panel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Theme updated to Dark Mode", "success"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-teal-950 border-[#10B981]/40 text-teal-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Theme updated to Light Mode", "success"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "light" ? "bg-teal-950 border-[#10B981]/40 text-teal-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Mode
                    </button>
                  </div>
                </div>

                {/* Form pass change */}
                <div className="p-5 bg-teal-950/10 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <span className="font-bold text-white block text-sm">Update Warden Credentials</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication tokens to secure the active Warden portal console.</p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg text-rose-300 font-mono text-xs">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                     <div className="p-3 bg-emerald-950/20 border border-[#10B981]/30 rounded-lg text-[#10B981] font-mono text-xs">
                       {passwordSuccess}
                     </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Old Password</label>
                      <input
                        type="password"
                        placeholder="Current Warden Password"
                        value={oldPasswordInput}
                        onChange={e => setOldPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-teal-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPasswordInput}
                        onChange={e => setNewPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-teal-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#aeaeae] uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPasswordInput}
                        onChange={e => setConfirmPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-teal-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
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
                      setPasswordSuccess("Warden authentication credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-[#0F766E] hover:bg-teal-600 text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    Rekey Warden Password
                  </button>
                </div>

                {/* Terminate Session */}
                <div className="p-5 bg-rose-950/15 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-rose-400 block text-sm">Disconnect Warden Session</span>
                    <p className="text-gray-400 text-xs">Instantly terminate and clear the active Warden console session.</p>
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

// MOCK INFO ICON REPLACEMENT
function Info(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
