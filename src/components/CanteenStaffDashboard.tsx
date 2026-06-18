import React, { useState, useEffect } from "react";
import { IrisLogo } from "./IrisLogo";
import {
  Clock, Search, Bell, Menu, ChevronLeft, ChevronRight, LayoutDashboard,
  Utensils, ClipboardList, Package, CalendarRange, BarChart3, LogOut,
  Sun, Moon, Plus, Trash2, Check, ArrowRight, CornerDownRight, AlertCircle,
  HelpCircle, Edit2, Sliders, TrendingUp, Save, Settings
} from "lucide-react";

interface CanteenStaffDashboardProps {
  userEmail: string;
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  onLogout: () => void;
}

// Interfaces
interface Order {
  id: string;
  studentName: string;
  items: string[];
  total: number;
  time: string;
  type: "Dine In" | "Take Away";
  status: "Pending" | "Preparing" | "Ready" | "Delivered";
}

interface MenuItem {
  name: string;
  category: "Breakfast" | "Lunch" | "Snacks" | "Beverages";
  price: number;
  available: boolean;
  description: string;
}

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  threshold: number;
}

interface MealSchedule {
  id: string;
  meal: "Breakfast" | "Lunch" | "Dinner";
  timeSlot: string;
  chips: string[];
  status: "OPEN" | "UPCOMING" | "CLOSED";
}

export default function CanteenStaffDashboard({
  userEmail,
  theme,
  setTheme,
  onLogout
}: CanteenStaffDashboardProps) {
  // Navigation
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Settings password states
  const [oldPasswordInput, setOldPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // System Time State
  const [currentTime, setCurrentTime] = useState<string>("");
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Soft Toast Notification State
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });
  const triggerToast = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  // 1. Live Orders State
  const [orders, setOrders] = useState<Order[]>([
    { id: "ORD-1280", studentName: "Shreyanshi Jangid", items: ["Masala Dosa x1", "Cold Coffee x1"], total: 220, time: "10 min ago", type: "Dine In", status: "Pending" },
    { id: "ORD-1279", studentName: "Rohan Malhotra", items: ["Paneer Roll x2", "Lime Soda x1"], total: 260, time: "15 min ago", type: "Take Away", status: "Pending" },
    { id: "ORD-1278", studentName: "Aaryan Kapoor", items: ["Veg Burger x1", "Pasta x1", "Cold Coffee x1"], total: 340, time: "22 min ago", type: "Dine In", status: "Preparing" },
    { id: "ORD-1277", studentName: "Ananya Roy", items: ["Samosa x2", "Masala Chai x1"], total: 70, time: "28 min ago", type: "Take Away", status: "Preparing" },
    { id: "ORD-1276", studentName: "Devansh Mehta", items: ["Dal Rice x1", "Lime Soda x2"], total: 240, time: "35 min ago", type: "Dine In", status: "Ready" },
    { id: "ORD-1275", studentName: "Ishita Goel", items: ["Veg Pizza Slice x2", "Cold Coffee x1"], total: 310, time: "42 min ago", type: "Take Away", status: "Ready" },
    { id: "ORD-1274", studentName: "Kabir Singh", items: ["Rajma Chawal x1", "Masala Chai x1"], total: 175, time: "1 hr ago", type: "Dine In", status: "Delivered" },
    { id: "ORD-1273", studentName: "Meera Nair", items: ["Poha x1", "Lime Soda x1"], total: 110, time: "2 hr ago", type: "Take Away", status: "Delivered" },
  ]);

  // Order List Filter Active Tab
  const [orderFilterTab, setOrderFilterTab] = useState<string>("All");

  // Advance Order Status Trigger Action
  const handleAdvanceOrderStatus = (id: string, currentStatus: string) => {
    let nextStatus: "Pending" | "Preparing" | "Ready" | "Delivered" = "Pending";
    let statusTextMsg = "";

    if (currentStatus === "Pending") {
      nextStatus = "Preparing";
      statusTextMsg = "begun preparation";
    } else if (currentStatus === "Preparing") {
      nextStatus = "Ready";
      statusTextMsg = "marked ready for collection";
    } else if (currentStatus === "Ready") {
      nextStatus = "Delivered";
      statusTextMsg = "delivered safely";
    } else {
      return; // Already delivered
    }

    setOrders(prev =>
      prev.map(ord => (ord.id === id ? { ...ord, status: nextStatus } : ord))
    );
    triggerToast(`Order ${id} is ${statusTextMsg} ✓`);
  };

  // 2. Menu Management State
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { name: "Masala Dosa", category: "Breakfast", price: 120, available: true, description: "Crisp rice crêpe loaded with spiced potatoes" },
    { name: "Poha", category: "Breakfast", price: 60, available: true, description: "Spiced flattened rice with roasted peanuts" },
    { name: "Veg Burger", category: "Snacks", price: 90, available: true, description: "Potato patty burger with crisp lettuce" },
    { name: "Paneer Roll", category: "Snacks", price: 110, available: true, description: "Whole wheat roll with roasted paneer cubes & secret spices" },
    { name: "Dal Rice", category: "Lunch", price: 130, available: true, description: "Authentic homemade yellow dal served with basmati rice" },
    { name: "Rajma Chawal", category: "Lunch", price: 145, available: true, description: "Rich kidney bean gravy over double-steamed rice" },
    { name: "Cold Coffee", category: "Beverages", price: 100, available: true, description: "Premium blended chicory roast with creamy milk" },
    { name: "Masala Chai", category: "Beverages", price: 30, available: true, description: "Saffron-infused hand-pulled traditional tea" },
    { name: "Pasta", category: "Snacks", price: 150, available: true, description: "Penne pasta tossed in fiery arrabbiata sauce" },
    { name: "Veg Pizza Slice", category: "Snacks", price: 110, available: true, description: "Thin crust with green pepper and heavy mozzarella" },
    { name: "Lime Soda", category: "Beverages", price: 50, available: true, description: "Bubbly lemonade with dynamic sweet/sour balance" },
    { name: "Samosa", category: "Snacks", price: 20, available: false, description: "Crisp pastry casing with savory green pea & potato filling" },
  ]);

  // Active Menu display filter
  const [menuFilterCategory, setMenuFilterCategory] = useState<string>("All");

  // Form block trigger state
  const [showAddMenuForm, setShowAddMenuForm] = useState<boolean>(false);
  const [newMenuName, setNewMenuName] = useState("");
  const [newMenuCategory, setNewMenuCategory] = useState<"Breakfast" | "Lunch" | "Snacks" | "Beverages">("Breakfast");
  const [newMenuPrice, setNewMenuPrice] = useState("");
  const [newMenuDesc, setNewMenuDesc] = useState("");
  const [newMenuAvailable, setNewMenuAvailable] = useState(true);

  const handleToggleMenuAvailability = (name: string) => {
    setMenuItems(prev =>
      prev.map(item => {
        if (item.name === name) {
          const updatedState = !item.available;
          triggerToast(`"${item.name}" availability set to ${updatedState ? 'Available' : 'Sold Out'} ✓`);
          return { ...item, available: updatedState };
        }
        return item;
      })
    );
  };

  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) {
      triggerToast("Item name is required");
      return;
    }
    const priceNum = parseFloat(newMenuPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      triggerToast("Please specify a valid price");
      return;
    }

    const newItem: MenuItem = {
      name: newMenuName.trim(),
      category: newMenuCategory,
      price: priceNum,
      available: newMenuAvailable,
      description: newMenuDesc.trim() || "Classic culinary recipe"
    };

    setMenuItems(prev => [...prev, newItem]);
    setNewMenuName("");
    setNewMenuPrice("");
    setNewMenuDesc("");
    setShowAddMenuForm(false);
    triggerToast(`Added "${newItem.name}" to menu catalog!`);
  };

  const handleDeleteMenuItem = (name: string) => {
    setMenuItems(prev => prev.filter(item => item.name !== name));
    triggerToast("Dish entry deleted");
  };

  // 3. Inventory State
  const [inventory, setInventory] = useState<InventoryItem[]>([
    { id: "INV-001", name: "Rice", quantity: 50, unit: "kg", threshold: 10 },
    { id: "INV-002", name: "Dal", quantity: 20, unit: "kg", threshold: 5 },
    { id: "INV-003", name: "Paneer", quantity: 2, unit: "kg", threshold: 3 },
    { id: "INV-004", name: "Bread", quantity: 1, unit: "loaf", threshold: 2 },
    { id: "INV-005", name: "Cold Drinks", quantity: 8, unit: "units", threshold: 10 },
    { id: "INV-006", name: "Oil", quantity: 10, unit: "L", threshold: 2 },
    { id: "INV-007", name: "Tea Powder", quantity: 5, unit: "kg", threshold: 1 },
    { id: "INV-008", name: "Maida", quantity: 15, unit: "kg", threshold: 5 },
  ]);

  // Inline Stock Edit State variables
  const [editingInventoryId, setEditingInventoryId] = useState<string | null>(null);
  const [editingInventoryQty, setEditingInventoryQty] = useState<string>("");

  const handleStartEditingStock = (item: InventoryItem) => {
    setEditingInventoryId(item.id);
    setEditingInventoryQty(item.quantity.toString());
  };

  const handleSaveStockQty = (id: string) => {
    const qtyVal = parseFloat(editingInventoryQty);
    if (isNaN(qtyVal) || qtyVal < 0) {
      triggerToast("Please write a valid stock level");
      return;
    }
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: qtyVal } : item))
    );
    setEditingInventoryId(null);
    triggerToast("Stock ledger entry updated");
  };

  // Compute stock levels
  const lowStockItems = inventory.filter(item => item.quantity <= item.threshold);
  const outOfStockCount = inventory.filter(item => item.quantity <= 0).length;

  // 4. Meal Schedule States
  const [mealSchedule, setMealSchedule] = useState<MealSchedule[]>([
    { id: "MEAL-1", meal: "Breakfast", timeSlot: "8:00–10:00 AM", chips: ["Aloo Paratha", "Tea", "Curd"], status: "OPEN" },
    { id: "MEAL-2", meal: "Lunch", timeSlot: "12:30–2:30 PM", chips: ["Dal", "Rice", "Roti", "Sabzi"], status: "UPCOMING" },
    { id: "MEAL-3", meal: "Dinner", timeSlot: "7:30–9:00 PM", chips: ["Paneer", "Rice", "Salad"], status: "UPCOMING" },
  ]);

  // Editing structures
  const [editingMealTimeId, setEditingMealTimeId] = useState<string | null>(null);
  const [newMealTimeValue, setNewMealTimeValue] = useState("");
  const [newChipValue, setNewChipValue] = useState("");
  const [activeChipMealId, setActiveChipMealId] = useState<string | null>(null);

  const handleAddChipToMeal = (id: string) => {
    if (!newChipValue.trim()) return;
    setMealSchedule(prev =>
      prev.map(m => {
        if (m.id === id) {
          return { ...m, chips: [...m.chips, newChipValue.trim()] };
        }
        return m;
      })
    );
    setNewChipValue("");
    triggerToast("Meal option tag appended");
  };

  const handleRemoveChipFromMeal = (mealId: string, chipIndex: number) => {
    setMealSchedule(prev =>
      prev.map(m => {
        if (m.id === mealId) {
          const updatedChips = [...m.chips];
          updatedChips.splice(chipIndex, 1);
          return { ...m, chips: updatedChips };
        }
        return m;
      })
    );
    triggerToast("Item removed from schedule template");
  };

  const handleToggleMealStatus = (mealId: string, currentStatus: "OPEN" | "UPCOMING" | "CLOSED") => {
    let nextStatus: "OPEN" | "UPCOMING" | "CLOSED" = "OPEN";
    if (currentStatus === "OPEN") nextStatus = "CLOSED";
    else if (currentStatus === "CLOSED") nextStatus = "UPCOMING";
    else nextStatus = "OPEN";

    setMealSchedule(prev =>
      prev.map(m => (m.id === mealId ? { ...m, status: nextStatus } : m))
    );
    triggerToast(`Meal state advanced to ${nextStatus} ✓`);
  };

  const handleSaveMealTimeOverride = (id: string, timeStr: string) => {
    setMealSchedule(prev =>
      prev.map(m => (m.id === id ? { ...m, timeSlot: timeStr } : m))
    );
    setEditingMealTimeId(null);
    triggerToast("Session intervals updated securely ✓");
  };

  // 5. Sales Reports Config
  const [dateFrom, setDateFrom] = useState("2026-06-08");
  const [dateTo, setDateTo] = useState("2026-06-14");
  const [salesReportGenerated, setSalesReportGenerated] = useState(true);

  // Stats
  const [reportRevenue, setReportRevenue] = useState(8450);
  const [reportOrdersCount, setReportOrdersCount] = useState(124);
  const [reportAvgOrder, setReportAvgOrder] = useState(68);
  const [reportTopSellingItem, setReportTopSellingItem] = useState("Paneer Roll");

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    setSalesReportGenerated(true);
    triggerToast("Analytical charts computed for specified scope ✓");
  };

  // Static Sales Data Representation
  const dailySalesTrend = [
    { day: "Mon", amount: 6200 },
    { day: "Tue", amount: 7350 },
    { day: "Wed", amount: 8900 },
    { day: "Thu", amount: 6700 },
    { day: "Fri", amount: 9800 },
    { day: "Sat", amount: 5400 },
    { day: "Today", amount: 8450 },
  ];

  const topItemsByVolume = [
    { name: "Paneer Roll", units: 48, revenue: 5280 },
    { name: "Cold Coffee", units: 39, revenue: 3900 },
    { name: "Masala Dosa", units: 31, revenue: 3720 },
    { name: "Lime Soda", units: 28, revenue: 1400 },
    { name: "Samosa", units: 25, revenue: 500 }
  ];

  return (
    <div className="relative min-h-screen bg-[#070114] text-[#E2E8F0] font-sans flex flex-col z-30 selection:bg-indigo-600/30">
      
      {/* TOP HEADER STATUS BAR (56px) */}
      <header className="h-14 border-b border-white/8 bg-[#0E0025]/85 backdrop-blur-md z-[60] px-4 md:px-6 flex items-center justify-between sticky top-0">
        
        {/* Left Side: Back and Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <IrisLogo className="w-8 h-8 shrink-0" theme={theme} />
            <span className="font-orbitron font-extrabold text-[#E2E8F0] tracking-wider text-sm md:text-sm flex items-center gap-1.5 leading-none">
              IRIS <span className="bg-gradient-to-r from-indigo-400 to-[#5F00B3] bg-clip-text text-transparent font-black">CANTEEN</span>
              <span className="text-[9px] font-mono text-indigo-300 font-bold px-2 py-0.5 rounded border border-indigo-500/10 bg-indigo-950/20">
                Staff Console
              </span>
            </span>
          </div>
        </div>

        {/* Center: Search input */}
        <div className="hidden md:flex relative w-64">
          <input
            type="text"
            placeholder="Search orders or inventory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#050012]/60 border border-white/10 rounded-xl px-3 py-1.5 pl-8 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
          />
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-500" />
        </div>

        {/* Right side information controls */}
        <div className="flex items-center gap-2 md:gap-4 font-mono text-xs">
          {/* Indicator Bell */}
          <button 
            onClick={() => triggerToast("All terminal sockets securely synched.")}
            className="p-2 border border-white/8 bg-[#0E0025] text-indigo-400 hover:text-white rounded transition-colors cursor-pointer relative"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-[#070114] animate-ping" />
          </button>
        </div>
      </header>

      {/* COMPLIANT LAYOUT CONTAINER */}
      <div className="flex-1 flex flex-col md:flex-row relative">

        {/* MOBILE HORIZONTAL NAVIGATION CARDS */}
        <div className="flex md:hidden bg-[#0A0019] border-b border-white/8 p-2 overflow-x-auto whitespace-nowrap gap-1 z-50 scrollbar-none sticky top-14">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "orders", label: "Live Orders" },
            { id: "menu", label: "Menu Catalog" },
            { id: "inventory", label: "Inventory" },
            { id: "schedule", label: "Meal Schedule" },
            { id: "sales", label: "Sales Analytics" },
            { id: "settings", label: "Settings" }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                activeSection === item.id 
                  ? "bg-[#4B0082] border-indigo-500 text-white" 
                  : "bg-white/2 border-white/5 text-gray-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* LEFT COMPLIANT SIDEBAR (220px to 68px) */}
        <aside 
          className={`hidden md:flex flex-col border-r border-white/8 bg-[#050012]/95 backdrop-blur-xl shrink-0 transition-all duration-300 relative z-50 ${
            sidebarExpanded ? "w-[230px]" : "w-[68px]"
          }`}
        >
          {/* Fold/unfold side button */}
          <button 
            onClick={() => setSidebarExpanded(!sidebarExpanded)}
            className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0D0022] border border-white/8 flex items-center justify-center hover:bg-[#5F00B3] hover:text-white text-gray-400 transition-colors cursor-pointer z-50"
          >
            {sidebarExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Navigation Items */}
          <nav className="flex-1 py-6 px-3 space-y-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "orders", label: "Live Orders", icon: ClipboardList, badge: orders.filter(o => o.status !== "Delivered").length },
              { id: "menu", label: "Menu Management", icon: Utensils },
              { id: "inventory", label: "Inventory", icon: Package, badge: lowStockItems.length > 0 ? lowStockItems.length : undefined },
              { id: "schedule", label: "Meal Schedule", icon: CalendarRange },
              { id: "sales", label: "Sales Reports", icon: BarChart3 },
              { id: "settings", label: "Settings", icon: Settings }
            ].map(item => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left transition-all text-xs font-medium cursor-pointer relative group ${
                    isActive 
                      ? "bg-[#4B0082]/25 text-[#E2E8F0] border border-indigo-500/25 font-bold" 
                      : "text-gray-400 hover:text-[#E2E8F0] hover:bg-white/2 border border-transparent"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? "text-indigo-400" : "text-gray-400"}`} />
                  {sidebarExpanded && <span className="truncate">{item.label}</span>}
                  
                  {/* Badge Counter */}
                  {item.badge !== undefined && sidebarExpanded && (
                    <span className="ml-auto bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 text-[9px] px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}

                  {/* Anchor left active glow bar */}
                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3.5px] bg-[#5F00B3] rounded-r-md" />
                  )}

                  {/* Collapse Hover Tag */}
                  {!sidebarExpanded && (
                    <span className="fixed left-20 bg-[#0A0019] border border-white/10 px-2 py-1 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 font-sans shadow-lg uppercase tracking-wide">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom Staff ID Segment */}
          <div className="p-3 border-t border-white/8">
            <div className={`p-2.5 rounded-2xl bg-white/2 border border-white/5 flex items-center gap-3 ${!sidebarExpanded ? "justify-center" : ""}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4B0082] to-[#5F00B3] flex items-center justify-center text-white font-extrabold text-[13px] tracking-wide shadow-md uppercase scale-95 shrink-0">
                RK
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden">
                  <span className="block text-xs font-bold text-[#E2E8F0] truncate">Ramesh Kumar</span>
                  <span className="inline-block mt-0.5 text-[8px] font-mono bg-indigo-950 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded uppercase">
                    Canteen Staff
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* WORKPLACE VIEWPORT PORT */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto z-10 max-w-full">
          <div className="max-w-6xl mx-auto space-y-6">

            {/* ━━━ SECTION 1: DASHBOARD VIEW ━━━ */}
            {activeSection === "dashboard" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Visual Header titles */}
                <div>
                  <h2 className="text-2xl md:text-[1.65rem] font-bold font-orbitron text-white leading-tight">
                    Canteen Staff Console
                  </h2>
                  <p className="text-xs text-gray-400 font-sans mt-0.5 font-light">
                    School Dining Operational Ledger • {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • Portal Status: <span className="text-emerald-400 font-semibold">ONLINE</span>
                  </p>
                </div>

                {/* 4 STAT CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Pending Orders", val: orders.filter(o => o.status === "Pending" || o.status === "Preparing").length, desc: "Active queue queue", icon: ClipboardList, color: "from-[#4B0082] to-[#5F00B3]" },
                    { title: "Completed Today", val: "124", desc: "Successfully delivered", icon: Check, color: "from-emerald-800 to-emerald-600" },
                    { title: "Revenue Today", val: `₹${reportRevenue.toLocaleString()}`, desc: "Synced directly", icon: TrendingUp, color: "from-violet-800 to-indigo-600" },
                    { title: "Low Stock Items", val: lowStockItems.length, desc: "Requires quick replenishment", icon: Package, color: "from-amber-800 to-amber-600" }
                  ].map((st, i) => {
                    const StatIcon = st.icon;
                    return (
                      <div key={i} className="p-4 bg-white/2 border border-white/8 rounded-2xl relative overflow-hidden shadow-xl hover:bg-white/4 transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider text-gray-400 block">{st.title}</span>
                          <StatIcon className="w-4 h-4 text-indigo-400 opacity-65" />
                        </div>
                        <span className="text-3xl font-bold font-orbitron text-white block mt-2">{st.val}</span>
                        <span className="text-[9px] font-mono text-indigo-300 mt-1 block">{st.desc}</span>
                        {/* Indigo bottom visual bar */}
                        <div className="absolute bottom-0 left-0 h-[2.5px] w-full bg-gradient-to-r from-indigo-600 to-indigo-400" />
                      </div>
                    );
                  })}
                </div>

                {/* TWO ZONE GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* QUICK QUEUE PREVIEW */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider font-orbitron text-indigo-300 flex items-center justify-between">
                        <span>Quick queue preview</span>
                        <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded">
                          Recent Pending
                        </span>
                      </h3>
                      
                      <div className="divide-y divide-white/5 pt-2 space-y-2">
                        {orders.filter(o => o.status === "Pending").slice(0, 3).map((item, id) => (
                          <div key={id} className="pt-3 first:pt-0 flex items-center justify-between gap-2.5 text-xs">
                            <div>
                              <span className="block font-semibold text-white">{item.studentName}</span>
                              <span className="text-[10px] font-mono text-indigo-400 block truncate max-w-[240px]">{item.items.join(", ")}</span>
                            </div>
                            <div className="text-right flex items-center gap-3">
                              <span className="font-mono text-[10px] text-gray-400">{item.time}</span>
                              <span className="font-bold text-white">₹{item.total}</span>
                            </div>
                          </div>
                        ))}
                        {orders.filter(o => o.status === "Pending").length === 0 && (
                          <p className="text-xs text-gray-500 py-4 italic text-center">No pending orders waiting. All caught up!</p>
                        )}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setOrderFilterTab("Pending");
                          setActiveSection("orders");
                        }}
                        className="w-full py-2.5 rounded-xl bg-indigo-950/40 hover:bg-indigo-900/30 border border-indigo-500/20 hover:border-indigo-500/50 text-xs font-semibold text-indigo-300 transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        View in Queue
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* LOW STOCK WARNING ALERT */}
                  <div className="p-5 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl border-l-[4px] border-l-rose-500 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider font-orbitron text-rose-400 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                        Low Stock Alert Banner
                      </h3>
                      <p className="text-[11px] text-gray-400">The following pantry components have dropped below defined thresholds and need refills.</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        {lowStockItems.slice(0, 4).map((i, idx) => (
                          <div key={idx} className="p-3 bg-rose-500/5 border border-rose-500/15 rounded-xl flex items-center justify-between text-xs font-mono">
                            <div>
                              <span className="block font-semibold text-[#E2E8F0]">{i.name}</span>
                              <span className="text-[10px] text-rose-400">Min Req: {i.threshold} {i.unit}</span>
                            </div>
                            <span className="text-rose-400 font-bold bg-rose-950/20 px-2 py-1 rounded text-[11px]">
                              {i.quantity} {i.unit}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => setActiveSection("inventory")}
                        className="w-full py-2.5 rounded-xl bg-white/2 hover:bg-white/5 border border-white/10 text-xs text-gray-300 font-semibold text-center cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        Refill Inventory Stock
                        <CornerDownRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ━━━ SECTION 2: LIVE ORDERS VIEW ━━━ */}
            {activeSection === "orders" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white flex items-center gap-2">
                      Live Order Queue
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                      <span className="text-xs text-indigo-300 bg-indigo-950/40 border border-indigo-500/20 px-2.5 py-0.5 rounded font-mono font-bold">
                        {orders.filter(o => o.status !== "Delivered").length} Active
                      </span>
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5 font-light">
                      Dispatch live cafeteria tickets, handle preparation transitions, and update collection markers
                    </p>
                  </div>
                </div>

                {/* FILTER TABS */}
                <div className="flex flex-wrap gap-2 bg-indigo-950/15 p-1 rounded-xl border border-white/5">
                  {["All", "Pending", "Preparing", "Ready", "Delivered"].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setOrderFilterTab(tab)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        orderFilterTab === tab 
                          ? "bg-[#4B0082] text-white shadow-md" 
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* ACTIVE STACK CARD GRID */}
                <div className="space-y-3.5">
                  {orders
                    .filter(o => orderFilterTab === "All" ? true : o.status === orderFilterTab)
                    .map(item => {
                      // Status mapping helpers
                      let stateBorderColor = "border-l-indigo-500";
                      let statePillStyle = "bg-indigo-500/10 text-indigo-300 border-indigo-500/20";
                      let nextActionBtn = null;

                      if (item.status === "Pending") {
                        stateBorderColor = "border-l-purple-500";
                        statePillStyle = "bg-purple-500/10 text-purple-300 border-purple-500/20";
                        nextActionBtn = (
                          <button
                            onClick={() => handleAdvanceOrderStatus(item.id, item.status)}
                            className="bg-gradient-to-r from-orange-600 to-amber-500 hover:opacity-90 font-bold px-4 py-2 rounded-xl text-xs text-white opacity-100 transition-opacity cursor-pointer inline-flex items-center gap-1.5"
                          >
                            Start Preparing
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        );
                      } else if (item.status === "Preparing") {
                        stateBorderColor = "border-l-orange-500";
                        statePillStyle = "bg-orange-500/10 text-orange-300 border-orange-500/20";
                        nextActionBtn = (
                          <button
                            onClick={() => handleAdvanceOrderStatus(item.id, item.status)}
                            className="bg-gradient-to-r from-blue-700 to-indigo-600 hover:opacity-90 font-bold px-4 py-2 rounded-xl text-xs text-white cursor-pointer inline-flex items-center gap-1.5"
                          >
                            Mark Ready
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        );
                      } else if (item.status === "Ready") {
                        stateBorderColor = "border-l-blue-500";
                        statePillStyle = "bg-blue-500/10 text-blue-300 border-blue-500/20";
                        nextActionBtn = (
                          <button
                            onClick={() => handleAdvanceOrderStatus(item.id, item.status)}
                            className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:opacity-90 font-bold px-4 py-2 rounded-xl text-xs text-white cursor-pointer inline-flex items-center gap-1.5 animate-pulse"
                          >
                            Mark Delivered
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        );
                      } else {
                        stateBorderColor = "border-l-emerald-600";
                        statePillStyle = "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
                      }

                      return (
                        <div 
                          key={item.id} 
                          className={`p-5 bg-white/2 hover:bg-white/4 border border-white/8 rounded-2xl shadow-lg border-l-[5px] ${stateBorderColor} flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all`}
                        >
                          <div className="space-y-1">
                            {/* Ticket header line */}
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-sm font-bold text-white">{item.id}</span>
                              <span className="text-xs text-gray-400">• {item.studentName}</span>
                              <span className="text-[10px] bg-[#0E0025] px-2 py-0.5 rounded border border-white/5 font-mono text-indigo-300">
                                {item.type}
                              </span>
                            </div>

                            {/* Item chips lists */}
                            <div className="flex flex-wrap gap-1.5 pt-1.5">
                              {item.items.map((i, idx) => (
                                <span key={idx} className="bg-indigo-950/30 border border-indigo-500/10 text-indigo-200 text-[11px] px-2.5 py-0.5 rounded font-sans font-light">
                                  {i}
                                </span>
                              ))}
                            </div>

                            {/* Metadata timestamps */}
                            <div className="text-[10px] font-mono text-gray-500 pt-1">
                              Ordered: {item.time} • Transaction Complete
                            </div>
                          </div>

                          <div className="flex items-center gap-3 md:gap-5 justify-between shrink-0">
                            {/* Total Price & State display */}
                            <div className="text-right">
                              <span className="block text-xs text-gray-400 font-mono">Invoice Value</span>
                              <span className="font-orbitron font-bold text-base text-white">₹{item.total}</span>
                            </div>

                            {/* Status label Pill button */}
                            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded inline-block border ${statePillStyle}`}>
                              {item.status}
                            </span>

                            {/* Dynamic Action Trigger Button */}
                            {nextActionBtn && (
                              <div className="pl-2 border-l border-white/5">
                                {nextActionBtn}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  {orders.filter(o => orderFilterTab === "All" ? true : o.status === orderFilterTab).length === 0 && (
                    <div className="p-12 text-center text-gray-500 border border-dashed border-white/10 rounded-2xl">
                      <HelpCircle className="w-8 h-8 text-indigo-500/30 mx-auto mb-2" />
                      <p className="text-xs font-mono">No order records found in queue stage "{orderFilterTab}"</p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 3: MENU MANAGEMENT VIEW ━━━ */}
            {activeSection === "menu" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Menu Management</h2>
                    <p className="text-xs text-gray-400">Configure public price tags, toggle dynamic spot availability switches, and introduce new recipes</p>
                  </div>
                  <div>
                    <button
                      onClick={() => setShowAddMenuForm(!showAddMenuForm)}
                      className="bg-indigo-700 hover:bg-indigo-600 border border-indigo-500 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer select-none inline-flex items-center gap-1.5 shadow-md"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {showAddMenuForm ? "Collpase Form" : "Add New Item"}
                    </button>
                  </div>
                </div>

                {/* INSERT NEW DISH FORM REGISTRY */}
                {showAddMenuForm && (
                  <form onSubmit={handleAddMenuItem} className="p-6 bg-white/2 border border-white/8 rounded-2xl gap-4 grid grid-cols-1 md:grid-cols-2 shadow-2xl animate-slide-in">
                    <div className="col-span-1 md:col-span-2 border-b border-white/5 pb-2">
                      <h3 className="font-orbitron text-sm font-semibold text-indigo-300">Publish New Canteen Deal</h3>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Item Plate Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Masala Dosa Classic"
                        value={newMenuName}
                        onChange={(e) => setNewMenuName(e.target.value)}
                        className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Category Bracket</label>
                      <select
                        value={newMenuCategory}
                        onChange={(e: any) => setNewMenuCategory(e.target.value)}
                        className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500"
                      >
                        <option value="Breakfast">Breakfast Selection</option>
                        <option value="Lunch">Lunch Buffet</option>
                        <option value="Snacks">Snacks & Tapas</option>
                        <option value="Beverages">Liquid & Beverages</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Pricing Coin (INR)</label>
                      <input
                        type="number"
                        placeholder="e.g. 120"
                        value={newMenuPrice}
                        onChange={(e) => setNewMenuPrice(e.target.value)}
                        className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500 font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Spot status on publish</label>
                      <div className="flex items-center gap-3 h-10 mt-1">
                        <input
                          type="checkbox"
                          checked={newMenuAvailable}
                          onChange={(e) => setNewMenuAvailable(e.target.checked)}
                          id="availCheck"
                          className="w-4 h-4 text-indigo-600 rounded bg-[#0D0025]"
                        />
                        <label htmlFor="availCheck" className="text-xs text-gray-300 font-sans cursor-pointer">
                          Directly list as "Available" for instant scholar orders
                        </label>
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                      <label className="text-[10px] uppercase font-mono font-bold tracking-wider text-gray-400 block mb-1">Item Description / Details</label>
                      <textarea
                        rows={2}
                        placeholder="Ingredients highlight or delivery guidelines..."
                        value={newMenuDesc}
                        onChange={(e) => setNewMenuDesc(e.target.value)}
                        className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="col-span-1 md:col-span-2 flex justify-end gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddMenuForm(false)}
                        className="px-4 py-2 border border-white/10 text-xs text-gray-400 rounded-xl hover:bg-white/5 cursor-pointer"
                      >
                        Abandon Item
                      </button>
                      <button
                        type="submit"
                        className="bg-indigo-700 hover:bg-indigo-600 text-xs font-bold text-white px-5 py-2.5 rounded-xl cursor-pointer shadow"
                      >
                        Save Item Entry
                      </button>
                    </div>
                  </form>
                )}

                {/* CATEGORY SELECTOR FILTERS */}
                <div className="flex gap-1.5 flex-wrap">
                  {["All", "Breakfast", "Lunch", "Snacks", "Beverages"].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setMenuFilterCategory(cat)}
                      className={`text-xs font-semibold px-4 py-2 tracking-wide rounded-xl border transition-all cursor-pointer ${
                        menuFilterCategory === cat 
                          ? "bg-indigo-950/40 border-indigo-500 text-white shadow" 
                          : "bg-white/2 border-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* MENU DETAILS TABLE SHEET */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-3">
                  <div className="overflow-x-auto border border-white/10 rounded-xl">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="bg-[#0B0117] border-b border-white/10">
                        <tr>
                          <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Item Name</th>
                          <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Category</th>
                          <th className="p-3 text-[10px] text-gray-400 font-bold uppercase">Base Price</th>
                          <th className="p-3 text-[10px] text-gray-400 font-bold uppercase text-center">Status Flag</th>
                          <th className="p-3 text-[10px] text-gray-400 font-bold uppercase text-right">Delete</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-gray-300">
                        {menuItems
                          .filter(item => menuFilterCategory === "All" || item.category === menuFilterCategory)
                          .map((item, idx) => (
                            <tr key={idx} className="hover:bg-white/2">
                              <td className="p-3">
                                <span className="block font-sans font-bold text-white">{item.name}</span>
                                <span className="text-[10px] font-sans text-gray-500 block truncate max-w-xs">{item.description}</span>
                              </td>
                              <td className="p-3">
                                <span className="bg-indigo-950/25 border border-indigo-500/10 text-indigo-400 text-[10px] px-2 py-0.5 rounded uppercase">
                                  {item.category}
                                </span>
                              </td>
                              <td className="p-3 font-semibold text-white">₹{item.price}</td>
                              <td className="p-3 text-center">
                                {/* CSS ONLY TOGGLE SWITCH */}
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    onClick={() => handleToggleMenuAvailability(item.name)}
                                    className={`w-28 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all border font-mono cursor-pointer ${
                                      item.available
                                        ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/20 hover:bg-indigo-500/25"
                                        : "bg-gray-500/10 text-gray-400 border-white/5 hover:bg-gray-500/20"
                                    }`}
                                  >
                                    {item.available ? "AVAILABLE" : "SOLD OUT"}
                                  </button>
                                </div>
                              </td>
                              <td className="p-3 text-right">
                                <button
                                  onClick={() => handleDeleteMenuItem(item.name)}
                                  className="p-1 px-2.5 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-950/25 rounded-lg transition-all cursor-pointer"
                                  title="Retrench Recipe Deal"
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
            )}

            {/* ━━━ SECTION 4: INVENTORY VIEW ━━━ */}
            {activeSection === "inventory" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Inventory Management</h2>
                  <p className="text-xs text-gray-400 mt-0.5 font-light">
                    Track vital canteen flour, oil, milk, and protein stock indices and manage thresholds
                  </p>
                </div>

                {/* LOW STOCK ALERT BANNER (glass card, red left border) */}
                {lowStockItems.length > 0 && (
                  <div className="p-4 bg-white/2 border border-white/8 rounded-2xl shadow-xl border-l-[4px] border-l-rose-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-white font-orbitron uppercase">Threshold limits crossed!</h4>
                        <p className="text-xs text-gray-400">
                          {lowStockItems.length} pantry items are currently running below minimum safety levels:{" "}
                          <span className="text-rose-400 font-bold font-mono">
                            {lowStockItems.map(i => `${i.name} (${i.quantity}/${i.threshold}${i.unit})`).join(", ")}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* INVENTORY TABLE PANEL */}
                <div className="p-6 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-3">
                  <div className="flex justify-between items-center bg-black/35 px-4 py-2.5 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Dynamic Pantry Stock Ledger</span>
                    <span className="text-[10px] font-mono text-indigo-300">Total Rows: {inventory.length}</span>
                  </div>

                  <div className="overflow-x-auto border border-white/10 rounded-xl">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="bg-[#0B0117] border-b border-white/10 text-gray-400 font-bold">
                        <tr>
                          <th className="p-3 text-[10px] uppercase">ID</th>
                          <th className="p-3 text-[10px] uppercase">Material Item Name</th>
                          <th className="p-3 text-[10px] uppercase">Available Stock</th>
                          <th className="p-3 text-[10px] uppercase">Limit Threshold</th>
                          <th className="p-3 text-[10px] uppercase text-center">Status Flag</th>
                          <th className="p-3 text-[10px] uppercase text-right">Stock Update</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {inventory.map((item) => {
                          // Dynamic Status pill computation
                          let statusPillStyle = "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
                          let statusLabelText = "In Stock";

                          if (item.quantity <= 0) {
                            statusPillStyle = "bg-rose-500/10 text-rose-300 border-rose-500/20";
                            statusLabelText = "Out of Stock";
                          } else if (item.quantity <= item.threshold) {
                            statusPillStyle = "bg-amber-500/10 text-amber-300 border-amber-500/20";
                            statusLabelText = "Low Stock";
                          }

                          const isCurrentlyEditing = editingInventoryId === item.id;

                          return (
                            <tr key={item.id} className="hover:bg-white/2 text-gray-300">
                              <td className="p-3 text-indigo-400 font-bold">{item.id}</td>
                              <td className="p-3 font-sans font-bold text-white">{item.name}</td>
                              <td className="p-3">
                                {isCurrentlyEditing ? (
                                  <div className="flex items-center gap-1.5 shrink-0 max-w-[120px]">
                                    <input 
                                      type="number"
                                      value={editingInventoryQty}
                                      onChange={(e) => setEditingInventoryQty(e.target.value)}
                                      className="bg-black/80 border border-indigo-500 rounded px-2 py-1 text-xs text-white max-w-[80px]"
                                    />
                                    <span className="text-[11px] text-gray-500 mt-1 block">{item.unit}</span>
                                  </div>
                                ) : (
                                  <span className="font-bold text-white">{item.quantity} {item.unit}</span>
                                )}
                              </td>
                              <td className="p-3 text-[#E2E8F0] font-light">{item.threshold} {item.unit}</td>
                              <td className="p-3 text-center">
                                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border inline-block ${statusPillStyle}`}>
                                  {statusLabelText}
                                </span>
                              </td>
                              <td className="p-3 text-right">
                                {isCurrentlyEditing ? (
                                  <button
                                    onClick={() => handleSaveStockQty(item.id)}
                                    className="p-1 px-2.5 bg-indigo-700 hover:bg-indigo-600 text-[10px] font-mono font-bold text-white rounded-lg transition-all cursor-pointer inline-flex items-center gap-1 shrink-0 shadow-md"
                                  >
                                    <Save className="w-3 h-3" />
                                    Save
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleStartEditingStock(item)}
                                    className="p-1 px-2.5 border border-[#8A2BE2]/20 text-[#8A2BE2] hover:text-white hover:bg-[#8A2BE2]/10 rounded-lg transition-all cursor-pointer"
                                  >
                                    Update Stock
                                  </button>
                                )}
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

            {/* ━━━ SECTION 5: MEAL SCHEDULE VIEW ━━━ */}
            {activeSection === "schedule" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div>
                  <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Today's Meal Schedule</h2>
                  <p className="text-xs text-gray-400 mt-0.5 font-light">Set available menu tags, control timing slots, and publish meal banners for scholar mobile dashboards</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {mealSchedule.map((card) => {
                    // Meal visual decoration
                    let cardIcon = "🍳";
                    let stateBadgeColor = "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
                    if (card.meal === "Lunch") {
                      cardIcon = "🍲";
                    } else if (card.meal === "Dinner") {
                      cardIcon = "🍛";
                    }

                    if (card.status === "CLOSED") {
                      stateBadgeColor = "bg-rose-500/10 text-rose-300 border-rose-500/20";
                    } else if (card.status === "UPCOMING") {
                      stateBadgeColor = "bg-amber-500/10 text-amber-300 border-amber-500/20";
                    }

                    const isCurrentlyOverridingTime = editingMealTimeId === card.id;

                    return (
                      <div key={card.id} className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl flex flex-col justify-between space-y-4">
                        <div className="space-y-3.5">
                          {/* Card upper info */}
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{cardIcon}</span>
                              <div>
                                <h4 className="text-base font-bold text-white leading-none">{card.meal}</h4>
                                <span className="text-[10px] text-gray-500 block mt-1">Operational Deal</span>
                              </div>
                            </div>
                            <span className={`text-[9px] font-mono font-black border uppercase px-2 py-0.5 rounded ${stateBadgeColor}`}>
                              {card.status}
                            </span>
                          </div>

                          {/* Editable slot timeframe */}
                          <div className="p-2 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between text-xs font-mono">
                            <span className="text-gray-500">TIME SLOT</span>
                            {isCurrentlyOverridingTime ? (
                              <input 
                                type="text"
                                defaultValue={card.timeSlot}
                                onBlur={(e) => handleSaveMealTimeOverride(card.id, e.target.value)}
                                onKeyDown={(e: any) => {
                                  if (e.key === "Enter") handleSaveMealTimeOverride(card.id, e.target.value);
                                }}
                                className="bg-[#050012]/80 border border-indigo-500 text-xs text-indigo-300 font-bold rounded px-1.5 py-0.5 max-w-[120px] focus:outline-none"
                                autoFocus
                              />
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingMealTimeId(card.id);
                                  setNewMealTimeValue(card.timeSlot);
                                }}
                                className="text-indigo-400 hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer select-none border-b border-dashed border-indigo-500/30"
                                title="Click to override"
                              >
                                {card.timeSlot}
                                <Edit2 className="w-3 h-3 text-indigo-400 opacity-60" />
                              </button>
                            )}
                          </div>

                          {/* Core dynamic food item tags */}
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Menu Items Offered</span>
                            <div className="flex flex-wrap gap-1.5">
                              {card.chips.map((chip, idx) => (
                                <span key={idx} className="bg-white/2 border border-white/8 hover:border-indigo-400/30 text-xs font-sans text-[#E2E8F0] px-2.5 py-1 rounded-xl inline-flex items-center gap-1.5 hover:bg-white/4 group transition-all">
                                  {chip}
                                  <button
                                    onClick={() => handleRemoveChipFromMeal(card.id, idx)}
                                    className="text-gray-500 group-hover:text-rose-400 cursor-pointer select-none text-[11px] font-bold"
                                    title="Exclude dynamic item slot"
                                  >
                                    ×
                                  </button>
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Add active tag input form */}
                          {activeChipMealId === card.id ? (
                            <div className="pt-2 flex items-center gap-1.5 shrink-0 animate-fade-in">
                              <input
                                type="text"
                                placeholder="Aloo Paratha..."
                                value={newChipValue}
                                onChange={(e) => setNewChipValue(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleAddChipToMeal(card.id);
                                }}
                                className="bg-black/80 border border-indigo-500 text-xs text-white rounded px-2 py-1 flex-1 focus:outline-none"
                                autoFocus
                              />
                              <button
                                onClick={() => handleAddChipToMeal(card.id)}
                                className="p-1 px-2.5 bg-indigo-700 rounded text-xs font-bold text-white cursor-pointer"
                              >
                                Add
                              </button>
                              <button
                                onClick={() => setActiveChipMealId(null)}
                                className="p-1 text-xs text-gray-500 hover:text-white cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActiveChipMealId(card.id);
                                setNewChipValue("");
                              }}
                              className="text-[10px] text-indigo-400 hover:text-white tracking-wide font-mono inline-flex items-center gap-1 cursor-pointer select-none mt-2"
                            >
                              [+ Attach meal chip value]
                            </button>
                          )}
                        </div>

                        {/* Status switch action buttons */}
                        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                          <button
                            onClick={() => handleToggleMealStatus(card.id, card.status)}
                            className="text-[10px] font-mono font-bold text-[#8A2BE2] hover:text-[#5F00B3] cursor-pointer"
                          >
                            Toggle State Flag
                          </button>
                          
                          <button
                            onClick={() => triggerToast(`Ecosystem updated for ${card.meal} ✓`)}
                            className="bg-indigo-950/45 hover:bg-indigo-900/40 border border-indigo-500/20 hover:border-indigo-500/50 text-[10px] font-bold tracking-wider font-mono text-[#E2E8F0] px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                          >
                            Save Changes
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* ━━━ SECTION 6: SALES REPORTS VIEW ━━━ */}
            {activeSection === "sales" && (
              <div className="space-y-6 animate-fade-in text-left">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">Sales & Revenue Reports</h2>
                    <p className="text-xs text-gray-400 mt-0.5 font-light">
                      Analyze campus transaction curves, inspect top selling plates, and configure financial reports
                    </p>
                  </div>
                </div>

                {/* DATE SELECTOR REGISTRY FORM */}
                <form onSubmit={handleGenerateReport} className="p-5 bg-white/2 border border-white/8 rounded-2xl gap-4 grid grid-cols-1 md:grid-cols-3 items-end shadow-xl">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-1">From Node Date</label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#A1A1AA] block mb-1">To Node Date</label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="bg-black/40 border border-white/10 text-xs text-white rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-gradient-to-r from-indigo-700 to-indigo-500 hover:opacity-90 text-xs font-bold text-white px-4 py-3.5 rounded-xl cursor-pointer shadow-md text-center"
                  >
                    Generate Report Sheets
                  </button>
                </form>

                {salesReportGenerated && (
                  <div className="space-y-6 animate-fade-in">
                    
                    {/* SUMMARY CARDS GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        { title: "Total Revenue Generated", val: `₹${reportRevenue.toLocaleString()}`, desc: "Calculated from all active terminals", icon: TrendingUp },
                        { title: "Total Transaction volume", val: reportOrdersCount, desc: "Successfully closed sales", icon: ClipboardList },
                        { title: "Average Ticket Value", val: `₹${reportAvgOrder}`, desc: "Per unique scholar order", icon: Sliders },
                        { title: "Top Performance Dish", val: reportTopSellingItem, desc: "Highest volume sold", icon: Utensils }
                      ].map((item, idx) => {
                        const ItemIcon = item.icon;
                        return (
                          <div key={idx} className="p-4 bg-white/2 border border-white/8 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 truncate">{item.title}</span>
                              <ItemIcon className="w-3.5 h-3.5 text-indigo-400 opacity-60" />
                            </div>
                            <span className="text-xl font-bold font-orbitron text-white block mt-2.5 truncate">{item.val}</span>
                            <span className="text-[9px] font-mono text-indigo-300 mt-1 block truncate">{item.desc}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* DUAL ZONE ANALYTICAL CANVAS */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      
                      {/* CSS GRAPH CHART */}
                      <div className="p-5 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl flex flex-col justify-between">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider font-orbitron text-indigo-300">Revenue Growth Trend (Last 7 Days)</h3>
                          <p className="text-[10px] text-gray-500">Visual sales bar distribution map based on daily cash counts</p>

                          {/* CSS-Only Bar Graph */}
                          <div className="flex items-end justify-between h-44 border-b border-l border-white/10 pt-4 px-2 pb-1 mt-4">
                            {dailySalesTrend.map((day, idx) => {
                              // Compute visual height
                              const pctRatio = Math.round((day.amount / 10000) * 100);
                              return (
                                <div key={idx} className="flex flex-col items-center flex-1 group">
                                  {/* Tooltip value */}
                                  <span className="text-[8px] font-mono text-indigo-300 bg-[#0E0025] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap mb-1">
                                    ₹{day.amount}
                                  </span>
                                  {/* Graph Column segment */}
                                  <div 
                                    style={{ height: `${Math.max(10, pctRatio * 1.2)}px` }}
                                    className="w-5 sm:w-8 bg-gradient-to-t from-[#4B0082] to-[#5F00B3] rounded-t-md hover:from-indigo-500 hover:to-indigo-300 transition-colors shadow-lg"
                                  />
                                  <span className="text-[9px] font-mono text-gray-400 mt-1.5">{day.day}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* CONIC PIE CHART */}
                      <div className="p-5 bg-white/2 border border-white/8 rounded-2xl space-y-4 shadow-xl flex flex-col justify-between">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider font-orbitron text-indigo-300">Revenue Contribution by Category</h3>
                          <p className="text-[10px] text-gray-500">Distribution of revenue totals across core operational divisions</p>

                          <div className="flex flex-col sm:flex-row items-center justify-around gap-4 pt-4">
                            {/* CSS CONIC GRADIENT PIE */}
                            <div 
                              className="w-28 h-28 rounded-full border border-white/5 relative shadow-2xl flex items-center justify-center shrink-0"
                              style={{
                                background: `conic-gradient(#5F00B3 0% 38%, #8A2BE2 38% 66%, #10B981 66% 86%, #FF8C00 86% 100%)`
                              }}
                            >
                              {/* Inner mask */}
                              <div className="w-16 h-16 rounded-full bg-[#070114] flex items-center justify-center font-orbitron text-[10px] text-indigo-300 font-extrabold shadow-inner">
                                Sales %
                              </div>
                            </div>

                            {/* Color Legend codes */}
                            <div className="grid grid-cols-2 gap-3 shrink-0 font-mono text-[10px]">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#5F00B3]" />
                                <div>
                                  <span className="block text-gray-400">Lunch</span>
                                  <span className="font-bold text-white">38% share</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#8A2BE2]" />
                                <div>
                                  <span className="block text-gray-400">Breakfast</span>
                                  <span className="font-bold text-white">28% share</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                                <div>
                                  <span className="block text-gray-400">Snacks</span>
                                  <span className="font-bold text-white">20% share</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C00]" />
                                <div>
                                  <span className="block text-gray-400">Beverages</span>
                                  <span className="font-bold text-white">14% share</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* TOP ITEMS VOLUME LIST SHEET */}
                    <div className="p-5 bg-white/2 border border-white/8 rounded-2xl shadow-xl space-y-3">
                      <h3 className="font-orbitron text-xs font-bold uppercase tracking-wider text-gray-400">Top Performing Cuisine Dealers</h3>
                      <div className="overflow-x-auto border border-white/10 rounded-xl">
                        <table className="w-full text-left font-mono text-xs">
                          <thead className="bg-[#0B0117] border-b border-white/10 text-gray-500">
                            <tr>
                              <th className="p-3">Rank No</th>
                              <th className="p-3">Dish Plate Name</th>
                              <th className="p-3 text-center">Volume Units Dispensed</th>
                              <th className="p-3 text-right">Sum Revenue Yield</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {topItemsByVolume.map((item, id) => (
                              <tr key={id} className="hover:bg-white/2 text-gray-300">
                                <td className="p-3 text-[#8A2BE2] font-black">#0{id+1}</td>
                                <td className="p-3 font-sans font-bold text-[#E2E8F0]">{item.name}</td>
                                <td className="p-3 text-center font-bold">{item.units} Items</td>
                                <td className="p-3 text-right font-extrabold text-emerald-400">₹{item.revenue.toLocaleString()}</td>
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

            {activeSection === "settings" && (
              <div className="space-y-6 animate-fade-in text-left max-w-4xl" id="settings-view-strip">
                <div>
                  <h2 className="text-2xl font-bold font-orbitron text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-6 h-6 text-indigo-400" /> Canteen Hub Settings
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">Ecosystem Configurations, Live Luminance modes, and Canteen staff authentication control.</p>
                </div>

                {/* Theme switch */}
                <div className="p-5 bg-indigo-950/10 border border-white/5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-white block text-sm">Visual Interface Theme</span>
                    <p className="text-gray-400 text-xs">Configure the dark and light styles across the Canteen panel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => { setTheme("dark"); triggerToast("Theme updated to Dark Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "dark" ? "bg-indigo-950 border-indigo-500/40 text-indigo-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> Dark Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTheme("light"); triggerToast("Theme updated to Light Mode"); }}
                      className={`px-4 py-2 font-mono font-bold uppercase text-xs rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                        theme === "light" ? "bg-indigo-950 border-indigo-500/40 text-indigo-200" : "bg-black/20 border-white/5 text-gray-400 hover:bg-white/5"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> Light Mode
                    </button>
                  </div>
                </div>

                {/* Form pass change */}
                <div className="p-5 bg-indigo-950/10 border border-white/5 rounded-2xl space-y-4">
                  <div>
                    <span className="font-bold text-white block text-sm">Update Staff Credentials</span>
                    <p className="text-gray-400 text-xs mt-0.5">Deploy new authentication tokens to secure the active Canteen Staff portal console.</p>
                  </div>

                  {passwordError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg text-rose-300 font-mono text-xs">
                      {passwordError}
                    </div>
                  )}
                  {passwordSuccess && (
                     <div className="p-3 bg-emerald-950/20 border border-indigo-500/30 rounded-lg text-indigo-300 font-mono text-xs">
                       {passwordSuccess}
                     </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">Old Password</label>
                      <input
                        type="password"
                        placeholder="Current Canteen Password"
                        value={oldPasswordInput}
                        onChange={e => setOldPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-indigo-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-gray-400 uppercase tracking-wider font-bold block mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPasswordInput}
                        onChange={e => setNewPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-indigo-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#aeaeae] uppercase tracking-wider font-bold block mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPasswordInput}
                        onChange={e => setConfirmPasswordInput(e.target.value)}
                        className="w-full bg-[#0a101d] border border-indigo-500/20 rounded-lg p-2.5 text-white text-xs outline-none"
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
                      setPasswordSuccess("Canteen Hub credentials successfully updated ✓");
                      setPasswordError("");
                      setOldPasswordInput("");
                      setNewPasswordInput("");
                      setConfirmPasswordInput("");
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wider rounded-lg transition-all cursor-pointer text-xs uppercase"
                  >
                    Rekey Staff Password
                  </button>
                </div>

                {/* Terminate Session */}
                <div className="p-5 bg-rose-950/15 border border-rose-500/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-rose-400 block text-sm">Disconnect Staff Session</span>
                    <p className="text-gray-400 text-xs">Instantly terminate and clear the active Canteen session.</p>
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

      {/* SOFTHAND BOTTOM RIGHT TOAST FEEDBACK */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 bg-[#0E011F] border border-indigo-500/50 text-[#E2E8F0] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 z-[9999] animate-slide-in font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toast.message}</span>
        </div>
      )}

    </div>
  );
}
