import React, { useState, useEffect } from "react";
import { Book as BookType, LibraryBarrow } from "../types";
import { 
  Search, 
  BookOpen, 
  Clock, 
  AlertCircle, 
  Check, 
  Bookmark, 
  DollarSign, 
  CheckCircle2, 
  X, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  Laptop, 
  FileText, 
  CreditCard, 
  Download, 
  ExternalLink,
  BookMarked,
  Info,
  HelpCircle
} from "lucide-react";

interface LibraryProps {
  books?: BookType[];
  borrows?: LibraryBarrow[];
  onBorrowBook?: (borrow: LibraryBarrow) => void;
  onReturnBook?: (borrowId: string, fineValue: number) => void;
  onUpdateBooks?: (books: BookType[]) => void;
  walletBalance?: number;
  onUpdateWallet?: (newBalance: number) => void;
  theme?: "light" | "dark";
}

export default function Library({ 
  books = [], 
  borrows = [], 
  onBorrowBook, 
  onReturnBook, 
  onUpdateBooks, 
  walletBalance = 450, 
  onUpdateWallet,
  theme = "dark"
}: LibraryProps) {
  
  // Navigation State
  // 1: My Books, 2: Search & Borrow, 3: Seat Booking, 4: E-Resources, 5: AI Recommend, 6: Fines & Dues, 7: Librarian Console
  const [activeSection, setActiveSection] = useState<"loans" | "search" | "seats" | "digital" | "ai" | "fines" | "librarian">("loans");

  // TOAST STATE
  const [toast, setToast] = useState<{ message: string; show: boolean; type: "success" | "info" | "error" }>({
    message: "",
    show: false,
    type: "success"
  });

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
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
  // SECTION 1: MY ISSUED BOOKS STATES
  // ==========================================
  const [myBooksFilter, setMyBooksFilter] = useState<"All" | "Issued" | "Returned" | "Overdue" | "Requests">("All");
  
  // Hardcoded core user books & sync logs
  const [userBooks, setUserBooks] = useState([
    {
      id: "MYB-101",
      title: "Data Structures & Algorithms",
      author: "Mark Allen Weiss",
      issueDate: "01 Jun 2026",
      dueDate: "15 Jun 2026",
      status: "Issued",
      daysRem: 5,
      fine: 0,
      color: "from-blue-600 to-indigo-800",
      letter: "D"
    },
    {
      id: "MYB-102",
      title: "Machine Learning",
      author: "Tom Mitchell",
      issueDate: "25 May 2026",
      dueDate: "08 Jun 2026",
      status: "Overdue",
      daysRem: -2,
      fine: 4,
      color: "from-red-600 to-rose-800",
      letter: "M"
    },
    {
      id: "MYB-103",
      title: "Clean Code",
      author: "Robert C. Martin",
      issueDate: "20 May 2026",
      dueDate: "03 Jun 2026",
      status: "Returned",
      returnedDate: "02 Jun 2026",
      daysRem: 0,
      fine: 0,
      color: "from-emerald-600 to-teal-800",
      letter: "C"
    },
    {
      id: "MYB-104",
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt & David Thomas",
      issueDate: "10 May 2026",
      dueDate: "24 May 2026",
      status: "Returned",
      returnedDate: "22 May 2026",
      daysRem: 0,
      fine: 0,
      color: "from-purple-600 to-violet-800",
      letter: "P"
    },
    {
      id: "MYB-105",
      title: "Computer Networks",
      author: "Tanenbaum",
      issueDate: "08 Jun 2026",
      dueDate: "22 Jun 2026",
      status: "Issued",
      daysRem: 12,
      fine: 0,
      color: "from-teal-600 to-cyan-800",
      letter: "C"
    }
  ]);

  // Payment Modal controllers
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedBookForPayment, setSelectedBookForPayment] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<"Wallet" | "UPI" | "Card">("Wallet");
  const [paidFines, setPaidFines] = useState<number>(0);

  const handleOpenPayFine = (book: any) => {
    setSelectedBookForPayment(book);
    setPaymentModalOpen(true);
  };

  const handleExecutePayment = () => {
    if (!selectedBookForPayment) return;
    
    const fineAmount = selectedBookForPayment.fine;

    // Check balance if Wallet payment choice
    if (paymentMethod === "Wallet" && walletBalance < fineAmount) {
      showToast("Insufficient balance in IRIS Wallet!", "error");
      return;
    }

    if (paymentMethod === "Wallet") {
      if (onUpdateWallet) {
        onUpdateWallet(walletBalance - fineAmount);
      }
    }

    // Update book status
    setUserBooks(prev => 
      prev.map(b => {
        if (b.id === selectedBookForPayment.id) {
          return {
            ...b,
            status: "Issued", // Clear overdue fine and mark as standard issued or cleared
            fine: 0,
            daysRem: Math.max(1, b.daysRem) // convert to safe status
          };
        }
        return b;
      })
    );

    // If external returns are present
    if (onReturnBook) {
      // Find matching external loan if any
      const matchingBorrow = borrows.find(br => br.bookTitle === selectedBookForPayment.title);
      if (matchingBorrow) {
        onReturnBook(matchingBorrow.id, fineAmount);
      }
    }

    setPaidFines(prev => prev + fineAmount);
    setPaymentModalOpen(false);
    showToast("Fine paid successfully ✓", "success");
    setSelectedBookForPayment(null);
  };

  // Stats calculation
  const currentlyIssuedCount = userBooks.filter(b => b.status === "Issued").length;
  const overdueCount = userBooks.filter(b => b.status === "Overdue" && b.fine > 0).length;
  const totalFinesValue = userBooks.reduce((sum, b) => sum + (b.status === "Overdue" ? b.fine : 0), 0);

  // ==========================================
  // SECTION 2: SEARCH & BORROW STATES
  // ==========================================
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("All");

  const libraryCatalog = [
    { id: "CAT-1", title: "Introduction to Algorithms", author: "Thomas H. Cormen, Charles E. Leiserson (CLRS)", category: "CSE", copies: 2, bannerColor: "from-blue-600 to-indigo-900" },
    { id: "CAT-2", title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell, Peter Norvig", category: "CSE", copies: 1, bannerColor: "from-sky-700 to-blue-900" },
    { id: "CAT-3", title: "Database System Concepts", author: "Abraham Silberschatz, Henry Korth", category: "CSE", copies: 3, bannerColor: "from-cyan-600 to-teal-900" },
    { id: "CAT-4", title: "Operating System Concepts", author: "Abraham Silberschatz, Peter B. Galvin", category: "CSE", copies: 0, bannerColor: "from-red-900 to-pink-900" },
    { id: "CAT-5", title: "Engineering Mathematics", author: "Erwin Kreyszig", category: "Science", copies: 3, bannerColor: "from-teal-700 to-emerald-950" },
    { id: "CAT-6", title: "Digital Electronics", author: "M. Morris Mano", category: "ECE", copies: 2, bannerColor: "from-amber-600 to-orange-900" },
    { id: "CAT-7", title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", copies: 1, bannerColor: "from-purple-800 to-indigo-950" },
    { id: "CAT-8", title: "Atomic Habits", author: "James Clear", category: "General", copies: 0, bannerColor: "from-stone-700 to-slate-900" },
  ];

  // Dynamic book copy availability tracker
  const [catalogAvailability, setCatalogAvailability] = useState<{ [key: string]: number }>({
    "CAT-1": 2,
    "CAT-2": 1,
    "CAT-3": 3,
    "CAT-4": 0,
    "CAT-5": 3,
    "CAT-6": 2,
    "CAT-7": 1,
    "CAT-8": 0,
  });

  const [borrowConfirmModal, setBorrowConfirmModal] = useState<any | null>(null);

  // Borrow execute
  const handleBorrowBookAction = (book: any) => {
    setBorrowConfirmModal(book);
  };

  const handleConfirmBorrow = () => {
    if (!borrowConfirmModal) return;

    const book = borrowConfirmModal;
    const copiesLeft = catalogAvailability[book.id];

    if (copiesLeft <= 0) {
      showToast("All copies are currently issued", "error");
      setBorrowConfirmModal(null);
      return;
    }

    // Check if they already have an active request or loan for this book
    const alreadyRequested = userBooks.some(b => b.title === book.title && (b.status === "Requested" || b.status === "Issued" || b.status === "Overdue"));
    if (alreadyRequested) {
      showToast(`You already have an active request or issue for "${book.title}"!`, "error");
      setBorrowConfirmModal(null);
      return;
    }

    // Add to local issued books array as a PENDING request
    const newBookObject = {
      id: "MYB-REQ-" + Math.floor(Math.random() * 900 + 100),
      title: book.title,
      author: book.author,
      issueDate: "Awaiting approval...",
      dueDate: "14 Days from pickup",
      status: "Requested",
      daysRem: 14,
      fine: 0,
      color: book.bannerColor,
      letter: book.title[0],
      catalogBookId: book.id
    };

    setUserBooks(prev => [newBookObject, ...prev]);

    showToast(`Request submitted! ⏳ Mrs. S. Joshi will mark it issued upon counter pickup.`, "success");
    setBorrowConfirmModal(null);
  };

  const handleLibrarianIssue = (requestBookId: string) => {
    // Find the requested book in userBooks
    const reqBook = userBooks.find(b => b.id === requestBookId);
    if (!reqBook) return;

    const catalogId = reqBook.catalogBookId || "CAT-1";
    const copiesLeft = (catalogAvailability[catalogId] !== undefined) ? catalogAvailability[catalogId] : 1;

    if (copiesLeft <= 0) {
      showToast(`Cannot issue "${reqBook.title}". No copies remaining in library stock!`, "error");
      return;
    }

    // Generate calculated dates
    const today = new Date();
    const dueDateObj = new Date();
    dueDateObj.setDate(today.getDate() + 14);

    const formatShortDate = (d: Date) => {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]} ${d.getFullYear()}`;
    };

    // Decrement catalog count
    setCatalogAvailability(prev => ({
      ...prev,
      [catalogId]: copiesLeft - 1
    }));

    // Update state of this book in userBooks
    setUserBooks(prev => 
      prev.map(b => {
        if (b.id === requestBookId) {
          return {
            ...b,
            status: "Issued",
            issueDate: formatShortDate(today),
            dueDate: formatShortDate(dueDateObj),
            daysRem: 14
          };
        }
        return b;
      })
    );

    // Parent synchronize logic
    if (onBorrowBook) {
      onBorrowBook({
        id: "BRW-" + Math.floor(Math.random() * 90000 + 10000),
        bookTitle: reqBook.title,
        checkoutDate: today.toLocaleDateString([], { month: "short", day: "numeric" }),
        dueDate: dueDateObj.toLocaleDateString([], { month: "short", day: "numeric" }),
        fine: 0,
      });
    }

    // Update parent books copies if callback is available
    if (onUpdateBooks && books.length > 0) {
      const updatedParentBooks = books.map(parentBook => {
        if (parentBook.title.toLowerCase() === reqBook.title.toLowerCase()) {
          return {
            ...parentBook,
            copiesAvailable: Math.max(0, parentBook.copiesAvailable - 1)
          };
        }
        return parentBook;
      });
      onUpdateBooks(updatedParentBooks);
    }

    showToast(`Book "${reqBook.title}" successfully marked as ISSUED! 📚`, "success");
  };

  // Filter products
  const filteredCatalog = libraryCatalog.filter(b => {
    const queryMatch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       b.author.toLowerCase().includes(searchQuery.toLowerCase());
    const categoryMatch = searchCategory === "All" || b.category === searchCategory;
    return queryMatch && categoryMatch;
  });

  // ==========================================
  // SECTION 3: SEAT BOOKING STATES
  // ==========================================
  // Dates state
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
  const [selectedSeatDateId, setSelectedSeatDateId] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState<"1 Hour" | "2 Hours" | "3 Hours">("1 Hour");

  // Dynamic seats count per slot
  const [slotsData, setSlotsData] = useState<{ [slotId: string]: { seatsLeft: number; userBooked: boolean } }>({
    "slot-1": { seatsLeft: 8, userBooked: false },
    "slot-2": { seatsLeft: 0, userBooked: false },
    "slot-3": { seatsLeft: 14, userBooked: false },
    "slot-4": { seatsLeft: 22, userBooked: false },
    "slot-5": { seatsLeft: 19, userBooked: false },
    "slot-6": { seatsLeft: 0, userBooked: false },
    "slot-7": { seatsLeft: 6, userBooked: false },
    "slot-8": { seatsLeft: 11, userBooked: false },
    "slot-9": { seatsLeft: 0, userBooked: true }, // Pre-booked as requested
    "slot-10": { seatsLeft: 3, userBooked: false },
  });

  const slotsMeta = [
    { id: "slot-1", range: "09:00 - 10:00" },
    { id: "slot-2", range: "10:00 - 11:00" },
    { id: "slot-3", range: "11:00 - 12:00" },
    { id: "slot-4", range: "12:00 - 13:00" },
    { id: "slot-5", range: "13:00 - 14:00" },
    { id: "slot-6", range: "14:00 - 15:00" },
    { id: "slot-7", range: "15:00 - 16:00" },
    { id: "slot-8", range: "16:00 - 17:00" },
    { id: "slot-9", range: "17:00 - 18:00" },
    { id: "slot-10", range: "18:00 - 19:00" },
  ];

  const [activeBookingsList, setActiveBookingsList] = useState([
    {
      id: "BK-902",
      date: "09 Jun",
      time: "17:00 - 18:00",
      duration: "1 Hour",
      slotId: "slot-9"
    }
  ]);

  const handleBookSeat = (slotId: string, range: string) => {
    const current = slotsData[slotId];
    if (current.seatsLeft <= 0 && !current.userBooked) return;

    if (current.userBooked) {
      showToast("You already booked this slot!", "info");
      return;
    }

    // Update state
    setSlotsData(prev => ({
      ...prev,
      [slotId]: { seatsLeft: current.seatsLeft - 1, userBooked: true }
    }));

    // Add to Active Bookings list
    const newBooking = {
      id: "BK-" + Math.floor(100 + Math.random() * 900),
      date: datesList[selectedSeatDateId].fullString,
      time: range,
      duration: selectedDuration,
      slotId: slotId
    };

    setActiveBookingsList(prev => [newBooking, ...prev]);
    showToast("Seat reserved successfully ✓", "success");
  };

  const handleCancelBooking = (bookingId: string, slotId: string) => {
    // Restore seats left
    const slotState = slotsData[slotId];
    if (slotState) {
      setSlotsData(prev => ({
        ...prev,
        [slotId]: { seatsLeft: slotState.seatsLeft + 1, userBooked: false }
      }));
    }

    setActiveBookingsList(prev => prev.filter(b => b.id !== bookingId));
    showToast("Booking cancelled", "error");
  };

  const totalOccupiedSeats = 36 + activeBookingsList.length;
  const totalAvailableSeats = 60 - totalOccupiedSeats;

  // ==========================================
  // SECTION 4: E-RESOURCES STATES
  // ==========================================
  const [digitalTab, setDigitalTab] = useState<"All" | "E-Books" | "Research Papers" | "Video Lectures" | "Study Notes" | "Journals">("All");
  const [digitalQuery, setDigitalQuery] = useState("");

  const digitalResources = [
    { id: "ER-1", title: "NPTEL — Data Structures Video Series", source: "IIT Madras / NPTEL", type: "Video Lectures", size: "24 lectures", category: "CSE", isEbook: false, extLink: "https://nptel.ac.in", gradient: "from-[#10B981]/10 to-[#34D399]/30", emoji: "📺" },
    { id: "ER-2", title: "MIT OpenCourseWare — ML Notes", source: "MIT Campus Repository", type: "Study Notes", size: "PDF 12.4MB", category: "CSE", isEbook: true, extLink: "https://ocw.mit.edu", gradient: "from-[#0F766E]/10 to-[#14B8A6]/30", emoji: "📝" },
    { id: "ER-3", title: "Springer — Computer Networks Journal", source: "Springer Link Database", type: "Journals", size: "Online Journal", category: "CSE", isEbook: false, extLink: "https://link.springer.com", gradient: "from-[#7C3AED]/10 to-[#A78BFA]/30", emoji: "📔" },
    { id: "ER-4", title: "Introduction to Algorithms — E-Book", source: "MIT Press Digital", type: "E-Books", size: "PDF 4.2MB", category: "CSE", isEbook: true, extLink: "#", gradient: "from-[#F59E0B]/10 to-[#FBBF24]/30", emoji: "📕" },
    { id: "ER-5", title: "IEEE Research — Deep Learning Survey", source: "IEEE Xplore Digital", type: "Research Papers", size: "PDF 1.8MB", category: "CSE", isEbook: false, extLink: "https://ieeexplore.ieee.org", gradient: "from-[#DC2626]/10 to-[#F87171]/30", emoji: "🔬" },
    { id: "ER-6", title: "NPTEL — Engineering Mathematics", source: "NPTEL Phase-II", type: "Video Lectures", size: "40 lectures", category: "Science", isEbook: false, extLink: "https://nptel.ac.in", gradient: "from-[#10B981]/10 to-[#34D399]/30", emoji: "📺" },
    { id: "ER-7", title: "Clean Architecture — E-Book", source: "Prentice Hall", type: "E-Books", size: "PDF 2.8MB", category: "General", isEbook: true, extLink: "#", gradient: "from-[#059669]/10 to-[#34D399]/30", emoji: "📗" },
    { id: "ER-8", title: "Coursera Notes — AI Fundamentals", source: "Stanford Online", type: "Study Notes", size: "PDF 8MB", category: "CSE", isEbook: true, extLink: "https://www.coursera.org", gradient: "from-[#4B5563]/10 to-[#9CA3AF]/30", emoji: "📝" },
    { id: "ER-9", title: "Elsevier — Renewable Energy Journal", source: "Elsevier Digital Library", type: "Journals", size: "Journal Text", category: "Science", isEbook: false, extLink: "https://sciencedirect.com", gradient: "from-[#DB2777]/10 to-[#F472B6]/30", emoji: "📔" },
    { id: "ER-10", title: "Oxford — MBA Case Studies", source: "Oxford Business Press", type: "E-Books", size: "PDF 15.1MB", category: "MBA", isEbook: true, extLink: "#", gradient: "from-[#EA580C]/10 to-[#F97316]/30", emoji: "📙" },
    { id: "ER-11", title: "Khan Academy — Physics Notes", source: "Khan Free Server", type: "Study Notes", size: "PDF 3.1MB", category: "Science", isEbook: true, extLink: "https://khanacademy.org", gradient: "from-[#0891B2]/10 to-[#22D3EE]/30", emoji: "📝" },
    { id: "ER-12", title: "ACM Digital — Software Engineering Journal", source: "ACM Association", type: "Research Papers", size: "ACM Database Link", category: "CSE", isEbook: false, extLink: "https://dl.acm.org", gradient: "from-[#4F46E5]/10 to-[#818CF8]/30", emoji: "🔬" }
  ];

  const filteredDigital = digitalResources.filter(item => {
    const tabMatch = digitalTab === "All" || item.type === digitalTab;
    const queryMatch = item.title.toLowerCase().includes(digitalQuery.toLowerCase()) || 
                       item.source.toLowerCase().includes(digitalQuery.toLowerCase());
    return tabMatch && queryMatch;
  });

  // ==========================================
  // SECTION 5: AI RECOMMENDATION CHAT STATES
  // ==========================================
  const [chatMessages, setChatMessages] = useState<any[]>([
    {
      id: "ai-initial",
      sender: "assistant",
      text: "Hello! I am your **IRIS Library AI Assistant**. 📚\n\nI can suggest academic textbooks for your exams, recommend research works, or help you find leisure reads like fiction novels.\n\nWhat are you looking to read or study today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const handleSendChatMessage = async (textToSend?: string) => {
    const rawText = textToSend !== undefined ? textToSend : chatInput;
    const msgText = rawText.trim();
    if (!msgText) return;

    if (textToSend === undefined) {
      setChatInput("");
    }

    const todayStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = {
      id: "user-" + Date.now(),
      sender: "user",
      text: msgText,
      timestamp: todayStr
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatLoading(true);

    try {
      const apiMessages = [...chatMessages, userMsg].map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/gemini/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages })
      });

      if (!res.ok) throw new Error("Server response challenged");
      const data = await res.json();

      setChatMessages(prev => [...prev, {
        id: "ai-" + Date.now(),
        sender: "assistant",
        text: data.text || "I was unable to retrieve a response at this moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } catch (err) {
      console.warn("AI recommendation endpoint offline or failed, using smart fallback catalog agent:", err);
      
      // Smart offline fallback logic
      const query = msgText.toLowerCase();
      let reply = "";

      if (query.includes("algorithm") || query.includes("ds") || query.includes("cse") || query.includes("datastructure")) {
        reply = "I strongly suggest checking out **Introduction to Algorithms (CLRS)**, which is *Available* in our catalog under CSE. \n\nOther brilliant options:\n- **Algorithm Design** by Jon Kleinberg (Great for deep theoretical proofs)\n- **Cracking the Coding Interview** by Gayle Laakmann McDowell (Best helper for placement preparation)";
      } else if (query.includes("ai") || query.includes("intelligence") || query.includes("machine") || query.includes("ml")) {
        reply = "I highly recommend **Artificial Intelligence: A Modern Approach** by Stuart Russell & Peter Norvig. It's the absolute gold standard and is *Available* in our catalog.\n\nAdditional excellent titles in ML:\n- **Hands-On Machine Learning with Scikit-Learn** by Aurélien Géron\n- **Pattern Recognition & ML** by Christopher Bishop (Advanced Mathematical proofs)";
      } else if (query.includes("fiction") || query.includes("novel") || query.includes("story") || query.includes("alchemist")) {
        reply = "Ah! For an inspiring and poetic story, look no further than **The Alchemist** by Paulo Coelho. It is *Available* in our physical catalog!\n\nOther masterpieces:\n- **To Kill a Mockingbird** by Harper Lee\n- **The Little Prince** by Antoine de Saint-Exupéry";
      } else if (query.includes("habit") || query.includes("atomic") || query.includes("general") || query.includes("self") || query.includes("lead")) {
        reply = "We have **Atomic Habits** by James Clear in our General catalogue; however, all copies are currently *Out of Stock*. You can add your name to the queue!\n\nIn the meantime, consider reading:\n- **The 7 Habits of Highly Effective People** by Stephen Covey\n- **Deep Work** by Cal Newport";
      } else {
        reply = "Welcome to the **IRIS Library AI Helpdesk**! 📚\n\nI can recommend books on Computer Science (CSE), Electronics (ECE), Mathematics, Fiction, or Self-Improvement.\n- *Try asking:* \"Suggest some algorithms textbooks for exams\" or \"Recommend a nice fiction book.\"";
      }

      setChatMessages(prev => [...prev, {
        id: "ai-fail-" + Date.now(),
        sender: "assistant",
        text: `**[System Assist mode]**\n\n${reply}\n\n*(Note: Set the GEMINI_API_KEY environment variable to leverage fully contextual neural recommendations).*`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  // ==========================================
  // SECTION 6: FINES & PAYMENT HISTORY DATA
  // ==========================================
  const paymentHistory = [
    { date: "22 May 2026", book: "Clean Code", daysOverdue: "2 days", amount: "₹20", method: "IRIS Wallet", status: "Paid" },
    { date: "10 May 2026", book: "OS Concepts", daysOverdue: "1 day", amount: "₹10", method: "UPI", status: "Paid" },
    { date: "28 Apr 2026", book: "Atomic Habits", daysOverdue: "3 days", amount: "₹30", method: "Card", status: "Paid" },
    { date: "15 Apr 2026", book: "The Alchemist", daysOverdue: "0 days", amount: "₹0", method: "—", status: "No Fine" },
    { date: "02 Apr 2026", book: "Algorithms CLRS", daysOverdue: "1 day", amount: "₹10", method: "IRIS Wallet", status: "Paid" }
  ];

  return (
    <div className={`-mx-8 -my-8 relative min-h-screen flex flex-col font-sans select-none ${theme === "light" ? "text-slate-900" : "text-white"}`} style={{ backgroundColor: theme === "light" ? "#f1f5f9" : "#020617" }}>
      
      {/* Dynamic CSS Custom Scrollbars */}
      <style>{`
        .custom-library-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-library-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-library-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #10B981 0%, #34D399 100%);
          border-radius: 3px;
        }
        .custom-library-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #059669 0%, #10B981 100%);
        }

        /* ━━━ LIGHT THEME DEEP STYLING FOR IRIS LIBRARY PLUS ━━━ */
        .theme-light #library-top-header {
          background-color: #ffffff !important;
          border-bottom-color: rgba(16, 185, 129, 0.15) !important;
        }
        .theme-light #library-top-header h2 {
          color: #0f172a !important;
        }
        .theme-light #library-top-header span {
          color: #475569 !important;
          border-left-color: rgba(16, 185, 129, 0.15) !important;
        }
        .theme-light #library-top-header .bg-emerald-950\/35 {
          background-color: rgba(16, 185, 129, 0.08) !important;
          border-color: rgba(16, 185, 129, 0.25) !important;
        }
        .theme-light #library-top-header .bg-emerald-950\/35 span {
          color: #10b981 !important;
        }
        
        /* Left inner sidebar desktop & mobile tabs */
        .theme-light .hidden.md\:flex.md\:absolute {
          background-color: #ffffff !important;
          border-right-color: #e2e8f0 !important;
        }
        .theme-light .hidden.md\:flex.md\:absolute .font-orbitron {
          color: #475569 !important;
        }
        .theme-light [id^="lib-nav-"] {
          color: #475569 !important;
        }
        .theme-light [id^="lib-nav-"].bg-\[\#10B981\]\/15 {
          background-color: rgba(16, 185, 129, 0.08) !important;
          color: #10b981 !important;
          border-left-color: #10b981 !important;
        }
        .theme-light [id^="lib-nav-"]:hover:not(.bg-\[\#10B981\]\/15) {
          background-color: rgba(16, 185, 129, 0.04) !important;
          color: #10b981 !important;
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
        .theme-light [id^="lib-nav-"] {
          color: #475569 !important;
        }
        
        /* Content area */
        .theme-light .flex-1.md\:pl-\[200px\] {
          background-color: #f8fafc !important;
        }
        
        /* Global cards */
        .theme-light .bg-white\/\[0\.02\],
        .theme-light .bg-white\/\[0\.02\]\/40,
        .theme-light .bg-white\/\[0\.02\]\/90,
        .theme-light .bg-white\/\[0\.02\]\/60,
        .theme-light .bg-white\/\[0\.01\],
        .theme-light .bg-white\/5,
        .theme-light .bg-white\/10 {
          background-color: #ffffff !important;
          border-color: #cbd5e1 !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -1px rgba(0, 0, 0, 0.02) !important;
        }
        
        /* Preferences chips */
        .theme-light .bg-\[\#10B981\]\/15 {
          background-color: rgba(16, 185, 129, 0.08) !important;
          border-color: rgba(16, 185, 129, 0.2) !important;
          color: #10b981 !important;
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
        .theme-light .bg-[#020617],
        .theme-light .bg-slate-950\/45,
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
        .theme-light .bg-emerald-950\/25, .theme-light .bg-emerald-950\/35 {
          background-color: #ecfdf5 !important;
          border-color: #10b981 !important;
        }
        .theme-light .bg-red-950\/25, .theme-light .bg-red-950\/35 {
          background-color: #fef2f2 !important;
          border-color: #ef4444 !important;
        }
        .theme-light .bg-amber-950\/25, .theme-light .bg-amber-950\/35 {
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
        .theme-light .text-[#10B981] {
          color: #059669 !important;
        }
        .theme-light .text-[#E31837] {
          color: #dc2626 !important;
        }
        .theme-light .text-[#FF8C00] {
          color: #ea580c !important;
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
          id="library-toast-div"
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-lg border shadow-2xl transition-all duration-300 transform translate-y-0 cursor-pointer ${
            toast.type === "success" 
              ? "bg-[#092c1e] border-[#10B981]/50 text-emerald-400 shadow-[#10B981]/10" 
              : "bg-[#2d0f13] border-[#E31837]/40 text-[#EF4444] shadow-[#E31837]/5"
          }`}
        >
          <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: toast.type === "success" ? "#3B82F6" : "#E31837" }} />
          <span className="font-sans font-medium text-xs tracking-wider">
            {toast.message}
          </span>
        </div>
      )}

      {/* ━━━ ZONE 1: TOP HEADER BAR ━━━ */}
      <div id="library-top-header" className="h-[56px] min-h-[56px] border-b border-white/[0.08] bg-slate-950/45 px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <h2 className="font-orbitron font-bold text-white tracking-wide text-[1.2rem] leading-none uppercase">
            IRIS Library Plus
          </h2>
          <span className="font-sans font-light text-white/40 text-[0.75rem] leading-none border-l border-white/12 pl-3">
            Smart Library Management
          </span>
        </div>

        {/* Live library status pill */}
        <div className="flex items-center">
          {totalAvailableSeats > 10 ? (
            <div className="bg-emerald-950/35 border border-[#10B981]/40 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm shadow-[#10B981]/10">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              <span className="font-sans font-semibold text-[#10B981] text-[0.8rem] tracking-wide">
                Library Open — {totalAvailableSeats} seats available
              </span>
            </div>
          ) : totalAvailableSeats > 0 ? (
            <div className="bg-amber-950/35 border border-[#FF8C00]/40 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm shadow-[#FF8C00]/10">
              <span className="w-2 h-2 rounded-full bg-[#FF8C00] animate-pulse" />
              <span className="font-sans font-semibold text-[#FF8C00] text-[0.8rem] tracking-wide">
                Limited Study Space — {totalAvailableSeats} seats left
              </span>
            </div>
          ) : (
            <div className="bg-red-950/35 border border-[#E31837]/40 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E31837]" />
              <span className="font-sans font-semibold text-[#E31837] text-[0.8rem] tracking-wide">
                Library Full
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ━━━ INNER LAYOUT CONTAINER ━━━ */}
      <div className="flex flex-1 flex-col md:flex-row relative min-h-[calc(100vh-56px)]">
        
        {/* ━━━ ZONE 2: LEFT INNER SIDEBAR (DESKTOP) ━━━ */}
        <div className="hidden md:flex md:absolute md:top-0 md:bottom-0 md:left-0 md:w-[200px] flex-col bg-slate-950/25 border-r border-white/[0.07] py-4 justify-between z-10">
          <div className="flex-1 overflow-y-auto custom-library-scrollbar">
            {/* SIDEBAR TITLE */}
            <div className="font-orbitron font-normal text-[0.6rem] text-white/35 uppercase tracking-[0.16em] px-4 mb-4 select-none">
              LIBRARY MENU
            </div>

            {/* 7 NAV ITEMS */}
            <div className="space-y-1">
              {[
                { id: "loans", icon: "📚", label: "My Books" },
                { id: "search", icon: "🔍", label: "Search & Borrow" },
                { id: "seats", icon: "💺", label: "Seat Booking" },
                { id: "digital", icon: "💻", label: "E-Resources" },
                { id: "ai", icon: "🤖", label: "AI Recommend" },
                { id: "fines", icon: "💳", label: "Fines & Dues" },
                { id: "librarian", icon: "👩‍💼", label: "Librarian Desk" },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <div
                    key={item.id}
                    id={`lib-nav-${item.id}`}
                    onClick={() => setActiveSection(item.id as any)}
                    className={`group px-4 py-[11px] flex items-center gap-[12px] transition-all duration-200 ease-in-out cursor-pointer border-l-3 ${
                      isActive
                        ? "bg-[#10B981]/15 border-[#10B981] text-white pl-[13px]"
                        : "border-transparent text-white/55 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="text-base leading-none transition-transform group-hover:scale-110">
                      {item.icon}
                    </span>
                    <span className="font-sans font-medium text-[0.82rem] tracking-wide">
                      {item.label}
                    </span>
                    {item.id === "loans" && overdueCount > 0 && (
                      <span className="ml-auto bg-red-600 font-sans font-bold text-[9px] text-white px-2 py-0.5 rounded-full leading-none">
                        {overdueCount}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Librarian Info small card */}
          <div className="mt-auto pt-4 border-t border-white/[0.05] px-4">
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-xl flex flex-col gap-1 shadow-inner">
              <span className="font-sans font-medium text-white text-[0.78rem]">Mrs. S. Joshi</span>
              <span className="font-sans font-light text-white/40 text-[0.72rem]">Ground Floor — Main Desk</span>
              <span className="font-sans font-medium text-[#10B981] text-[0.72rem] flex items-center gap-1 mt-0.5">
                📞 Ext: 105
              </span>
            </div>
          </div>
        </div>

        {/* ━━━ ZONE 3: RIGHT CONTENT AREA & FOOTER ━━━ */}
        <div className="flex-1 md:pl-[200px] p-6 overflow-y-auto">
          
          {/* MOBILE NAVIGATION TAB BAR (<768px) */}
          <div id="library-mobile-navbar" className="md:hidden flex gap-1.5 overflow-x-auto pb-3 mb-5 border-b border-white/5 scrollbar-none scroll-smooth">
            {[
              { id: "loans", label: "My Books" },
              { id: "search", label: "Search Catalog" },
              { id: "seats", label: "Seat Booking" },
              { id: "digital", label: "E-Resources" },
              { id: "ai", label: "AI Recommend" },
              { id: "fines", label: "Fines & Dues" },
              { id: "librarian", label: "Librarian Desk" },
            ].map((tab) => {
              const isActive = activeSection === tab.id;
              let showBadge = tab.id === "loans" && overdueCount > 0;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#10B981] text-white shadow-lg shadow-[#10B981]/20"
                      : "bg-white/[0.03] text-white/60 hover:text-white"
                  }`}
                >
                  {tab.label}
                  {showBadge && (
                    <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.2 rounded-full font-bold">
                      {overdueCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ACTIVE CONTENT VIEW SWITCHER */}
          <div className="w-full max-w-4xl mx-auto space-y-6">
            
            {/* ━━━ SECTION 1: MY BOOKS (default active) ━━━ */}
            {activeSection === "loans" && (
              <div className="space-y-6 animate-fade-in">
                
                <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                  My Issued Books
                </h3>

                {/* SUMMARY STRIP */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-900/35 border border-white/5 rounded-xl p-3 text-center">
                    <div className="font-orbitron text-base sm:text-lg font-bold text-[#10B981]">{currentlyIssuedCount}</div>
                    <div className="font-sans text-[10px] sm:text-xs text-white/45">Currently Issued</div>
                  </div>
                  <div className="bg-slate-900/35 border border-white/5 rounded-xl p-3 text-center">
                    <div className="font-orbitron text-base sm:text-lg font-bold text-red-500">{overdueCount}</div>
                    <div className="font-sans text-[10px] sm:text-xs text-white/45">Overdue Books</div>
                  </div>
                  <div className="bg-slate-900/35 border border-white/5 rounded-xl p-3 text-center">
                    <div className="font-orbitron text-base sm:text-lg font-bold text-emerald-500">₹{totalFinesValue}</div>
                    <div className="font-sans text-[10px] sm:text-xs text-white/45">Fine Due</div>
                  </div>
                </div>

                {/* Filter tabs */}
                <div className="flex gap-2 border-b border-white/5 pb-2">
                  {["All", "Requests", "Issued", "Returned", "Overdue"].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setMyBooksFilter(filter as any)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        myBooksFilter === filter
                          ? "bg-[#10B981] text-white shadow"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                {/* BOOK CARDS (STACKED) */}
                <div className="space-y-3">
                  {userBooks
                    .filter(book => {
                      if (myBooksFilter === "All") return true;
                      if (myBooksFilter === "Requests") return book.status === "Requested";
                      if (myBooksFilter === "Issued") return book.status === "Issued";
                      if (myBooksFilter === "Returned") return book.status === "Returned";
                      if (myBooksFilter === "Overdue") return book.status === "Overdue";
                      return true;
                    })
                    .map((book) => {
                      return (
                        <div key={book.id} className="p-4 bg-white/[0.02]/30 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-between gap-4 shadow hover:border-white/15 transition-all">
                          <div className="flex items-center gap-3.5">
                            {/* Book cover placeholder */}
                            <div className={`w-[48px] h-[64px] rounded bg-gradient-to-br ${book.color} flex items-center justify-center shadow-lg border border-white/10 shrink-0`}>
                              <span className="font-orbitron font-black text-white text-base">
                                {book.letter}
                              </span>
                            </div>

                            {/* Book text metadata */}
                            <div>
                              <h4 className="font-sans font-bold text-sm sm:text-base text-white leading-tight">
                                {book.title}
                              </h4>
                              <p className="font-sans font-normal text-xs text-white/50 mt-0.5">
                                by {book.author}
                              </p>
                              
                              <p className="font-sans font-light text-[11px] text-white/40 mt-1">
                                {book.status === "Returned" ? (
                                  <span>Returned: {book.returnedDate}</span>
                                ) : book.status === "Requested" ? (
                                  <span className="text-sky-450 font-medium flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-sky-400 animate-spin" />
                                    Pending librarian counter pick-up
                                  </span>
                                ) : (
                                  <span>Issue: {book.issueDate} · Due: {book.dueDate}</span>
                                )}
                              </p>
                            </div>
                          </div>

                          {/* Status and Action Container */}
                          <div className="text-right flex flex-col items-end gap-1.5 min-w-[100px]">
                            {book.status === "Requested" && (
                              <div className="bg-sky-500/10 border border-sky-500/30 text-sky-400 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider animate-pulse">
                                Requested ⏳
                              </div>
                            )}

                            {book.status === "Issued" && (
                              <div className="bg-amber-500/10 border border-amber-500/30 text-amber-500 px-2.5 py-1 rounded text-[10px] font-semibold">
                                Due in {book.daysRem} days
                              </div>
                            )}

                            {book.status === "Returned" && (
                              <div className="bg-emerald-500/10 border border-emerald-500/30 text-white/90 px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                <span>Returned</span>
                              </div>
                            )}

                            {book.status === "Overdue" && (
                              <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 animate-pulse">
                                Overdue {Math.abs(book.daysRem)} days
                              </div>
                            )}

                            {book.status === "Overdue" && book.fine > 0 && (
                              <button
                                onClick={() => handleOpenPayFine(book)}
                                className="px-3.5 py-1.5 rounded bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 font-orbitron font-bold text-[9px] uppercase tracking-wider text-white shadow cursor-pointer transition-all mt-1"
                              >
                                Pay Fine ₹{book.fine}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 2: SEARCH & BORROW ━━━ */}
            {activeSection === "search" && (
              <div className="space-y-6 animate-fade-in">
                
                <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                  Search & Borrow Books
                </h3>

                {/* SEARCH BAR (full width, prominent) */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/35" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, author, or ISBN..."
                    className="w-full bg-slate-900/30 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent transition-all shadow-inner"
                  />
                </div>

                {/* Filter chips category row */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {["All", "CSE", "ECE", "MBA", "Science", "Fiction", "General"].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setSearchCategory(chip)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        searchCategory === chip
                          ? "bg-[#10B981] text-white shadow-lg shadow-[#10B981]/25"
                          : "bg-white/[0.03] text-white/65 hover:text-white hover:bg-white/[0.06]"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Popular subtitle */}
                <div className="text-xs text-white/40 font-light italic pl-1 border-l-2 border-[#10B981]">
                  Showing popular books — search to find more
                </div>

                {/* SEARCH RESULTS 2-COLUMN GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCatalog.map((item) => {
                    const dynamicCopies = catalogAvailability[item.id] !== undefined ? catalogAvailability[item.id] : item.copies;
                    const isAvailable = dynamicCopies > 0;

                    return (
                      <div key={item.id} className="relative overflow-hidden bg-white/[0.02] border border-white/8 rounded-xl shadow-md hover:ring-2 hover:ring-[#10B981]/30 transition-all flex flex-col justify-between">
                        
                        {/* Book color banner */}
                        <div className={`h-[40px] bg-gradient-to-r ${item.bannerColor} opacity-70 flex items-center justify-between px-3`}>
                          <span className="font-orbitron font-normal text-[0.65rem] text-white/60 tracking-wider">
                            ID: {item.id}
                          </span>
                        </div>

                        {/* Body content */}
                        <div className="p-4 flex-1 flex flex-col justify-between gap-3.5 text-left">
                          <div>
                            <span className="bg-[#10B981]/10 border border-[#10B981]/25 text-emerald-400 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                              {item.category}
                            </span>
                            <h4 className="font-sans font-bold text-sm text-white line-clamp-2 mt-2 leading-snug">
                              {item.title}
                            </h4>
                            <p className="font-sans font-normal text-xs text-white/45 mt-1">
                              by {item.author}
                            </p>
                          </div>

                          <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                            {isAvailable ? (
                              <p className="text-emerald-500 font-sans font-medium text-xs flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                <span>✓ Available — {dynamicCopies} copies</span>
                              </p>
                            ) : (
                              <p className="text-red-500 font-sans font-medium text-xs flex items-center gap-1.5">
                                <X className="w-3.5 h-3.5 text-red-500" />
                                <span>✗ All copies issued</span>
                              </p>
                            )}

                            {/* Buttons */}
                            <div className="flex gap-2 mt-1">
                              {(() => {
                                const existingBook = userBooks.find(b => b.title === item.title && (b.status === "Requested" || b.status === "Issued" || b.status === "Overdue"));
                                if (existingBook) {
                                  if (existingBook.status === "Requested") {
                                    return (
                                      <button
                                        disabled
                                        className="flex-1 py-1.8 rounded font-sans text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-950/40 border border-sky-500/20 cursor-not-allowed text-center"
                                      >
                                        Awaiting Pickup ⏳
                                      </button>
                                    );
                                  } else if (existingBook.status === "Issued") {
                                    return (
                                      <button
                                        disabled
                                        className="flex-1 py-1.8 rounded font-sans text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 cursor-not-allowed text-center"
                                      >
                                        Already Issued ✓
                                      </button>
                                    );
                                  } else {
                                    return (
                                      <button
                                        disabled
                                        className="flex-1 py-1.8 rounded font-sans text-[11px] font-bold uppercase tracking-wider text-red-500 bg-red-950/40 border border-red-500/20 cursor-not-allowed text-center animate-pulse"
                                      >
                                        Overdue - Return! ⚠️
                                      </button>
                                    );
                                  }
                                }

                                return (
                                  <button
                                    onClick={() => handleBorrowBookAction(item)}
                                    disabled={!isAvailable}
                                    className={`flex-1 py-1.8 rounded font-sans text-[11px] font-bold uppercase tracking-wider text-white shadow cursor-pointer transition-all text-center ${
                                      isAvailable
                                        ? "bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/10"
                                        : "bg-white/10 text-white/30 cursor-not-allowed"
                                    }`}
                                  >
                                    {isAvailable ? "Request Issue" : "Not Available"}
                                  </button>
                                );
                              })()}

                              {!isAvailable && (
                                <button
                                  type="button"
                                  onClick={() => showToast(`Reservation queued for "${item.title}" successfully ✓`, "success")}
                                  className="px-2.5 py-1.5 bg-transparent hover:bg-white/5 border border-white/10 text-white/60 hover:text-white text-[10px] font-medium rounded transition"
                                >
                                  Reserve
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

            {/* ━━━ SECTION 3: SEAT BOOKING ━━━ */}
            {activeSection === "seats" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div>
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    Library Seat Booking
                  </h3>
                  <p className="font-sans font-light text-white/50 text-xs mt-0.5">
                    Reserve your seat in advance for free lectures or study time.
                  </p>
                </div>

                {/* LIVE CAPACITY BAR */}
                <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 shadow-md space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-sans font-semibold text-white/80">Current Occupancy</span>
                    <span className="font-orbitron font-bold text-[#10B981]">{totalOccupiedSeats}/60 Seats</span>
                  </div>

                  {/* HTML ProgressBar */}
                  <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-700 rounded-full transition-all duration-500" 
                      style={{ width: `${(totalOccupiedSeats / 60) * 100}%` }}
                    />
                  </div>

                  {/* 3 stats inline */}
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs pt-1.5 border-t border-white/5">
                    <div>
                      <span className="text-emerald-500 font-bold block">{totalAvailableSeats}</span>
                      <span className="text-white/45">Available Now</span>
                    </div>
                    <div>
                      <span className="text-emerald-400 font-bold block">12</span>
                      <span className="text-white/45">Booked (Upcoming)</span>
                    </div>
                    <div>
                      <span className="text-orange-400 font-bold block">{totalOccupiedSeats}</span>
                      <span className="text-white/45">Occupied</span>
                    </div>
                  </div>
                </div>

                {/* DATE SELECTOR (7 Days Row) */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/30 font-orbitron block">
                    1. Select Study Date
                  </span>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {datesList.map((day) => {
                      const isSelected = selectedSeatDateId === day.id;
                      return (
                        <div
                          key={day.id}
                          onClick={() => setSelectedSeatDateId(day.id)}
                          className={`flex flex-col items-center p-2.5 min-w-[54px] rounded-lg border text-center cursor-pointer transition-all ${
                            isSelected
                              ? "bg-[#10B981] border-[#10B981] text-white shadow-md shadow-[#10B981]/20"
                              : "bg-white/[0.02]/30 border-white/5 text-white/55 hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="text-[9px] font-normal uppercase opacity-60 leading-none mb-1">{day.dayName}</span>
                          <span className="text-sm font-bold font-orbitron leading-tight">{day.dayNum}</span>
                          <span className="text-[9px] opacity-60 font-light mt-0.5">{day.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* DURATION SELECTOR */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/30 font-orbitron block">
                    2. Select Duration Limit
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {["1 Hour", "2 Hours", "3 Hours"].map((dur) => {
                      const isSel = selectedDuration === dur;
                      return (
                        <div
                          key={dur}
                          onClick={() => setSelectedDuration(dur as any)}
                          className={`py-2 text-center rounded-lg border cursor-pointer font-sans text-xs font-semibold tracking-wide transition-all ${
                            isSel
                              ? "bg-gradient-to-r from-emerald-600 to-teal-800 border-[#10B981] text-white shadow-md"
                              : "bg-white/[0.01] border-white/5 text-white/45 hover:bg-white/[0.03]"
                          }`}
                        >
                          {dur}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* TIME SLOT GRID (3-column CSS grid) */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/30 font-orbitron block">
                    3. Select Available Slot
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {slotsMeta.map((s) => {
                      const itemState = slotsData[s.id] || { seatsLeft: 4, userBooked: false };
                      const isFull = itemState.seatsLeft <= 0 && !itemState.userBooked;
                      const userBooked = itemState.userBooked;

                      return (
                        <div 
                          key={s.id} 
                          className={`p-3.5 bg-white/[0.02] border rounded-xl flex flex-col justify-between gap-3 shadow hover:border-white/12 transition-all ${
                            userBooked 
                              ? "border-[#10B981]/65 bg-[#10B981]/5" 
                              : isFull 
                                ? "border-red-500/10 opacity-70" 
                                : "border-white/5"
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-xs sm:text-[13px] text-white">{s.range}</div>
                            
                            {userBooked ? (
                              <div className="text-[10px] text-emerald-400 font-medium mt-1">Booked by You (Active)</div>
                            ) : isFull ? (
                              <div className="text-[10px] text-red-500 font-medium mt-1">Fully Occupied</div>
                            ) : (
                              <div className="text-[10px] text-white/40 mt-1">{itemState.seatsLeft} seats left</div>
                            )}
                          </div>

                          <div className="flex justify-between items-center gap-2 pt-1 border-t border-white/5">
                            {userBooked ? (
                              <span className="bg-blue-600/25 border border-blue-500/40 text-blue-300 px-2.5 py-0.8 rounded text-[9px] font-bold uppercase tracking-wider">
                                Booked
                              </span>
                            ) : isFull ? (
                              <span className="bg-red-600/15 border border-red-500/30 text-red-400 px-2.5 py-0.8 rounded text-[9px] font-bold uppercase tracking-wider">
                                Full
                              </span>
                            ) : (
                              <span className="bg-emerald-600/15 border border-emerald-500/30 text-emerald-400 px-2.5 py-0.8 rounded text-[9px] font-bold uppercase tracking-wider">
                                Available
                              </span>
                            )}

                            {!isFull && !userBooked && (
                              <button
                                onClick={() => handleBookSeat(s.id, s.range)}
                                className="px-3 py-1 rounded bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-600 hover:to-indigo-700 font-sans font-bold text-[9px] uppercase tracking-wider text-white shadow cursor-pointer transition-all"
                              >
                                Book Seat
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* MY SEAT BOOKINGS */}
                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4.5 space-y-3 shadow-inner">
                  <h4 className="font-sans font-semibold text-sm text-white tracking-wide border-b border-white/5 pb-2">
                    My Upcoming Seat Bookings
                  </h4>

                  {activeBookingsList.length === 0 ? (
                    <p className="text-xs text-white/35 py-4 text-center">No active study reservations booked.</p>
                  ) : (
                    <div className="space-y-3.5">
                      {activeBookingsList.map((bk) => (
                        <div key={bk.id} className="p-3 bg-white/[0.02]/50 border-l-3 border border-white/10 border-l-[#10B981] rounded-lg flex items-center justify-between gap-3 shadow-sm">
                          <div>
                            <div className="text-xs font-semibold text-white">Study Zone Area Seat Reservation</div>
                            <p className="text-[11px] text-white/55 mt-0.5">
                              {bk.date} · {bk.time} ({bk.duration})
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded">
                              Confirmed
                            </span>
                            <button
                              onClick={() => handleCancelBooking(bk.id, bk.slotId)}
                              className="text-red-400 hover:text-red-300 text-xs font-sans font-medium hover:underline bg-transparent"
                            >
                              Cancel Booking
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* RULES GLASS CARD */}
                <div className="p-4 bg-emerald-950/15 border border-emerald-500/25 rounded-xl flex gap-3 shadow-inner">
                  <Info className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase font-bold tracking-wider text-emerald-400">Seat Allocation Rules</p>
                    <p className="font-sans font-light text-[11px] text-white/50 leading-relaxed italic">
                      • Maximum 3 hours per day per student. Rooms automatically release if scholar does not card-audit/check-in within 15 minutes. Cancellation with zero fine parameters allowed up to 30 mins before the scheduled slot.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* ━━━ SECTION 4: E-RESOURCES ━━━ */}
            {activeSection === "digital" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div>
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                    E-Resources & Digital Library
                  </h3>
                  <p className="font-sans font-light text-white/50 text-xs mt-0.5">
                    Access digital books, research papers, and study materials.
                  </p>
                </div>

                {/* CATEGORY TABS (HORIZONTAL) */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-white/5">
                  {["All", "E-Books", "Research Papers", "Video Lectures", "Study Notes", "Journals"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setDigitalTab(tab as any)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        digitalTab === tab
                          ? "bg-[#10B981] text-white shadow"
                          : "text-white/55 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* SEARCH INPUT */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/35" />
                  <input
                    type="text"
                    value={digitalQuery}
                    onChange={(e) => setDigitalQuery(e.target.value)}
                    placeholder="Search digital resources by keywords..."
                    className="w-full bg-slate-900/30 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent transition-all shadow-inner"
                  />
                </div>

                {/* RESOURCE CARDS (3-COLUMN GRID) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredDigital.map((item) => (
                    <div key={item.id} className="bg-white/[0.01] border border-white/8 rounded-xl overflow-hidden shadow-md flex flex-col justify-between hover:border-white/12 transition-all">
                      
                      {/* Top banner colored gradient with category centers */}
                      <div className={`h-[42px] bg-gradient-to-r ${item.gradient} flex items-center justify-between px-3`}>
                        <span className="text-sm">{item.emoji}</span>
                        <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded border border-white/5">
                          {item.id}
                        </span>
                      </div>

                      {/* Content Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1">
                          <span className="bg-blue-900/40 text-blue-300 text-[9px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                            {item.type}
                          </span>
                          <h4 className="font-sans font-bold text-xs sm:text-sm text-white line-clamp-2 leading-snug pt-1">
                            {item.title}
                          </h4>
                          <p className="font-sans font-normal text-[11px] text-white/45">
                            Source: {item.source}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2 pt-2 border-t border-white/5 text-[11px] text-white/50">
                          <div className="flex justify-between items-center text-[10px] tracking-wide">
                            <span className="capitalize">{item.category} Module</span>
                            <span>{item.size}</span>
                          </div>

                          <div className="flex gap-1.5 pt-1">
                            <button
                              onClick={() => {
                                if (item.extLink && item.extLink !== "#") {
                                  window.open(item.extLink, "_blank");
                                } else {
                                  showToast(`Streaming secure copy of "${item.title}" successfully ✓`, "success");
                                }
                              }}
                              className="flex-1 py-1 px-3 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-600 hover:to-indigo-700 text-white font-sans text-[10px] font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-all shadow-sm"
                            >
                              <span>Secure Link</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>

                            {item.isEbook && (
                              <button
                                onClick={() => showToast(`Successfully requested download of pdf index ✓`, "success")}
                                className="px-2 bg-white/[0.03] hover:bg-white/10 border border-white/10 rounded text-white transition-all flex items-center justify-center"
                                title="Download PDF file"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 5: AI RECOMMEND ━━━ */}
            {activeSection === "ai" && (
              <div className="space-y-6 animate-fade-in text-left">
                <div>
                  <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    IRIS Library AI Assistant
                  </h3>
                  <p className="font-sans font-light text-white/50 text-xs mt-0.5">
                    Ask Iris AI for personalized reading lists, exam prep references, or catalog check-ins.
                  </p>
                </div>

                {/* CHAT INTERFACE WINDOW */}
                <div className="bg-white/[0.02] border border-white/10 rounded-2xl flex flex-col h-[520px] overflow-hidden shadow-2xl relative">
                  
                  {/* CHAT WATERMARK HEADER */}
                  <div className="bg-[#10B981]/5 border-b border-white/5 px-4.5 py-3.5 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="font-orbitron font-bold text-white uppercase tracking-widest text-[11px]">
                        LIBRARIAN AI BOT PORT
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-white/45 bg-white/5 px-2 py-0.5 rounded uppercase">
                      Active Session ✓
                    </span>
                  </div>

                  {/* STREAM OF MESSAGES */}
                  <div className="flex-1 p-5 overflow-y-auto space-y-4.5 custom-library-scrollbar">
                    {chatMessages.map((msg) => {
                      const isAi = msg.sender === "assistant";
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col max-w-[85%] ${
                            isAi ? "self-start items-start text-left mr-auto" : "self-end items-end text-right ml-auto"
                          } animate-fade-in`}
                        >
                          {/* Sender identity label */}
                          <span className="text-[9px] font-orbitron font-semibold tracking-wider uppercase text-white/40 mb-1 px-1">
                            {isAi ? "📚 IRIS AI DESK" : "🏫 STUDENT SCHOLAR"}
                          </span>

                          {/* Message shell */}
                          <div
                            className={`p-4 rounded-2xl text-xs font-sans ring-1 ${
                              isAi
                                ? "bg-slate-950/70 border border-white/10 ring-white/5 text-white/90 rounded-tl-none"
                                : "bg-gradient-to-br from-emerald-600/20 to-[#10B981]/15 border border-[#10B981]/30 ring-[#10B981]/10 text-white rounded-tr-none"
                            } shadow-md`}
                          >
                            <div className="space-y-1.5 leading-relaxed selection:bg-emerald-500/20 text-xs text-left">
                              {(() => {
                                // Simple elegant formatter for markdown lines
                                return msg.text.split("\n").map((line: string, lineIdx: number) => {
                                  if (line.includes("[System Assist]") || line.includes("[IRIS Library AI Assistant]")) {
                                    return (
                                      <span key={lineIdx} className="text-emerald-400 font-bold block mb-1 font-orbitron text-[10px]">
                                        {line}
                                      </span>
                                    );
                                  }
                                  
                                  // Bold matching
                                  let formattedLine = line;
                                  const boldRegex = /\*\*(.*?)\*\*/g;
                                  const parts = [];
                                  let lastIndex = 0;
                                  let match;
                                  while ((match = boldRegex.exec(line)) !== null) {
                                    if (match.index > lastIndex) {
                                      parts.push(line.substring(lastIndex, match.index));
                                    }
                                    parts.push(
                                      <strong key={match.index} className="text-[#10B981] font-bold">
                                        {match[1]}
                                      </strong>
                                    );
                                    lastIndex = boldRegex.lastIndex;
                                  }
                                  if (lastIndex < line.length) {
                                    parts.push(line.substring(lastIndex));
                                  }

                                  const output = parts.length > 0 ? parts : formattedLine;
                                  
                                  if (line.trim().startsWith("-") || line.trim().startsWith("*")) {
                                    const bulletText = line.replace(/^[-*]\s*/, "");
                                    return (
                                      <span key={lineIdx} className="block pl-4.5 relative text-white/90 my-1 font-light">
                                        <span className="absolute left-1 text-[#10B981]">•</span>
                                        {output}
                                      </span>
                                    );
                                  }
                                  return (
                                    <span key={lineIdx} className="block my-0.5 font-light">
                                      {output}
                                    </span>
                                  );
                                });
                              })()}
                            </div>
                          </div>

                          <span className="text-[8.5px] font-mono text-white/30 mt-1 px-1">
                            {msg.timestamp}
                          </span>
                        </div>
                      );
                    })}

                    {/* AI IS THINKING PULSING LOADER */}
                    {chatLoading && (
                      <div className="self-start flex flex-col items-start max-w-[85%] text-left mr-auto animate-pulse">
                        <span className="text-[9px] font-orbitron font-semibold tracking-wider text-white/30 mb-1 px-1">
                          📚 IRIS AI IS COMPILING...
                        </span>
                        <div className="p-3.5 bg-slate-950/70 border border-white/10 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow">
                          <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-bounce delay-75"></span>
                          <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce delay-150"></span>
                          <span className="h-1.5 w-1.5 bg-emerald-300 rounded-full animate-bounce delay-300"></span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* PRE-COMPUTED ACCELERATION SHORTCUT CHIPS */}
                  <div className="bg-slate-950/40 border-t border-white/5 py-3.5 px-4.5 text-left">
                    <p className="text-[10px] font-orbitron font-medium text-white/35 uppercase tracking-widest mb-2 select-none">
                      🎓 Recommended Quick Inquiries:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: "Algorithms & DS Reference list", query: "Suggest CSE Algorithms books for exam prep" },
                        { label: "Best books on Machine Learning", query: "What is the best book for machine learning?" },
                        { label: "Recommend some inspiring Novels", query: "Can you suggest some famous fiction stories or novels?" },
                        { label: "Discrete Mathematics Guide", query: "Are there any reference guidelines for discrete mathematics?" }
                      ].map((chip, chipIdx) => (
                        <button
                          key={chipIdx}
                          onClick={() => {
                            if (chatLoading) return;
                            handleSendChatMessage(chip.query);
                          }}
                          disabled={chatLoading}
                          className="px-3 py-1.5 rounded-lg bg-emerald-950/15 hover:bg-emerald-950/40 border border-[#10B981]/20 hover:border-[#10B981]/45 text-[10.5px] text-emerald-400 hover:text-emerald-300 font-sans cursor-pointer transition-all disabled:opacity-50 select-none font-medium"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* INPUT TRAY SEND BAR */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendChatMessage();
                    }}
                    className="bg-slate-950/90 border-t border-white/10 p-3.5 flex items-center gap-3"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={chatLoading ? "Assistant compiling..." : "Inquire about subject modules, specific authors, textbooks..."}
                      disabled={chatLoading}
                      className="flex-1 bg-white/[0.01] border border-white/10 rounded-xl px-4 py-2.8 text-xs text-white placeholder-white/35 outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/20 transition-all text-left"
                    />
                    <button
                      type="submit"
                      disabled={chatLoading || !chatInput.trim()}
                      className="p-2.8 rounded-xl bg-[#10B981] hover:bg-emerald-500 disabled:bg-white/[0.04] disabled:border-white/5 border border-transparent disabled:text-white/20 text-white cursor-pointer transition-all flex items-center justify-center shrink-0 shadow-md shadow-emerald-950/20"
                    >
                      <Sparkles className="w-4.5 h-4.5 text-slate-950" />
                    </button>
                  </form>

                </div>

                {/* CITATION INFORMATIVE NOTICE FOOTER */}
                <p className="font-sans font-light text-[11px] text-white/35 text-center leading-relaxed italic select-none">
                  Librarian chatbot interfaces live with the institutional cloud index. All checkout suggestions can be immediately requested in standard shelves.
                </p>
              </div>
            )}

            {/* ━━━ SECTION 6: FINES & DUES ━━━ */}
            {activeSection === "fines" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <h3 className="font-orbitron font-semibold text-lg text-white uppercase tracking-wider">
                  Fines & Dues
                </h3>

                {/* DUES SUMMARY (GLASS CARD) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="bg-gradient-to-r from-red-950/20 to-stone-900/35 border border-red-500/15 rounded-xl p-4.5 text-center">
                    <div className="font-orbitron text-xl sm:text-2xl font-bold text-red-500">₹{totalFinesValue}</div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-0.5">Total Fine Due</div>
                  </div>
                  <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4.5 text-center">
                    <div className="font-orbitron text-xl sm:text-2xl font-bold text-white">{overdueCount}</div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-0.5">Books Overdue</div>
                  </div>
                  <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4.5 text-center">
                    <div className="font-orbitron text-xs sm:text-sm font-bold text-emerald-500">22 May 2026</div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-2">Last Fine Payment</div>
                  </div>
                </div>

                {/* ACTIVE FINE CARD (if fine exists) */}
                {totalFinesValue > 0 ? (
                  <div className="bg-white/[0.02] border-l-4 border-l-[#E31837] border border-white/10 rounded-xl p-5 shadow-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-sans font-bold text-base text-white">Machine Learning</h4>
                        <p className="font-sans font-medium text-xs text-white/50">by Tom Mitchell</p>
                      </div>
                      <span className="bg-red-500/10 border border-red-500/30 text-white px-2.5 py-0.5 rounded text-[10px] font-bold">
                        OVERDUE FINE ACCRUED
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium pt-1.5 border-t border-white/5">
                      <div>
                        <span className="text-white/40 block">Overdue Duration</span>
                        <span className="text-white font-bold block mt-0.5">2 days</span>
                      </div>
                      <div>
                        <span className="text-white/40 block">Fine Rate</span>
                        <span className="text-white font-bold block mt-0.5">₹2/day</span>
                      </div>
                      <div>
                        <span className="text-white/40 block">Issue Date</span>
                        <span className="text-white font-bold block mt-0.5">25 May 2026</span>
                      </div>
                      <div>
                        <span className="text-white/40 block">Due Date</span>
                        <span className="text-white font-bold block mt-0.5">08 Jun 2026</span>
                      </div>
                    </div>

                    {/* Pay Button action */}
                    <button
                      onClick={() => {
                        const targetBook = userBooks.find(b => b.id === "MYB-102") || { id: "MYB-102", title: "Machine Learning", fine: 4 };
                        handleOpenPayFine(targetBook);
                      }}
                      className="w-full py-2.8 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 font-orbitron text-xs font-bold uppercase tracking-wider text-white rounded-lg shadow-md cursor-pointer transition-all"
                    >
                      Pay ₹{userBooks.find(b => b.id === "MYB-102")?.fine || 4} Fine Now
                    </button>
                  </div>
                ) : (
                  <div className="bg-emerald-950/15 border border-emerald-500/25 rounded-xl p-5 text-center flex flex-col items-center gap-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    <p className="font-sans font-bold text-sm text-emerald-400">All Clear!</p>
                    <p className="font-sans font-light text-xs text-white/50 max-w-sm">
                      You have no unpaid library books fines on file. Keep returning textbooks on schedule to avoid academic holds.
                    </p>
                  </div>
                )}

                {/* RULES CARD */}
                <div className="bg-white/[0.01]/40 border-l-3 border border-white/10 border-l-[#10B981] rounded-xl p-4.5 space-y-2">
                  <h4 className="font-orbitron font-semibold text-xs tracking-wider text-white uppercase">
                    Library Fine Policy
                  </h4>
                  <ul className="text-xs text-white/60 font-sans space-y-1.5 leading-relaxed pl-1">
                    <li>• ₹2 per day fine parameters applied for every book overdue past the due date.</li>
                    <li>• Maximum library fine cap limit is ₹200 per textbook item.</li>
                    <li>• Fines must be resolved first before permission to borrow more volumes is authorized.</li>
                    <li>• Study seat reservations are automatically suspended if dues exceed ₹50.</li>
                  </ul>
                </div>

                {/* PAYMENT HISTORY TABLE */}
                <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4.5 shadow shadow-slate-900/40">
                  <h4 className="font-sans font-semibold text-sm text-white tracking-wide border-b border-white/5 pb-2.5 mb-3.5">
                    Payment History
                  </h4>

                  <div className="overflow-x-auto custom-library-scrollbar">
                    <table className="w-full text-left text-xs text-white/60">
                      <thead>
                        <tr className="border-b border-white/5 font-orbitron text-[10px] text-[#3B82F6] uppercase tracking-wider">
                          <th className="pb-2.5">Date</th>
                          <th className="pb-2.5">Book Reference</th>
                          <th className="pb-2.5">Overdue Days</th>
                          <th className="pb-2.5 text-center">Amount Paid</th>
                          <th className="pb-2.5">Method</th>
                          <th className="pb-2.5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {paymentHistory.map((row, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.01]">
                            <td className="py-2.8">{row.date}</td>
                            <td className="py-2.8 font-semibold text-white">{row.book}</td>
                            <td className="py-2.8 text-white/50">{row.daysOverdue}</td>
                            <td className="py-2.8 text-center font-semibold text-emerald-400">{row.amount}</td>
                            <td className="py-2.8 text-white/50 font-mono">{row.method}</td>
                            <td className="py-2.8 text-right font-semibold">
                              <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-[9px] uppercase tracking-wide">
                                {row.status}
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

            {/* ━━━ SECTION 7: LIBRARIAN CONSOLE ━━━ */}
            {activeSection === "librarian" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-emerald-950/20 border border-[#10B981]/30 rounded-2xl p-4.5 shadow-md">
                  <div>
                    <h3 className="font-orbitron font-bold text-base sm:text-lg text-white uppercase tracking-wider flex items-center gap-2">
                      <span className="text-[#10B981]">👩‍💼</span> Librarian Counter Port
                    </h3>
                    <p className="font-sans font-light text-white/50 text-xs mt-0.5">
                      Security Clearance Level 2: SMT. SHUBHA JOSHI (Chief Librarian)
                    </p>
                  </div>
                  <div className="bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                    TERMINAL ID: LIB-MAIN-001
                  </div>
                </div>

                {/* COUNTER ANALYTICS STRIP */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="bg-slate-900/40 border border-white/5 rounded-xl p-4 text-center">
                    <div className="font-orbitron text-xl sm:text-2xl font-bold text-sky-400">
                      {userBooks.filter(b => b.status === "Requested").length}
                    </div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-0.5">Pending Counter Requests</div>
                  </div>
                  <div className="bg-slate-900/40 border border-white/5 rounded-xl p-4 text-center">
                    <div className="font-orbitron text-xl sm:text-2xl font-bold text-amber-500">
                      {userBooks.filter(b => b.status === "Issued").length}
                    </div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-0.5">Active Student Loans</div>
                  </div>
                  <div className="bg-slate-900/40 border border-white/5 rounded-xl p-4 text-center">
                    <div className="font-orbitron text-xl sm:text-2xl font-bold text-emerald-500">
                      60 / 60
                    </div>
                    <div className="font-sans text-[11px] font-medium text-white/45 mt-0.5">Library Station Ingress</div>
                  </div>
                </div>

                {/* MAIN COUNTER WORKPLACE */}
                <div className="space-y-6">
                  
                  {/* PENDING BORROW REQUESTS CARDS */}
                  <div className="bg-white/[0.01] border border-white/10 rounded-2xl p-5 shadow-lg space-y-4">
                    <div className="border-b border-white/5 pb-2.5 flex justify-between items-center">
                      <h4 className="font-orbitron font-semibold text-xs tracking-widest text-[#3B82F6] uppercase flex items-center gap-2">
                        📥 PENDINGS FOR HANDOVER
                      </h4>
                      <span className="text-[10px] text-white/40">Requires student ID verification at pickup desk</span>
                    </div>

                    {userBooks.filter(b => b.status === "Requested").length === 0 ? (
                      <div className="py-8 text-center flex flex-col items-center justify-center gap-1">
                        <span className="text-xl">💯</span>
                        <p className="font-sans font-bold text-xs text-white/50">Librarian Queue Clear!</p>
                        <p className="font-sans font-light text-[11px] text-white/35 max-w-xs">
                          All student requests have been issued or returned. Try requesting a book from the "Search & Borrow" catalog view!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {userBooks
                          .filter(b => b.status === "Requested")
                          .map((req) => (
                            <div key={req.id} className="p-4 bg-white/[0.02] border border-[#10B981]/20 hover:border-[#10B981]/45 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all">
                              <div className="flex items-center gap-3.5">
                                {/* Letter Cover preview */}
                                <div className={`w-[44px] h-[58px] rounded bg-gradient-to-br ${req.color || "from-sky-700 to-indigo-800"} flex items-center justify-center shadow-lg border border-white/10 shrink-0`}>
                                  <span className="font-orbitron font-black text-white text-sm">
                                    {req.letter || req.title[0]}
                                  </span>
                                </div>

                                <div className="space-y-1 text-left">
                                  <div className="flex items-baseline gap-2">
                                    <h5 className="font-sans font-bold text-sm text-white leading-tight">
                                      {req.title}
                                    </h5>
                                    <span className="text-[9px] font-mono text-white/40 bg-white/5 px-1 rounded">
                                      {req.id}
                                    </span>
                                  </div>
                                  <p className="font-sans font-normal text-xs text-white/50">
                                    by {req.author}
                                  </p>
                                  <div className="flex items-center gap-2 text-[10px] text-white/30 pt-0.5 font-mono">
                                    <span className="text-sky-400">Student Scholar: RAJIV KUMAR (22CS1023)</span>
                                  </div>
                                </div>
                              </div>

                              {/* Librarian controls */}
                              <div className="flex items-center gap-2 self-end sm:self-center">
                                <button
                                  onClick={() => {
                                    // Remove the pending request
                                    setUserBooks(prev => prev.filter(b => b.id !== req.id));
                                    showToast(`Cancelled request for "${req.title}"`, "info");
                                  }}
                                  className="px-3 py-1.8 bg-white/5 hover:bg-red-950/30 border border-white/8 hover:border-red-500/30 text-white/60 hover:text-red-400 font-sans text-[10px] font-medium rounded transition-all cursor-pointer"
                                >
                                  Reject Request
                                </button>
                                <button
                                  onClick={() => handleLibrarianIssue(req.id)}
                                  className="px-4 py-1.8 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-[10px] font-bold rounded flex items-center gap-1 shadow-md shadow-emerald-950/50 cursor-pointer transition-all animate-pulse"
                                >
                                  <span>Issue Textbook</span>
                                  <span>✓</span>
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* ACTIVE STUDENT LOANS & RETURNS SECTION */}
                  <div className="bg-white/[0.01] border border-white/10 rounded-2xl p-5 shadow-lg space-y-4">
                    <div className="border-b border-white/5 pb-2.5 flex justify-between items-center">
                      <h4 className="font-orbitron font-semibold text-xs tracking-widest text-[#10B981] uppercase flex items-center gap-2">
                        🔄 ACTIVE LOANS OUTSIDE SHELVES
                      </h4>
                      <span className="text-[10px] text-white/40">Accept counter book check-in below</span>
                    </div>

                    {userBooks.filter(b => b.status === "Issued" || b.status === "Overdue").length === 0 ? (
                      <div className="py-8 text-center flex flex-col items-center justify-center gap-1">
                        <span className="text-xl">📖</span>
                        <p className="font-sans font-bold text-xs text-white/50">No books currently out on check-out</p>
                        <p className="font-sans font-light text-[11px] text-white/35">
                          When books are issued from requests above, they will show up here as active loans!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        {userBooks
                          .filter(b => b.status === "Issued" || b.status === "Overdue")
                          .map((bkh) => (
                            <div key={bkh.id} className="p-4 bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all">
                              <div className="flex items-center gap-3.5">
                                {/* Book miniature cover */}
                                <div className={`w-[36px] h-[48px] rounded bg-gradient-to-br ${bkh.color || "from-amber-600 to-rose-700"} flex items-center justify-center shadow border border-white/10 shrink-0`}>
                                  <span className="font-orbitron font-bold text-white text-xs">
                                    {bkh.letter || bkh.title[0]}
                                  </span>
                                </div>

                                <div className="space-y-0.5 text-left">
                                  <h5 className="font-sans font-bold text-xs sm:text-sm text-white">
                                    {bkh.title}
                                  </h5>
                                  <p className="font-sans font-normal text-[11px] text-white/45">
                                    Issued on: {bkh.issueDate} · Due: {bkh.dueDate}
                                  </p>
                                  <div className="flex items-center gap-2 pt-0.5">
                                    {bkh.status === "Overdue" ? (
                                      <span className="text-red-500 text-[9px] font-bold uppercase tracking-wider animate-pulse bg-red-950/30 px-1 rounded border border-red-500/20">
                                        OVERDUE · Fine Accruing: ₹{bkh.fine} Accrued
                                      </span>
                                    ) : (
                                      <span className="text-emerald-400 text-[9.5px]">
                                        Loan period: {bkh.daysRem} days remaining
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  // Call check-in/return book action
                                  const catalogId = bkh.catalogBookId || "CAT-1";
                                  
                                  // Update catalog count (+1 return to stock)
                                  setCatalogAvailability(prev => ({
                                    ...prev,
                                    [catalogId]: (prev[catalogId] !== undefined ? prev[catalogId] : 0) + 1
                                  }));

                                  // Update state of this book inside userBooks to "Returned"
                                  const today = new Date();
                                  const formatShortDate = (d: Date) => {
                                    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                                    return `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]} ${d.getFullYear()}`;
                                  };

                                  setUserBooks(prev => 
                                    prev.map(item => {
                                      if (item.id === bkh.id) {
                                        return {
                                          ...item,
                                          status: "Returned",
                                          returnedDate: formatShortDate(today)
                                        };
                                      }
                                      return item;
                                    })
                                  );

                                  // Optional trigger parent return callback if set
                                  if (onReturnBook) {
                                    onReturnBook(bkh.id, bkh.fine || 0);
                                  }

                                  // Update parent copy list too if callback available
                                  if (onUpdateBooks && books.length > 0) {
                                    const updatedParentBooks = books.map(parentBook => {
                                      if (parentBook.title.toLowerCase() === bkh.title.toLowerCase()) {
                                        return {
                                          ...parentBook,
                                          copiesAvailable: parentBook.copiesAvailable + 1
                                        };
                                      }
                                      return parentBook;
                                    });
                                    onUpdateBooks(updatedParentBooks);
                                  }

                                  showToast(`Counter CHECK-IN successful! "${bkh.title}" returned to shelves. ✓`, "success");
                                }}
                                className="px-3.5 py-1.5 bg-sky-955/40 hover:bg-sky-900/60 border border-sky-500/20 hover:border-sky-500/40 text-sky-400 text-[10px] font-bold rounded cursor-pointer transition-all self-end sm:self-center"
                              >
                                Check-In (Return Counter) 🔄
                              </button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

          </div>

          {/* Core Footer section signature */}
          <div className="mt-12 text-center text-[10px] text-white/20 select-none font-sans py-4 border-t border-white/[0.03]">
            IRIS Library Plus v3.6.5 • Secure Student Terminal • Connected via Iris Node Matrix
          </div>
        </div>

      </div>

      {/* ━━━ MODAL OVERLAYS ━━━ */}

      {/* 1. PAY FINE MODAL */}
      {paymentModalOpen && selectedBookForPayment && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-950 border border-white/12 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative text-left">
            <button 
              onClick={() => {
                setPaymentModalOpen(false);
                showToast("Payment cancelled", "error");
              }}
              className="absolute right-4.5 top-4.5 text-white/40 hover:text-white p-1 hover:bg-white/5 rounded transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="font-orbitron font-semibold text-[10px] tracking-widest text-[#E31837] uppercase">
                Fine Settler Invoice
              </span>
              <h3 className="font-orbitron font-bold text-base text-white">
                Pay Library Fine
              </h3>
            </div>

            {/* Price indicator */}
            <div className="py-5 bg-red-950/10 border border-red-500/12 rounded-xl text-center space-y-1 select-none">
              <span className="font-orbitron font-black text-3xl text-[#E31837]">
                ₹{selectedBookForPayment.fine}
              </span>
              <p className="font-sans font-light text-xs text-white/50">
                Outstanding for "{selectedBookForPayment.title}"
              </p>
            </div>

            {/* Methods options */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/45 block">
                Choose Payment Method
              </span>

              <div className="grid grid-cols-1 gap-2.5">
                {/* Method Option: Wallet */}
                <div 
                  onClick={() => setPaymentMethod("Wallet")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    paymentMethod === "Wallet"
                      ? "bg-[#10B981]/12 border-[#10B981] text-white"
                      : "bg-white/[0.01] border-white/5 text-white/50 hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    <div className="font-semibold text-xs uppercase tracking-wider">IRIS Digital Wallet</div>
                  </div>
                  <div className="text-[10px] text-emerald-450 font-mono font-bold">
                    Balance: ₹{walletBalance}
                  </div>
                </div>

                {/* Method Option: UPI */}
                <div 
                  onClick={() => setPaymentMethod("UPI")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    paymentMethod === "UPI"
                      ? "bg-[#10B981]/12 border-[#10B981] text-white"
                      : "bg-white/[0.01] border-white/5 text-white/50 hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <div className="font-semibold text-xs uppercase tracking-wider">UPI App (Bhim / GPay)</div>
                  </div>
                  <div className="text-[10px] opacity-65">Instant Redirect</div>
                </div>

                {/* Method Option: Card */}
                <div 
                  onClick={() => setPaymentMethod("Card")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    paymentMethod === "Card"
                      ? "bg-[#10B981]/12 border-[#10B981] text-white"
                      : "bg-white/[0.01] border-white/5 text-white/50 hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-300" />
                    <div className="font-semibold text-xs uppercase tracking-wider">Credit or Debit Card</div>
                  </div>
                  <div className="text-[10px] opacity-65">Secure Gateway</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2.5 pt-3">
              <button
                onClick={handleExecutePayment}
                className="flex-1 py-2.8 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center"
              >
                Pay Now (₹{selectedBookForPayment.fine})
              </button>
              <button
                onClick={() => {
                  setPaymentModalOpen(false);
                  showToast("Payment cancelled", "error");
                }}
                className="px-4 py-2 bg-white/[0.02]/40 border border-white/10 hover:bg-white/[0.04]/40 text-white font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. BORROW CONFIRMATION MODAL */}
      {borrowConfirmModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-950 border border-white/12 rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4.5 relative text-left">
            <button 
              onClick={() => setBorrowConfirmModal(null)}
              className="absolute right-4.5 top-4.5 text-white/40 hover:text-white p-1 hover:bg-white/5 rounded transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="font-orbitron font-semibold text-[10px] tracking-widest text-[#3B82F6] uppercase">
                Checkout authorization
              </span>
              <h3 className="font-orbitron font-bold text-base text-white">
                Confirm Book Loan
              </h3>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs space-y-2.5">
              <div>
                <span className="text-white/45 block mb-0.5">Book Title</span>
                <span className="text-white font-bold block">{borrowConfirmModal.title}</span>
              </div>
              <div>
                <span className="text-white/45 block mb-0.5">Author</span>
                <span className="text-white font-medium block">{borrowConfirmModal.author}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                <div>
                  <span className="text-white/45 block mb-0.5">Loan Duration</span>
                  <span className="text-white font-bold block">14 Days</span>
                </div>
                <div>
                  <span className="text-white/45 block mb-0.5">Due Date</span>
                  <span className="text-[#3B82F6] font-bold block">
                    {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-white/40 italic leading-relaxed text-center select-none">
              Issue for 14 days? Accumulates ₹10/day fine if unreturned past the due date.
            </p>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={handleConfirmBorrow}
                className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-600 hover:to-indigo-700 text-white font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center shadow-lg shadow-blue-900/20"
              >
                Confirm Borrow
              </button>
              <button
                onClick={() => setBorrowConfirmModal(null)}
                className="px-4 py-2 bg-white/[0.01] border border-white/10 hover:bg-white/[0.03] text-white/80 font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
