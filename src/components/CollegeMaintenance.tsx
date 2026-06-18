import React, { useState } from "react";
import { 
  Building2, 
  MapPin, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ThumbsUp, 
  MessageSquare, 
  Trash2, 
  Plus, 
  Filter, 
  Sparkles 
} from "lucide-react";

export interface MaintenanceComplaint {
  id: string;
  category: string; // e.g. "Cleanliness", "Plumbing", "Electrical", "Infrastructure", "Pest Control"
  location: string;
  description: string;
  urgency: "low" | "medium" | "high";
  reportedBy: string;
  date: string;
  status: "Pending" | "In Progress" | "Resolved";
  upvotes: number;
  upvotedBy: string[]; // Track which emails upvoted
  feedback: string[];  // Support other student notes / feedback on the issue
}

interface CollegeMaintenanceProps {
  complaints: MaintenanceComplaint[];
  onAddComplaint: (complaint: MaintenanceComplaint) => void;
  onUpvoteComplaint: (id: string, userEmail: string) => void;
  onAddFeedback: (id: string, comment: string) => void;
  onDeleteComplaint?: (id: string) => void;
  userEmail: string;
  userRole: string;
  theme: string;
}

export default function CollegeMaintenance({
  complaints,
  onAddComplaint,
  onUpvoteComplaint,
  onAddFeedback,
  onDeleteComplaint,
  userEmail,
  userRole,
  theme
}: CollegeMaintenanceProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [category, setCategory] = useState("Cleanliness");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState<"low" | "medium" | "high">("medium");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  
  // Feedback comment state per complaint id
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !description.trim()) return;

    const newComplaint: MaintenanceComplaint = {
      id: `CM-${Math.floor(1000 + Math.random() * 9000)}`,
      category,
      location: location.trim(),
      description: description.trim(),
      urgency,
      reportedBy: userEmail,
      date: new Date().toLocaleDateString("en-US", { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      }),
      status: "Pending",
      upvotes: 0,
      upvotedBy: [],
      feedback: []
    };

    onAddComplaint(newComplaint);
    setLocation("");
    setDescription("");
    setUrgency("medium");
    setShowAddForm(false);
  };

  const handleCommentSubmit = (complaintId: string) => {
    const text = commentInputs[complaintId]?.trim();
    if (!text) return;

    onAddFeedback(complaintId, `${userEmail.split("@")[0]}: ${text}`);
    setCommentInputs(prev => ({ ...prev, [complaintId]: "" }));
  };

  // Filter complaints
  const filteredComplaints = complaints.filter(c => {
    const matchesStatus = filterStatus === "all" || c.status.toLowerCase() === filterStatus.toLowerCase();
    const matchesCategory = filterCategory === "all" || c.category.toLowerCase() === filterCategory.toLowerCase();
    return matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6 text-left" id="college-maintenance-root">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-purple-400 font-bold block mb-1.5">Campus Care System</span>
          <h2 className="text-2xl font-black tracking-tight font-orbitron uppercase text-white flex items-center gap-2.5">
            <Building2 className="w-6 h-6 text-purple-400" /> College Maintenance & Cleanliness
          </h2>
          <p className="text-gray-400 text-xs mt-1.5 font-sans leading-relaxed">
            Report cleanliness deficiencies, broken infrastructure, or sanitation issues directly to university operations. Track resolution pipelines and upvote urgent matters.
          </p>
        </div>

        {/* File Complaint Toggle Button */}
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold tracking-wider font-mono shadow-lg shadow-purple-500/10 cursor-pointer transition-all hover:-translate-y-0.5"
        >
          {showAddForm ? "CLOSE REPORT FORM" : "REACTION WORKSPACE / FILE COMPLAINT"}
          <Plus className={`w-4 h-4 transition-transform duration-300 ${showAddForm ? "rotate-45" : ""}`} />
        </button>
      </div>

      {/* NEW REPORT FORM PANEL */}
      {showAddForm && (
        <form 
          onSubmit={handleSubmit} 
          className="p-6 bg-purple-950/20 border border-purple-500/20 rounded-2xl space-y-4 font-mono animate-in slide-in-from-top-4 duration-300"
        >
          <div className="flex items-center gap-2 text-purple-300 text-xs font-black uppercase mb-1">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" /> REPORT AN OPERATIONAL DEFICIENCY
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category Dropdown */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-gray-400">DEFICIENCY CATEGORY</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Cleanliness">🧹 Cleanliness & Sanitation</option>
                <option value="Plumbing">🚰 Water & Plumbing</option>
                <option value="Electrical">⚡ Lights & Electrical</option>
                <option value="Infrastructure">🧱 Furniture & Structures</option>
                <option value="Pest Control">🐜 Pest Infestations</option>
              </select>
            </div>

            {/* Location Field */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-[10px] uppercase font-bold text-gray-400">LOCATION (e.g. Block C Canteen, Library Level 2, Room 402)</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  required
                  placeholder="Be precise to help the cleaning/tech crews find it"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Issue Description */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-gray-400">DESCRIPTION OF THE DEFICIENCY</label>
            <textarea
              required
              rows={3}
              placeholder="Provide exact details of the dirty area / trash overflow / pipe leaks / damages..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-purple-500 font-mono leading-relaxed"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            {/* Urgency Level Buttons */}
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="text-[10px] uppercase font-bold text-gray-400">URGENCY:</span>
              <div className="flex gap-1.5">
                {(["low", "medium", "high"] as const).map((level) => {
                  const colors = {
                    low: "bg-blue-950/40 border-blue-500/30 text-blue-300 hover:bg-blue-900/20",
                    medium: "bg-amber-950/40 border-amber-500/30 text-amber-300 hover:bg-amber-900/20",
                    high: "bg-red-950/40 border-red-500/30 text-red-300 hover:bg-red-900/20"
                  };
                  const activeColors = {
                    low: "bg-blue-900/60 border-blue-400 text-white shadow-[0_0_12px_rgba(59,130,246,0.2)]",
                    medium: "bg-amber-900/60 border-amber-400 text-white shadow-[0_0_12px_rgba(245,158,11,0.2)]",
                    high: "bg-red-900/60 border-red-400 text-white shadow-[0_0_12px_rgba(239,68,68,0.2)]"
                  };
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setUrgency(level)}
                      className={`px-3 py-1.5 rounded-lg text-[9px] uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                        urgency === level ? activeColors[level] : colors[level]
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Back Form Submits */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 sm:flex-none px-4 py-2 border border-white/10 hover:bg-white/5 rounded-lg text-xs"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="flex-1 sm:flex-none px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs tracking-wider"
              >
                DISPATCH COMPLAINT
              </button>
            </div>
          </div>
        </form>
      )}

      {/* FILTER & STATS ROW */}
      <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-gray-400">
            <Filter className="w-3.5 h-3.5 text-purple-400" />
            <span>FILTER BY:</span>
          </div>
          
          {/* Status Dropdown */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-black/60 border border-white/10 rounded-lg px-2.5 py-1 text-slate-300 text-[10.5px] cursor-pointer focus:outline-none focus:border-purple-500"
          >
            <option value="all">ALL PIPELINE STATUSES</option>
            <option value="pending">PENDING DISPATCH</option>
            <option value="in progress">IN PROGRESS</option>
            <option value="resolved">RESOLVED / VERIFIED</option>
          </select>

          {/* Category Dropdown */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-black/60 border border-white/10 rounded-lg px-2.5 py-1 text-slate-300 text-[10.5px] cursor-pointer focus:outline-none focus:border-purple-500"
          >
            <option value="all">ALL CATEGORIES</option>
            <option value="cleanliness">🧹 CLEANLINESS</option>
            <option value="plumbing">🚰 PLUMBING</option>
            <option value="electrical">⚡ ELECTRICAL</option>
            <option value="infrastructure">🧱 INFRASTRUCTURE</option>
            <option value="pest control">🐜 PEST CONTROL</option>
          </select>
        </div>

        {/* Mini stats */}
        <div className="flex items-center gap-4 text-[10.5px] text-gray-400 bg-black/20 px-3 py-1.5 rounded-lg">
          <div>
            TOTAL SUBMISSIONS: <span className="text-white font-bold">{complaints.length}</span>
          </div>
          <div className="h-3 w-px bg-white/10"></div>
          <div>
            ACTIVE PENDING: <span className="text-amber-400 font-bold">{complaints.filter(c => c.status !== "Resolved").length}</span>
          </div>
          <div className="h-3 w-px bg-white/10"></div>
          <div>
            RESOLVED: <span className="text-green-400 font-bold">{complaints.filter(c => c.status === "Resolved").length}</span>
          </div>
        </div>
      </div>

      {/* COMPLAINTS FEED LIST */}
      <div className="space-y-4">
        {filteredComplaints.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl bg-black/20 text-gray-500 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-gray-600 mx-auto animate-pulse" />
            <h4 className="font-orbitron text-xs font-bold uppercase tracking-wider text-gray-300">NO REPORTED DEFICIENCIES</h4>
            <p className="text-[10px] max-w-sm mx-auto font-sans leading-relaxed">
              No reported cleanliness or maintenance failures meet your active filters. Enjoy the neat surroundings or file a new concern.
            </p>
          </div>
        ) : (
          filteredComplaints.map((complaint) => {
            const urgencyStyles = {
              low: "bg-blue-950/30 border-blue-500/20 text-blue-400",
              medium: "bg-amber-950/30 border-amber-500/20 text-amber-400",
              high: "bg-red-950/30 border-red-500/20 text-red-400 animate-pulse"
            };

            const statusStyles = {
              Pending: "bg-gray-900 border-gray-600/30 text-gray-400",
              "In Progress": "bg-yellow-950/30 border-yellow-500/20 text-yellow-500",
              Resolved: "bg-green-950/30 border-green-500/20 text-green-400"
            };

            const iconsIdx = {
              Pending: <Clock className="w-3 h-3 text-gray-400" />,
              "In Progress": <Clock className="w-3 h-3 text-yellow-500 animate-spin" style={{ animationDuration: "3s" }} />,
              Resolved: <CheckCircle2 className="w-3 h-3 text-green-400" />
            };

            const hasUpvoted = complaint.upvotedBy?.includes(userEmail);

            return (
              <div 
                key={complaint.id} 
                className={`p-6 border rounded-xl flex flex-col justify-between transition-all duration-300 relative bg-black/40 ${
                  complaint.status === "Resolved" ? "border-green-500/20 opacity-85" : "border-white/10 hover:border-purple-500/20"
                }`}
              >
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-950/50 px-2 py-0.5 rounded border border-[#8A2BE2]/20 text-purple-300">
                      ID: {complaint.id}
                    </span>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-black/40 border border-white/10 text-gray-300 font-mono capitalize">
                      {complaint.category}
                    </span>
                    <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider font-mono ${urgencyStyles[complaint.urgency]}`}>
                      {complaint.urgency} Priority
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-500 font-mono">Reported {complaint.date}</span>
                    <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[9px] uppercase font-bold font-mono ${statusStyles[complaint.status]}`}>
                      {iconsIdx[complaint.status]}
                      {complaint.status}
                    </span>
                  </div>
                </div>

                {/* Content core */}
                <div className="py-4 space-y-3">
                  <div className="flex items-start gap-1.5 text-xs text-white/90">
                    <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white uppercase font-orbitron text-xs">LOCATION:</strong> {complaint.location}
                    </div>
                  </div>

                  <div className="p-3 bg-black/30 border border-white/5 rounded-lg text-[11.5px] leading-relaxed text-gray-300 font-sans whitespace-pre-wrap">
                    {complaint.description}
                  </div>
                </div>

                {/* Actions & Feedback Drawer */}
                <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {/* Upvote Button with Upvote Count */}
                    <button
                      onClick={() => onUpvoteComplaint(complaint.id, userEmail)}
                      disabled={complaint.status === "Resolved"}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10.5px] font-bold tracking-wider font-mono border transition-all cursor-pointer ${
                        hasUpvoted
                          ? "bg-purple-950/40 border-purple-500 text-purple-300"
                          : complaint.status === "Resolved"
                            ? "border-white/5 text-gray-500 cursor-not-allowed"
                            : "border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                      title={hasUpvoted ? "You upvoted this deficiency report" : "Upvote to raise administrative attention"}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${hasUpvoted ? "fill-purple-400 text-purple-400 animate-bounce" : ""}`} />
                      <span>UPVOTE ({complaint.upvotes})</span>
                    </button>

                    {/* Delete option if reported by themselves or admin */}
                    {(complaint.reportedBy === userEmail || userRole === "admin" || userRole === "director") && onDeleteComplaint && (
                      <button
                        onClick={() => onDeleteComplaint(complaint.id)}
                        className="p-1 px-2.5 rounded-lg border border-red-500/10 hover:border-red-500/40 hover:bg-red-950/20 text-red-400 hover:text-white text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-1"
                        title="Delete complaint report"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>DELETE</span>
                      </button>
                    )}
                  </div>

                  <span className="text-[10px] text-gray-500 font-mono">
                    Reporter Credential: <span className="text-gray-400 font-bold">{complaint.reportedBy.split("@")[0]}</span>
                  </span>
                </div>

                {/* Feedback Thread lists */}
                <div className="mt-4 pt-3 border-t border-white/5 bg-black/25 p-3 rounded-lg space-y-3.5">
                  <div className="flex items-center gap-1.5 text-gray-400 font-mono text-[10px] uppercase font-bold">
                    <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                    <span>Pipeline Feedback & Updates ({complaint.feedback.length})</span>
                  </div>

                  {complaint.feedback.length > 0 && (
                    <div className="space-y-1.5 max-h-36 overflow-y-auto">
                      {complaint.feedback.map((comment, index) => (
                        <div key={index} className="text-[10.5px] font-sans text-gray-400 leading-normal pl-2 border-l border-purple-500/30">
                          {comment}
                        </div>
                      ))}
                    </div>
                  )}

                  {complaint.status !== "Resolved" && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a comment or operational status note..."
                        value={commentInputs[complaint.id] || ""}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [complaint.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleCommentSubmit(complaint.id);
                          }
                        }}
                        className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                      />
                      <button
                        onClick={() => handleCommentSubmit(complaint.id)}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-[10px] font-bold tracking-wider font-mono transition-colors cursor-pointer shrink-0"
                      >
                        SEND
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
