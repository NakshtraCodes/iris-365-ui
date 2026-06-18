export interface Student {
  id: string;
  name: string;
  role: string;
  email: string;
  department: string;
  gpa: number;
  completedCredits: number;
  avatar?: string;
  checkedIn?: boolean;
}

export interface ClassSchedule {
  id: string;
  subject: string;
  room: string;
  time: string;
  instructor: string;
  day: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: "Meals" | "Snacks" | "Beverages" | "Healthy";
  calories: number;
  protein: number;
  available: number;
}

export interface CanteenOrder {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  timestamp: string;
  status: "Completed" | "Preparing";
  orderNumber: string;
}

export interface FitnessSession {
  id: string;
  activity: string;
  time: string;
  slotsLeft: number;
  trainer: string;
}

export interface GymBooking {
  id: string;
  activity: string;
  time: string;
  trainer: string;
  date: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: "Academic" | "Cultural" | "Sports" | "Tech";
  date: string;
  time: string;
  location: string;
  ticketsTotal: number;
  ticketsSold: number;
  price: number;
  speakers: string[];
}

export interface EventTicket {
  ticketId: string;
  eventTitle: string;
  date: string;
  time: string;
  location: string;
  seat: string;
  holderName: string;
}

export interface HostelRoom {
  roomNumber: string;
  block: string;
  capacity: number;
  occupants: string[];
  status: "Full" | "Available" | "Maintenance";
}

export interface MaintenanceRequest {
  id: string;
  roomNumber: string;
  category: string;
  description: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Pending" | "In Progress" | "Resolved";
  date: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  copiesTotal: number;
  copiesAvailable: number;
  location: string;
}

export interface LibraryBarrow {
  id: string;
  bookTitle: string;
  checkoutDate: string;
  dueDate: string;
  returnDate?: string;
  fine: number;
}

export interface BusRoute {
  id: string;
  routeCode: string;
  name: string;
  stops: string[];
  timing: string;
  driverName: string;
  driverPhone: string;
  liveLocation?: string;
}

export interface GatePass {
  id: string;
  visitorName: string;
  purpose: string;
  hostName: string;
  hostEmail: string;
  timeIn: string;
  timeOut?: string;
  status: "Active" | "Signed Out";
  passType: "Visitor" | "Delivery" | "Contractor";
}

export interface GateActivityLog {
  id: string;
  personName: string;
  type: "Student" | "Faculty" | "Visitor";
  direction: "IN" | "OUT";
  timestamp: string;
  authMethod: "Card Scan" | "Biometric" | "Manual";
}

export interface ChatMessage {
  id: string;
  sender: "user" | "iris";
  text: string;
  timestamp: string;
}

export interface DashboardMetrics {
  totalStudents: number;
  activeStaff: number;
  hostelOccupancy: number;
  dailyGateEntries: number;
  canteenRevenueToday: number;
  libraryIssuedBooks: number;
}
