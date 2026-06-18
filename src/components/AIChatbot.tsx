import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Bot, User, Sparkles, RefreshCw, HelpCircle } from "lucide-react";

interface AIChatbotProps {
  userRole: string;
  userEmail: string;
}

export default function AIChatbot({ userRole, userEmail }: AIChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "iris",
      text: `Hello! I am **IRIS AI Concierge**, your 24/7 intelligent institutional operating assistant. 

As a logged-in **${userRole || "Student"}**, you have complete authorization here. I can assist with academic regulations, library due-dates, nutrition logs, routes maps, or any institutional service inquiry! 

*Tip: Try clicking one of the rapid queries below to begin.*`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested / Rapid query buttons
  const prompts = [
    { label: "Canteen Menu timings?", text: "What are the timings and categories of the canteen?" },
    { label: "How to checkout books?", text: "How do I check out books from Library Plus? Are there fines?" },
    { label: "Hostel Rules?", text: "Is there a curfew in the hostel blocks? How is maintenance logged?" },
    { label: "System health check?", text: "Verify active systems status and operational readiness." }
  ];

  // Auto Scroll To Bottom on new dialogue
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "MSG-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          role: userRole,
          email: userEmail
        }),
      });

      if (!response.ok) {
        throw new Error("HTTP response was not ok from full-stack proxy.");
      }

      const data = await response.json();
      
      const irisMsg: ChatMessage = {
        id: "MSG-" + (Date.now() + 1),
        sender: "iris",
        text: data.text || "I was unable to formulate a response. Let me know if there's any other institutional OS details I can search.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages(prev => [...prev, irisMsg]);
    } catch (err) {
      console.error("Failed to fetch from full-stack proxy:", err);
      
      const errMsg: ChatMessage = {
        id: "MSG-" + (Date.now() + 1),
        sender: "iris",
        text: "**System Alert:** Network query timed out. Please verify that the custom full-stack backend is executing and recharge the server tab. Alternatively, configure your `GEMINI_API_KEY` under the Settings Drawer.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  // Safe markdown converter for a clean text/bullet-list render without complex deps
  const renderFormattedText = (rawText: string) => {
    return rawText.split("\n").map((line, idx) => {
      let content: React.ReactNode = line;

      // Unordered list items e.g., "- item" or "* item"
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        const itemText = line.trim().substring(2);
        content = (
          <li className="ml-4 list-disc pl-1 text-gray-300">
            {formatBold(itemText)}
          </li>
        );
      } else {
        content = formatBold(line);
      }

      return (
        <div key={idx} className="min-h-[1rem]">
          {content}
        </div>
      );
    });
  };

  const formatBold = (text: string) => {
    const parts = text.split("**");
    if (parts.length <= 1) return text;
    return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="text-purple-300 font-semibold">{part}</strong> : part);
  };

  return (
    <div className="space-y-6" id="ai-chatbot-panel">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1">Ecosystem Intelligence</div>
          <h2 className="text-2xl font-bold font-orbitron text-white flex items-center gap-2">
            <Bot className="w-7 h-7 text-cyan-400" />
            IRIS AI Chatbot
          </h2>
          <p className="text-sm text-gray-400 mt-1">24/7 intelligent concierge, technical queries, schedules and administrative advice.</p>
        </div>
      </div>

      {/* Main Terminal Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left 3 columns: Active Dialogue Canvas */}
        <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-lg flex flex-col h-[520px]">
          
          {/* Scrollable Dialogue Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 pr-1">
            {messages.map(msg => {
              const isIris = msg.sender === "iris";
              
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${isIris ? "self-start" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Sender Icon */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    isIris 
                      ? "bg-cyan-950/40 text-cyan-400 border-cyan-500/20" 
                      : "bg-purple-950/40 text-purple-300 border-purple-500/20"
                  }`}>
                    {isIris ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble content */}
                  <div className={`p-4 rounded-lg text-xs leading-relaxed space-y-1 ${
                    isIris
                      ? "bg-white/5 text-gray-200 border border-white/5"
                      : "bg-purple-900/30 text-white border border-purple-500/30 font-medium"
                  }`}>
                    <div className="select-text whitespace-pre-wrap">{renderFormattedText(msg.text)}</div>
                    <span className="block text-[8px] text-gray-500 text-right mt-1.5 font-mono">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {loading && (
              /* Shimmering Loading state waves */
              <div className="flex gap-3 max-w-[60%] self-start animate-pulse">
                <div className="w-8 h-8 rounded-full bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-4 bg-white/5 border border-white/5 rounded-lg text-xs text-cyan-400 font-mono">
                  IRIS is formulating response hashes from models database...
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Form Ingress input bar */}
          <form onSubmit={handleFormSubmit} className="p-4 border-t border-white/10 bg-black/40 flex gap-3 rounded-b-lg">
            <input
              id="ai-prompt-input"
              type="text"
              required
              placeholder="Ask Iris anything about directories, campus rules, maps, or billing..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 focus:border-cyan-500 text-xs px-4 py-3 rounded text-white outline-none placeholder:text-gray-500"
            />
            <button
              id="ai-send-btn"
              type="submit"
              disabled={loading || !inputText.trim()}
              className="px-5 py-3 rounded bg-cyan-600 disabled:bg-gray-800 disabled:text-gray-500 hover:bg-cyan-500 text-black font-orbitron text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send
            </button>
          </form>
        </div>

        {/* Right 1 Column: Suggestions panel */}
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-br from-cyan-500/5 to-cyan-500/10 border border-cyan-500/15 rounded-lg space-y-3">
            <h3 className="font-orbitron text-xs font-bold uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Rapid Inquiry chips
            </h3>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Click any of the suggested prompt parameters to verify operations immediately:
            </p>

            <div className="space-y-2 pt-1">
              {prompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="w-full text-left p-3 rounded bg-white/5 border border-white/5 hover:border-cyan-500/35 text-xs text-gray-300 hover:text-white hover:bg-white/10 transition-all font-sans block cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400 space-y-1 leading-relaxed">
            <div className="text-white font-semibold flex items-center gap-1 font-mono uppercase text-[10px] text-cyan-400">
              <HelpCircle className="w-4 h-4" />
              Privacy Assurance
            </div>
            <p className="pt-1 select-none">
              Inquiries processed here pass secure token handshakes server-side. No API keys or access logs are stored on client browser cache.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
