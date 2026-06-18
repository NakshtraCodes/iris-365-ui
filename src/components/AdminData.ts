export interface PendingApprovalItem {
  id: string;
  category: "Faculty Leave" | "Fee Waiver (>₹5,000)" | "Module Activation" | "Staff Account";
  description: string;
  timeAgo: string;
}

export interface AdminActivityItem {
  time: string;
  description: string;
}

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: "Student" | "Faculty" | "Staff" | "Parent" | "Warden" | "Driver" | "Librarian" | "Gym Manager" | "Admin";
  department: string;
  status: "Active" | "Inactive" | "Suspended";
  lastLogin: string;
}

export interface CourseItem {
  code: string;
  name: string;
  dept: string;
  credits: number;
  semester: string;
  faculty: string;
  studentsEnrolled: number;
}

export interface EnrollmentItem {
  id: string;
  studentName: string;
  branch: string;
  semester: string;
  status: "Pending Verified" | "Verified" | "Rejected";
}

export interface AcademicCalendarEntry {
  id: string;
  event: string;
  date: string;
  type: "Exam" | "Holiday" | "Event" | "Deadline";
}

export interface FeeStructureItem {
  branch: string;
  semester: string;
  tuition: number;
  hostel: number;
  transport: number;
}

export interface FeePaymentRecord {
  id: string;
  student: string;
  rollNo: string;
  branch: string;
  amount: string;
  date: string;
  method: string;
  status: "Paid" | "Partial" | "Pending";
}

export interface FeeDueRecord {
  id: string;
  student: string;
  rollNo: string;
  amount: string;
  daysOverdue: number;
}

export interface FacultyItem {
  id: string;
  name: string;
  email: string;
  dept: string;
  designation: string;
  subjects: string[];
  phone: string;
  joiningDate: string;
  attendance: number;
  status: "Active" | "On Leave" | "Suspended";
}

export interface FacultyLeaveRequest {
  id: string;
  facultyName: string;
  dates: string;
  type: string;
  reason: string;
}

export interface AdminAnnouncement {
  id: string;
  category: "Important" | "General" | "Info";
  title: string;
  body: string;
  target: string;
  recipientsCount: number;
  sentDate: string;
  priority: "Normal" | "Urgent";
}

export interface ReportItem {
  id: string;
  name: string;
  description: string;
  iconType: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  module: string;
  action: "Create" | "Update" | "Delete" | "Approve" | "Login";
  details: string;
  ip: string;
}

// ---------------- BASELINE DATA MODULES ----------------

export const initialPendingApprovals: PendingApprovalItem[] = [
  { id: "app-1", category: "Faculty Leave", description: "Dr. Priya Sharma — Casual leave application for 15-17 Jun", timeAgo: "1h ago" },
  { id: "app-2", category: "Fee Waiver (>₹5,000)", description: "Sunil Kumar — Fee waiver of ₹12,000 (>₹5k threshold)", timeAgo: "3h ago" },
  { id: "app-3", category: "Module Activation", description: "LMS Advanced Grading System - activation proposal", timeAgo: "5h ago" },
  { id: "app-4", category: "Staff Account", description: "Warden Assistant Sunil K. — profile credentials creation request", timeAgo: "8h ago" }
];

export const initialRecentActivities: AdminActivityItem[] = [
  { time: "10:30 AM Today", description: "Approved gate pass for Arjun Mehra" },
  { time: "09:45 AM Today", description: "Added new faculty Dr. S. Mehta — CSE" },
  { time: "09:12 AM Today", description: "Updated canteen menu for June 11" },
  { time: "Yesterday", description: "Sent announcement to all students" },
  { time: "Yesterday", description: "Generated Sem IV attendance report" }
];

export const initialAdminUsers: AdminUserItem[] = [
  { id: "usr-1", name: "Sunil Kumar", email: "student@iris365.edu", role: "Student", department: "CSE", status: "Active", lastLogin: "10 mins ago" },
  { id: "usr-2", name: "Dr. Priya Sharma", email: "priya.sharma@iris365.edu", role: "Faculty", department: "ECE", status: "Active", lastLogin: "3 mins ago" },
  { id: "usr-3", name: "Karan Singh", email: "karan.singh@iris365.edu", role: "Student", department: "MBA", status: "Active", lastLogin: "1 hr ago" },
  { id: "usr-4", name: "Dr. S. Mehta", email: "smehta@iris365.edu", role: "Faculty", department: "CSE", status: "Active", lastLogin: "Yesterday" },
  { id: "usr-5", name: "Reema Sen", email: "parent.reema@iris365.edu", role: "Parent", department: "B.Tech ME", status: "Active", lastLogin: "5 hrs ago" },
  { id: "usr-6", name: "Warden Dev", email: "warden@iris365.edu", role: "Warden", department: "Hostel Blocks", status: "Active", lastLogin: "2 mins ago" },
  { id: "usr-7", name: "Librarian Ram", email: "librarian@iris365.edu", role: "Librarian", department: "Central Library", status: "Active", lastLogin: "1 hr ago" },
  { id: "usr-8", name: "Driver Singh", email: "driver@iris365.edu", role: "Driver", department: "Transport Routes", status: "Active", lastLogin: "Yesterday" },
  { id: "usr-9", name: "Amit Kumar", email: "canteen@iris365.edu", role: "Staff", department: "Canteen Management", status: "Active", lastLogin: "2 hrs ago" },
  { id: "usr-10", name: "Rohan Das", email: "rohan.das@iris365.edu", role: "Student", department: "ME", status: "Suspended", lastLogin: "3 days ago" }
];

export const initialCourses: CourseItem[] = [
  { code: "CS-401", name: "Database Management Systems", dept: "CSE", credits: 4, semester: "Sem IV", faculty: "Dr. S. Mehta", studentsEnrolled: 120 },
  { code: "CS-402", name: "Theory of Computation", dept: "CSE", credits: 3, semester: "Sem IV", faculty: "Prof. S. R. Sen", studentsEnrolled: 115 },
  { code: "EC-201", name: "Analog Circuits", dept: "ECE", credits: 4, semester: "Sem II", faculty: "Dr. Priya Sharma", studentsEnrolled: 90 },
  { code: "MB-102", name: "Organizational Behavior", dept: "MBA", credits: 3, semester: "Sem II", faculty: "Dr. R. Kumar", studentsEnrolled: 60 },
  { code: "ME-303", name: "Fluid Mechanics", dept: "ME", credits: 4, semester: "Sem IV", faculty: "Prof. Vikram Singh", studentsEnrolled: 80 },
  { code: "CS-601", name: "Machine Learning Solutions", dept: "CSE", credits: 4, semester: "Sem VI", faculty: "Dr. S. Mehta", studentsEnrolled: 98 },
  { code: "EC-402", name: "Signals & Systems", dept: "ECE", credits: 3, semester: "Sem IV", faculty: "Dr. Priya Sharma", studentsEnrolled: 85 },
  { code: "CS-204", name: "Data Structures & Algorithms", dept: "CSE", credits: 4, semester: "Sem II", faculty: "Prof. S. R. Sen", studentsEnrolled: 130 }
];

export const initialEnrollments: EnrollmentItem[] = [
  { id: "en-1", studentName: "Ritu Verma", branch: "CSE", semester: "Sem II", status: "Pending Verified" },
  { id: "en-2", studentName: "Sanjay Dutt", branch: "ME", semester: "Sem IV", status: "Pending Verified" },
  { id: "en-3", studentName: "Preeti Sinha", branch: "ECE", semester: "Sem II", status: "Pending Verified" },
  { id: "en-4", studentName: "Vinay Pathak", branch: "MBA", semester: "Sem II", status: "Verified" },
  { id: "en-5", studentName: "Gaurav Sen", branch: "CSE", semester: "Sem IV", status: "Verified" }
];

export const initialCalendarEntries: AcademicCalendarEntry[] = [
  { id: "cal-1", event: "End Sem Exams Term", date: "June 18 - 26, 2026", type: "Exam" },
  { id: "cal-2", event: "Technovation 2026", date: "June 20, 2026", type: "Event" },
  { id: "cal-3", event: "Project Synopsis Submission", date: "June 15, 2026", type: "Deadline" },
  { id: "cal-4", event: "Summer Break Commencement", date: "June 28, 2026", type: "Holiday" },
  { id: "cal-5", event: "Pre-Exam Prep Leave", date: "June 10 - 14, 2026", type: "Holiday" },
  { id: "cal-6", event: "Parent Teacher Meet", date: "June 20, 2026", type: "Event" },
  { id: "cal-7", event: "Alumni Interaction Talk", date: "June 12, 2026", type: "Event" },
  { id: "cal-8", event: "Re-evaluation Registrations", date: "July 05, 2026", type: "Deadline" }
];

export const initialFeeStructures: FeeStructureItem[] = [
  { branch: "CSE", semester: "Sem IV", tuition: 65000, hostel: 25000, transport: 10000 },
  { branch: "ECE", semester: "Sem IV", tuition: 60000, hostel: 25000, transport: 10000 },
  { branch: "ME", semester: "Sem IV", tuition: 55000, hostel: 25000, transport: 8000 },
  { branch: "MBA", semester: "Sem II", tuition: 80000, hostel: 30000, transport: 10000 }
];

export const initialPayments: FeePaymentRecord[] = [
  { id: "pay-1", student: "Arjun Mehra", rollNo: "JIET2024045", branch: "ECE", amount: "₹95,000", date: "10-Jun-2026", method: "Netbanking", status: "Paid" },
  { id: "pay-2", student: "Priya Nair", rollNo: "JIET2024012", branch: "CSE", amount: "₹65,000", date: "08-Jun-2026", method: "UPI", status: "Partial" },
  { id: "pay-3", student: "Rohit Patel", rollNo: "JIET2024108", branch: "ME", amount: "₹88,000", date: "05-Jun-2026", method: "Card Pay", status: "Paid" },
  { id: "pay-4", student: "Karan Singh", rollNo: "JIET2024089", branch: "MBA", amount: "₹1,20,000", date: "02-Jun-2026", method: "Bank Draft", status: "Paid" },
  { id: "pay-5", student: "Sunil Kumar", rollNo: "JIET2024001", branch: "CSE", amount: "₹50,000", date: "28-May-2026", method: "UPI", status: "Partial" }
];

export const initialDueStudents: FeeDueRecord[] = [
  { id: "due-1", student: "Sunil Kumar", rollNo: "JIET2024001", amount: "₹50,000", daysOverdue: 14 },
  { id: "due-2", student: "Priya Nair", rollNo: "JIET2024012", amount: "₹35,000", daysOverdue: 14 },
  { id: "due-3", student: "Ketan Mehta", rollNo: "JIET2024056", amount: "₹90,000", daysOverdue: 25 },
  { id: "due-4", student: "Rohan Verma", rollNo: "JIET2024109", amount: "₹45,000", daysOverdue: 10 },
  { id: "due-5", student: "Simran Kaur", rollNo: "JIET2024032", amount: "₹88,000", daysOverdue: 30 }
];

export const initialFacultyMembers: FacultyItem[] = [
  { id: "fac-1", name: "Dr. Priya Sharma", email: "priya.sharma@iris365.edu", dept: "ECE", designation: "Associate Professor", subjects: ["Analog Circuits", "Signals & Systems"], phone: "+91 98765 43210", joiningDate: "15-Jul-2021", attendance: 92, status: "Active" },
  { id: "fac-2", name: "Dr. S. Mehta", email: "smehta@iris365.edu", dept: "CSE", designation: "HOD / Professor", subjects: ["Database Management Systems", "Machine Learning"], phone: "+91 98765 43211", joiningDate: "10-Jun-2018", attendance: 95, status: "Active" },
  { id: "fac-3", name: "Dr. R. Kumar", email: "rkumar@iris365.edu", dept: "MBA", designation: "Assistant Professor", subjects: ["Organizational Behavior"], phone: "+91 98765 43212", joiningDate: "05-Aug-2022", attendance: 88, status: "Active" },
  { id: "fac-4", name: "Prof. Vikram Singh", email: "vsingh@iris365.edu", dept: "ME", designation: "Senior Lecturer", subjects: ["Fluid Mechanics"], phone: "+91 98765 43213", joiningDate: "20-Jan-2020", attendance: 85, status: "On Leave" },
  { id: "fac-5", name: "Prof. S. R. Sen", email: "srsen@iris365.edu", dept: "CSE", designation: "Professor", subjects: ["Theory of Computation", "Data Structures"], phone: "+91 98765 43214", joiningDate: "02-Dec-2015", attendance: 97, status: "Active" }
];

export const initialLeaveRequests: FacultyLeaveRequest[] = [
  { id: "lv-1", facultyName: "Dr. Priya Sharma", dates: "15-17 Jun 2026", type: "Sick Leave", reason: "Viral fever consult and rest" },
  { id: "lv-2", facultyName: "Dr. R. Kumar", dates: "20 Jun 2026", type: "Casual Leave", reason: "Personal family commitment" },
  { id: "lv-3", facultyName: "Prof. Vikram Singh", dates: "14 Jun 2026", type: "Duty Leave", reason: "National Seminar Presentation" },
  { id: "lv-4", facultyName: "Prof. S. R. Sen", dates: "25-27 Jun 2026", type: "Earned Leave", reason: "Family travel plans scheduled" }
];

export const initialAnnouncements: AdminAnnouncement[] = [
  { id: "ann-1", category: "Important", title: "End Sem Examinations Schedule Released", body: "The detailed timetable for end semester examinations starting June 18th is officially published. All batches must verify exam slot mappings.", target: "All Students", recipientsCount: 1247, sentDate: "09-Jun-2026", priority: "Urgent" },
  { id: "ann-2", category: "General", title: "Fee Submission Extension", body: "The last date for terminal fee submission with zero penalty is extended up to June 20, 2026. Avoid delay parameters.", target: "All Students", recipientsCount: 1247, sentDate: "08-Jun-2026", priority: "Normal" },
  { id: "ann-3", category: "Important", title: "Mandatory Parent Teacher Meeting", body: "Institutional parent teacher assessment scheduled on June 20th at 10 AM. Digital report cards will be analyzed.", target: "Parents", recipientsCount: 110, sentDate: "06-Jun-2026", priority: "Urgent" },
  { id: "ann-4", category: "Info", title: "Summer Internship Portal", body: "Registration for Summer Corporate Internship Program is now accessible in Campus Core. Apply immediately.", target: "All Students", recipientsCount: 1247, sentDate: "04-Jun-2026", priority: "Normal" },
  { id: "ann-5", category: "General", title: "Technovation Tech Fest Teams", body: "Team registrations for Hackathons, Coding Marathons, and Project Presentations must be locked by June 15th.", target: "All Students", recipientsCount: 1247, sentDate: "02-Jun-2026", priority: "Normal" },
  { id: "ann-6", category: "Info", title: "Centennial Library Schedule", body: "Central library operations extended up to 10 PM daily in view of preparatory weeks.", target: "All Students", recipientsCount: 1247, sentDate: "28-May-2026", priority: "Normal" }
];

export const staticReports: ReportItem[] = [
  { id: "rep-1", name: "Student Attendance Report", description: "Subject-wise dynamic attendance percentages across branches & Semesters.", iconType: "FileText" },
  { id: "rep-2", name: "CGPA & Marks Ledger", description: "Consolidated grade-sheet distribution report representing terminal marks.", iconType: "FileText" },
  { id: "rep-3", name: "Fee Collection Audits", description: "Daily & transactional summary tracking collection and pending dues.", iconType: "FileText" },
  { id: "rep-4", name: "Faculty Attendance Sheets", description: "Monthly biometric logging records auditing institutional leaves.", iconType: "FileText" },
  { id: "rep-5", name: "Hostel Occupancy Index", description: "Detailed check-ins, current gate coordinates, block distributions.", iconType: "FileText" },
  { id: "rep-6", name: "Canteen Sales Ledger", description: "Digital meals tracking, payment cards receipts, inventory indexes.", iconType: "FileText" },
  { id: "rep-7", name: "Library Circulation Sheets", description: "Book inventory audit logs, issued list, and active late-returns index.", iconType: "FileText" },
  { id: "rep-8", name: "Transport Fleet Logs", description: "Fuel sheets tracker, route occupancy counts, real-time safety logs.", iconType: "FileText" },
  { id: "rep-9", name: "Event Engagement Index", description: "Student registration rates, certificate counts, event audits.", iconType: "FileText" },
  { id: "rep-10", name: "Complaint Resolution Rates", description: "Escalated grievances charts and resolution SLAs performance index.", iconType: "FileText" },
  { id: "rep-11", name: "Gate Biometric Footfall", description: "Security entries/exits log audits tracking on-campus footfalls.", iconType: "FileText" },
  { id: "rep-12", name: "User System Logs Audit", description: "Account activity audits across student & staff access endpoints.", iconType: "FileText" }
];

export const initialAuditLogs: AuditLogItem[] = [
  { id: "log-1", timestamp: "2026-06-14 10:30:15", user: "Admin User", role: "Admin", module: "Gate", action: "Approve", details: "Approved gate pass for Arjun Mehra [Home Visit]", ip: "172.16.4.15" },
  { id: "log-2", timestamp: "2026-06-14 09:45:22", user: "Admin User", role: "Admin", module: "Faculty", action: "Create", details: "Added faculty profile Dr. S. Mehta in Computer Science Dept", ip: "172.16.4.15" },
  { id: "log-3", timestamp: "2026-06-14 09:12:00", user: "Admin User", role: "Admin", module: "Canteen", action: "Update", details: "Updated weekly canteen menu configuration mapping", ip: "172.16.4.15" },
  { id: "log-4", timestamp: "2026-06-13 16:33:41", user: "Admin User", role: "Admin", module: "Announcements", action: "Create", details: "Published announcement to All Students (Exam Schedule)", ip: "172.16.4.15" },
  { id: "log-5", timestamp: "2026-06-13 11:21:09", user: "Admin User", role: "Admin", module: "Core", action: "Update", details: "Compiled terminal attendance reports Semester IV", ip: "172.16.4.15" },
  { id: "log-6", timestamp: "2026-06-13 08:00:22", user: "Dev Singh", role: "Driver", module: "Transport", action: "Login", details: "Logged into Bus Carrier Route #2 Portal", ip: "10.0.12.8" },
  { id: "log-7", timestamp: "2026-06-12 17:40:55", user: "Warden Dev", role: "Warden", module: "Hostel", action: "Approve", details: "Approved local room shifting block allocation", ip: "10.0.14.3" },
  { id: "log-8", timestamp: "2026-06-12 11:05:01", user: "Admin User", role: "Admin", module: "Library", action: "Update", details: "Restructured late-period fine indices config caps", ip: "172.16.4.15" },
  { id: "log-9", timestamp: "2026-06-12 09:10:00", user: "Admin User", role: "Admin", module: "Fees", action: "Update", details: "Modified Sem IV fee structure indexes", ip: "172.16.4.15" },
  { id: "log-10", timestamp: "2026-06-11 15:45:30", user: "Sunil Kumar", role: "Student", module: "Core", action: "Login", details: "Authenticated into Student Portal Dashboard V4", ip: "192.168.1.42" },
  { id: "log-11", timestamp: "2026-06-11 14:20:10", user: "Admin User", role: "Admin", module: "Core", action: "Update", details: "Modified core configuration parameter settings", ip: "172.16.4.15" },
  { id: "log-12", timestamp: "2026-06-11 11:00:15", user: "Admin User", role: "Admin", module: "Security", action: "Update", details: "Toggled 2-Factor Authentication state to Mandatory", ip: "172.16.4.15" },
  { id: "log-13", timestamp: "2026-06-10 16:55:12", user: "Ram Dev", role: "Librarian", module: "Library", action: "Login", details: "Authenticated book catalog indexing applet", ip: "10.0.15.5" },
  { id: "log-14", timestamp: "2026-06-10 13:00:40", user: "Admin User", role: "Admin", module: "Users", action: "Update", details: "Reset academic email password token parent.reema", ip: "172.16.4.15" },
  { id: "log-15", timestamp: "2026-06-10 10:45:00", user: "Admin User", role: "Admin", module: "Backup", action: "Create", details: "Executed standalone ecosystem database compression & upload", ip: "172.16.4.15" },
  { id: "log-16", timestamp: "2026-06-09 14:12:55", user: "Dr. Priya Sharma", role: "Faculty", module: "Core", action: "Login", details: "Biometric portal validation success", ip: "10.0.21.11" },
  { id: "log-17", timestamp: "2026-06-09 11:20:00", user: "Admin User", role: "Admin", module: "Users", action: "Create", details: "Generated Student Profile credentials: Sunil Kumar", ip: "172.16.4.15" },
  { id: "log-18", timestamp: "2026-06-08 19:30:22", user: "Warden Dev", role: "Warden", module: "Hostel", action: "Login", details: "Synced parent notifications dispatcher metrics", ip: "10.0.14.3" },
  { id: "log-19", timestamp: "2026-06-08 15:40:11", user: "Admin User", role: "Admin", module: "Announcements", action: "Delete", details: "Pruned legacy announcements archive dated May 20", ip: "172.16.4.15" },
  { id: "log-20", timestamp: "2026-06-08 09:00:15", user: "Admin User", role: "Admin", module: "Core", action: "Update", details: "Synchronized final registration indices for Semester II", ip: "172.16.4.15" }
];

export const backupHistories = [
  { date: "2026-06-14 02:00:00", size: "45.8 MB", status: "Successful" },
  { date: "2026-06-13 02:00:00", size: "45.2 MB", status: "Successful" },
  { date: "2026-06-12 02:00:00", size: "44.9 MB", status: "Successful" },
  { date: "2026-06-11 02:00:00", size: "44.3 MB", status: "Successful" },
  { date: "2026-06-10 02:00:00", size: "43.8 MB", status: "Successful" }
];
