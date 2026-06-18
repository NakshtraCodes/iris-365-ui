import React, { useState } from "react";

export default function Gate() {
  const [filter, setFilter] = useState<"today" | "week" | "month">("today");

  const rows = [
    { date: "10 Jun", day: "Tue", entry: "08:45 AM", exit: "06:30 PM", duration: "9h 45m", periods: ["today", "week", "month"], isHoliday: false },
    { date: "09 Jun", day: "Mon", entry: "09:15 AM", exit: "05:45 PM", duration: "8h 30m", periods: ["week", "month"], isHoliday: false },
    { date: "08 Jun", day: "Sun", entry: "-", exit: "-", duration: "-", periods: ["week", "month"], isHoliday: true },
    { date: "07 Jun", day: "Sat", entry: "09:00 AM", exit: "01:30 PM", duration: "4h 30m", periods: ["week", "month"], isHoliday: false },
    { date: "06 Jun", day: "Fri", entry: "08:30 AM", exit: "07:00 PM", duration: "10h 30m", periods: ["week", "month"], isHoliday: false },
    { date: "05 Jun", day: "Thu", entry: "09:45 AM", exit: "06:00 PM", duration: "8h 15m", periods: ["month"], isHoliday: false },
    { date: "04 Jun", day: "Wed", entry: "08:40 AM", exit: "05:30 PM", duration: "8h 50m", periods: ["month"], isHoliday: false },
    { date: "03 Jun", day: "Tue", entry: "08:55 AM", exit: "06:15 PM", duration: "9h 20m", periods: ["month"], isHoliday: false },
    { date: "02 Jun", day: "Mon", entry: "08:35 AM", exit: "05:50 PM", duration: "9h 15m", periods: ["month"], isHoliday: false },
    { date: "01 Jun", day: "Sun", entry: "-", exit: "-", duration: "-", periods: ["month"], isHoliday: true },
    { date: "31 May", day: "Sat", entry: "09:10 AM", exit: "12:45 PM", duration: "3h 35m", periods: ["month"], isHoliday: false },
    { date: "30 May", day: "Fri", entry: "08:35 AM", exit: "06:45 PM", duration: "10h 10m", periods: ["month"], isHoliday: false },
    { date: "29 May", day: "Thu", entry: "08:50 AM", exit: "05:55 PM", duration: "9h 05m", periods: ["month"], isHoliday: false },
    { date: "28 May", day: "Wed", entry: "09:30 AM", exit: "06:10 PM", duration: "8h 40m", periods: ["month"], isHoliday: false },
    { date: "27 May", day: "Tue", entry: "08:45 AM", exit: "06:00 PM", duration: "9h 15m", periods: ["month"], isHoliday: false },
  ];

  const filteredRows = rows.filter((row) => row.periods.includes(filter));

  return (
    <div className="w-full flex flex-col gap-6 -my-1 text-white">
      <style>{`
        /* Scoped custom scrollbar for the table container */
        .custom-scrollbar-container::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar-container::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-container::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #059669 0%, #10B981 100%);
          border-radius: 3px;
        }
        .custom-scrollbar-container::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #047857 0%, #059669 100%);
        }
        
        /* Ensure table headings are beautifully visible in both themes */
        th {
          color: rgba(255, 255, 255, 0.45) !important;
        }
        .theme-light th {
          color: rgba(15, 23, 42, 0.55) !important;
        }
      `}</style>

      {/* ━━━ PAGE HEADER ━━━ */}
      <div className="flex flex-col gap-1 select-none">
        <h2 className="font-orbitron font-bold text-white tracking-wide" style={{ fontSize: "1.6rem" }}>
          IRIS Gate
        </h2>
        <p className="font-sans font-light text-white/50" style={{ fontSize: "0.85rem" }}>
          My Campus Entry & Exit Record
        </p>
      </div>

      {/* ━━━ FILTER ROW ━━━ */}
      <div className="flex gap-3">
        {(["today", "week", "month"] as const).map((period) => {
          const label = period === "today" ? "Today" : period === "week" ? "This Week" : "This Month";
          const isActive = filter === period;
          return (
            <button
              key={period}
              onClick={() => setFilter(period)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#059669] text-white shadow-md shadow-[#059669]/15"
                  : "border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* ━━━ LOG TABLE (glass card, full width) ━━━ */}
      <div className="w-full bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden shadow-xl">
        <div className="custom-scrollbar-container overflow-x-auto w-full">
          <table className="min-w-full divide-y divide-white/5 text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.01]">
                <th scope="col" className="px-6 py-4 font-sans font-semibold uppercase tracking-wider text-white/45" style={{ fontSize: "0.72rem" }}>
                  Date
                </th>
                <th scope="col" className="px-6 py-4 font-sans font-semibold uppercase tracking-wider text-white/45" style={{ fontSize: "0.72rem" }}>
                  Day
                </th>
                <th scope="col" className="px-6 py-4 font-sans font-semibold uppercase tracking-wider text-white/45" style={{ fontSize: "0.72rem" }}>
                  Entry Time
                </th>
                <th scope="col" className="px-6 py-4 font-sans font-semibold uppercase tracking-wider text-white/45" style={{ fontSize: "0.72rem" }}>
                  Exit Time
                </th>
                <th scope="col" className="px-6 py-4 font-sans font-semibold uppercase tracking-wider text-white/45" style={{ fontSize: "0.72rem" }}>
                  Duration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredRows.map((row, index) => (
                <tr
                  key={index}
                  data-period={row.periods.join(" ")}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-white font-sans" style={{ fontSize: "0.875rem" }}>
                    {row.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white font-sans" style={{ fontSize: "0.875rem" }}>
                    {row.day}
                  </td>
                  {row.isHoliday ? (
                    <td colSpan={3} className="px-6 py-4 whitespace-nowrap italic text-center text-white/30 font-sans" style={{ fontSize: "0.875rem" }}>
                      Holiday
                    </td>
                  ) : (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-white font-sans" style={{ fontSize: "0.875rem" }}>
                        {row.entry}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-white font-sans" style={{ fontSize: "0.875rem" }}>
                        {row.exit}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-white/55 font-sans" style={{ fontSize: "0.875rem" }}>
                        {row.duration}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
