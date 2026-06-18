export interface AIInsight {
  id: string;
  severity: "critical" | "warning" | "positive";
  category: string;
  timestamp: string;
  title: string;
  body: string;
  supportingMetric: string;
  confidence: number;
}

export interface StrategicReport {
  id: string;
  name: string;
  description: string;
  lastGenerated: string;
  previewHeaders: string[];
  previewRows: Array<Record<string, string | number>>;
  previewSummary: string;
}

export interface AuditLog {
  timestamp: string;
  user: string;
  role: string;
  module: string;
  action: string;
  details: string;
  actionType: "read" | "write" | "override" | "unauthorized";
}

export interface ComplianceIssue {
  id: string;
  description: string;
  date: string;
  severity: "critical" | "warning";
}

// ----------------------------------------------------
// 1. AI INSIGHTS DATA (Exactly 8 custom insights)
// ----------------------------------------------------
export const aiInsights: AIInsight[] = [
  {
    id: "insight-1",
    severity: "critical",
    category: "Academic Risk",
    timestamp: "Today, 6:00 AM",
    title: "48 students critically below 65% attendance — exam debarment risk in Sem IV",
    body: "Predictive modeling indicates high academic risk. 48 students across 6 departments fail to meet the statutory 65% threshold required to appear for Semester IV exams. Attendance shortfall is concentrated heavily in afternoon lab sessions.",
    supportingMetric: "48 students across 6 departments",
    confidence: 94
  },
  {
    id: "insight-2",
    severity: "warning",
    category: "Financial",
    timestamp: "Today, 6:00 AM",
    title: "Fee collection pace suggests ₹2.1L shortfall risk if current trend continues",
    body: "Collection algorithms estimate a potential ₹2.1L deficit against the seasonal threshold. Collection rates have decelerated by 14% over the last seven days, while only 12 days remain until the final grace period ends.",
    supportingMetric: "Current daily collection: ₹42K vs required ₹58K",
    confidence: 91
  },
  {
    id: "insight-3",
    severity: "warning",
    category: "Infrastructure",
    timestamp: "Yesterday, 6:00 AM",
    title: "Library seat demand exceeds capacity on Tue and Thu afternoons",
    body: "Telemetry sensor logs reveal consistent capacity bottlenecks. On Tuesdays and Thursdays from 2:00 PM to 5:00 PM, library seat occupancy reaches 100%, causing an estimated 23% of arriving scholars to fail to find seating.",
    supportingMetric: "Peak occupancy: 60/60 (100%) on 8 of last 14 days",
    confidence: 95
  },
  {
    id: "insight-4",
    severity: "positive",
    category: "Academic",
    timestamp: "2 days ago",
    title: "CSE department CGPA improved 0.3 points vs Sem III — highest across all departments",
    body: "Internal audit of mid-term and class assignment grades shows structural academic growth. Computer Science department has recorded a record-high student average CGPA of 8.4, driven by the new adaptive programming courses.",
    supportingMetric: "Avg CGPA: 8.1 → 8.4 (+3.7%)",
    confidence: 97
  },
  {
    id: "insight-5",
    severity: "warning",
    category: "Transport",
    timestamp: "2 days ago",
    title: "Bus Route 2 on-time rate at 67% — lowest across all routes",
    body: "Analysis of GPS telemetry in transit vehicles logs heavy deceleration. Bus Route 2 systematically fails its schedule target, with delays concentrated near Sojati Gate between 8:15 AM and 8:45 AM due to city civic works.",
    supportingMetric: "12 delays in last 20 trips",
    confidence: 89
  },
  {
    id: "insight-6",
    severity: "positive",
    category: "Engagement",
    timestamp: "3 days ago",
    title: "Event participation increased 28% vs last semester",
    body: "Unprecedented student engagement tracked. Technical campus events logged 1,247 unique student check-ins, illustrating a magnificent 28% growth. CSE and ECE students account for approximately 52% of total registrations.",
    supportingMetric: "1,247 registrations across 24 events",
    confidence: 98
  },
  {
    id: "insight-7",
    severity: "warning",
    category: "Faculty",
    timestamp: "4 days ago",
    title: "3 subjects in ME department have only 1 faculty assigned — risk detected",
    body: "Critical human resource single point of failure (SPOF) identified. Fluid Mechanics, Thermodynamics, and Computer-Aided Design (CAD) are single-lecturer courses. This creates high operational risk during emergency leave periods.",
    supportingMetric: "Affected: Fluid Mechanics, Thermodynamics, CAD",
    confidence: 92
  },
  {
    id: "insight-8",
    severity: "positive",
    category: "Wellbeing",
    timestamp: "5 days ago",
    title: "Student satisfaction with Canteen reached 4.3/5 — highest score registered",
    body: "Feedback indices indicate positive reception to administrative upgrades. Implementing digital QR ordering and diversifying the menu list in the main cafeteria has resulted in an outstanding satisfaction index of 4.3 out of 5.",
    supportingMetric: "Based on 847 feedback submissions this month",
    confidence: 96
  }
];

// ----------------------------------------------------
// 2. STRATEGIC REPORTS (Exactly 8 custom reports + preview details)
// ----------------------------------------------------
export const strategicReports: StrategicReport[] = [
  {
    id: "report-1",
    name: "Semester Performance Report",
    description: "CGPA distribution, attendance metrics, and final results summaries partitioned across all academic branches.",
    lastGenerated: "June 12, 2026",
    previewHeaders: ["Department", "Enrolled", "Average CGPA", "Pass Rate (%)", "Honor Roll Students"],
    previewRows: [
      { "Department": "Computer Science (CSE)", "Enrolled": 387, "Average CGPA": "8.41", "Pass Rate (%)": 96.2, "Honor Roll Students": 48 },
      { "Department": "Electronics (ECE)", "Enrolled": 268, "Average CGPA": "7.92", "Pass Rate (%)": 91.8, "Honor Roll Students": 22 },
      { "Department": "Mechanical (ME)", "Enrolled": 198, "Average CGPA": "7.54", "Pass Rate (%)": 88.5, "Honor Roll Students": 10 },
      { "Department": "Civil Engineering", "Enrolled": 176, "Average CGPA": "7.31", "Pass Rate (%)": 86.4, "Honor Roll Students": 8 },
      { "Department": "Business Admin (MBA)", "Enrolled": 142, "Average CGPA": "8.12", "Pass Rate (%)": 94.5, "Honor Roll Students": 18 }
    ],
    previewSummary: "Average institution CGPA stands at 7.86. Overall pass rate reached 91.4% for SIV 2026."
  },
  {
    id: "report-2",
    name: "Enrollment & Retention Report",
    description: "Annual admission intakes, branches distribution, track retention indices, and attrition rates analysis.",
    lastGenerated: "May 30, 2026",
    previewHeaders: ["Academic Year", "New Admissions", "Internal Retention", "Transfers In", "Attrition (%)"],
    previewRows: [
      { "Academic Year": "2025–26", "New Admissions": 388, "Internal Retention": "98.2%", "Transfers In": 12, "Attrition (%)": "1.3%" },
      { "Academic Year": "2024–25", "New Admissions": 345, "Internal Retention": "97.4%", "Transfers In": 8, "Attrition (%)": "1.9%" },
      { "Academic Year": "2023–24", "New Admissions": 310, "Internal Retention": "96.8%", "Transfers In": 4, "Attrition (%)": "2.4%" }
    ],
    previewSummary: "Average attrition rate is at an all-time low of 1.3%, driven by proactive counseling and student support grids."
  },
  {
    id: "report-3",
    name: "Financial Health Report",
    description: "Real-time fee collections tracker, outstanding penalties, module-wise income analysis, and cash flow reports.",
    lastGenerated: "June 13, 2026",
    previewHeaders: ["Collection Stream", "Target Budget", "Collected to Date", "Pending Dues", "Realization (%)"],
    previewRows: [
      { "Collection Stream": "Academic Tuition Fees", "Target Budget": "₹42,00,000", "Collected to Date": "₹37,80,000", "Pending Dues": "₹4,20,000", "Realization (%)": "90.0%" },
      { "Collection Stream": "Hostel Rentals", "Target Budget": "₹8,50,000", "Collected to Date": "₹7,22,500", "Pending Dues": "₹1,27,500", "Realization (%)": "85.0%" },
      { "Collection Stream": "Transit Subscriptions", "Target Budget": "₹3,00,000", "Collected to Date": "₹2,40,000", "Pending Dues": "₹60,000", "Realization (%)": "80.0%" },
      { "Collection Stream": "Cafeteria Revenue Share", "Target Budget": "₹1,50,000", "Collected to Date": "₹77,500", "Pending Dues": "₹72,500", "Realization (%)": "51.6%" }
    ],
    previewSummary: "Total seasonal targets are ₹55.0L with current realization of 87.6%. Forecast predicts full milestone realization within 14 days."
  },
  {
    id: "report-4",
    name: "Faculty Strength Report",
    description: "Specialized lecturer-student ratios, academic department distributions, leave utilizations, and performance ratings.",
    lastGenerated: "June 05, 2026",
    previewHeaders: ["Department", "Faculty Count", "Students Enrolled", "ratio index", "Avg Feedback Score"],
    previewRows: [
      { "Department": "Computer Science", "Faculty Count": 24, "Students Enrolled": 387, "ratio index": "1:16", "Avg Feedback Score": "4.45 / 5" },
      { "Department": "Electronics Dept", "Faculty Count": 18, "Students Enrolled": 268, "ratio index": "1:14", "Avg Feedback Score": "4.12 / 5" },
      { "Department": "Mechanical Eng", "Faculty Count": 14, "Students Enrolled": 198, "ratio index": "1:14", "Avg Feedback Score": "3.85 / 5" },
      { "Department": "Civil Eng", "Faculty Count": 12, "Students Enrolled": 176, "ratio index": "1:14", "Avg Feedback Score": "3.68 / 5" },
      { "Department": "Business Admin", "Faculty Count": 10, "Students Enrolled": 142, "ratio index": "1:14", "Avg Feedback Score": "4.30 / 5" }
    ],
    previewSummary: "Aggregate institution faculty satisfaction feedback sits at 4.08/5. Subject coverage achieved 94% overall."
  },
  {
    id: "report-5",
    name: "Infrastructure Utilization Report",
    description: "In-depth metric statistics on Hostel beds, library desk occupancy, canteen traffic, and vehicle logs.",
    lastGenerated: "June 11, 2026",
    previewHeaders: ["Operational Module", "Installed Capacity", "Average Daily Load", "Peak Demand Load", "Status Index"],
    previewRows: [
      { "Operational Module": "Hostel Blocks (A-D)", "Installed Capacity": "320 Beds", "Average Daily Load": "294 Beds", "Peak Demand Load": "294 Beds (91.8%)", "Status Index": "Optimal" },
      { "Operational Module": "Central Reading Room", "Installed Capacity": "60 Seats", "Average Daily Load": "41 Seats", "Peak Demand Load": "60 Seats (100.0%)", "Status Index": "Busy Threshold" },
      { "Operational Module": "FitZone Recreation Hub", "Installed Capacity": "50 Sessions", "Average Daily Load": "30 Users", "Peak Demand Load": "42 Users (84.0%)", "Status Index": "Optimal" },
      { "Operational Module": "Transit Fleet (5 Routes)", "Installed Capacity": "250 Seats", "Average Daily Load": "218 Riders", "Peak Demand Load": "242 Riders (96.8%)", "Status Index": "Crowded" }
    ],
    previewSummary: "Campus physical layout facilities operated on general aggregate capacity load of 79.1% during second quarter."
  },
  {
    id: "report-6",
    name: "Student Wellbeing Report",
    description: "Student feedback matrices, sports facilities utilizations, campus event participations, and support tickets log.",
    lastGenerated: "June 08, 2026",
    previewHeaders: ["Logistics stream", "Overall Score (5.0)", "Pending Tickets", "Resolved Indices", "Engagement %"],
    previewRows: [
      { "Logistics stream": "Dining & Cafeteria", "Overall Score (5.0)": "4.30", "Pending Tickets": 4, "Resolved Indices": "96.5%", "Engagement %": "84.2%" },
      { "Logistics stream": "Residential Life", "Overall Score (5.0)": "4.00", "Pending Tickets": 12, "Resolved Indices": "92.1%", "Engagement %": "91.8%" },
      { "Logistics stream": "Transit Services", "Overall Score (5.0)": "3.80", "Pending Tickets": 3, "Resolved Indices": "97.4%", "Engagement %": "87.2%" },
      { "Logistics stream": "Central Library Services", "Overall Score (5.0)": "4.10", "Pending Tickets": 1, "Resolved Indices": "99.2%", "Engagement %": "68.4%" }
    ],
    previewSummary: "Campus satisfaction rates represent consistent semester gains. Complaints resolution performance remains at 94% month-to-date."
  },
  {
    id: "report-7",
    name: "AI Risk Assessment Report",
    description: "AI-identified institution risks across academic progress, outstanding finances, and asset bottlenecks.",
    lastGenerated: "Today, 6:15 AM",
    previewHeaders: ["Identified Risk Area", "Risk Tier Level", "Affected Entity", "Mitigation Timeline", "Confidence Score"],
    previewRows: [
      { "Identified Risk Area": "Attendance Debarment Risk", "Risk Tier Level": "CRITICAL", "Affected Entity": "48 Scholars", "Mitigation Timeline": "7 Days", "Confidence Score": "94%" },
      { "Identified Risk Area": "Fee Shortfall Realization", "Risk Tier Level": "HIGH WARNING", "Affected Entity": "₹2,10,000", "Mitigation Timeline": "12 Days", "Confidence Score": "91%" },
      { "Identified Risk Area": "Faculty Single Point of Failure", "Risk Tier Level": "WARNING", "Affected Entity": "3 Subjects (ME)", "Mitigation Timeline": "Next Semester", "Confidence Score": "92%" },
      { "Identified Risk Area": "Transit Fleet Delay Hotspot", "Risk Tier Level": "MODERATE", "Affected Entity": "Route 2", "Mitigation Timeline": "Immediate Route Realign", "Confidence Score": "89%" }
    ],
    previewSummary: "Proactive management system recommendations issued. Total unresolved institutional high risks: 2, medium risks: 3."
  },
  {
    id: "report-8",
    name: "Annual Institution Report",
    description: "Summative corporate institution file summarizing all student demographics, resource stats, budgets, and NAAC profiles.",
    lastGenerated: "May 15, 2026",
    previewHeaders: ["Key Accreditation pillar", "Criterion Status", "Rating Score", "Benchmark Status", "Quality Tier Index"],
    previewRows: [
      { "Key Accreditation pillar": "I. Curricular Aspects", "Criterion Status": "100/100", "Rating Score": "3.88", "Benchmark Status": "Excellent", "Quality Tier Index": "A++" },
      { "Key Accreditation pillar": "II. Teaching-Learning", "Criterion Status": "350/350", "Rating Score": "3.71", "Benchmark Status": "Highly Satisfactory", "Quality Tier Index": "A+" },
      { "Key Accreditation pillar": "III. Research & Innov.", "Criterion Status": "120/120", "Rating Score": "3.54", "Benchmark Status": "Optimal", "Quality Tier Index": "A" },
      { "Key Accreditation pillar": "IV. Infrastructure & Resources", "Criterion Status": "100/100", "Rating Score": "3.92", "Benchmark Status": "State of the Art", "Quality Tier Index": "A++" }
    ],
    previewSummary: "Consolidated quality index scored 3.76 overall, qualifying institution comfortably within premier accreditation ranks."
  }
];

// ----------------------------------------------------
// 3. AUDIT LOGS (Exactly 20 read-only logs)
// ----------------------------------------------------
export const auditLogs: AuditLog[] = [
  { timestamp: "2026-06-14 11:02:42", user: "registrar_admin", role: "ADMIN", module: "Academics", action: "Register Scholar", details: "Enrolled student ID-48210 (Karan Singh) in B.Tech CSE", actionType: "write" },
  { timestamp: "2026-06-14 10:45:12", user: "warden_d1", role: "WARDEN", module: "Hostel", action: "Modify Room Occupant", details: "Assigned ID-20942 as occupant to Block D Room 104 Bed B", actionType: "write" },
  { timestamp: "2026-06-14 10:15:22", user: "lib_librarian", role: "LIBRARIAN", module: "Library", action: "Bypass Penalty Fee", details: "Overrode ₹120 book return penalty for ID-19342 under medical grace policy", actionType: "override" },
  { timestamp: "2026-06-14 09:59:10", user: "canteen_pos_1", role: "STAFF", module: "Canteen", action: "Read Financial Ledger", details: "Queried morning session receipts totals (Terminals 1 & 2)", actionType: "read" },
  { timestamp: "2026-06-14 09:30:17", user: "unauth_terminal_4", role: "GATE_BOT", module: "Gate Security", action: "Blocked Authentication Attempt", details: "Repeated invalid credentials attempt from IP 192.168.1.185", actionType: "unauthorized" },
  { timestamp: "2026-06-14 09:12:05", user: "faculty_cse_jiet", role: "FACULTY", module: "Academics", action: "Syllabus Status Update", details: "Marked CO-4 'Advanced Cryptography' as 100% complete", actionType: "write" },
  { timestamp: "2026-06-14 08:55:41", user: "driver_route2", role: "STAFF", module: "Transport", action: "Transit Delay Trigger", details: "Logged 18 min detour delay at Sojati Gate checkpoint due to sewer renovation", actionType: "write" },
  { timestamp: "2026-06-14 08:42:19", user: "wellness_gym_sup", role: "STAFF", module: "FitZone", action: "Review Booking Registry", details: "Fetched check-in records list for morning session (6:00 - 8:00 AM)", actionType: "read" },
  { timestamp: "2026-06-14 08:15:00", user: "sys_cron_service", role: "SYSTEM", module: "Finance", action: "Database Sync Summary", details: "Automated payment reconcile complete: 114 tuition payments verified", actionType: "read" },
  { timestamp: "2026-06-14 07:45:33", user: "warden_b4", role: "WARDEN", module: "Hostel", action: "Safety Issue Logged", details: "Logged geyser heating coil block malfunctioning in Block B 3rd Floor", actionType: "write" },
  { timestamp: "2026-06-13 18:22:11", user: "events_coordinator", role: "STAFF", module: "Events", action: "Deploy Event Schedule", details: "Registered 'IRIS hackathon season VII' in primary calendar scheduling", actionType: "write" },
  { timestamp: "2026-06-13 17:10:44", user: "lib_manager_2", role: "LIBRARIAN", module: "Library", action: "Stock Re-catalog", details: "Added 12 physical exemplars of 'Deep Learning with PyTorch'", actionType: "write" },
  { timestamp: "2026-06-13 16:34:55", user: "registrar_clerk_1", role: "STAFF", module: "Academics", action: "Batch Update Attendance", details: "Modified afternoon session attendance record for ME Section A", actionType: "override" },
  { timestamp: "2026-06-13 15:12:09", user: "unauth_mobile_access", role: "CLIENT", module: "Hostel", action: "Rejected Access Request", details: "Blocked gateway check-in request: ID-92842 has invalid curfew clearance pass", actionType: "unauthorized" },
  { timestamp: "2026-06-13 14:02:11", user: "academic_director", role: "DIRECTOR", module: "Executive Office", action: "Export Performance Summary", details: "Strategic read download: Institution-wide CGPA averages exported for Board", actionType: "read" },
  { timestamp: "2026-06-13 11:45:22", user: "canteen_head_cook", role: "STAFF", module: "Canteen", action: "Modify Menu Registry", details: "Enabled 'Dal Baati special' pricing index (₹80)", actionType: "write" },
  { timestamp: "2026-06-13 10:20:00", user: "faculty_ece_04", role: "FACULTY", module: "Academics", action: "Submit Midterm Grades", details: "Uploaded digital score sheet for Digital Signal Processing Lab", actionType: "write" },
  { timestamp: "2026-06-13 09:15:30", user: "transit_operator", role: "STAFF", module: "Transport", action: "Route Maintenance Log", details: "Sent vehicle #DL-03 for mechanical leaf-spring suspension servicing", actionType: "write" },
  { timestamp: "2026-06-12 16:45:12", user: "warden_block_c", role: "WARDEN", module: "Hostel", action: "Reallocate Bed Layout", details: "Moved ID-38419 from Room 202 to Room 304 due to wing water leaks", actionType: "write" },
  { timestamp: "2026-06-12 14:15:59", user: "lib_librarian", role: "LIBRARIAN", module: "Library", action: "Override Book Fine Caps", details: "Authorized standard cap override on textbook outstanding penalty", actionType: "override" }
];

// ----------------------------------------------------
// 4. COMPLIANCE ISSUES DATA (Exactly 3 issues)
// ----------------------------------------------------
export const complianceIssues: ComplianceIssue[] = [
  { id: "comp-1", description: "Library fine policy override by staff — 3 instances recorded", date: "June 14, 2026", severity: "warning" },
  { id: "comp-2", description: "Attendance record edit after submission — 1 instance recorded", date: "June 13, 2026", severity: "warning" },
  { id: "comp-3", description: "Unauthorized login attempt blocked — Gate security gateway", date: "June 14, 2026", severity: "critical" }
];
