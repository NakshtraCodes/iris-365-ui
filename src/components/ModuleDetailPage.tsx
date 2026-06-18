import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { 
  ArrowLeft, GraduationCap, Coffee, Dumbbell, Ticket, Home, 
  BookOpen, Truck, ShieldCheck, BarChart, Bot, Sparkles,
  CheckCircle, ArrowRight, Shield, RefreshCw, Zap, Layers,
  Calendar, CreditCard, Clipboard, Award, FileText, Search,
  Compass, Eye, Smartphone, DollarSign, Activity, Bell,
  MessageSquare, Library, Clock, QrCode, ArrowDown, Check, X,
  Sun, Moon
} from "lucide-react";
import { IrisLogo } from "./IrisLogo";

// Setup Module Info Type
export interface ModuleFeature {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}

export interface ModuleData {
  id: string;
  title: string;
  category: string;
  tagline: string;
  icon: React.ComponentType<any>;
  colorFrom: string;
  colorTo: string;
  stats: { value: string; label: string }[];
  features: ModuleFeature[];
  helpsParagraph: string;
  visualFlow: { icon: React.ComponentType<any>; label: string }[];
}

interface ModuleDetailPageProps {
  module: ModuleData;
  onBack: () => void;
  onRequestDemo: () => void;
}

// 10 modules full database matching the marketing specs
export const getModuleDataById = (id: string): ModuleData | undefined => {
  const iconMap: Record<string, any> = {
    core: GraduationCap,
    canteen: Coffee,
    fity: Dumbbell,
    events: Ticket,
    hostel: Home,
    library: BookOpen,
    transport: Truck,
    gate: ShieldCheck,
    dash: BarChart,
    ai: Bot,
  };

  const db: Record<string, Omit<ModuleData, "icon">> = {
    core: {
      id: "core",
      title: "IRIS Campus Core",
      category: "ACADEMIC ERP",
      tagline: "The operational heartbeat of every academic institution",
      colorFrom: "#5B14B7",
      colorTo: "#8A2BE2",
      stats: [
        { value: "80%", label: "Attendance time saved" },
        { value: "60%", label: "Fee query drop" },
        { value: "100%", label: "Real-time visibility" }
      ],
      features: [
        {
          icon: Sparkles,
          title: "Smart Attendance",
          description: "Say goodbye to attendance registers forever. Students tap a QR code or scan their fingerprint, and attendance is marked instantly — accurate, tamper-proof, and available in real-time to faculty and parents alike."
        },
        {
          icon: CreditCard,
          title: "Digital ID Cards",
          description: "Instantly provision secure, cryptographic virtual student IDs with dynamic barcode generation. Eliminates physical printing costs while enabling instant gate access control."
        },
        {
          icon: Calendar,
          title: "Timetable Engine",
          description: "An intelligent, dynamic scheduling matrix that automatically optimizes classroom allocation. Automatically resolve faculty conflicts and notify students of changes in real-time."
        },
        {
          icon: DollarSign,
          title: "Fee Management",
          description: "A secure, paperless payment pipeline that automates receipt generation and fee reconciliation. Send automated reminders to parents and clear institutional queues instantly."
        },
        {
          icon: Bell,
          title: "Smart Noticeboard",
          description: "Broadcast urgent institutional announcements, dynamic circulars, and event listings. Students and faculty receive pushed notifications straight to their mobile screens."
        },
        {
          icon: Award,
          title: "Exam & Results",
          description: "A comprehensive grading ledger to seamlessly manage schedules, publish digital report cards, and generate aggregate GPA statistics securely with zero room for errors."
        }
      ],
      helpsParagraph: "For administrators, this means zero time wasted on attendance reconciliation and fee follow-up calls. For faculty, timetables build themselves — no clashes, no manual scheduling. For parents, real-time visibility means fewer calls to the office and more peace of mind.",
      visualFlow: [
        { icon: Clipboard, label: "Admin sets schedule" },
        { icon: Smartphone, label: "Student taps Digital ID" },
        { icon: CheckCircle, label: "Real-time sync to Cloud" }
      ]
    },
    canteen: {
      id: "canteen",
      title: "Iris Canteen",
      category: "SMART FOOD ERP",
      tagline: "Eliminate queues and fuel student wellness with intelligent food operations",
      colorFrom: "#4B0082",
      colorTo: "#EAB308",
      stats: [
        { value: "0 min", label: "Queue waiting time" },
        { value: "100%", label: "Cashless hygiene" },
        { value: "35%", label: "Food waste reduction" }
      ],
      features: [
        {
          icon: Smartphone,
          title: "QR-Based Ordering",
          description: "Students pre-order meals from their phones and scan their personalized QR code at the service counter. Zero cashier delays, zero cash handling errors."
        },
        {
          icon: Calendar,
          title: "Pre-Order & Meal Pass",
          description: "Enable weekly or monthly meal subscription packages and advanced booking options. Ensures the kitchen knows exactly how many meals to prepare every single day."
        },
        {
          icon: BarChart,
          title: "Vendor Analytics",
          description: "Provide food court merchants with interactive dashboard summaries tracking popular menu items, peak hours, and real-time revenue cycles."
        },
        {
          icon: Zap,
          title: "Express Pickup",
          description: "Dedicated priority checkout lanes integrated with instant order-ready screen updates. Students just walk up, grab their hot food, and continue their studies."
        },
        {
          icon: CreditCard,
          title: "Wallet Integration",
          description: "Secure digital wallet reload system linked directly to student and staff ID profiles. Allows worry-free, instant payments with parent-supervised spending thresholds."
        },
        {
          icon: Layers,
          title: "Digital Menu Board",
          description: "Dynamic kitchen-controlled digital menus that sync instantly in-app. Update prices, flag dietary allergens, and display live stock counts in real-time."
        }
      ],
      helpsParagraph: "For directors, the system institutes absolute financial control over campus food vendors with fully audited transactions. For kitchen managers, demand forecasting cuts raw material waste by a third. For students, express pickup means never skipping a meal between short classroom gaps.",
      visualFlow: [
        { icon: Smartphone, label: "In-App Pre-Order" },
        { icon: CreditCard, label: "Cashless Checkout" },
        { icon: Coffee, label: "Scan QR & Collect" }
      ]
    },
    fity: {
      id: "fity",
      title: "Iris FitZone",
      category: "WELLNESS & FITNESS",
      tagline: "Elevate physical wellness through high-performance campus recreation scheduling",
      colorFrom: "#E31837",
      colorTo: "#EF4444",
      stats: [
        { value: "100%", label: "Conflict prevention" },
        { value: "24/7", label: "Slot automation" },
        { value: "40%", label: "Gym activity growth" }
      ],
      features: [
        {
          icon: Calendar,
          title: "Gym Slot Booking",
          description: "Keep your training floor at safe capacity. Students reserve slots online, ensuring zero overcrowding and guaranteed access to equipment when they arrive."
        },
        {
          icon: Award,
          title: "Trainer Scheduling",
          description: "Allow student athletes to book dedicated sessions with qualified campus physical coaches. Tracks personal progress journals in real-time."
        },
        {
          icon: Activity,
          title: "Equipment Usage Logs",
          description: "Log real-time usage metrics and schedule preventive machinery maintenance. Minimize gear down-time and keep your gym operating at peak safety standards."
        },
        {
          icon: CreditCard,
          title: "Membership & Billing",
          description: "Manage campus sports club enrollments and automate recurring fees. Seamlessly integrates with the student's central wallet for instant renewals."
        },
        {
          icon: FileText,
          title: "Fitness Progress Reports",
          description: "Track student bodily metrics, strength milestones, and workout consistency. Auto-generates weekly health scorecards to encourage healthier lifestyles."
        },
        {
          icon: Bell,
          title: "Session Reminders",
          description: "Automated alert pipelines reminding students of upcoming training slots and trainer appointments. Drastically minimizes missed workouts and slot waste."
        }
      ],
      helpsParagraph: "For university administrators, FitZone provides robust telemetry on equipment utilization and preventive safety alerts. For coaches, student logs display actionable physical performance trends. For students, intuitive smartphone booking turns healthy habits into frictionless routines.",
      visualFlow: [
        { icon: Calendar, label: "Select Fit Slot" },
        { icon: Bell, label: "Instant App Reminder" },
        { icon: Dumbbell, label: "Tap & Begin Workout" }
      ]
    },
    events: {
      id: "events",
      title: "Iris Events",
      category: "EVENT MANAGEMENT",
      tagline: "Seamless campus engagement from online registration to venue mapping",
      colorFrom: "#FF8C00",
      colorTo: "#F59E0B",
      stats: [
        { value: "15k+", label: "Attendees managed" },
        { value: "92%", label: "Attendee satisfaction" },
        { value: "100%", label: "Paperless ticketing" }
      ],
      features: [
        {
          icon: Ticket,
          title: "Online Event Registration",
          description: "Spin up beautiful digital event pages in seconds. Students can discover, register, and download mobile tickets with distinct, secure checkout barcodes."
        },
        {
          icon: Layers,
          title: "Volunteer Management",
          description: "Coordinate massive student workforces effortlessly. Assign volunteer duties, track working shifts, and maintain instant communication lines during live events."
        },
        {
          icon: CreditCard,
          title: "Sponsor Tracking",
          description: "Manage donor pipelines, visualize invoice clearances, and maintain real-time tracking of campaign budgets to ensure maximum project transparency."
        },
        {
          icon: Eye,
          title: "Live Photo Booth",
          description: "A centralized depository for raw high-res event photography. Students can search through smart face-matching algorithms or secure tag filters instantly."
        },
        {
          icon: FileText,
          title: "Post-Event Analytics",
          description: "Compile comprehensive post-event reviews including attendance metrics, drop-out rates, and rating scores to improve future student engagement strategies."
        },
        {
          icon: Bell,
          title: "Push Notifications",
          description: "Reach registered audiences instantly with schedule changes, speaker updates, or venue announcements. Guaranteed delivery straight to mobile screens."
        }
      ],
      helpsParagraph: "For student unions, organizing hackathons or cultural festivals becomes completely unified. For security teams, centralized crowd flow maps allow safer logistics support. For attendees, ticket checking speeds up instantly using simple optical QR entry scanners.",
      visualFlow: [
        { icon: Calendar, label: "Publish Event Page" },
        { icon: Ticket, label: "One-Tap RSVP & Ticket" },
        { icon: ShieldCheck, label: "QR Gate Entrance Scan" }
      ]
    },
    hostel: {
      id: "hostel",
      title: "Iris Hostel",
      category: "HOSTEL MANAGEMENT",
      tagline: "Secure, structured, and strain-free residential campus operations",
      colorFrom: "#0F766E",
      colorTo: "#10B981",
      stats: [
        { value: "100%", label: "Digitized gate passes" },
        { value: "2 hrs", label: "Complaint response" },
        { value: "0", label: "Room allocation errors" }
      ],
      features: [
        {
          icon: Layers,
          title: "Smart Room Allocation",
          description: "An automated inventory allocation system that optimizes double, triple, or single room assignments, strictly matching student preferences with no double-booking errors."
        },
        {
          icon: ShieldCheck,
          title: "Visitor & Gate Pass",
          description: "Streamline student entry and exit controls. Residents request virtual gate passes in-app, which warden dashboards can review, approve, and log instantly."
        },
        {
          icon: MessageSquare,
          title: "Student Complaint Desk",
          description: "A digital helpdesk for lighting, plumbing, or maintenance complaints. Instantly alerts building wardens and keeps students updated with real-time resolution logs."
        },
        {
          icon: FileText,
          title: "Warden Reports",
          description: "Instantly compiles daily night-roll checkouts, ongoing room issues, and guest registers. Eliminates manual reporting work for residential staff completely."
        }
      ],
      helpsParagraph: "For wardens, paper logbooks are replaced by real-time status dashboards showing current visitor densities. For maintenance teams, immediate priority sorting of leakages or electrical faults ensures fast repairs. For students, digitized out-passes make weekend travel home completely effortless.",
      visualFlow: [
        { icon: Layers, label: "Preference Matching" },
        { icon: Smartphone, label: "Request Gate Out-Pass" },
        { icon: Home, label: "Warden Dashboard Appr" }
      ]
    },
    library: {
      id: "library",
      title: "Iris Library Plus",
      category: "SMART LIBRARY",
      tagline: "A next-generation knowledge index bridging physical books and digital portals",
      colorFrom: "#1D4ED8",
      colorTo: "#3B82F6",
      stats: [
        { value: "99%", label: "Digital search speedup" },
        { value: "0", label: "Lost book error rate" },
        { value: "10k+", label: "Digital assets cataloged" }
      ],
      features: [
        {
          icon: Library,
          title: "Book Issue & Return",
          description: "Ditch manual logs. Tap standard RFID card or QR scanner to check books in or out instantly. Systems automate fine calculations and send smart return notifications."
        },
        {
          icon: Compass,
          title: "E-Resource Digital Portal",
          description: "A vast catalog of virtual journals, reference papers, and multimedia assets. Open up safe learning spaces that students can access anywhere, 24/7."
        },
        {
          icon: Calendar,
          title: "Seat Booking System",
          description: "Say goodbye to space disputes. Students can view live occupancy maps of study cubicles or project rooms and book collaborative study slots in seconds."
        },
        {
          icon: Sparkles,
          title: "AI Recommendation Engine",
          description: "Intelligent reading paths tailored to students' enrolled courses and past borrows. Keeps students curious, expanding their research horizons with zero friction."
        }
      ],
      helpsParagraph: "For head librarians, automated stock auditing eliminates hundreds of hours spent on annual inventory counting. For students, booking digital research papers or physical seat allocations is completely fluid. For the institution, resource utilization becomes wholly transparent.",
      visualFlow: [
        { icon: Search, label: "Frictionless AI Search" },
        { icon: Calendar, label: "Reserve Cubicle Seat" },
        { icon: ShieldCheck, label: "RFID Check Out/In" }
      ]
    },
    transport: {
      id: "transport",
      title: "Iris Transport",
      category: "TRANSPORT INTELLIGENCE",
      tagline: "Real-time fleet tracking and safety assurance across every transit route",
      colorFrom: "#0033A0",
      colorTo: "#004BDB",
      stats: [
        { value: "0 min", label: "Estimation mistakes" },
        { value: "100%", label: "Verified driver logs" },
        { value: "98%", label: "Transit route safety" }
      ],
      features: [
        {
          icon: Activity,
          title: "Live GPS Bus Tracking",
          description: "Parents and students witness live bus locations on interactive vector maps. Never wait in structural rain or heat with real-time ETA countdowns."
        },
        {
          icon: Layers,
          title: "Route & Stop Management",
          description: "Allows transport admins to instantly scale routes, adjust stops for traffic, and re-allocate buses to high-density areas with simple drag-drop tools."
        },
        {
          icon: Bell,
          title: "Geofenced Arrival Alerts",
          description: "Geofenced notification systems that trigger SMS or app pushes when buses enter a customized radius. Ensures absolute safety throughout daily commutes."
        },
        {
          icon: FileText,
          title: "Driver & Trip Logs",
          description: "Track driving speeds, fuel efficiency, shift durations, and route compliance. Empowers transport directors to maintain high safety levels and minimal wastage."
        }
      ],
      helpsParagraph: "For fleet operators, automated route layouts optimization cuts overall fuel consumption. For drivers, voice-guided routes guarantee immediate route alignment. For anxious parents, precise ETA check-pings offer ultimate security for their children's safety.",
      visualFlow: [
        { icon: Activity, label: "GPS Fleet ping" },
        { icon: Bell, label: "Geofenced SMS Alert" },
        { icon: Truck, label: "Safe Right-On-Time pickup" }
      ]
    },
    gate: {
      id: "gate",
      title: "IRIS Gate",
      category: "ENTRY & SECURITY",
      tagline: "Fortress-grade boundary protection through swift biometric and QR audits",
      colorFrom: "#059669",
      colorTo: "#10B981",
      stats: [
        { value: "0.8s", label: "Check-in audit speed" },
        { value: "100%", label: "Accurate visitor logs" },
        { value: "0", label: "Unauthorized entry events" }
      ],
      features: [
        {
          icon: Shield,
          title: "Biometric & QR Entry",
          description: "Verify credentials in under a second. Highly optimized code allows high throughput during morning rush hours while maintaining severe check thresholds."
        },
        {
          icon: FileText,
          title: "In/Out Time Logging",
          description: "Eliminates physical attendance logbooks. Tracks timing metrics instantly onto cloud databases for active student and employee payroll tracking."
        },
        {
          icon: User,
          title: "Visitor Digital Register",
          description: "Guests sign pre-registration invites or register live via simplified kiosk screens. Drastically increases front-gate organization and logs ID scans securely."
        },
        {
          icon: Bell,
          title: "Security Incident Alerting",
          description: "Front-desk officers can sound silent panic alarms, send instant notifications to warden teams, or report secure physical breaches directly from safety kiosks."
        }
      ],
      helpsParagraph: "For directors, the entire campus perimeter becomes fully digitized, safeguarding students from unscheduled trespassers. For security details, scanning credentials manually is entirely automated. For guests, dynamic pre-invitations save minutes of queue registration times.",
      visualFlow: [
        { icon: Smartphone, label: "Guest Pre-invite QR" },
        { icon: Shield, label: "RFID/Biometric Check" },
        { icon: CheckCircle, label: "Logged In-Out Entry" }
      ]
    },
    dash: {
      id: "dash",
      title: "Director Dashboard",
      category: "ANALYTICS & CONTROL",
      tagline: "Executive bird's eye view mapping institutional health and performance trends",
      colorFrom: "#7C3AED",
      colorTo: "#A78BFA",
      stats: [
        { value: "24/7", label: "Active metric KPIs" },
        { value: "95%", label: "Financial forecasting" },
        { value: "100%", label: "Real-time control" }
      ],
      features: [
        {
          icon: Eye,
          title: "Live Attendance Tracking",
          description: "Track macro-attendance percentages across all faculties on a single heat-map. Instantly identify and support struggling classes."
        },
        {
          icon: DollarSign,
          title: "Real-Time Fee Revenues",
          description: "Instantly monitor cash flow indices, pending allocations, and completed fee transactions with beautiful, auto-updating financial charts."
        },
        {
          icon: Activity,
          title: "Campus Utilization Maps",
          description: "Understand how your campus facilities are being used. High-fidelity graphs show peak crowds in canteen areas, gyms, and computer labs."
        },
        {
          icon: Bell,
          title: "Anomalies Warning System",
          description: "Receive immediate warning pings if attendance drops below safety thresholds or if security gates detect atypical off-hour entrance logs."
        },
        {
          icon: FileText,
          title: "Weekly PDF compilations",
          description: "Receive comprehensive management reviews in your inbox every Monday. High-quality structured metric compilations sent automatically with no manual compilation."
        },
        {
          icon: Sparkles,
          title: "AI Predictive Engine",
          description: "Leverage advanced analytics to forecast dropout rates, next-term course preferences, and seasonal resource requirements for smarter budget management."
        }
      ],
      helpsParagraph: "For campus trustees, precise financial forecasts allow long-term growth investments with absolute clarity. For academic deans, live attendance pings allow direct academic support. For operations, resource-utilization data stops wasteful spending before it accumulates.",
      visualFlow: [
        { icon: BarChart, label: "Aggregate Big Data" },
        { icon: Sparkles, label: "AI Prediction Model" },
        { icon: Award, label: "Decisive Executive Action" }
      ]
    },
    ai: {
      id: "ai",
      title: "Iris AI Chatbot",
      category: "AI ASSISTANT",
      tagline: "Always-on conversational concierge driving instantly available campus guidance",
      colorFrom: "#8A2BE2",
      colorTo: "#C084FC",
      stats: [
        { value: "24/7", label: "Zero wait time" },
        { value: "98%", label: "Question resolve rate" },
        { value: "0", label: "Human staff effort required" }
      ],
      features: [
        {
          icon: MessageSquare,
          title: "WhatsApp & App Chatbot",
          description: "Engage students on channels they use. A simple dialogue prompt resolves campus questions instantly, without forcing them through bulky interfaces."
        },
        {
          icon: Compass,
          title: "Instant Course & Fee Qs",
          description: "Students ask 'What is my room next period?' or 'Is my fee cleared?', and retrieve secure, real-time lookups instantly from database tables."
        },
        {
          icon: Bell,
          title: "Notifications Dispatcher",
          description: "Automatically sends personalized reminders about exam entries, library due dates, and student events. Keeps campus in harmony."
        },
        {
          icon: Layers,
          title: "Hindi-English Translation",
          description: "Empowers multi-lingual communication. Break down linguistic barriers, ensuring easy access to campus resources for all students and parents."
        },
        {
          icon: Search,
          title: "Broad Semantic Search",
          description: "Enter simple prompts to fetch documents, contact directories, room timetables, or policy circulars with clean semantic intelligence."
        },
        {
          icon: Sparkles,
          title: "Always-On Support",
          description: "Resolve student queries in the middle of the night. Keeps front offices unburdened and reduces incoming simple query traffic by 80%."
        }
      ],
      helpsParagraph: "For IT administrators, automated FAQ integration frees up support desks from answering the same daily scheduling questions. For parents, instant fee verification replies alleviate payment worries. For students, retrieving timetables or report links takes just seconds.",
      visualFlow: [
        { icon: MessageSquare, label: "Student prompts bot" },
        { icon: Sparkles, label: "Gemini Model Parse" },
        { icon: CheckCircle, label: "Instant verified answer" }
      ]
    }
  };

  const raw = db[id];
  if (!raw) return undefined;

  return {
    ...raw,
    icon: iconMap[id] || GraduationCap
  } as ModuleData;
};

// Generic placeholder user icon used as fallback
const User: React.FC<any> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

// ---------------------------------------------------------
// STATIC DATASETS FOR HIGH-FIDELITY INFOGRAPHICS
// ---------------------------------------------------------

const PROCESS_FLOWS: Record<string, { label: string; desc: string; icon: any }[]> = {
  core: [
    { label: "Scan QR", desc: "Student scans location-secured QR code via mobile app", icon: Smartphone },
    { label: "Attendance Marked", desc: "Digital verification with immediate cryptographic logs", icon: CheckCircle },
    { label: "Synced to Dashboard", desc: "Telemetry instantly updates aggregate classroom registries", icon: BarChart },
    { label: "Parent Notified", desc: "Automatic email & push alerts keep guardians in sync", icon: Bell }
  ],
  canteen: [
    { label: "Browse Menu", desc: "Explore live menus, calorie metrics, and nutrient info", icon: Search },
    { label: "Place Order", desc: "Pre-book meal orders securely via integrated smart wallet", icon: CreditCard },
    { label: "Kitchen Notified", desc: "Order details sync instantly with active preparation displays", icon: Coffee },
    { label: "Pickup Alert", desc: "Push notification directs students to priority express lanes", icon: Bell }
  ],
  fity: [
    { label: "Check Availability", desc: "Observe active floor density & machinery vacancies", icon: Search },
    { label: "Book Slot", desc: "Secure preferred personal training hours ahead of time", icon: Calendar },
    { label: "Check-In", desc: "Tap virtual student ID upon physical gym arrival", icon: ShieldCheck },
    { label: "Track Progress", desc: "Log active sets and formulate weekly health scorecards", icon: Award }
  ],
  events: [
    { label: "Discover Event", desc: "Browse beautiful listings and detailed venue specs", icon: Compass },
    { label: "Register", desc: "RSVP with a single tap to secure seat accommodations", icon: CreditCard },
    { label: "Get QR Pass", desc: "Cryptographic entry barcode immediately visible in-app", icon: Ticket },
    { label: "Earn Certificate", desc: "Verifiable digital PDF credentials delivered automatically", icon: Award }
  ],
  hostel: [
    { label: "Student Preference", desc: "Submit residential floor preferences and roommate choices", icon: User },
    { label: "AI Allocation", desc: "Algorithms build optimal placements preventing overlaps", icon: Sparkles },
    { label: "Move In", desc: "Activate digital access passes for safety boundary entry", icon: Home },
    { label: "Raise Complaint", desc: "Log any issues directly to warden's active fix list", icon: MessageSquare }
  ],
  library: [
    { label: "Search Book", desc: "Search unified knowledge indices in under a second", icon: Search },
    { label: "Reserve & Borrow", desc: "Reserve a study cubicle slot or check out physical books", icon: BookOpen },
    { label: "AI Recommendation", desc: "Discover supplementary research reads linked to syllabus", icon: Sparkles },
    { label: "Return & Auto-Fine", desc: "Returns trigger automatic fine updates and digital clearance", icon: RefreshCw }
  ],
  transport: [
    { label: "Live Bus Location", desc: "Trace live bus paths on precise interactive vector maps", icon: Activity },
    { label: "ETA Calculated", desc: "Automated route calculations factor live city street delays", icon: Clock },
    { label: "Parent Alert Sent", desc: "Geofenced SMS notifications alert when bus approaches", icon: Bell },
    { label: "Safe Arrival Logged", desc: "Arrival logged immediately on central campus directory", icon: ShieldCheck }
  ],
  gate: [
    { label: "Biometric/QR Scan", desc: "Credential check completed in under a second at gate", icon: Shield },
    { label: "Entry Logged", desc: "Temporally logs entrance in institutional cloud database", icon: FileText },
    { label: "Real-time Sync", desc: "Active campus directories and attendance indexes update", icon: RefreshCw },
    { label: "Parent/Admin Alert", desc: "Instant security log accessibility for guardians and staff", icon: Eye }
  ],
  dash: [
    { label: "Data Collected", desc: "Harvest logs instantly from every active campus module", icon: Clipboard },
    { label: "AI Analysis", desc: "Identify anomalies & compile predictive resource models", icon: Sparkles },
    { label: "Insight Generated", desc: "Executive metrics synthesize actionable insights", icon: BarChart },
    { label: "Alert Delivered", desc: "High-priority highlights flagged to institutional heads", icon: Bell }
  ],
  ai: [
    { label: "Student Query", desc: "Ask specific questions regarding coursework, rooms, or bills", icon: MessageSquare },
    { label: "AI Processing", desc: "Model parses natural language to query backends", icon: Sparkles },
    { label: "Cross-Module Search", desc: "Checks secure records across connected directories", icon: Search },
    { label: "Instant Answer", desc: "Get comprehensive response delivered straight to device", icon: CheckCircle }
  ]
};

const moduleCompareData: Record<string, { before: string[]; after: string[] }> = {
  core: {
    before: [
      "Heavy physical attendance logs and clumsy manual Excel sheets",
      "Prone to proxy check-ins and untracked class cuts",
      "Endless parent phone queries regarding academic status",
      "Manual monthly billing reconciliation prone to delays"
    ],
    after: [
      "Instant, sub-second biometric and QR auto-marking",
      "100% tamper-proof logs synchronized to real-time maps",
      "Parents instantly informed of attendance updates via app",
      "Automated paperless fee alerts & instant digital receipts"
    ]
  },
  canteen: {
    before: [
      "Incredibly long queues and cash transaction friction",
      "High food ingredient wastage due to unpredictable demand",
      "Manual vendor ledger keeping and disconnected cash registers"
    ],
    after: [
      "Zero queue delays using instant online checkout and pickup",
      "Worry-free pre-ordered meal passes minimizing kitchen waste",
      "Clear live merchant income visualizers and inventory tools"
    ]
  },
  fity: {
    before: [
      "Massive gym overcrowding and unavailable equipment slots",
      "No direct structure to book trainer guidance sessions",
      "Out of order equipment with no maintenance warning status"
    ],
    after: [
      "Intelligent reservation caps ensuring perfect training loads",
      "Fast smartphone trainers scheduler with progress journals",
      "Immediate automated hardware maintenance reporting tickets"
    ]
  },
  events: {
    before: [
      "Tedious long paper sign-up lines at campus student booths",
      "Chaotic excel spreadsheets and lost attendee shift sheets",
      "Scattered photos and delayed certificate printings"
    ],
    after: [
      "Fast, paperless graphic digital tickers with QR scanners",
      "Unified shifts scheduling app of student staff rosters",
      "AI face-matching gallery with immediate digital certificate dispatch"
    ]
  },
  hostel: {
    before: [
      "Unfair and error-prone room placement spreadsheets",
      "Dreaded paper outpass request files and slow approvals",
      "Unheard plumbing leaks or electrical defects in rooms"
    ],
    after: [
      "Automated preference conflict-free matching allocations",
      "Instant push gatepass requests reviewed by wardens on app",
      "Fully tracked 24/7 digital building care repair desks"
    ]
  },
  library: {
    before: [
      "Tedious physical ledger stamp cards and lost book risk",
      "Fully occupied study cubicles with no digital seat checks",
      "No direct way to search reference journals at night"
    ],
    after: [
      "Sub-second checkouts/returns utilizing standard RFID taps",
      "Dynamic seat booking maps of collaborative quiet zones",
      "Always available digital library portals and customized AI reads"
    ]
  },
  transport: {
    before: [
      "Anxious parents guessing bus timings in severe weather",
      "Inefficient routes and difficult driver compliance logs",
      "Lost communication if breakdowns occur along routes"
    ],
    after: [
      "Interactive instant bus tracking on maps with ETA counters",
      "Automated fuel and route layout optimizations",
      "Instant panic geofence pushes if delays are detected"
    ]
  },
  gate: {
    before: [
      "Vulnerable, unlogged physical paper registers at entry",
      "Extremely slow verification times for peak rush hour slots",
      "Zero notice warnings to wardens of late guest entrance logs"
    ],
    after: [
      "100% complete digital records with swipe checkouts",
      "Sub-second verification scans via virtual security badges",
      "Instant notifications sent to staff on secure incidents"
    ]
  },
  dash: {
    before: [
      "Insane administrative delays gathering department analytics",
      "Deafening lack of real-time warning indicators",
      "Educated guesses for resource requirements & budgets"
    ],
    after: [
      "Auto-compiled weekly reviews sent directly on Mondays",
      "Active telemetry across all operational fields",
      "AI predictions planning terms, classes, & inventory bounds"
    ]
  },
  ai: {
    before: [
      "Overloaded phone lines answering repeated student FAQs",
      "Delays finding details on exam venues or clear receipts",
      "Zero administrative aid for students during off-hours"
    ],
    after: [
      "Frictionless conversational chatbot dealing with 95% of queries",
      "Instant personalized database student details lookups",
      "24/7 semantic system helping students all night long"
    ]
  }
};

const CONNECTED_MAP: Record<string, { name: string; icon: any; color: string }[]> = {
  core: [
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" },
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" },
    { name: "Iris Library Plus", icon: BookOpen, color: "#10B981" },
    { name: "IRIS Gate", icon: ShieldCheck, color: "#059669" }
  ],
  canteen: [
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" },
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" }
  ],
  fity: [
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" }
  ],
  events: [
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" }
  ],
  hostel: [
    { name: "IRIS Gate", icon: ShieldCheck, color: "#059669" },
    { name: "Iris Transport", icon: Truck, color: "#004BDB" },
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" }
  ],
  library: [
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "Iris AI Chatbot", icon: Bot, color: "#C084FC" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" }
  ],
  transport: [
    { name: "IRIS Gate", icon: ShieldCheck, color: "#059669" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" },
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" }
  ],
  gate: [
    { name: "Iris Hostel", icon: Home, color: "#10B981" },
    { name: "Iris Transport", icon: Truck, color: "#004BDB" },
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "Director Dashboard", icon: BarChart, color: "#EAB308" }
  ],
  dash: [
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "IRIS Gate", icon: ShieldCheck, color: "#059669" },
    { name: "Iris Canteen", icon: Coffee, color: "#EAB308" },
    { name: "Iris Transport", icon: Truck, color: "#004BDB" }
  ],
  ai: [
    { name: "IRIS Campus Core", icon: GraduationCap, color: "#8A2BE2" },
    { name: "Iris Canteen", icon: Coffee, color: "#EAB308" },
    { name: "Iris Events", icon: Ticket, color: "#F59E0B" },
    { name: "Iris Library Plus", icon: BookOpen, color: "#3B82F6" }
  ]
};

const orbitStyles = `
@keyframes orbit-wheel {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes orbit-wheel-counter {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}
`;

// ---------------------------------------------------------
// REUSABLE SUB-COMPONENTS
// ---------------------------------------------------------

const ProcessFlowDiagram: React.FC<{ moduleId: string; colorFrom: string; colorTo: string }> = ({ moduleId, colorFrom, colorTo }) => {
  const steps = PROCESS_FLOW_SAMPLES(moduleId);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.2, rootMargin: "-100px" });

    observer.observe(el);
    return () => {
      try { observer.unobserve(el); } catch (e) {}
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full border border-white/8 rounded-3xl bg-[#090117]/85 p-6 md:p-10 mb-10 overflow-hidden relative shadow-xl">
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${colorTo}, transparent 70%)`
        }}
      />
      <h3 className="text-center font-orbitron font-bold text-xs uppercase text-gray-400 tracking-[0.25em] mb-10 select-none">
        Module Core Process Flow
      </h3>

      {/* Desktop horizontal flow with animated SVG connectors */}
      <div className="hidden md:flex items-start justify-between relative max-w-5xl mx-auto px-6 py-4">
        {steps.map((step, idx) => {
          const StepIcon = step.icon;
          const isLast = idx === steps.length - 1;
          const delayShow = idx * 200; // sequential step delay
          const lineDelay = delayShow + 350; // connectors grow afterwards

          return (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center text-center flex-1 z-10">
                {/* Visual Circle Node */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, y: 20 }}
                  animate={isInView ? { opacity: 1, scale: [0.7, 1.1, 1], y: 0 } : {}}
                  transition={{ duration: 0.6, delay: delayShow / 1000, ease: "easeOut" }}
                  className="w-[60px] h-[60px] rounded-full flex items-center justify-center text-white relative mb-4 z-10"
                  style={{
                    background: `linear-gradient(135deg, ${colorFrom}, ${colorTo})`,
                    boxShadow: isInView ? `0 0 15px ${colorTo}50` : "none"
                  }}
                >
                  <StepIcon className="w-6 h-6" />
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[9px] font-mono font-bold text-white">
                    {idx + 1}
                  </div>
                </motion.div>

                {/* Info Text Block */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: (delayShow + 150) / 1000 }}
                  className="max-w-[170px]"
                >
                  <h4 className="text-xs font-bold font-sans text-white mb-1.5 uppercase tracking-wide">
                    {step.label}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              </div>

              {/* Connecting line */}
              {!isLast && (
                <div className="flex-1 flex items-center justify-center h-[60px] relative z-0">
                  <svg className="w-full h-4 text-white/10" viewBox="0 0 120 20" preserveAspectRatio="none">
                    <motion.path 
                      initial={{ strokeDashoffset: 120 }}
                      animate={isInView ? { strokeDashoffset: 0 } : {}}
                      transition={{ delay: lineDelay / 1000, duration: 0.4, ease: "easeInOut" }}
                      stroke={colorTo} 
                      strokeWidth="2.5"
                      strokeDasharray="120"
                      strokeLinecap="round"
                      d="M 10 10 L 110 10"
                      fill="none"
                    />
                    <path d="M 105 5 L 115 10 L 105 15" stroke={colorTo} strokeWidth="2.2" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile vertical stack layout with downward arrows */}
      <div className="flex md:hidden flex-col items-center gap-4 py-2">
        {steps.map((step, idx) => {
          const StepIcon = step.icon;
          const isLast = idx === steps.length - 1;
          const delayShow = idx * 150;

          return (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, y: 15 }}
                  animate={isInView ? { opacity: 1, scale: [0.7, 1.1, 1], y: 0 } : {}}
                  transition={{ duration: 0.5, delay: delayShow / 1000 }}
                  className="w-[50px] h-[50px] rounded-full flex items-center justify-center text-white relative mb-2"
                  style={{
                    background: `linear-gradient(135deg, ${colorFrom}, ${colorTo})`,
                    boxShadow: isInView ? `0 0 10px ${colorTo}40` : "none"
                  }}
                >
                  <StepIcon className="w-5 h-5" />
                  <div className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-[8px] font-mono font-bold text-white">
                    {idx + 1}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: (delayShow + 100) / 1000 }}
                  className="max-w-[280px]"
                >
                  <h4 className="text-xs font-semibold font-sans text-white uppercase tracking-wider mb-0.5">
                    {step.label}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-sans leading-relaxed px-4">
                    {step.desc}
                  </p>
                </motion.div>
              </div>

              {!isLast && (
                <div className="py-1">
                  <ArrowDown className="w-4 h-4" style={{ color: colorTo }} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const BeforeAfterComparison: React.FC<{ moduleId: string; colorFrom: string; colorTo: string }> = ({ moduleId, colorFrom, colorTo }) => {
  const comp = moduleCompareData[moduleId] || moduleCompareData.core;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.2, rootMargin: "-100px" });

    observer.observe(el);
    return () => {
      try { observer.unobserve(el); } catch (e) {}
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4 mb-10 relative overflow-hidden">
      
      {/* LEFT — WITHOUT IRIS 365 */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/2 backdrop-blur-md flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-red-500/80">
              <X className="w-5 h-5" />
            </div>
            <h3 className="text-base font-orbitron font-extrabold text-white/50 tracking-wider uppercase select-none">
              Without IRIS 365
            </h3>
          </div>
          <div className="space-y-4 text-left">
            {comp.before.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-red-500/80 mt-0.5 select-none shrink-0 font-bold">✗</span>
                <p className="text-xs font-sans text-white/50 leading-relaxed font-light">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-white/5 pt-4 text-left">
          <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase font-bold">
            Legacy Operational Vulnerabilities
          </span>
        </div>
      </motion.div>

      {/* Middle Vertical grow line (desktop only) */}
      <div className="absolute left-1/2 top-4 bottom-4 w-[1px] hidden md:block pointer-events-none">
        <motion.div 
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="w-full h-full origin-top font-bold"
          style={{
            background: `linear-gradient(to bottom, transparent, ${colorTo}, transparent)`
          }}
        />
      </div>

      {/* RIGHT — WITH IRIS 365 */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="p-6 md:p-8 rounded-2xl border flex flex-col justify-between relative overflow-hidden"
        style={{
          borderColor: `${colorTo}30`,
          background: `linear-gradient(135deg, ${colorFrom}15, ${colorTo}08)`,
          boxShadow: isInView ? `0 4px 30px ${colorTo}05` : "none"
        }}
      >
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            background: `radial-gradient(circle at 90% 10%, ${colorTo}, transparent 55%)`
          }}
        />
        <div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center text-emerald-400"
              style={{
                background: `linear-gradient(135deg, ${colorFrom}30, ${colorTo}50)`,
                border: `1px solid ${colorTo}30`
              }}
            >
              <Check className="w-5 h-5" />
            </div>
            <h3 className="text-base font-orbitron font-extrabold tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-white/90 select-none">
              With IRIS 365
            </h3>
          </div>
          <div className="space-y-4 relative z-10 text-left">
            {comp.after.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-emerald-400 mt-0.5 select-none shrink-0 font-extrabold">✓</span>
                <p className="text-xs font-sans text-white leading-relaxed font-normal">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-white/5 pt-4 relative z-10 text-left">
          <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold" style={{ color: colorTo }}>
            Streamlined Campus Intelligence
          </span>
        </div>
      </motion.div>

    </div>
  );
};

const EcosystemConnectionWheel: React.FC<{ module: ModuleData }> = ({ module }) => {
  const connected = CONNECTED_MAP[module.id] || CONNECTED_MAP.core;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isCurrentlyVisible, setIsCurrentlyVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        setIsCurrentlyVisible(true);
      } else {
        setIsCurrentlyVisible(false);
      }
    }, { threshold: 0.1 });

    observer.observe(el);
    return () => {
      try { observer.unobserve(el); } catch (e) {}
    };
  }, []);

  const playState = isCurrentlyVisible ? "running" : "paused";

  return (
    <div ref={containerRef} className="w-full border border-white/8 rounded-3xl bg-white/2 p-6 md:p-10 text-left mb-10 overflow-hidden relative shadow-lg">
      <style dangerouslySetInnerHTML={{ __html: orbitStyles }} />
      <h3 className="text-center font-orbitron font-bold text-xs uppercase text-gray-500 tracking-[0.25em] mb-12 select-none">
        Ecosystem Connectivity Matrix
      </h3>

      {/* Desktop circular rotating UI */}
      <div className="hidden md:flex flex-col items-center justify-center p-8 min-h-[360px] relative">
        <div className="relative w-[340px] h-[340px] flex items-center justify-center">
          
          {/* Orbital path graphic */}
          <div className="absolute inset-0 border border-dashed border-white/10 rounded-full pointer-events-none" />

          {/* Draw-out SVG lines from center */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-170 -170 340 340">
            {connected.map((item, idx) => {
              const angle = (idx * 360) / connected.length;
              const radian = (angle * Math.PI) / 180;
              const radius = 125;
              const x = radius * Math.cos(radian);
              const y = radius * Math.sin(radian);

              return (
                <motion.line
                  key={idx}
                  x1="0"
                  y1="0"
                  x2={x}
                  y2={y}
                  stroke={module.colorTo}
                  strokeWidth="1.5"
                  strokeDasharray="150"
                  initial={{ strokeDashoffset: 150 }}
                  animate={isInView ? { strokeDashoffset: 0 } : {}}
                  transition={{ delay: 0.8 + idx * 0.1, duration: 0.6, ease: "easeOut" }}
                  className="opacity-40"
                />
              );
            })}
          </svg>

          {/* Orbit rotating circles container */}
          <div 
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              animation: "orbit-wheel 50s linear infinite",
              animationPlayState: playState
            }}
          >
            {connected.map((item, idx) => {
              const angle = (idx * 360) / connected.length;
              const radian = (angle * Math.PI) / 180;
              const radius = 125;
              const x = radius * Math.cos(radian);
              const y = radius * Math.sin(radian);
              const ConnectedIcon = item.icon;

              return (
                <motion.div
                  key={idx}
                  className="absolute w-[44px] h-[44px] rounded-full flex items-center justify-center border bg-[#080216] pointer-events-auto shadow-md"
                  style={{
                    left: `calc(50% + ${x}px - 22px)`,
                    top: `calc(50% + ${y}px - 22px)`,
                    borderColor: `${item.color}45`,
                    boxShadow: `0 0 10px ${item.color}20`
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + idx * 0.1, duration: 0.5, ease: "easeOut" }}
                >
                  {/* Keep icon right side up with counter rotation */}
                  <div 
                    className="w-full h-full flex items-center justify-center text-white"
                    style={{
                      animation: "orbit-wheel-counter 50s linear infinite",
                      animationPlayState: playState
                    }}
                  >
                    <ConnectedIcon className="w-4.5 h-4.5" style={{ color: item.color }} />
                  </div>

                  {/* Hover item names tooltip */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/85 text-[10px] font-semibold text-white/90 px-2.5 py-1 rounded border border-white/10 select-none opacity-0 hover:opacity-100 transition-opacity pointer-events-none md:pointer-events-auto">
                    {item.name}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Large Center active module node */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: [0, 1.15, 1] } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-[84px] h-[84px] rounded-full flex items-center justify-center border z-10 relative bg-[#090117] shadow-2xl"
            style={{
              borderColor: `${module.colorTo}50`,
              boxShadow: `0 0 25px ${module.colorTo}30`
            }}
          >
            <div 
              className="absolute inset-[3px] rounded-full flex items-center justify-center text-white"
              style={{
                background: `linear-gradient(135deg, ${module.colorFrom}30, ${module.colorTo}50)`
              }}
            >
              <module.icon className="w-8 h-8" style={{ color: module.colorTo }} />
            </div>
            
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-emerald-400 text-[8px] font-mono uppercase tracking-widest font-extrabold px-1.5 py-0.5 rounded-full border border-emerald-500/10">
              Active
            </div>
          </motion.div>

        </div>
      </div>

      {/* Mobile simplified list representation */}
      <div className="flex md:hidden flex-col gap-4 mt-2">
        {connected.map((item, idx) => {
          const ConnectedIcon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              className="flex items-center gap-4 p-3 rounded-xl border border-white/5 bg-white/2"
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{
                  background: `linear-gradient(135deg, ${item.color}20, ${item.color}40)`,
                  border: `1px solid ${item.color}20`
                }}
              >
                <ConnectedIcon className="w-4.5 h-4.5" style={{ color: item.color }} />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-xs font-semibold font-sans text-white">
                  {item.name}
                </h4>
                <p className="text-[9px] text-gray-400 font-mono tracking-wider uppercase font-light">
                  Bi-Directional Automated Flow
                </p>
              </div>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};

const StatCounterItem: React.FC<{
  value: string;
  label: string;
  color: string;
  delay: number;
  trigger: boolean;
}> = ({ value, label, color, delay, trigger }) => {
  const [displayValue, setDisplayValue] = useState("");
  const [hasFinished, setHasFinished] = useState(false);

  useEffect(() => {
    if (!trigger) return;

    const numericRegex = /^([0-9.]+)(.*)$/;
    const match = value.match(numericRegex);

    if (match) {
      const targetNum = parseFloat(match[1]);
      const suffix = match[2];
      const duration = 1200; // ms
      let startTime: number | null = null;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // easeOutCubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = targetNum * easeProgress;
        
        const hasDecimals = value.includes(".");
        const formattedVal = hasDecimals ? currentVal.toFixed(1) : Math.floor(currentVal).toString();

        setDisplayValue(formattedVal + suffix);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
          setHasFinished(true);
        }
      };

      const timer = setTimeout(() => {
        requestAnimationFrame(step);
      }, delay);

      return () => clearTimeout(timer);
    } else {
      // Typewriter-style reveal for text stats
      let currentIndex = 0;
      const letters = value.split("");
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          if (currentIndex < letters.length) {
            setDisplayValue(prev => prev + letters[currentIndex]);
            currentIndex++;
          } else {
            clearInterval(interval);
            setHasFinished(true);
          }
        }, 35);
        return () => clearInterval(interval);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [trigger, value, delay]);

  return (
    <motion.div
      animate={hasFinished ? { scale: [1, 1.08, 1] } : {}}
      transition={{ duration: 0.15 }}
      className="flex flex-col items-center justify-center text-center p-4 min-w-[130px] flex-1 first:border-0"
    >
      <div 
        className="text-2xl md:text-3xl font-extrabold font-orbitron tracking-tight mb-2 uppercase select-none"
        style={{ color }}
      >
        {displayValue || "0"}
      </div>
      <div className="text-[11px] md:text-xs text-gray-400 font-sans tracking-wide">
        {label}
      </div>
    </motion.div>
  );
};

const StatCounterBand: React.FC<{ moduleId: string; colorFrom: string; colorTo: string }> = ({ moduleId, colorFrom, colorTo }) => {
  const stats = [
    ...(moduleId === "core" ? [
      { value: "80%", label: "Time Saved on Attendance" },
      { value: "60%", label: "Drop in Fee Queries" },
      { value: "100%", label: "Real-Time Sync Speed" }
    ] : moduleId === "canteen" ? [
      { value: "70%", label: "Reduction in Queue Time" },
      { value: "3x", label: "Faster Ordering Cycles" },
      { value: "40%", label: "Waste Reduction Impact" }
    ] : moduleId === "fity" ? [
      { value: "0", label: "Double Bookings Errors" },
      { value: "45%", label: "Facility Utilization" },
      { value: "98%", label: "Safety Audit Compliance" }
    ] : moduleId === "events" ? [
      { value: "2x", label: "Student Registrations" },
      { value: "100%", label: "Digital Ticket Delivery" },
      { value: "Instant", label: "Certificate Issuance" }
    ] : moduleId === "hostel" ? [
      { value: "90%", label: "Allocation Automation Speed" },
      { value: "2 hrs", label: "Maintenance Turnaround" },
      { value: "24/7", label: "Guest Logging Support" }
    ] : moduleId === "library" ? [
      { value: "99%", label: "Digital Search Speedup" },
      { value: "Zero", label: "Stock Book Inventory Loss" },
      { value: "10k+", label: "Digital Catalog Assets" }
    ] : moduleId === "transport" ? [
      { value: "Real-time", label: "GPS Tracking Frequency" },
      { value: "Instant", label: "Arrival Alert Deliveries" },
      { value: "15%", label: "Fleet Fuel Optimizations" }
    ] : moduleId === "gate" ? [
      { value: "0.8s", label: "Badge Authentication Time" },
      { value: "100%", label: "Digital Visitor Tracking" },
      { value: "Zero", label: "Border Trait Vulnerabilities" }
    ] : moduleId === "dash" ? [
      { value: "360°", label: "Whole Campus Telemetry" },
      { value: "Weekly", label: "Email Metric Distributions" },
      { value: "AI-Powered", label: "Decision Insights Forecasting" }
    ] : [
      { value: "24/7", label: "Instant User Availability" },
      { value: "2 Languages", label: "Supported Localization (Eng/Hin)" },
      { value: "Instant", label: "Cross-Database Searches" }
    ])
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTrigger(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.1 });

    observer.observe(el);
    return () => {
      try { observer.unobserve(el); } catch (e) {}
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-full border border-white/8 rounded-3xl bg-black/40 backdrop-blur-xl p-6 md:p-8 mb-10 overflow-hidden relative select-none"
    >
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          background: `linear-gradient(90deg, ${colorFrom}, ${colorTo})`
        }}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
        {stats.map((stat, idx) => (
          <StatCounterItem
            key={idx}
            value={stat.value}
            label={stat.label}
            color={colorTo}
            delay={idx * 200}
            trigger={trigger}
          />
        ))}
      </div>
    </div>
  );
};

// Process flow items mapper
const PROCESS_FLOW_SAMPLES = (modId: string) => {
  return PROCESS_FLOWS[modId] || PROCESS_FLOWS.core;
};

// ---------------------------------------------------------
// MAIN PAGE VIEW COMPONENT
// ---------------------------------------------------------

export const ModuleDetailPage: React.FC<ModuleDetailPageProps> = ({ module, onBack, onRequestDemo }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [module.id]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={`w-full min-h-screen pt-[110px] pb-10 px-4 md:px-12 xl:px-20 text-left relative z-25 transition-colors duration-500 overflow-hidden ${
        isDarkMode 
          ? "bg-[#070114]/50 backdrop-blur-md text-white" 
          : "bg-[#f8fafc] text-indigo-950"
      }`}
    >
      {/* Background radial highlight matching the module's accent color */}
      <div 
        className="absolute inset-x-0 top-0 h-[600px] pointer-events-none opacity-20 blur-[150px] transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 50% 25%, ${module.colorFrom}, transparent 60%)`
        }}
      />

      <div className="max-w-[1200px] mx-auto mt-6 relative z-30">

        {/* SECTION 1 — HERO BANNER */}
        <div className="w-full border border-white/10 rounded-3xl bg-black/40 backdrop-blur-xl p-6 md:p-12 relative overflow-hidden mb-10 shadow-2xl">
          <div 
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${module.colorFrom}, ${module.colorTo})`
            }}
          />
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-30"
            style={{ background: `radial-gradient(circle, ${module.colorTo} 0%, transparent 70%)` }}
          />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
            <div className="space-y-4 max-w-2xl">
              {/* Category Pill */}
              <span 
                className="inline-flex items-center px-3 py-1 rounded-full font-mono text-[10px] tracking-widest font-extrabold uppercase border text-white/95"
                style={{
                  borderColor: `${module.colorTo}45`,
                  backgroundColor: `${module.colorFrom}15`
                }}
              >
                {module.category}
              </span>

              {/* Module Name & Icon with 3D Flip in page load */}
              <div className="flex items-center gap-4">
                <motion.div 
                  initial={{ rotateY: 180, scale: 0.5, opacity: 0 }}
                  animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 100, duration: 0.8 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center border text-white shadow-lg shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${module.colorFrom}, ${module.colorTo})`,
                    borderColor: `${module.colorTo}40`
                  }}
                >
                  <module.icon className="w-8 h-8" />
                </motion.div>
                <h1 className="text-2xl md:text-4xl font-black font-orbitron text-white tracking-wide uppercase leading-tight select-none">
                  {module.title.split(" ").map((word, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                      className="inline-block mr-2"
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>
              </div>

              {/* Tagline */}
              <p className="text-base md:text-lg text-gray-300 font-sans italic font-light leading-relaxed text-left">
                "{module.tagline}"
              </p>
            </div>

            {/* Impact stats with spring overshoot */}
            <div className="grid grid-cols-3 md:flex md:flex-col gap-4 md:gap-3 justify-between border-t border-white/8 pt-6 md:pt-0 md:border-t-0 md:border-l md:pl-8 border-dashed border-white/20 min-w-[200px]">
              {module.stats.map((st, i) => (
                <motion.div 
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.2, 1], opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className="text-left space-y-1"
                >
                  <div 
                    className="text-lg md:text-xl font-bold font-orbitron"
                    style={{ color: module.colorTo }}
                  >
                    {st.value}
                  </div>
                  <div className="text-[10px] font-medium font-sans text-gray-400 leading-snug">
                    {st.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* NEW INFOGRAPHIC 1: PROCESS FLOW DIAGRAM */}
        <ProcessFlowDiagram 
          moduleId={module.id} 
          colorFrom={module.colorFrom} 
          colorTo={module.colorTo} 
        />

        {/* SECTION 2 — "WHAT THIS MODULE OFFERS" with Alternating SLIDE IN animations */}
        <div className="mb-10 text-left">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5" style={{ color: module.colorTo }} />
            <h2 className="text-lg md:text-xl font-bold font-orbitron text-white tracking-widest uppercase">
              What This Module Offers
            </h2>
          </div>

          <div className={`grid grid-cols-1 ${module.features.length <= 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"} gap-5`}>
            {module.features.map((feat, index) => {
              const FeatIcon = feat.icon;
              const isOdd = index % 2 !== 0;

              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: isOdd ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-white/8 bg-white/2 hover:bg-white/5 hover:border-white/12 transition-all group duration-300 relative overflow-hidden"
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 10% 10%, ${module.colorTo}, transparent 50%)`
                    }}
                  />
                  
                  <div className="space-y-4">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{
                        background: `linear-gradient(135deg, ${module.colorFrom}30, ${module.colorTo}50)`,
                        border: `1px solid ${module.colorTo}30`
                      }}
                    >
                      <FeatIcon className="w-5 h-5" style={{ color: module.colorTo }} />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold font-sans text-white group-hover:text-purple-300 transition-colors">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed font-light">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3 — "HOW THIS HELPS YOUR INSTITUTION" */}
        <div className="w-full border border-white/8 rounded-3xl bg-[#090117]/80 backdrop-blur-md p-6 md:p-10 text-left relative overflow-hidden mb-10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] font-extrabold font-mono text-purple-400 uppercase">
              Operational Impact
            </span>
            <h3 className="text-lg md:text-xl font-bold font-orbitron text-white uppercase">
              How This Helps Your Institution
            </h3>
            
            {/* Dynamic left-to-right wipe mask effect using clipPath */}
            <motion.p 
              initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              whileInView={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="text-sm md:text-base text-gray-300 font-sans font-light leading-relaxed max-w-4xl"
            >
              {module.helpsParagraph}
            </motion.p>
          </div>
        </div>

        {/* NEW INFOGRAPHIC 2: BEFORE vs AFTER SPLIT COMPARISON */}
        <BeforeAfterComparison 
          moduleId={module.id} 
          colorFrom={module.colorFrom} 
          colorTo={module.colorTo} 
        />

        {/* NEW INFOGRAPHIC 3: ECOSYSTEM CONNECTION WHEEL */}
        <EcosystemConnectionWheel module={module} />

        {/* NEW INFOGRAPHIC 4: STAT COUNTER BAND */}
        <StatCounterBand 
          moduleId={module.id} 
          colorFrom={module.colorFrom} 
          colorTo={module.colorTo} 
        />

        {/* SECTION 5 — CTA STRIP */}
        <div className="w-full border border-[#8A2BE2]/20 rounded-3xl bg-[#090117]/60 backdrop-blur-xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{
              background: `linear-gradient(135deg, ${module.colorFrom}, ${module.colorTo})`
            }}
          />
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[100px] opacity-25 pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${module.colorTo} 0%, transparent 70%)`
            }}
          />

          <div className="space-y-6 relative z-10 max-w-2xl mx-auto">
            <h3 className="text-xl md:text-3xl font-extrabold font-orbitron text-white uppercase tracking-wide">
              Ready to bring {module.title} to your campus?
            </h3>
            <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed font-light">
              Available in IRIS Campus, IRIS University & IRIS Enterprise plans. Experience immediate, zero-friction campus deployments customized to your institution's workloads.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <button
                onClick={onRequestDemo}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5B14B7] to-[#8A2BE2] hover:brightness-110 text-white font-orbitron text-xs uppercase tracking-wider font-extrabold transition-all cursor-pointer shadow-lg shadow-purple-950/45"
              >
                Request a Demo
              </button>
              
              <button
                onClick={onBack}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/8 bg-white/4 hover:bg-white/10 hover:border-white/15 text-white font-sans text-xs font-bold tracking-wide cursor-pointer transition-colors"
              >
                View All Modules
              </button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
