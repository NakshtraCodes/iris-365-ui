export interface EventItem {
  id: string;
  title: string;
  timeStr: string;
  dateStr: string;
  venue: string;
  category: "Technical" | "Cultural" | "Sports" | "Workshop" | "Seminar" | "Social";
  emoji: string;
  friends: string[];
  seatsLeft: number;
  registered: boolean;
  ended?: boolean;
}

export interface NoticeItem {
  id: string;
  category: "Important" | "General" | "Info";
  title: string;
  body: string;
  date: string;
  isNew: boolean;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  branch: string;
  eventsCount: number;
  points: number;
  badge?: string;
  isLoggedUser?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
  emoji: string;
  photoCount: number;
  category: "Technovation" | "Cultural" | "Sports" | "Workshops";
  gradient: string;
}

export const initialEventItems: EventItem[] = [
  {
    id: "ev-1",
    title: "Technovation 2026 — Hackathon",
    timeStr: "20 Jun 9:00 AM",
    dateStr: "2026-06-20",
    venue: "Main Auditorium",
    category: "Technical",
    emoji: "🏆",
    friends: ["Arjun", "Rohit"],
    seatsLeft: 18,
    registered: true
  },
  {
    id: "ev-2",
    title: "Photography Workshop",
    timeStr: "15 Jun 2:00 PM",
    dateStr: "2026-06-15",
    venue: "Media Lab",
    category: "Workshop",
    emoji: "📷",
    friends: ["Priya"],
    seatsLeft: 24,
    registered: true
  },
  {
    id: "ev-3",
    title: "Alumni Talk — AI & Careers",
    timeStr: "12 Jun 11:00 AM",
    dateStr: "2026-06-12",
    venue: "Seminar Hall B",
    category: "Seminar",
    emoji: "🎤",
    friends: [],
    seatsLeft: 45,
    registered: true,
    ended: true
  },
  {
    id: "ev-4",
    title: "Web Dev Bootcamp",
    timeStr: "18 Jun 10:00 AM",
    dateStr: "2026-06-18",
    venue: "CS Lab 3",
    category: "Workshop",
    emoji: "💻",
    friends: ["Arjun"],
    seatsLeft: 12,
    registered: false
  },
  {
    id: "ev-5",
    title: "Freshers Cultural Night",
    timeStr: "25 Jun 6:00 PM",
    dateStr: "2026-06-25",
    venue: "Open Amphitheatre",
    category: "Cultural",
    emoji: "🎭",
    friends: ["Rohit", "Priya", "Karan"],
    seatsLeft: 80,
    registered: false
  },
  {
    id: "ev-6",
    title: "Inter-College Cricket",
    timeStr: "22 Jun 8:00 AM",
    dateStr: "2026-06-22",
    venue: "Sports Ground",
    category: "Sports",
    emoji: "🏏",
    friends: [],
    seatsLeft: 4,
    registered: false
  },
  {
    id: "ev-7",
    title: "Data Science Seminar",
    timeStr: "22 Jun 3:00 PM",
    dateStr: "2026-06-22",
    venue: "Seminar Hall A",
    category: "Seminar",
    emoji: "📊",
    friends: ["Arjun"],
    seatsLeft: 38,
    registered: false
  },
  {
    id: "ev-8",
    title: "Yoga & Wellness Session",
    timeStr: "14 Jun 7:00 AM",
    dateStr: "2026-06-14",
    venue: "FitZone",
    category: "Social",
    emoji: "🧘",
    friends: [],
    seatsLeft: 20,
    registered: false
  },
  {
    id: "ev-9",
    title: "Debate Competition",
    timeStr: "16 Jun 1:00 PM",
    dateStr: "2026-06-16",
    venue: "Room 201",
    category: "Cultural",
    emoji: "🗣",
    friends: ["Priya"],
    seatsLeft: 15,
    registered: false
  },
  {
    id: "ev-10",
    title: "IEEE Tech Talk",
    timeStr: "28 Jun 4:00 PM",
    dateStr: "2026-06-28",
    venue: "Seminar Hall A",
    category: "Technical",
    emoji: "⚡",
    friends: ["Arjun", "Rohit"],
    seatsLeft: 60,
    registered: false
  }
];

export const initialNotices: NoticeItem[] = [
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
];

export const leaderboardUsers: LeaderboardUser[] = [
  { rank: 1, name: "Priya Nair", branch: "CSE", eventsCount: 18, points: 720, badge: "🏆 Champion" },
  { rank: 2, name: "Arjun Mehra", branch: "ECE", eventsCount: 15, points: 610, badge: "⭐ Star" },
  { rank: 3, name: "Karan Singh", branch: "MBA", eventsCount: 14, points: 580, badge: "🔥 Rising" },
  { rank: 4, name: "Anita Sharma", branch: "CSE", eventsCount: 12, points: 490 },
  { rank: 5, name: "Rohit Patel", branch: "ME", eventsCount: 11, points: 420 },
  { rank: 6, name: "Kavita Rao", branch: "CSE", eventsCount: 10, points: 380 },
  { rank: 7, name: "Sunil Kumar", branch: "CSE", eventsCount: 8, points: 340, isLoggedUser: true },
  { rank: 8, name: "Vikram Joshi", branch: "ECE", eventsCount: 8, points: 310 },
  { rank: 9, name: "Meena Gupta", branch: "MBA", eventsCount: 7, points: 280 },
  { rank: 10, name: "Ravi Shankar", branch: "CSE", eventsCount: 7, points: 260 }
];

export const galleryItems: GalleryItem[] = [
  { id: "g-1", title: "Technovation 2025", date: "Nov 2025", emoji: "🏆", photoCount: 48, category: "Technovation", gradient: "from-[#FF8C00] to-[#F59E0B]" },
  { id: "g-2", title: "Freshers Night 2025", date: "Aug 2025", emoji: "🎭", photoCount: 120, category: "Cultural", gradient: "from-[#8A2BE2] to-[#5B14B7]" },
  { id: "g-3", title: "Annual Sports Meet", date: "Oct 2025", emoji: "🏅", photoCount: 86, category: "Sports", gradient: "from-[#10B981] to-[#059669]" },
  { id: "g-4", title: "Photography Contest", date: "Sep 2025", emoji: "📷", photoCount: 32, category: "Workshops", gradient: "from-[#0F766E] to-[#14B8A6]" },
  { id: "g-5", title: "Alumni Meet 2025", date: "Dec 2025", emoji: "🤝", photoCount: 64, category: "Cultural", gradient: "from-[#E31837] to-[#DC2626]" },
  { id: "g-6", title: "Hackathon — CodeStorm", date: "Jan 2026", emoji: "💻", photoCount: 56, category: "Technovation", gradient: "from-[#0033A0] to-[#1D4ED8]" },
  { id: "g-7", title: "Cultural Fest — Rang", date: "Feb 2026", emoji: "🎨", photoCount: 144, category: "Cultural", gradient: "from-[#8A2BE2] to-[#F59E0B]" },
  { id: "g-8", title: "Science Exhibition", date: "Mar 2026", emoji: "🔬", photoCount: 38, category: "Technovation", gradient: "from-[#10B981] to-[#0033A0]" },
  { id: "g-9", title: "Debate Championship", date: "Mar 2026", emoji: "🗣", photoCount: 22, category: "Cultural", gradient: "from-[#E31837] to-[#8A2BE2]" },
  { id: "g-10", title: "Cricket Tournament", date: "Apr 2026", emoji: "🏏", photoCount: 74, category: "Sports", gradient: "from-[#10B981] to-[#14B8A6]" },
  { id: "g-11", title: "AI Workshop", date: "May 2026", emoji: "🤖", photoCount: 28, category: "Workshops", gradient: "from-[#FF8C00] to-[#8A2BE2]" },
  { id: "g-12", title: "Yoga Day 2026", date: "Jun 2026", emoji: "🧘", photoCount: 18, category: "Sports", gradient: "from-[#0F766E] to-[#059669]" }
];
