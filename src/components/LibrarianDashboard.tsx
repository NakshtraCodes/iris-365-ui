import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Clock, Bell, ChevronLeft, ChevronRight, LayoutDashboard, CheckSquare,
  Book, BookOpen, Calendar, HelpCircle, Phone, Search, PlusCircle, Trash2, Edit2,
  Check, X, FileText, Settings, Award, AlertTriangle, ShieldCheck, Mail, User,
  Globe, PlayCircle, BookMarked, Layers, CheckCircle2, DollarSign, ExternalLink,
  Sun, Moon
} from "lucide-react";

interface LibrarianDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

// Interfaces & Data Types
interface LibraryBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  department: string;
  totalCopies: number;
  availableCopies: number;
  status: "Active" | "Hidden";
}

interface BorrowRequest {
  id: string;
  title: string;
  author: string;
  studentName: string;
  rollNumber: string;
  requestDate: string;
  letter: string;
  color: string;
}

interface IssuedBook {
  id: string;
  studentName: string;
  rollNumber: string;
  title: string;
  author: string;
  issueDate: string;
  dueDate: string;
  status: "Issued" | "Overdue";
  daysRem: number;
  fineAmount?: number;
}

interface ReturnedBook {
  id: string;
  studentName: string;
  bookTitle: string;
  returnedDate: string;
}

interface EResource {
  id: string;
  title: string;
  category: "E-Books" | "Research Papers" | "Video Lectures" | "Study Notes" | "Journals";
  source: string;
  department: string;
  status: "Published" | "Draft";
  url?: string;
}

interface FineDue {
  id: string;
  studentName: string;
  bookTitle: string;
  daysOverdue: number;
  fineAmount: number;
  status: "Pending" | "Paid" | "Waived";
  waiveReason?: string;
}

interface SeatDispute {
  id: string;
  seatInfo: string;
  timeSlot: string;
  description: string;
  status: "Open" | "Resolved";
  resolutionNote?: string;
}

export default function LibrarianDashboard({
  userEmail,
  theme,
  setTheme,
  onLogout
}: LibrarianDashboardProps) {
  // NAVIGATION
  const [activeTab, setActiveTab] = useState<"dashboard" | "desk" | "catalog" | "seats" | "fines" | "resources" | "settings">("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // Filter Active Tabbing states inside sections
  const [deskSubTab, setDeskSubTab] = useState<"All" | "Requests" | "Issued" | "Returned" | "Overdue">("Requests");
  const [catalogSubTab, setCatalogSubTab] = useState<"all" | "add">("all");
  const [finesSubTab, setFinesSubTab] = useState<"All" | "Pending" | "Paid" | "Waived">("Pending");
  const [resourcesSubTab, setResourcesSubTab] = useState<"All" | "E-Books" | "Research Papers" | "Video Lectures" | "Study Notes" | "Journals">("All");

  // SEAT BOOKING STATS & INTERACTION
  const [selectedSeatDateIndex, setSelectedSeatDateIndex] = useState<number>(0);
  const [releasingSlotId, setReleasingSlotId] = useState<string | null>(null);

  // SEARCH / FORM CONTROLLERS
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogDeptFilter, setCatalogDeptFilter] = useState("All");

  const [resourceSearch, setResourceSearch] = useState("");
  const [resourceDeptFilter, setResourceDeptFilter] = useState("All");

  // TOAST NOTIFICATIONS SYSTEM
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: "success" | "danger" | "info" }>({
    show: false,
    msg: "",
    type: "success"
  });

  const triggerToast = (msg: string, type: "success" | "danger" | "info" = "success") => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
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

  // 1. DATE LIST BUILDER (7 Days matching student side offset)
  const getNext7Days = () => {
    const dates = [];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        id: i,
        dayNum: String(d.getDate()).padStart(2, "0"),
        dayName: weekdays[d.getDay()],
        month: months[d.getMonth()],
        fullString: `${d.getDate()} ${months[d.getMonth()]}`
      });
    }
    return dates;
  };
  const datesList = getNext7Days();

  // SAMPLE BOOKS DATA (Matches search & borrow lists)
  const [books, setBooks] = useState<LibraryBook[]>([
    { id: "CAT-1", title: "Introduction to Algorithms", author: "CLRS", isbn: "978-0262033848", department: "CSE", totalCopies: 3, availableCopies: 2, status: "Active" },
    { id: "CAT-2", title: "Artificial Intelligence", author: "Russell", isbn: "978-0136042594", department: "CSE", totalCopies: 2, availableCopies: 1, status: "Active" },
    { id: "CAT-3", title: "Database System Concepts", author: "Silberschatz", isbn: "978-0073523323", department: "CSE", totalCopies: 4, availableCopies: 4, status: "Active" },
    { id: "CAT-4", title: "Operating System Concepts", author: "Silberschatz", isbn: "978-1118063330", department: "CSE", totalCopies: 2, availableCopies: 0, status: "Active" },
    { id: "CAT-5", title: "Engineering Mathematics", author: "Kreyszig", isbn: "978-0470458365", department: "Science", totalCopies: 5, availableCopies: 3, status: "Active" },
    { id: "CAT-6", title: "Digital Electronics", author: "Morris Mano", isbn: "978-0132737524", department: "ECE", totalCopies: 3, availableCopies: 2, status: "Active" },
    { id: "CAT-7", title: "The Alchemist", author: "Paulo Coelho", isbn: "978-0062315007", department: "Fiction", totalCopies: 2, availableCopies: 1, status: "Active" },
    { id: "CAT-8", title: "Atomic Habits", author: "James Clear", isbn: "978-0735211292", department: "General", totalCopies: 1, availableCopies: 0, status: "Active" }
  ]);

  // SAMPLE PENDING BORROW REQUESTS (From Student "Borrow Book" selections)
  const [borrowRequests, setBorrowRequests] = useState<BorrowRequest[]>([
    { id: "req-1", title: "Introduction to Algorithms", author: "CLRS", studentName: "Sunil Kumar", rollNumber: "JIET2024001", requestDate: "13 Jun 2026", letter: "I", color: "bg-blue-600" },
    { id: "req-2", title: "Artificial Intelligence", author: "Russell", studentName: "Priya Nair", rollNumber: "JIET2024045", requestDate: "14 Jun 2026", letter: "A", color: "bg-indigo-600" },
    { id: "req-3", title: "The Alchemist", author: "Paulo Coelho", studentName: "Rohit Patel", rollNumber: "JIET2024087", requestDate: "14 Jun 2026", letter: "T", color: "bg-purple-600" }
  ]);

  // TODAY'S DUE RETURNS (Static lists for Dashboard)
  const [todayReturnsDue] = useState([
    { student: "Sunil Kumar", book: "Introduction to Algorithms", issued: "31 May 2026", due: "14 Jun 2026", status: "Due Today" },
    { student: "Priya Nair", book: "Artificial Intelligence", issued: "31 May 2026", due: "14 Jun 2026", status: "Due Today" },
    { student: "Rohit Patel", book: "Database System Concepts", issued: "31 May 2026", due: "14 Jun 2026", status: "Due Today" },
    { student: "Amit Sharma", book: "Digital Electronics", issued: "31 May 2026", due: "14 Jun 2026", status: "Due Today" }
  ]);

  // ISSUED OUT BOOKS LIST OF LOANS
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>([
    { id: "iss-1", studentName: "Sunny Juneja", rollNumber: "JIET2024012", title: "Data Structures & Algorithms", author: "Mark Allen Weiss", issueDate: "01 Jun 2026", dueDate: "15 Jun 2026", status: "Issued", daysRem: 1 },
    { id: "iss-2", studentName: "Tanmay Vyas", rollNumber: "JIET2024110", title: "Computer Networks", author: "Tanenbaum", issueDate: "08 Jun 2026", dueDate: "22 Jun 2026", status: "Issued", daysRem: 8 },
    { id: "iss-3", studentName: "Vinay Vyas", rollNumber: "JIET2024056", title: "Engineering Mathematics", author: "Kreyszig", issueDate: "05 Jun 2026", dueDate: "19 Jun 2026", status: "Issued", daysRem: 5 },
    { id: "iss-4", studentName: "Hardik Sen", rollNumber: "JIET2024099", title: "Database System Concepts", author: "Silberschatz", issueDate: "06 Jun 2026", dueDate: "20 Jun 2026", status: "Issued", daysRem: 6 },
    { id: "iss-5", studentName: "Mukul Soni", rollNumber: "JIET2024082", title: "The Alchemist", author: "Paulo Coelho", issueDate: "07 Jun 2026", dueDate: "21 Jun 2026", status: "Issued", daysRem: 7 },
    { id: "iss-6", studentName: "Devansh Mali", rollNumber: "JIET2024203", title: "Digital Electronics", author: "Morris Mano", issueDate: "03 Jun 2026", dueDate: "17 Jun 2026", status: "Issued", daysRem: 3 }
  ]);

  // OVERDUE ACTIVE RECORD LOANS
  const [overdueRecords, setOverdueRecords] = useState<IssuedBook[]>([
    { id: "iss-ov1", studentName: "Sunil Kumar", rollNumber: "JIET2024001", title: "Machine Learning", author: "Tom Mitchell", issueDate: "29 May 2026", dueDate: "12 Jun 2026", status: "Overdue", daysRem: -2, fineAmount: 20 },
    { id: "iss-ov2", studentName: "Priya Nair", rollNumber: "JIET2024045", title: "Clean Code", author: "Robert C. Martin", issueDate: "28 May 2026", dueDate: "13 Jun 2026", status: "Overdue", daysRem: -1, fineAmount: 10 },
    { id: "iss-ov3", studentName: "Vikram Joshi", rollNumber: "JIET2024412", title: "The Alchemist", author: "Paulo Coelho", issueDate: "22 May 2026", dueDate: "09 Jun 2026", status: "Overdue", daysRem: -5, fineAmount: 50 },
  ]);

  // RETURNED HISTORY RECORDS
  const [returnedHistory, setReturnedHistory] = useState<ReturnedBook[]>([
    { id: "ret-1", studentName: "Karan Singh", bookTitle: "OS Concepts", returnedDate: "13 Jun 2026" },
    { id: "ret-2", studentName: "Rohit Patel", bookTitle: "Atomic Habits", returnedDate: "12 Jun 2026" },
  ]);

  // FINES AND DUES STATE
  const [finesList, setFinesList] = useState<FineDue[]>([
    { id: "fine-1", studentName: "Sunil Kumar", bookTitle: "Machine Learning", daysOverdue: 2, fineAmount: 20, status: "Pending" },
    { id: "fine-2", studentName: "Priya Nair", bookTitle: "Clean Code", daysOverdue: 1, fineAmount: 10, status: "Pending" },
    { id: "fine-3", studentName: "Rohit Patel", bookTitle: "Atomic Habits", daysOverdue: 3, fineAmount: 30, status: "Paid" },
    { id: "fine-4", studentName: "Karan Singh", bookTitle: "OS Concepts", daysOverdue: 1, fineAmount: 10, status: "Paid" },
    { id: "fine-5", studentName: "Anita Singh", bookTitle: "Algorithms", daysOverdue: 0, fineAmount: 0, status: "Paid" },
    { id: "fine-6", studentName: "Vikram Joshi", bookTitle: "The Alchemist", daysOverdue: 5, fineAmount: 50, status: "Pending" }
  ]);

  // LIVE CAPACITY & SEAT BOOKING CHRONOLOGY
  const [totalOccupiedSeats, setTotalOccupiedSeats] = useState(23);
  const seatsLimit = 60;
  
  const [slotsData, setSlotsData] = useState<Record<string, { seatsBooked: number; occupants: string[] }>>({
    "09:00 - 10:00": { seatsBooked: 23, occupants: ["Sunil Kumar", "Priya Nair", "Rohit Patel", "Devansh Mali", "Sanjay Vyas", "Tanmay Sen"] },
    "10:00 - 11:00": { seatsBooked: 35, occupants: ["Hardik Sen", "Vinay Vyas", "Mukul Soni", "Ayush Saxena", "Bharat Joshi", "Rohit Patel"] },
    "11:00 - 12:00": { seatsBooked: 18, occupants: ["Sunil Kumar", "Nitin Purohit", "Amit Sharma", "Priya Nair"] },
    "12:00 - 13:00": { seatsBooked: 12, occupants: ["Raman Vyas", "Gopal Ojha", "Rahul Sharma"] },
    "13:00 - 14:00": { seatsBooked: 15, occupants: ["Vijay Trivedi", "Sanjay Jha", "Vivek Gupta"] },
    "14:00 - 15:00": { seatsBooked: 20, occupants: ["Sunny Juneja", "Kartik Goyal", "Manish Solanki"] },
    "15:00 - 16:00": { seatsBooked: 22, occupants: ["Vikrate Singh", "Pratap Jodha", "Hardik Sen"] },
    "16:00 - 17:00": { seatsBooked: 28, occupants: ["Nitin Purohit", "Arjun Mehra", "Priya Nair"] },
    "17:00 - 18:00": { seatsBooked: 31, occupants: ["Sunil Kumar", "Tushar Gupta", "Rahul Sharma", "Devansh Mali"] },
    "18:00 - 19:00": { seatsBooked: 14, occupants: ["Ayush Saxena", "Bharat Joshi", "Vijay Trivedi"] }
  });

  // SEAT BOOKING DISPUTES
  const [seatDisputes, setSeatDisputes] = useState<SeatDispute[]>([
    { id: "dsp-1", seatInfo: "Seat B-12", timeSlot: "14:00 - 15:00", description: "Student reports seat occupied by someone else who refuses to move.", status: "Open" }
  ]);
  const [resolvingDisputeId, setResolvingDisputeId] = useState<string | null>(null);
  const [disputeNote, setDisputeNote] = useState<string>("");

  // E-RESOURCES DATA ARRAY (Matches student lists)
  const [eResources, setEResources] = useState<EResource[]>([
    { id: "res-1", title: "MIT Algorithms Course Handouts", category: "Study Notes", source: "MIT OpenCourseWare", department: "CSE", status: "Published" },
    { id: "res-2", title: "Neural Networks & Deep Learning", category: "E-Books", source: "Michael Nielsen", department: "CSE", status: "Published" },
    { id: "res-3", title: "SQL Database Schema Optimization Protocols", category: "Research Papers", source: "IEEE Transactions", department: "CSE", status: "Published" },
    { id: "res-4", title: "Microprocessors Lecture Series", category: "Video Lectures", source: "NPTEL IIT Madras", department: "ECE", status: "Published" },
    { id: "res-5", title: "Harvard Economic Analytics Papers", category: "Journals", source: "Harvard Review", department: "MBA", status: "Published" },
    { id: "res-6", title: "Discrete Mathematics Guide", category: "Study Notes", source: "IRIS Academic Staff", department: "Science", status: "Published" },
    { id: "res-7", title: "Advanced Quantum Mechanics Notes", category: "Study Notes", source: "IISc Physics Dept", department: "Science", status: "Published" },
    { id: "res-8", title: "Clean Architecture Principles Guide", category: "E-Books", source: "Robert C. Martin", department: "CSE", status: "Published" },
    { id: "res-9", title: "Analog Circuits Realized", category: "Video Lectures", source: "Stanford Online", department: "ECE", status: "Draft" },
    { id: "res-10", title: "Corporate Finance Decoded", category: "E-Books", source: "Pearson Education", department: "MBA", status: "Published" },
    { id: "res-11", title: "Principles of Operating Systems", category: "Study Notes", source: "Galvin Labs", department: "CSE", status: "Published" },
    { id: "res-12", title: "Digital Signal Processing Papers", category: "Research Papers", source: "IEEE Signal", department: "ECE", status: "Draft" }
  ]);

  // ADD NEW BOOK FORM STATE
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newIsbn, setNewIsbn] = useState("");
  const [newDept, setNewDept] = useState("CSE");
  const [newTotalCopies, setNewTotalCopies] = useState(2);
  const [editBookId, setEditBookId] = useState<string | null>(null);

  // ADD E-RESOURCE FORM STATE
  const [showAddResource, setShowAddResource] = useState(false);
  const [resTitle, setResTitle] = useState("");
  const [resSource, setResSource] = useState("");
  const [resCategory, setResCategory] = useState<EResource["category"]>("E-Books");
  const [resDept, setResDept] = useState("CSE");
  const [resStatus, setResStatus] = useState<"Published" | "Draft">("Published");

  // EDIT INLINE BOOK AVAILABILITY COPIES
  const [editingAvailableId, setEditingAvailableId] = useState<string | null>(null);
  const [tempAvailableCopies, setTempAvailableCopies] = useState<number>(0);

  // FINE WAIVE CONFIRM STATE
  const [waivingFineId, setWaivingFineId] = useState<string | null>(null);
  const [waiveNoteText, setWaiveNoteText] = useState("");

  // DYNAMIC COUNTS & SUMS
  const pendingRequestsCount = borrowRequests.length;
  // Dynamic pending fines (fines with status === 'Pending')
  const pendingFinesRecords = finesList.filter(f => f.status === "Pending");
  const totalPendingFinesAmount = pendingFinesRecords.reduce((sum, f) => sum + f.fineAmount, 0);

  // INLINE BOOK STATUS TOGGER
  const toggleBookStatus = (id: string) => {
    setBooks(prev => prev.map(bk => {
      if (bk.id === id) {
        const nextStatus = bk.status === "Active" ? "Hidden" : "Active";
        triggerToast(`Book "${bk.title}" status set to ${nextStatus}`, "info");
        return { ...bk, status: nextStatus };
      }
      return bk;
    }));
  };

  // ACTIONS FOR ISSUE & RETURN DESK
  const handleIssueBook = (req: BorrowRequest) => {
    // 1. Confirm standard logic, let's decrement copy count inside catalog if greater than 0
    let matchCatalog = books.find(b => b.title.toLowerCase() === req.title.toLowerCase());
    if (matchCatalog && matchCatalog.availableCopies <= 0) {
      triggerToast(`All physical copies of "${req.title}" are currently issued out!`, "danger");
      return;
    }

    if (matchCatalog) {
      setBooks(prev => prev.map(b => {
        if (b.id === matchCatalog?.id) {
          return { ...b, availableCopies: Math.max(0, b.availableCopies - 1) };
        }
        return b;
      }));
    }

    // 2. Add as issued books
    const newIssuedRec: IssuedBook = {
      id: `iss-${Date.now()}`,
      studentName: req.studentName,
      rollNumber: req.rollNumber,
      title: req.title,
      author: req.author,
      issueDate: new Date().toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' }),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' }),
      status: "Issued",
      daysRem: 14
    };

    setIssuedBooks(prev => [newIssuedRec, ...prev]);
    setBorrowRequests(prev => prev.filter(r => r.id !== req.id));
    triggerToast(`"${req.title}" issued to ${req.studentName} ✓`, "success");
  };

  const handleRejectBorrow = (id: string, name: string) => {
    setBorrowRequests(prev => prev.filter(r => r.id !== id));
    triggerToast(`Borrow request from ${name} rejected ✓`, "info");
  };

  const handleMarkReturned = (record: IssuedBook) => {
    // 1. Increment copies count
    const matchCatalog = books.find(b => b.title.toLowerCase() === record.title.toLowerCase());
    if (matchCatalog) {
      setBooks(prev => prev.map(b => {
        if (b.id === matchCatalog.id) {
          return { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) };
        }
        return b;
      }));
    }

    // 2. Move to Returned List
    const newHistory: ReturnedBook = {
      id: `ret-${Date.now()}`,
      studentName: record.studentName,
      bookTitle: record.title,
      returnedDate: new Date().toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })
    };

    setReturnedHistory(prev => [newHistory, ...prev]);
    setIssuedBooks(prev => prev.filter(i => i.id !== record.id));
    setOverdueRecords(prev => prev.filter(i => i.id !== record.id));

    triggerToast(`"${record.title}" marked returned successfully ✓`, "success");
  };

  const handleMarkReturnedWithFine = (record: IssuedBook) => {
    // 1. Re-add copies count
    const matchCatalog = books.find(b => b.title.toLowerCase() === record.title.toLowerCase());
    if (matchCatalog) {
      setBooks(prev => prev.map(b => {
        if (b.id === matchCatalog.id) {
          return { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) };
        }
        return b;
      }));
    }

    const calculatedFine = record.fineAmount || 20;

    // 2. Add fine history if not already listed
    const newFineRecord: FineDue = {
      id: `fine-${Date.now()}`,
      studentName: record.studentName,
      bookTitle: record.title,
      daysOverdue: Math.abs(record.daysRem),
      fineAmount: calculatedFine,
      status: "Pending"
    };

    setFinesList(prev => [newFineRecord, ...prev]);

    // 3. Move to Returned List
    const newHistory: ReturnedBook = {
      id: `ret-${Date.now()}`,
      studentName: record.studentName,
      bookTitle: record.title,
      returnedDate: new Date().toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })
    };

    setReturnedHistory(prev => [newHistory, ...prev]);
    setOverdueRecords(prev => prev.filter(i => i.id !== record.id));
    setIssuedBooks(prev => prev.filter(i => i.id !== record.id));

    triggerToast(`Returned & fine of ₹${calculatedFine} applied to student's record ✓`, "success");
  };

  // CATALOG SAVE BOOK
  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim() || !newIsbn.trim()) {
      triggerToast("Please complete book Title, Author, and ISBN code.", "info");
      return;
    }

    if (editBookId) {
      // Edit Books state
      setBooks(prev => prev.map(b => {
        if (b.id === editBookId) {
          return {
            ...b,
            title: newTitle.trim(),
            author: newAuthor.trim(),
            isbn: newIsbn.trim(),
            department: newDept,
            totalCopies: newTotalCopies,
            availableCopies: Math.min(newTotalCopies, b.availableCopies)
          };
        }
        return b;
      }));
      triggerToast(`Book "${newTitle.trim()}" successfully updated in catalog!`, "success");
    } else {
      // Create new book
      const newBook: LibraryBook = {
        id: `CAT-${Date.now()}`,
        title: newTitle.trim(),
        author: newAuthor.trim(),
        isbn: newIsbn.trim(),
        department: newDept,
        totalCopies: newTotalCopies,
        availableCopies: newTotalCopies,
        status: "Active"
      };
      setBooks(prev => [newBook, ...prev]);
      triggerToast(`Book "${newTitle.trim()}" cataloged into smart system ✓`, "success");
    }

    // Reset Form
    setNewTitle("");
    setNewAuthor("");
    setNewIsbn("");
    setNewDept("CSE");
    setNewTotalCopies(2);
    setEditBookId(null);
    setCatalogSubTab("all");
  };

  // TRIGGER EDIT FORM
  const handleStartEditBook = (book: LibraryBook) => {
    setNewTitle(book.title);
    setNewAuthor(book.author);
    setNewIsbn(book.isbn);
    setNewDept(book.department);
    setNewTotalCopies(book.totalCopies);
    setEditBookId(book.id);
    setCatalogSubTab("add");
  };

  // DELETE BOOK
  const handleDeleteBook = (id: string, name: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
    triggerToast(`"${name}" removed from library database!`, "danger");
  };

  // SAVE INLINE EDIT AVAILABLE COPIES
  const handleSaveInlineCopiesCount = (id: string) => {
    if (tempAvailableCopies < 0) {
      triggerToast("Copies cannot be negative count.", "info");
      return;
    }

    setBooks(prev => prev.map(b => {
      if (b.id === id) {
        if (tempAvailableCopies > b.totalCopies) {
          return { ...b, availableCopies: tempAvailableCopies, totalCopies: tempAvailableCopies };
        }
        return { ...b, availableCopies: tempAvailableCopies };
      }
      return b;
    }));

    setEditingAvailableId(null);
    triggerToast("Available copies updated inline ✓", "success");
  };

  // SEAT BOOKING BEHAVIORS
  const handleReleaseSeat = (slotRange: string, studentName: string) => {
    const currentSlot = slotsData[slotRange];
    if (currentSlot) {
      const nextOccupants = currentSlot.occupants.filter(o => o !== studentName);
      setSlotsData(prev => ({
        ...prev,
        [slotRange]: {
          seatsBooked: Math.max(0, currentSlot.seatsBooked - 1),
          occupants: nextOccupants
        }
      }));
      setTotalOccupiedSeats(prev => Math.max(0, prev - 1));
      triggerToast(`Seat released for student ${studentName} ✓`, "success");
    }
  };

  // RESOLVE DISPUTE ACTIONS
  const handleSaveResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingDisputeId) return;

    setSeatDisputes(prev => prev.filter(d => d.id !== resolvingDisputeId));
    setResolvingDisputeId(null);
    setDisputeNote("");
    triggerToast("Seat booking dispute processed as RESOLVED ✓", "success");
  };

  // FINES ACTIONS
  const handleMarkFinePaid = (id: string, student: string) => {
    setFinesList(prev => prev.map(f => {
      if (f.id === id) {
        return { ...f, status: "Paid" };
      }
      return f;
    }));
    triggerToast(`Checked out outstanding dues for ${student} ✓`, "success");
  };

  const handleWaiveFineConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waivingFineId) return;

    setFinesList(prev => prev.map(f => {
      if (f.id === waivingFineId) {
        return { ...f, status: "Waived", waiveReason: waiveNoteText.trim() || undefined };
      }
      return f;
    }));

    setWaivingFineId(null);
    setWaiveNoteText("");
    triggerToast("Academic fine successfully waived ✓", "info");
  };

  // E-RESOURCES ACTIONS
  const handleSaveResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resSource.trim()) {
      triggerToast("Resource title and source cannot be blank.", "info");
      return;
    }

    const newRes: EResource = {
      id: `res-${Date.now()}`,
      title: resTitle.trim(),
      category: resCategory,
      source: resSource.trim(),
      department: resDept,
      status: resStatus,
      url: "#"
    };

    setEResources(prev => [newRes, ...prev]);
    setResTitle("");
    setResSource("");
    setResStatus("Published");
    setShowAddResource(false);
    triggerToast(`Digital resource "${newRes.title}" published successfully ✓`, "success");
  };

  const handleRemoveResource = (id: string, name: string) => {
    setEResources(prev => prev.filter(r => r.id !== id));
    triggerToast(`E-Resource "${name}" deleted ✓`, "danger");
  };

  const toggleResourcePublish = (id: string) => {
    setEResources(prev => prev.map(r => {
      if (r.id === id) {
        const nextStatus = r.status === "Published" ? "Draft" : "Published";
        triggerToast(`Resource set to ${nextStatus}`, "info");
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#070D19] text-[#F1F5F9] font-sans flex flex-col z-[40]">
      
      {/* GLOBAL TOAST BANNER UNIT */}
      {toast.show && (
        <div id="librarian-toast" className="fixed bottom-6 right-6 z-[9999] p-4 rounded-xl border border-white/[0.08] bg-[#0C1221]/95 backdrop-blur-md shadow-2xl flex items-center gap-3 animate-slide-in max-w-sm">
          <div className={`w-3 h-10 rounded shrink-0 ${
            toast.type === "success" 
              ? "bg-gradient-to-b from-blue-500 to-indigo-600" 
              : toast.type === "danger" 
                ? "bg-gradient-to-b from-rose-600 to-red-900" 
                : "bg-gradient-to-b from-orange-400 to-amber-600"
          }`} />
          <p className="text-xs font-mono text-gray-200">{toast.msg}</p>
        </div>
      )}

      {/* ━━━ TOP HEADER BAR (60px) ━━━ */}
      <header id="lib-top-header" className="h-[60px] min-h-[60px] border-b border-white/[0.08] bg-[#0E1528]/90 backdrop-blur-lg px-4 md:px-6 flex items-center justify-between sticky top-0 z-[80]">
        
        {/* Left title & badges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <div>
              <span className="font-orbitron font-extrabold text-white tracking-wider text-sm block leading-none">
                IRIS LIBRARY PLUS
              </span>
              <span className="text-[9px] font-mono text-blue-400 font-bold tracking-wider uppercase block mt-0.5">
                Librarian Console
              </span>
            </div>
          </div>
        </div>

        {/* Live seat capacity pill on the right (matches student layout logic) */}
        <div className="flex items-center gap-4">
          
          {/* Capacity pill */}
          <div className="hidden sm:flex items-center">
            {totalOccupiedSeats < 40 ? (
              <div className="bg-emerald-950/40 border border-[#10B981]/40 px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-[#10B981]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span>🟢 Library Open — {totalOccupiedSeats}/60 seats occupied</span>
              </div>
            ) : totalOccupiedSeats < 55 ? (
              <div className="bg-amber-950/40 border border-amber-500/40 px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>🟡 Limited Space — {totalOccupiedSeats}/60 seats filled</span>
              </div>
            ) : (
              <div className="bg-rose-950/40 border border-rose-500/40 px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>🔴 Library Full — {totalOccupiedSeats}/60 occupied</span>
              </div>
            )}
          </div>

          <div className="h-4 w-px bg-white/10 hidden sm:block" />
        </div>
      </header>

      {/* DUAL WORKSPACE LAYOUT */}
      <div className="flex-1 flex flex-col md:flex-row relative">

        {/* MOBILE HORIZONTAL NAVIGATION CARDS */}
        <div className="flex md:hidden bg-[#070D18] border-b border-white/[0.08] p-2 overflow-x-auto whitespace-nowrap gap-1.5 z-50 scrollbar-none sticky top-[60px]">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "desk", label: `Desk (${pendingRequestsCount})` },
            { id: "catalog", label: "Catalog" },
            { id: "seats", label: "Seats" },
            { id: "fines", label: `Fines` },
            { id: "resources", label: "E-Resources" },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeTab === item.id 
                  ? "bg-blue-600 border-blue-500 text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* LEFT SIDEBAR (240px) */}
        <aside 
          id="lib-sidebar" 
          className={`hidden md:flex flex-col border-r border-[#1D4ED8]/10 bg-[#060A13]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[240px]" : "w-[68px]"
          }`}
        >
          {/* Fold Switch Node */}
          <button 
            type="button"
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#081220] border border-white/8 flex items-center justify-center hover:bg-blue-600 hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Navigation link container */}
          <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
            {sidebarExpanded && (
              <div className="font-orbitron font-normal text-[0.6rem] text-white/35 uppercase tracking-[0.16em] px-3 mb-4 select-none">
                LIBRARY MENU
              </div>
            )}

            <nav className="space-y-1">
              {[
                { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                { id: "desk", label: "Issue & Return Desk", icon: BookMarked, badge: pendingRequestsCount },
                { id: "catalog", label: "Catalog Management", icon: Book },
                { id: "seats", label: "Seat Booking", icon: Layers },
                { id: "fines", label: "Fines & Dues", icon: DollarSign, badge: pendingFinesRecords.length },
                { id: "resources", label: "E-Resources", icon: FileText },
                { id: "settings", label: "Settings", icon: Settings }
              ].map(item => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                      isActive 
                        ? "bg-blue-500/10 text-white border border-blue-500/25 font-bold" 
                        : "text-gray-400 hover:text-white hover:bg-white/2 border border-transparent"
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? "text-blue-400" : "text-gray-400"}`} />
                    {sidebarExpanded && <span className="truncate">{item.label}</span>}
                    
                    {item.badge !== undefined && item.badge > 0 && sidebarExpanded && (
                      <span className="ml-auto bg-blue-500 text-[10px] text-white font-extrabold px-1.5 py-0.2 rounded-full font-mono min-w-[18px] text-center">
                        {item.badge}
                      </span>
                    )}

                    {isActive && (
                      <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-blue-500 rounded-r-md" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Librarian Avatar Profile Lockup at bottom */}
          <div className="p-3 border-t border-white/[0.08]">
            <div className={`p-2.5 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-700 to-blue-400 flex items-center justify-center text-white font-extrabold text-[13px] tracking-wide shrink-0">
                SJ
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden text-left">
                  <span className="block text-xs font-bold text-white truncate">Mrs. S. Joshi</span>
                  <span className="inline-block mt-0.5 text-[8px] font-mono bg-blue-950 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded uppercase font-black tracking-wider leading-none">
                    Librarian — Main Desk
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* WORKSPACE SCROLL CONTENT WINDOW */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-full z-10 text-left">
          <div className="max-w-5xl mx-auto space-y-6">

            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 1: DASHBOARD VIEW ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Librarian Console
                  </h2>
                  <p className="text-xs text-blue-400 font-mono mt-0.5 uppercase tracking-wider font-semibold">
                    IRIS smart library platform • {new Date().toLocaleDateString([], { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>

                {/* 3 STAT CARDS ROW (Matches student loan summary view) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  
                  {/* card 1 */}
                  <div className="p-5 rounded-2xl bg-white/2 border border-white/5 flex flex-col justify-between hover:bg-white/4 transition-colors relative overflow-hidden group">
                    <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                      <BookMarked className="w-4 h-4 animate-pulse" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">Pending Requests</span>
                    <span className="text-3xl font-orbitron font-extrabold text-blue-400 mt-2 block">{pendingRequestsCount}</span>
                    <span className="text-[10px] text-gray-400 mt-1 block">Awaiting physical book signoff</span>
                  </div>

                  {/* card 2 */}
                  <div className="p-5 rounded-2xl bg-white/2 border border-white/5 flex flex-col justify-between hover:bg-white/4 transition-colors relative overflow-hidden group">
                    <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-orange-500/10 text-orange-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">Due for Return Today</span>
                    <span className="text-3xl font-orbitron font-extrabold text-orange-400 mt-2 block">8</span>
                    <span className="text-[10px] text-gray-400 mt-1 block">Student returns expected in-office</span>
                  </div>

                  {/* card 3 */}
                  <div className="p-5 rounded-2xl bg-white/2 border border-white/5 flex flex-col justify-between hover:bg-white/4 transition-colors relative overflow-hidden group">
                    <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-gray-500">Total Fines Pending</span>
                    <span className="text-3xl font-orbitron font-extrabold text-rose-400 mt-2 block">₹{totalPendingFinesAmount}</span>
                    <span className="text-[10px] text-gray-400 mt-1 block">Fines list tracking database</span>
                  </div>

                </div>

                {/* TWO CARD DETAIL MODULES */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  {/* Left glass component: pending actions list */}
                  <div className="p-6 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-blue-400" />
                      Priority Operational Pending Items
                    </h3>

                    <div className="space-y-3 pt-2">
                      {[
                        { text: `${pendingRequestsCount} borrow requests awaiting approval`, icon: "📖", target: () => { setActiveTab("desk"); setDeskSubTab("Requests"); } },
                        { text: `${seatDisputes.length} seat booking dispute — ${seatDisputes[0]?.seatInfo || "resolved currently"}`, icon: "💺", target: () => setActiveTab("seats") },
                        { text: `${finesList.filter(f => f.fineAmount > 50 && f.status === "Pending").length} students with fines > ₹50 (seat booking suspended)`, icon: "💳", target: () => { setActiveTab("fines"); setFinesSubTab("Pending"); } }
                      ].map((act, actIdx) => (
                        <div key={actIdx} className="flex items-center justify-between gap-4 p-3 rounded-xl bg-white/2 hover:bg-white/4 transition-colors border border-white/5">
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm">{act.icon}</span>
                            <span className="text-xs font-medium text-gray-200">{act.text}</span>
                          </div>
                          <button
                            type="button"
                            onClick={act.target}
                            className="text-[10px] uppercase tracking-wider font-mono font-bold bg-blue-500 hover:bg-blue-600 text-white px-2.5 py-1 rounded cursor-pointer transition-colors"
                          >
                            Review
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right glass card: Today's returns due table */}
                  <div className="p-6 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4 shadow-xl text-left">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-[#FF8C00] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#FF8C00]" />
                      Today's Returns Due Tracker
                    </h3>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px] font-sans">
                        <thead>
                          <tr className="border-b border-white/5 text-gray-500 font-mono text-[10px] uppercase pb-2">
                            <th className="pb-2 font-medium">Student</th>
                            <th className="pb-2 font-medium">Requested Textbook</th>
                            <th className="pb-2 font-medium">Issue Date</th>
                            <th className="pb-2 font-medium text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {todayReturnsDue.map((item, idx) => (
                            <tr key={idx} className="hover:bg-white/2">
                              <td className="py-2.5 font-bold text-gray-200">{item.student}</td>
                              <td className="py-2.5 text-gray-400 truncate max-w-[120px]">{item.book}</td>
                              <td className="py-2.5 text-gray-400 font-mono">{item.issued}</td>
                              <td className="py-2.5 text-right">
                                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-950 text-orange-400 border border-orange-800/30">
                                  {item.status}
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


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 2: ISSUE & RETURN DESK ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "desk" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading description */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Issue & Return Desk
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Process outstanding student borrow requests and log returned academic volumes
                  </p>
                </div>

                {/* Sub Tab selection (Matches student tab structure) */}
                <div className="flex border-b border-white/10 pb-px overflow-x-auto whitespace-nowrap gap-6">
                  {[
                    { id: "Requests", label: `Borrow Requests (${pendingRequestsCount})` },
                    { id: "Issued", label: `Currently Issued (${issuedBooks.length})` },
                    { id: "Overdue", label: `Overdue Claims (${overdueRecords.length})` },
                    { id: "Returned", label: "Returned History" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setDeskSubTab(tab.id as any)}
                      className={`pb-3 text-xs font-mono tracking-wider font-extrabold uppercase relative transition-all cursor-pointer ${
                        deskSubTab === tab.id 
                          ? "text-blue-400" 
                          : "text-gray-500 hover:text-white"
                      }`}
                    >
                      {tab.label}
                      {deskSubTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500" />
                      )}
                    </button>
                  ))}
                </div>

                {/* SUB TAB 1: REQUESTS VIEW (stacked list cards) */}
                {deskSubTab === "Requests" && (
                  <div className="space-y-4">
                    {borrowRequests.length === 0 ? (
                      <div className="p-12 text-center bg-white/2 border border-white/5 rounded-2xl text-gray-500 font-mono text-xs">
                        No pending student book requests at this moment ✓
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {borrowRequests.map(req => (
                          <div key={req.id} className="p-4 rounded-xl bg-white/2 border border-white/5 flex flex-col justify-between hover:bg-white/3 transition-colors relative overflow-hidden text-left">
                            
                            <div className="flex items-start gap-3">
                              {/* Colored letter card */}
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-lg ${req.color || "bg-blue-600"}`}>
                                {req.letter || req.title.charAt(0)}
                              </div>
                              <div className="space-y-0.5 overflow-hidden">
                                <h4 className="font-bold text-sm text-ellipsis overflow-hidden whitespace-nowrap text-white">{req.title}</h4>
                                <span className="block text-[11px] text-gray-400">By {req.author}</span>
                              </div>
                            </div>

                            <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-1 gap-1.5 text-xs text-gray-300 font-sans">
                              <div><span className="text-gray-500 font-semibold">Student Name:</span> {req.studentName}</div>
                              <div><span className="text-gray-500 font-semibold">Roll Number:</span> {req.rollNumber}</div>
                              <div className="text-[10px] text-gray-500 font-mono mt-1 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                Requested on: {req.requestDate}
                              </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                              <button
                                type="button"
                                onClick={() => handleIssueBook(req)}
                                className="flex-1 bg-gradient-to-r from-blue-700 to-indigo-600 hover:brightness-110 text-white text-xs font-semibold py-2 rounded-lg cursor-pointer transition-all shadow"
                              >
                                Issue Book
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRejectBorrow(req.id, req.studentName)}
                                className="px-3 py-2 bg-white/2 hover:bg-rose-500/10 hover:text-rose-400 border border-white/5 hover:border-rose-500/20 text-gray-400 rounded-lg text-xs font-mono transition-all cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>

                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* SUB TAB 2: ISSUED TABLE VIEW */}
                {deskSubTab === "Issued" && (
                  <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                            <th className="py-3 px-4 font-bold">Student</th>
                            <th className="py-3 px-4 font-bold">Roll Code</th>
                            <th className="py-3 px-4 font-bold">Textbook Volume</th>
                            <th className="py-3 px-4 font-bold">Issue Date</th>
                            <th className="py-3 px-4 font-bold">Due Date</th>
                            <th className="py-3 px-4 font-bold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-sans">
                          {issuedBooks.map(item => (
                            <tr key={item.id} className="hover:bg-white/2 transition-colors">
                              <td className="py-3.5 px-4 font-bold text-normal text-white">{item.studentName}</td>
                              <td className="py-3.5 px-4 text-gray-400 font-mono">{item.rollNumber}</td>
                              <td className="py-3.5 px-4 text-gray-200 truncate max-w-[160px]" title={item.title}>
                                {item.title}
                              </td>
                              <td className="py-3.5 px-4 text-gray-400 font-mono">{item.issueDate}</td>
                              <td className="py-3.5 px-4 text-amber-400 font-mono font-semibold">{item.dueDate}</td>
                              <td className="py-3.5 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleMarkReturned(item)}
                                  className="px-3.5 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-600 border border-blue-500/20 hover:border-transparent text-blue-400 hover:text-white transition-all text-xs font-medium cursor-pointer"
                                >
                                  Mark Returned
                                </button>
                              </td>
                            </tr>
                          ))}
                          {issuedBooks.length === 0 && (
                            <tr>
                              <td colSpan={6} className="text-center py-8 text-gray-500 italic font-mono">No actively issued volumes.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* SUB TAB 3: OVERDUE VIEW WITH CALCULATED FINES */}
                {deskSubTab === "Overdue" && (
                  <div className="space-y-4">
                    <p className="text-xs text-rose-400 font-mono italic">
                      ⚠️ Systems auto-apply ₹10 fine per day past the requested textbook return target.
                    </p>

                    <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                              <th className="py-3 px-4 font-bold">Student</th>
                              <th className="py-3 px-4 font-bold">Volume Title</th>
                              <th className="py-3 px-4 font-bold">Issue / Due Targets</th>
                              <th className="py-3 px-4 font-bold">Elapsed Days</th>
                              <th className="py-3 px-4 font-bold text-rose-400">Assessable Fine</th>
                              <th className="py-3 px-4 font-bold text-right">Action Handler</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {overdueRecords.map(item => (
                              <tr key={item.id} className="hover:bg-white/2 transition-colors">
                                <td className="py-3.5 px-4 font-bold text-white">{item.studentName}</td>
                                <td className="py-3.5 px-4 text-gray-300 font-medium truncate max-w-[140px]">{item.title}</td>
                                <td className="py-3.5 px-4 text-gray-400 font-mono text-[10px]">
                                  {item.issueDate} → <span className="text-rose-400 font-bold">{item.dueDate}</span>
                                </td>
                                <td className="py-3.5 px-4 text-rose-400 font-mono font-extrabold">{Math.abs(item.daysRem)}d Overdue</td>
                                <td className="py-3.5 px-4 font-mono font-black text-rose-400 text-sm">₹{item.fineAmount}</td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleMarkReturnedWithFine(item)}
                                    className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-rose-700 to-rose-900 hover:brightness-110 text-white transition-all text-[11px] font-sans font-bold cursor-pointer"
                                  >
                                    Mark Return + Apply Fine
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {overdueRecords.length === 0 && (
                              <tr>
                                <td colSpan={6} className="text-center py-8 text-emerald-400 italic font-mono">No outstanding overdue records detected!</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB TAB 4: RETURNED COMPLETED LOGS */}
                {deskSubTab === "Returned" && (
                  <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                            <th className="py-3 px-4 font-bold">Student</th>
                            <th className="py-3 px-4 font-bold">Book Title</th>
                            <th className="py-3 px-4 font-bold">Processing Date</th>
                            <th className="py-3 px-4 font-bold text-right">Log Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {returnedHistory.map(item => (
                            <tr key={item.id} className="hover:bg-white/2">
                              <td className="py-3 px-4 font-bold text-white">{item.studentName}</td>
                              <td className="py-3 px-4 text-gray-300 font-medium">{item.bookTitle}</td>
                              <td className="py-3 px-4 text-gray-400 font-mono">{item.returnedDate}</td>
                              <td className="py-3 px-4 text-right">
                                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-950/40">
                                  Processed Securely
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 3: CATALOG MANAGEMENT ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "catalog" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading details */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                      Catalog Management
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Maintain and update books inventory, total copies, and verify search availability parameters
                    </p>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      if (catalogSubTab === "add") {
                        setCatalogSubTab("all");
                        setEditBookId(null);
                        // Reset
                        setNewTitle("");
                        setNewAuthor("");
                        setNewIsbn("");
                      } else {
                        setCatalogSubTab("add");
                      }
                    }}
                    className="self-start sm:self-center px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-600 hover:brightness-110 hover:shadow-lg hover:shadow-blue-950/20 text-white font-semibold font-sans text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{catalogSubTab === "add" ? "View Catalog List" : "Add New Textbook"}</span>
                  </button>
                </div>

                {/* ADD / EDIT BOOK Form view */}
                {catalogSubTab === "add" && (
                  <div className="p-6 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-4">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-blue-400">
                      {editBookId ? "✏️ Edit Academic Volume Entry" : "📚 Register New Academic Volume"}
                    </h3>

                    <form onSubmit={handleSaveBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Book Title Title</label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="e.g. Introduction to Algorithms"
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Principal Author</label>
                        <input
                          type="text"
                          required
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          placeholder="e.g. Thomas H. Cormen"
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">ISBN Number</label>
                        <input
                          type="text"
                          required
                          value={newIsbn}
                          onChange={(e) => setNewIsbn(e.target.value)}
                          placeholder="e.g. 978-0262033842"
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Department</label>
                          <select
                            value={newDept}
                            onChange={(e) => setNewDept(e.target.value)}
                            className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                          >
                            <option value="CSE">CSE (Computer Science)</option>
                            <option value="ECE">ECE (Electronics)</option>
                            <option value="MBA">MBA (Management)</option>
                            <option value="Science">Science & Maths</option>
                            <option value="Fiction">Fiction Literature</option>
                            <option value="General">General Study</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Copies In stock</label>
                          <input
                            type="number"
                            min="1"
                            value={newTotalCopies}
                            onChange={(e) => setNewTotalCopies(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2 pt-4 flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 bg-gradient-to-r from-blue-700 to-indigo-600 hover:brightness-110 text-white font-semibold py-2.5 rounded-xl cursor-pointer text-xs"
                        >
                          {editBookId ? "Save Book" : "Add Book to Catalog"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCatalogSubTab("all");
                            setEditBookId(null);
                            // Reset
                            setNewTitle("");
                            setNewAuthor("");
                            setNewIsbn("");
                          }}
                          className="px-4 py-2.5 bg-white/2 hover:bg-white/5 border border-white/10 text-gray-400 rounded-xl text-xs font-mono cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                    </form>
                  </div>
                )}

                {/* VIEW CATALOG GRID LIST */}
                {catalogSubTab === "all" && (
                  <div className="space-y-4">
                    
                    {/* Search & filters row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      
                      <div className="relative">
                        <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search Title or Author..."
                          value={catalogSearch}
                          onChange={(e) => setCatalogSearch(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <select
                          value={catalogDeptFilter}
                          onChange={(e) => setCatalogDeptFilter(e.target.value)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                        >
                          <option value="All">All Departments</option>
                          <option value="CSE">CSE Department</option>
                          <option value="ECE">ECE Department</option>
                          <option value="MBA">MBA Management</option>
                          <option value="Science">Science & Maths</option>
                          <option value="Fiction">Fiction Section</option>
                          <option value="General">General / Other</option>
                        </select>
                      </div>

                      <div className="text-right flex items-center justify-end text-xs text-gray-500 font-mono">
                        Available count edit affects search results in student portal
                      </div>

                    </div>

                    {/* TABLE CATALOG ELEMENT */}
                    <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                              <th className="py-3.5 px-4 font-bold">Textbook Title</th>
                              <th className="py-3.5 px-4 font-bold">Principal Author</th>
                              <th className="py-3.5 px-4 font-bold">Dept</th>
                              <th className="py-3.5 px-4 font-bold">ISBN Code</th>
                              <th className="py-3.5 px-4 font-bold">Total Stock</th>
                              <th className="py-3.5 px-4 font-bold">Available Copies</th>
                              <th className="py-3.5 px-4 font-bold">Active Status</th>
                              <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5 font-sans">
                            {books
                              .filter(bk => {
                                const matchSearch = bk.title.toLowerCase().includes(catalogSearch.toLowerCase()) || 
                                                    bk.author.toLowerCase().includes(catalogSearch.toLowerCase());
                                const matchDept = catalogDeptFilter === "All" || bk.department === catalogDeptFilter;
                                return matchSearch && matchDept;
                              })
                              .map(book => {
                                const isEditingCopies = editingAvailableId === book.id;
                                return (
                                  <tr key={book.id} className="hover:bg-white/2 transition-colors">
                                    <td className="py-3.5 px-4 font-bold text-white max-w-[170px]" title={book.title}>
                                      {book.title}
                                    </td>
                                    <td className="py-3.5 px-4 text-gray-300">{book.author}</td>
                                    <td className="py-3.5 px-4 text-gray-400">
                                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-blue-950 text-blue-400 border border-blue-500/10">
                                        {book.department}
                                      </span>
                                    </td>
                                    <td className="py-3.5 px-4 text-gray-400 font-mono">{book.isbn}</td>
                                    <td className="py-3.5 px-4 text-gray-300 font-semibold font-mono">{book.totalCopies}</td>
                                    
                                    {/* INLINE EDITABLE COPIES TRACKER */}
                                    <td className="py-3.5 px-4 font-mono">
                                      {isEditingCopies ? (
                                        <div className="flex items-center gap-1.5">
                                          <input
                                            type="number"
                                            value={tempAvailableCopies}
                                            onChange={(e) => setTempAvailableCopies(parseInt(e.target.value) || 0)}
                                            className="w-12 bg-black border border-white/20 rounded px-1.5 py-0.5 text-xs text-center text-white"
                                          />
                                          <button
                                            type="button"
                                            onClick={() => handleSaveInlineCopiesCount(book.id)}
                                            className="p-1 text-emerald-400 hover:text-white"
                                            title="Save Count"
                                          >
                                            <Check className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      ) : (
                                        <div className="flex items-center gap-2">
                                          <span className="text-white font-bold">{book.availableCopies}</span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setEditingAvailableId(book.id);
                                              setTempAvailableCopies(book.availableCopies);
                                            }}
                                            className="text-gray-500 hover:text-blue-400 text-[10px] border-b border-dashed border-gray-600"
                                          >
                                            Chg
                                          </button>
                                        </div>
                                      )}
                                    </td>

                                    {/* STATUS ACTIVE/HIDDEN TOGGLE */}
                                    <td className="py-3.5 px-4">
                                      <button
                                        type="button"
                                        onClick={() => toggleBookStatus(book.id)}
                                        className={`px-2 py-0.5 rounded text-[9px] uppercase font-mono font-black border tracking-wider transition-colors cursor-pointer ${
                                          book.status === "Active" 
                                            ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/20 hover:bg-rose-950/40 hover:text-rose-400 hover:border-rose-500/20" 
                                            : "bg-rose-950/40 text-rose-400 border-rose-500/20 hover:bg-emerald-950/40 hover:text-emerald-400 hover:border-emerald-500/20"
                                        }`}
                                      >
                                        {book.status}
                                      </button>
                                    </td>

                                    <td className="py-3.5 px-4 text-right">
                                      <div className="flex items-center justify-end gap-2.5">
                                        <button
                                          type="button"
                                          onClick={() => handleStartEditBook(book)}
                                          className="text-gray-400 hover:text-blue-400 transition-colors p-1"
                                          title="Edit Entry Details"
                                        >
                                          <Edit2 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteBook(book.id, book.title)}
                                          className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                                          title="Remove Entry"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </td>

                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 4: SEAT BOOKING ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "seats" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Seat Booking Management
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Monitor live library desk occupancy, check date slot rosters, and unlock disputes
                  </p>
                </div>

                {/* DATE SELECTOR ROW (7 Days matching student view date buttons) */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {datesList.map(dt => (
                    <button
                      key={dt.id}
                      type="button"
                      onClick={() => {
                        setSelectedSeatDateIndex(dt.id);
                        triggerToast(`Roster loaded for: ${dt.fullString}`, "info");
                      }}
                      className={`px-4 py-2.5 rounded-xl border flex flex-col items-center transition-all cursor-pointer shrink-0 ${
                        selectedSeatDateIndex === dt.id 
                          ? "bg-gradient-to-b from-[#1D4ED8] to-[#1E40AF] border-blue-500 text-white shadow-lg" 
                          : "bg-white/2 border-white/5 text-gray-400 hover:border-gray-600 hover:text-white"
                      }`}
                    >
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold mb-0.5">{dt.dayName}</span>
                      <span className="text-lg font-orbitron font-extrabold">{dt.dayNum}</span>
                      <span className="text-[9px] font-mono">{dt.month}</span>
                    </button>
                  ))}
                </div>

                {/* CAPACITY LEVEL progress */}
                <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                  
                  <div className="space-y-1.5 w-full sm:w-2/3">
                    <div className="flex justify-between items-baseline text-xs font-mono">
                      <span className="text-gray-300 font-bold uppercase tracking-wider">Live Library Desk Occupancy Load</span>
                      <span className="text-blue-400 font-orbitron font-extrabold text-base">{totalOccupiedSeats} / {seatsLimit} Seats Reserved</span>
                    </div>

                    <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-700 to-blue-400 rounded-full transition-all duration-500" 
                        style={{ width: `${Math.round((totalOccupiedSeats / seatsLimit) * 100)}%` }} 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3.5 w-full sm:w-1/3 text-center sm:text-right font-mono text-xs border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-4">
                    <div>
                      <span className="text-gray-500 block uppercase text-[9px]">Available</span>
                      <span className="font-bold text-emerald-400 font-orbitron text-sm">{seatsLimit - totalOccupiedSeats}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[9px]">Booked</span>
                      <span className="font-bold text-amber-400 font-orbitron text-sm">15</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[9px]">Occupied</span>
                      <span className="font-bold text-blue-400 font-orbitron text-sm">{totalOccupiedSeats}</span>
                    </div>
                  </div>

                </div>

                {/* TIME GRID CONTAINER */}
                <div className="space-y-3">
                  <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-blue-400">
                    🕛 Available Daily Reserve Intervals
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                    {(Object.entries(slotsData) as [string, { seatsBooked: number; occupants: string[] }][]).map(([rangeString, slotData]) => {
                      const isSlotReleasing = releasingSlotId === rangeString;
                      return (
                        <div key={rangeString} className="p-3 bg-white/2 border border-white/5 rounded-2xl hover:bg-white/4 transition-all relative overflow-hidden group">
                          
                          <div className="space-y-1">
                            <span className="text-xs font-mono font-bold text-white block">{rangeString}</span>
                            <span className="text-[10px] text-gray-400 block font-mono">{slotData.seatsBooked} Res / 60 Cap</span>
                          </div>

                          {/* Hover list card */}
                          <div className="mt-2 text-[9px] text-gray-500 space-y-0.5">
                            <span className="block font-bold font-mono text-blue-400/95 uppercase tracking-wider">Booked Students:</span>
                            {slotData.occupants.slice(0, 3).map((occName, occIdx) => (
                              <span key={occIdx} className="block text-gray-300 truncate">• {occName}</span>
                            ))}
                            {slotData.occupants.length > 3 && (
                              <span className="block text-gray-500 italic">+ {slotData.occupants.length - 3} more</span>
                            )}
                          </div>

                          {/* RELEASE SEAT BUTTONS FOR INDIVIDUAL STUDENTS */}
                          <div className="mt-3.5 pt-2 border-t border-white/5 space-y-1">
                            {slotData.occupants.map((occName) => (
                              <button
                                key={occName}
                                type="button"
                                onClick={() => handleReleaseSeat(rangeString, occName)}
                                className="w-full text-left text-[9px] font-mono text-rose-400 hover:text-white hover:bg-rose-600/20 px-1 py-0.5 rounded flex items-center justify-between group/btn cursor-pointer transition-colors"
                              >
                                <span className="truncate">Release {occName}</span>
                                <span className="opacity-0 group-hover/btn:opacity-100 font-black">X</span>
                              </button>
                            ))}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* DISPUTES / ISSUES glass box */}
                {seatDisputes.length > 0 && (
                  <div className="p-5 bg-white/2 border border-white/[0.08] rounded-2xl space-y-4">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                      Pending Seat Reservation Disputes
                    </h3>

                    <div className="divide-y divide-white/5">
                      {seatDisputes.map(disp => {
                        const isResolving = resolvingDisputeId === disp.id;
                        return (
                          <div key={disp.id} className="pt-3 first:pt-0 pb-1 text-xs">
                            <div className="flex flex-col sm:flex-row justify-between gap-1">
                              <div>
                                <span className="p-1 px-2 rounded bg-rose-950 text-rose-400 border border-rose-500/20 text-[10px] font-mono font-bold uppercase tracking-wider inline-block mb-1">{disp.seatInfo} • {disp.timeSlot}</span>
                                <p className="text-gray-300 mt-1 leading-relaxed">{disp.description}</p>
                              </div>

                              {!isResolving && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResolvingDisputeId(disp.id);
                                    setDisputeNote("");
                                  }}
                                  className="px-3.5 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold cursor-pointer text-xs self-start sm:self-center transition-colors"
                                >
                                  Resolve Dispute
                                </button>
                              )}
                            </div>

                            {isResolving && (
                              <form onSubmit={handleSaveResolution} className="mt-4 p-4 rounded-xl bg-black/40 border border-white/5 space-y-3">
                                <span className="text-[10px] font-mono text-blue-400 font-bold block uppercase">Resolution administrative notes:</span>
                                
                                <textarea
                                  required
                                  value={disputeNote}
                                  onChange={(e) => setDisputeNote(e.target.value)}
                                  placeholder="e.g. Cleared seat, issued alternative Desk B-14 manually to student..."
                                  className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 min-h-[60px]"
                                />
                                
                                <div className="flex gap-2">
                                  <button
                                    type="submit"
                                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 font-bold text-white text-xs rounded-lg cursor-pointer"
                                  >
                                    Mark Resolved
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setResolvingDisputeId(null)}
                                    className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-gray-400 text-xs rounded-lg cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </form>
                            )}

                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 5: FINES & DUES ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "fines" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                    Fines & Dues Management
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    View outstanding student library penalties, clear account balances, and authorize academic waivers
                  </p>
                </div>

                {/* Sub tab filters */}
                <div className="flex border-b border-white/10 pb-px overflow-x-auto whitespace-nowrap gap-6">
                  {["All", "Pending", "Paid", "Waived"].map(tabIdx => (
                    <button
                      key={tabIdx}
                      onClick={() => setFinesSubTab(tabIdx as any)}
                      className={`pb-3 text-xs font-mono tracking-wider font-extrabold uppercase relative transition-all cursor-pointer ${
                        finesSubTab === tabIdx 
                          ? "text-blue-400" 
                          : "text-gray-500 hover:text-white"
                      }`}
                    >
                      {tabIdx} Records
                      {finesSubTab === tabIdx && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Dynamic totals segment (calculated directly based on state records) */}
                <div className="p-4 rounded-xl bg-white/2 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400 text-lg">💰</span>
                    <div>
                      <span className="block font-orbitron font-extrabold text-[#F1F5F9] text-sm">Outstanding Penalties Registry</span>
                      <span className="block text-xs text-gray-400">Calculated dynamic totals based on checked student profiles</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-[11px] font-mono text-rose-400 uppercase tracking-wider font-bold">Total Pending Penalties</span>
                    <span className="block text-2xl font-orbitron font-black text-rose-400">₹{totalPendingFinesAmount} dues</span>
                  </div>
                </div>

                {/* Confirm Waive Pop form */}
                {waivingFineId && (
                  <form onSubmit={handleWaiveFineConfirm} className="p-5 p-5 bg-white/3 border border-blue-500/30 rounded-2xl space-y-4">
                    <h3 className="font-orbitron font-extrabold text-xs uppercase tracking-wider text-blue-400">
                      🛡️ Authenticate Fine Waive Clearance
                    </h3>
                    
                    <p className="text-xs text-gray-300">
                      Waiver will immediately clear outstanding dues for the selected student. Kindly state an administrative reason:
                    </p>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Reason for Waive Action</label>
                      <input
                        type="text"
                        required
                        value={waiveNoteText}
                        onChange={(e) => setWaiveNoteText(e.target.value)}
                        placeholder="e.g. Student provided formal medical clearance verify document from medical center..."
                        className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Confirm Waiver
                      </button>
                      <button
                        type="button"
                        onClick={() => setWaivingFineId(null)}
                        className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-gray-400 text-xs rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* PENALTIES RECORDS TABLE */}
                <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                          <th className="py-3.5 px-4 font-bold">Student</th>
                          <th className="py-3.5 px-4 font-bold">Book Details</th>
                          <th className="py-3.5 px-4 font-bold">Days Elapsed</th>
                          <th className="py-3.5 px-4 font-bold">Fine Dues</th>
                          <th className="py-3.5 px-4 font-bold">Clearing Status</th>
                          <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {finesList
                          .filter(f => {
                            if (finesSubTab === "All") return true;
                            return f.status === finesSubTab;
                          })
                          .map(f => (
                            <tr key={f.id} className="hover:bg-white/2 transition-colors">
                              <td className="py-3.5 px-4 font-bold text-white">{f.studentName}</td>
                              <td className="py-3.5 px-4 text-gray-300 font-medium">{f.bookTitle}</td>
                              <td className="py-3.5 px-4 text-gray-400 font-mono">{f.daysOverdue} days overdue</td>
                              <td className="py-3.5 px-4 font-mono font-black text-xs">₹{f.fineAmount}</td>
                              <td className="py-3.5 px-4">
                                <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-mono font-bold ${
                                  f.status === "Paid" 
                                    ? "bg-emerald-950 text-emerald-400 border border-emerald-500/10" 
                                    : f.status === "Waived" 
                                      ? "bg-blue-950 text-blue-400 border border-blue-500/10"
                                      : "bg-rose-950 text-rose-400 border border-rose-500/10"
                                }`}>
                                  {f.status}
                                </span>
                                {f.waiveReason && (
                                  <span className="block text-[10px] text-gray-500 italic truncate max-w-[150px] mt-0.5">"{f.waiveReason}"</span>
                                )}
                              </td>

                              <td className="py-3.5 px-4 text-right">
                                {f.status === "Pending" ? (
                                  <div className="flex justify-end items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleMarkFinePaid(f.id, f.studentName)}
                                      className="px-2.5 py-1 text-[10px] font-sans font-bold bg-[#1D4ED8] hover:bg-[#3B82F6] text-white rounded cursor-pointer transition-colors"
                                    >
                                      Mark Paid
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setWaivingFineId(f.id);
                                        setWaiveNoteText("");
                                      }}
                                      className="px-2.5 py-1 text-[10px] font-mono text-gray-400 hover:text-white bg-white/2 hover:bg-white/5 border border-white/5 rounded cursor-pointer transition-colors"
                                    >
                                      Waive
                                    </button>
                                  </div>
                                ) : (
                                  <span className="text-gray-500 font-mono text-[10px] italic">No Pending Dues</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        {finesList.filter(f => {
                          if (finesSubTab === "All") return true;
                          return f.status === finesSubTab;
                        }).length === 0 && (
                          <tr>
                            <td colSpan={6} className="text-center py-8 text-gray-500 italic font-mono">No matching penalty records found.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}


            {/* ━━━━━━━━━━━━━━━━━━━━ SECTION 6: E-RESOURCES ━━━━━━━━━━━━━━━━━━━━ */}
            {activeTab === "resources" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Heading lock */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight">
                      E-Resources Management
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Upload and manage digital resources cataloging, journals publication, and department tags
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowAddResource(!showAddResource);
                      const randName = `res-${Date.now()}`;
                    }}
                    className="self-start sm:self-center px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-600 hover:brightness-110 text-white font-semibold font-sans text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{showAddResource ? "View Resources" : "Publish Digital Resource"}</span>
                  </button>
                </div>

                {/* FORM ADD DIGITAL RESOURCE */}
                {showAddResource && (
                  <form onSubmit={handleSaveResource} className="p-6 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-4">
                    <h3 className="font-orbitron font-bold text-xs uppercase tracking-wider text-blue-400">
                      💻 Publish New Smart Digital Asset
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Resource Title Title</label>
                        <input
                          type="text"
                          required
                          value={resTitle}
                          onChange={(e) => setResTitle(e.target.value)}
                          placeholder="e.g. MIT Discrete Mathematics Handouts"
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Resource Source / Publisher</label>
                        <input
                          type="text"
                          required
                          value={resSource}
                          onChange={(e) => setResSource(e.target.value)}
                          placeholder="e.g. Professor Gilbert Strang"
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Category Class</label>
                        <select
                          value={resCategory}
                          onChange={(e) => setResCategory(e.target.value as any)}
                          className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                        >
                          <option value="E-Books">E-Books</option>
                          <option value="Research Papers">Research Papers</option>
                          <option value="Video Lectures">Video Lectures</option>
                          <option value="Study Notes">Study Notes</option>
                          <option value="Journals">Journals</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Deperatment Tag</label>
                          <select
                            value={resDept}
                            onChange={(e) => setResDept(e.target.value)}
                            className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                          >
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="MBA">MBA</option>
                            <option value="Science">Science</option>
                            <option value="Fiction">Fiction</option>
                            <option value="General">General</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Initial Status</label>
                          <select
                            value={resStatus}
                            onChange={(e) => setResStatus(e.target.value as any)}
                            className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                          >
                            <option value="Published">Published (Active)</option>
                            <option value="Draft">Draft (Saved)</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    <div className="pt-4 flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-blue-700 to-indigo-600 hover:brightness-110 text-white font-semibold py-2 rounded-xl text-xs cursor-pointer"
                      >
                        Publish Resource Asset
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddResource(false)}
                        className="px-4 py-2 bg-white/2 hover:bg-white/5 border border-white/10 text-gray-400 rounded-xl text-xs font-mono cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                  </form>
                )}

                {/* DATABASE VIEW LIST TABLE */}
                <div className="space-y-4">
                  
                  {/* search segment */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="relative col-span-1">
                      <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search resource titles..."
                        value={resourceSearch}
                        onChange={(e) => setResourceSearch(e.target.value)}
                        className="w-full bg-[#0E1624] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="col-span-1">
                      <select
                        value={resourceDeptFilter}
                        onChange={(e) => setResourceDeptFilter(e.target.value)}
                        className="w-full bg-[#0E1624] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                      >
                        <option value="All">All Departments</option>
                        <option value="CSE">CSE Department</option>
                        <option value="ECE">ECE Department</option>
                        <option value="MBA">MBA Management</option>
                        <option value="Science">Science & Maths</option>
                        <option value="General">General / Others</option>
                      </select>
                    </div>

                    <div className="text-right flex items-center justify-end text-xs text-gray-500 font-mono">
                      Published assets display instantly inside student dashboards
                    </div>
                  </div>

                  <div className="bg-[#0B101E] border border-white/8 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/2 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                            <th className="py-3.5 px-4 font-bold">Asset Name</th>
                            <th className="py-3.5 px-4 font-bold">Category Class</th>
                            <th className="py-2.5 px-4 font-bold">Publisher Source</th>
                            <th className="py-3.5 px-4 font-bold">Dept</th>
                            <th className="py-3.5 px-4 font-bold">Clearing Status</th>
                            <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-sans">
                          {eResources
                            .filter(res => {
                              const matchSearch = res.title.toLowerCase().includes(resourceSearch.toLowerCase()) ||
                                                  res.source.toLowerCase().includes(resourceSearch.toLowerCase());
                              const matchDept = resourceDeptFilter === "All" || res.department === resourceDeptFilter;
                              return matchSearch && matchDept;
                            })
                            .map(item => (
                              <tr key={item.id} className="hover:bg-white/2 transition-colors">
                                <td className="py-3.5 px-4 font-bold text-white max-w-[200px]" title={item.title}>
                                  {item.title}
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-blue-950 text-blue-400 border border-blue-500/10">
                                    {item.category}
                                  </span>
                                </td>
                                <td className="py-2.5 px-4 text-gray-300 font-mono text-xs">{item.source}</td>
                                <td className="py-3.5 px-4 text-gray-400 font-semibold">{item.department}</td>
                                
                                <td className="py-3.5 px-4">
                                  <button
                                    type="button"
                                    onClick={() => toggleResourcePublish(item.id)}
                                    className={`px-2 py-0.5 rounded text-[9px] uppercase font-mono font-bold border tracking-wider transition-all cursor-pointer ${
                                      item.status === "Published"
                                        ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/15"
                                        : "bg-gray-950/40 text-gray-400 border-gray-500/15"
                                    }`}
                                  >
                                    {item.status}
                                  </button>
                                </td>

                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveResource(item.id, item.title)}
                                    className="text-gray-500 hover:text-rose-400 transition-colors p-2"
                                    title="Delete Asset"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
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

            {activeTab === "settings" && (
              <div className="space-y-6 animate-fade-in text-left max-w-4xl" id="settings-view-strip">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-blue-400" /> Library Console Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem Configurations, Live Luminance modes, and Librarian authentication control.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-blue-950/10 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Configure the dark and light styles across the Librarian panel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Theme updated to Dark Mode", "success"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-blue-950 border-blue-500/40 text-blue-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Theme updated to Light Mode", "success"); }}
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
                    <span className="font-bold text-white block text-sm">Update Librarian Credentials</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication tokens to secure the active Librarian portal console.</p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg text-rose-300 font-mono text-xs">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                     <div className="p-3 bg-emerald-950/20 border border-blue-500/30 rounded-lg text-blue-300 font-mono text-xs">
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
                      setPasswordSuccess("Librarian authentication credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    Rekey Librarian Password
                  </button>
                </div>

                {/* Terminate Session */}
                <div className="p-5 bg-rose-950/15 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-rose-400 block text-sm">Disconnect Librarian Session</span>
                    <p className="text-gray-400 text-xs">Instantly terminate and clear the active Librarian console session.</p>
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
