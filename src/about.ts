// IRIS 365 About Page Interactive Logic Implementation
// Pure Vanilla TypeScript/ESM module for high-fidelity performance

interface ModuleNode {
  id: string;
  label: string;
  name: string;
  icon: string;
  description: string;
}

const innerModules: ModuleNode[] = [
  { id: "core", label: "Campus Core", name: "Campus Core", icon: "graduation-cap", description: "Smart attendance, fees, timetable and exams." },
  { id: "canteen", label: "Canteen", name: "Canteen", icon: "utensils", description: "QR ordering, wallet payments and meal plans." },
  { id: "fitzone", label: "FitZone", name: "FitZone", icon: "dumbbell", description: "Gym slot booking and equipment management." },
  { id: "events", label: "Events", name: "Events", icon: "calendar", description: "Registration, ticketing and post-event analytics." },
  { id: "hostel", label: "Hostel", name: "Hostel", icon: "bed", description: "AI room allocation and warden management." }
];

const outerModules: ModuleNode[] = [
  { id: "library", label: "Library Plus", name: "Library Plus", icon: "book", description: "Book issue, seat booking and AI recommendations." },
  { id: "transit", label: "Transit", name: "Transit", icon: "bus", description: "Live GPS bus tracking and driver console." },
  { id: "gate", label: "Gate Link", name: "Gate Link", icon: "lock", description: "Biometric and QR entry with security logging." },
  { id: "director", label: "Director Board", name: "Director Board", icon: "bar-chart-2", description: "Executive analytics and AI insights dashboard." },
  { id: "concierge", label: "AI Concierge", name: "AI Concierge", icon: "bot", description: "24 by 7 campus AI assistant in Hindi and English." }
];

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if ((window as any).lucide) {
    (window as any).lucide.createIcons();
  }

  // 1. MOBILE MENU TOGGLE
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      // Animate Hamburger Bars
      const bars = mobileToggle.querySelectorAll("span");
      if (bars.length === 3) {
        bars[0].classList.toggle("rotate-45");
        bars[0].classList.toggle("translate-y-[6px]");
        bars[1].classList.toggle("opacity-0");
        bars[2].classList.toggle("-rotate-45");
        bars[2].classList.toggle("-translate-y-[6px]");
      }
    });
  }

  // 2. INTERSECTION OBSERVER FOR SCROLL REVEALS
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Stagger count-up if entry is the stats grid
          if (entry.target.id === "section-stats" || entry.target.querySelector(".count-up")) {
            triggerStatsCountUp();
          }
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px"
    }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // 3. STATS COUNT-UP WITH easeOutCubic OVER 2 SECONDS
  let countUpTriggered = false;
  function triggerStatsCountUp() {
    if (countUpTriggered) return;
    countUpTriggered = true;

    const counters = document.querySelectorAll(".count-up");
    const duration = 2000; // 2 seconds

    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target") || "0", 10);
      const startTime = performance.now();

      function updateCount(currentTime: number) {
        const elapsedTime = currentTime - startTime;
        if (elapsedTime >= duration) {
          counter.textContent = target.toLocaleString();
          return;
        }

        // easeOutCubic: f(t) = 1 - (1 - t)^3
        const progress = elapsedTime / duration;
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeProgress * target);

        counter.textContent = currentValue.toLocaleString();
        requestAnimationFrame(updateCount);
      }

      requestAnimationFrame(updateCount);
    });
  }

  // 4. HIGH-FIDELITY CYBER COMMAND CENTER DYNAMIC ENGINE
  const moduleDetails: Record<string, {
    name: string;
    tagline: string;
    roles: string;
    aiEngine: string;
    features: string[];
    latency: string;
    status: string;
  }> = {
    "core": {
      name: "Campus Core",
      tagline: "The central nervous system of modern campus operations.",
      roles: "Admin, Students, Parents",
      aiEngine: "Dynamic Timetable Solver & Predictive Attendance Analytics",
      features: [
        "Smart automated timetabling and exam routing",
        "Biometric and digital attendance tracking mechanisms",
        "Integrated grading, exam compilation and digitised cards"
      ],
      latency: "< 24ms Compile",
      status: "ACTIVE"
    },
    "canteen": {
      name: "Canteen Operations",
      tagline: "Eliminating pre-meal waiting times and food waste.",
      roles: "Students, Staff, Vendors",
      aiEngine: "Predictive Food Inventory & Smart Ordering Neural Queue",
      features: [
        "QR contactless menu and ordering system",
        "IRIS digital wallet with secure offline ledger check",
        "Daily dynamic meal planner and allergen logging"
      ],
      latency: "< 12ms Processing",
      status: "OPTIMIZED"
    },
    "fitzone": {
      name: "FitZone Planner",
      tagline: "Optimized, high-throughput sports and athletic tracking.",
      roles: "Athletes, Trainers, Wardens",
      aiEngine: "Resource Scheduling & Equipment Wear Prediction Engine",
      features: [
        "Gym slot reservation and occupancy tracking system",
        "Personalized workout telemetry progress logging",
        "Equipment diagnostic tickets and warden approvals"
      ],
      latency: "< 15ms Telemetry",
      status: "ACTIVE"
    },
    "events": {
      name: "Events Hub",
      tagline: "End-to-end event handling from planning to check-out.",
      roles: "Clubs, Organizers, Visitors",
      aiEngine: "Dynamic Seating Allocation & Sentiment Feedback Analyzers",
      features: [
        "Auto-ticket generation with secure event QR entries",
        "Staged seating and slot-allocation optimizations",
        "AI-driven post-event participation and feedback analytics"
      ],
      latency: "< 5ms Check-in",
      status: "INTEGRATED"
    },
    "hostel": {
      name: "Luxe Hostel",
      tagline: "Safe, automated, and frictionless living quarters administration.",
      roles: "Students, Hostellers, Wardens",
      aiEngine: "SLA-driven Complaint Router & Intelligent Room-Partner Allocator",
      features: [
        "Automated secure gates with digital outpass trackers",
        "Intelligent room allocation by preference match matrices",
        "Centralized maintenance ticketing and SLA tracking"
      ],
      latency: "Immediate Alerting",
      status: "ACTIVE"
    },
    "library": {
      name: "Library Plus",
      tagline: "Revolutionizing reading, research, and resource curation.",
      roles: "Librarians, Students, Researchers",
      aiEngine: "Collaborative Filtering & Vector-embedded Book Recommendations",
      features: [
        "Instant barcode/QR scan book issue & returning",
        "AI recommendations based on research papers and syllabus",
        "Quiet study zone seat and study room reservations"
      ],
      latency: "Vector Match in 4ms",
      status: "ACTIVE"
    },
    "transit": {
      name: "Transit Tracker",
      tagline: "Absolute visibility for school buses and commuting fleets.",
      roles: "Students, Parents, Drivers",
      aiEngine: "Smart Multipath Routing & Geofence ETA AI Predictors",
      features: [
        "Live GPS bus location sharing on student dashboards",
        "Commuter capacity monitor and driver safety console",
        "Automated parent SMS geofence entries/exits notifications"
      ],
      latency: "< 1.5s live delay",
      status: "ACTIVE"
    },
    "gate": {
      name: "Iris Gate Link",
      tagline: "Enterprise safety checkpoints built for active campus crowds.",
      roles: "Security Personnel, Directors",
      aiEngine: "High-Throughput Vision ID & Biometric Verification Pipeline",
      features: [
        "Biometric and secure QR scans for secure access control",
        "Automated guest sign-ins and pass issues",
        "Consolidated real-time security logs and emergency shutdowns"
      ],
      latency: "Under 120ms Edge Match",
      status: "OPTIMIZED"
    },
    "director": {
      name: "Director Board",
      tagline: "Executive command screen with granular strategic control.",
      roles: "Directors, Principals, Deans",
      aiEngine: "Multi-Source LLM Institutional Financial & Academic Insights",
      features: [
        "Centralized revenue, expense, and resource panels",
        "Real-time query bar with multi-source AI synthesizer",
        "Consolidated campus-wide SLA and compliance tracker"
      ],
      latency: "Live SLA clocking",
      status: "ACTIVE"
    },
    "concierge": {
      name: "AI Concierge",
      tagline: "Always-on multi-language support answering campus queries.",
      roles: "Everyone (Public, Student, Admin)",
      aiEngine: "Context-grounded Bilingual RAG & Document-grounded Generative AI",
      features: [
        "Answers syllabus, hostel rules, fees queries instant",
        "Grounding-validated queries using official handbooks",
        "Voice-to-text input with multilingual translations"
      ],
      latency: "< 450ms stream-start",
      status: "OPTIMIZED"
    }
  };

  const commandDashboard = document.getElementById("command-dashboard");
  const connectionsSvg = document.getElementById("connections-svg");
  const monitorName = document.getElementById("monitor-name");
  const monitorStatus = document.getElementById("monitor-status");
  const monitorTagline = document.getElementById("monitor-tagline");
  const monitorAi = document.getElementById("monitor-ai");
  const monitorRoles = document.getElementById("monitor-roles");
  const monitorFeatures = document.getElementById("monitor-features");
  const monitorLatency = document.getElementById("monitor-latency");

  if (commandDashboard) {
    const pills = commandDashboard.querySelectorAll(".module-pill");

    // Dynamic Connections Drawer using SVG lines
    function drawConnectionLines() {
      if (!connectionsSvg || window.innerWidth < 1024) {
        if (connectionsSvg) connectionsSvg.innerHTML = "";
        return;
      }

      const containerRect = commandDashboard!.getBoundingClientRect();
      connectionsSvg.innerHTML = ""; // Clear existing SVG elements

      const centerConsole = document.getElementById("center-console");
      if (!centerConsole) return;
      const centerRect = centerConsole.getBoundingClientRect();

      pills.forEach((pill, idx) => {
        const pillId = pill.id;
        const pillRect = pill.getBoundingClientRect();
        const isActive = pill.classList.contains("active-module");

        const isLeft = pillId.startsWith("left-item");

        // Calculate layout nodes relative to dashboard container
        const x1 = isLeft ? (pillRect.right - containerRect.left) : (pillRect.left - containerRect.left);
        const y1 = pillRect.top + (pillRect.height / 2) - containerRect.top;

        const x2 = isLeft ? (centerRect.left - containerRect.left) : (centerRect.right - containerRect.left);
        
        // Map elements vertically to match monitor's ports cleanly
        let itemIndex = parseInt(pillId.replace(/^(left|right)-item-/, ""), 10) || 1;
        const y2 = centerRect.top + (centerRect.height / 6) * itemIndex - containerRect.top;

        // Draw curved path
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const cpX1 = x1 + (x2 - x1) * 0.45;
        const cpY1 = y1;
        const cpX2 = x1 + (x2 - x1) * 0.55;
        const cpY2 = y2;

        path.setAttribute("d", `M ${x1} ${y1} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x2} ${y2}`);
        path.setAttribute("fill", "transparent");
        
        if (isActive) {
          path.setAttribute("stroke", "#8A2BE2");
          path.setAttribute("stroke-width", "2.5");
          path.setAttribute("stroke-dasharray", "8, 6");
          path.classList.add("pulse-dash");
        } else {
          path.setAttribute("stroke", "rgba(138, 43, 226, 0.18)");
          path.setAttribute("stroke-width", "1.2");
        }

        path.style.transition = "stroke 0.4s ease, stroke-width 0.4s ease";
        connectionsSvg.appendChild(path);
      });
    }

    // Function to change highlighted specifications on HUD core
    function updateMonitorDetails(moduleId: string) {
      const data = moduleDetails[moduleId];
      if (!data) return;

      // Pulse effects inside monitor
      const centerConsole = document.getElementById("center-console");
      if (centerConsole) {
        centerConsole.style.borderColor = "rgba(138, 43, 226, 0.55)";
        setTimeout(() => {
          centerConsole.style.borderColor = "rgba(138, 43, 226, 0.3)";
        }, 300);
      }

      if (monitorName) monitorName.textContent = data.name;
      if (monitorStatus) {
        monitorStatus.textContent = data.status;
        if (data.status === "OPTIMIZED") {
          monitorStatus.className = "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[0.58rem] font-bold tracking-widest rounded px-2 py-0.5 uppercase";
        } else {
          monitorStatus.className = "bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[0.58rem] font-bold tracking-widest rounded px-2 py-0.5 uppercase";
        }
      }
      if (monitorTagline) monitorTagline.textContent = data.tagline;
      if (monitorAi) monitorAi.textContent = data.aiEngine;
      if (monitorRoles) monitorRoles.textContent = data.roles;
      if (monitorLatency) monitorLatency.textContent = data.latency;

      // Sub-features bullets
      if (monitorFeatures) {
        monitorFeatures.innerHTML = data.features.map(f => `
          <li class="flex items-start gap-2.5">
            <i class="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" data-lucide="check"></i>
            <span class="font-sans font-light text-xs text-white/70">${f}</span>
          </li>
        `).join("");

        // Regenerate Lucide icons inside dynamically added elements
        if ((window as any).lucide) {
          (window as any).lucide.createIcons();
        }
      }

      // Sync indicator dots color
      pills.forEach(p => {
        const dot = p.querySelector(".indicator-dot") as HTMLElement;
        const pMod = p.getAttribute("data-module");
        if (dot) {
          if (pMod === moduleId) {
            dot.className = "w-1.5 h-1.5 rounded-full bg-purple-500 shadow-sm shadow-purple-500 indicator-dot";
          } else {
            dot.className = "w-1.5 h-1.5 rounded-full bg-white/10 indicator-dot";
          }
        }
      });
    }

    // Attach active behaviors
    pills.forEach(pill => {
      const modId = pill.getAttribute("data-module");
      if (!modId) return;

      const triggerEvent = (e: Event) => {
        // Stop dual triggers
        pills.forEach(p => p.classList.remove("active-module"));
        pill.classList.add("active-module");

        updateMonitorDetails(modId);
        drawConnectionLines();
      };

      pill.addEventListener("mouseenter", triggerEvent);
      pill.addEventListener("click", triggerEvent);
    });

    // Hook listeners for robust rendering on resize & scroll
    window.addEventListener("resize", drawConnectionLines);
    window.addEventListener("scroll", drawConnectionLines);

    // Initial Trigger on page ready after DOM finishes parsing layouts (100ms)
    setTimeout(() => {
      updateMonitorDetails("core");
      drawConnectionLines();
    }, 150);
  }

  // 5. CTA CONTAINER PULSING GLOW BACKGROUND
  // Add direct soft styles programmatically to the pulsing ambient card
  const ctaCard = document.getElementById("cta-glow-card");
  if (ctaCard) {
    let glowDirection = 1;
    let opacityVal = 0.20;

    setInterval(() => {
      opacityVal += glowDirection * 0.01;
      if (opacityVal >= 0.32) glowDirection = -1;
      if (opacityVal <= 0.14) glowDirection = 1;

      ctaCard.style.boxShadow = `0 15px 45px rgba(138, 43, 226, ${opacityVal * 0.75})`;
      ctaCard.style.background = `radial-gradient(circle, rgba(138, 43, 226, ${opacityVal}) 0%, rgba(255, 255, 255, 0.05) 85%)`;
    }, 120);
  }

});
