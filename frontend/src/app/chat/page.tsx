"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, Mic, Paperclip, Smile, Bot, User, Copy, ThumbsUp, ThumbsDown,
  Download, Share2, RotateCcw, Trash2, Plus, History, ChevronLeft,
  Sparkles, Wifi, Cpu, Zap, Volume2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn, generateId, formatDate } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  sources?: string[];
  confidence?: number;
  isStreaming?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
}

const SUGGESTED_QUESTIONS = [
  "My ESP32 keeps disconnecting from WiFi every few minutes. How do I fix this?",
  "How do I flash firmware on a NodeMCU v2 without a USB cable?",
  "My Raspberry Pi Zero W won't connect to my MQTT broker. What's the issue?",
  "How do I configure OTA updates for Arduino IoT devices?",
  "My smart bulb is stuck in pairing mode. How do I reset it?",
  "ESP32 BLE not discoverable on Android. Why?",
];

const DEMO_RESPONSES: Record<string, string> = {
  default: `I've analyzed your IoT device issue. Here's my step-by-step troubleshooting guide:

**Issue Identified:** WiFi connectivity instability on ESP32

**Root Cause Analysis:**
The ESP32's WiFi disconnection is typically caused by one of these issues:
1. Power supply instability (most common)
2. Interference from 2.4 GHz devices
3. Incorrect WiFi mode settings
4. TCP keep-alive timeout

**Step-by-Step Solution:**

**Step 1: Check Power Supply**
\`\`\`cpp
// Ensure stable 3.3V supply — use capacitors
// Add 10μF + 100nF ceramic cap near VCC pin
\`\`\`

**Step 2: Enable Auto-Reconnect**
\`\`\`cpp
WiFi.setAutoReconnect(true);
WiFi.persistent(true);

// Add reconnect handler
WiFi.onEvent([](WiFiEvent_t event) {
  if (event == ARDUINO_EVENT_WIFI_STA_DISCONNECTED) {
    WiFi.reconnect();
  }
});
\`\`\`

**Step 3: Configure Power Saving**
\`\`\`cpp
// Disable modem sleep to prevent drops
WiFi.setSleep(false);
esp_wifi_set_ps(WIFI_PS_NONE);
\`\`\`

**Step 4: Increase TCP Timeout**
\`\`\`cpp
WiFiClient client;
client.setTimeout(15000); // 15 seconds
\`\`\`

**Expected Result:** Stable WiFi connection with automatic recovery.

📚 **Sources:** ESP-IDF WiFi API Reference, ESP32 Arduino Library Docs v2.0
✅ **Confidence:** 96% | Verified solution for 1,247 similar cases`,
};

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="glass rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-1.5">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
          <span className="text-xs text-slate-500 ml-2">AI is thinking...</span>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ msg, onCopy }: { msg: Message; onCopy: (text: string) => void }) {
  const isUser = msg.role === "user";
  const [liked, setLiked] = useState<boolean | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex items-end gap-3", isUser && "flex-row-reverse")}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mb-1",
          isUser
            ? "bg-gradient-to-br from-purple-500 to-pink-600"
            : "bg-gradient-to-br from-blue-500 to-cyan-600"
        )}
      >
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
      </div>

      <div className={cn("max-w-[80%] space-y-1", isUser && "items-end")}>
        {/* Bubble */}
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
            isUser
              ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-br-sm"
              : "glass text-slate-200 rounded-bl-sm"
          )}
        >
          {msg.content}
        </div>

        {/* Meta */}
        <div className={cn("flex items-center gap-2", isUser && "flex-row-reverse")}>
          <span className="text-xs text-slate-600">{formatDate(msg.timestamp)}</span>
          {!isUser && msg.confidence && (
            <Badge variant="success" className="text-xs h-4 px-1.5">
              {msg.confidence}% confident
            </Badge>
          )}
        </div>

        {/* Actions (AI only) */}
        {!isUser && (
          <div className="flex items-center gap-1 pt-1">
            <button
              onClick={() => onCopy(msg.content)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              title="Copy"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              title="Read aloud"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLiked(true)}
              className={cn(
                "p-1.5 rounded-lg transition-all",
                liked === true
                  ? "text-green-400 bg-green-400/10"
                  : "text-slate-500 hover:text-green-400 hover:bg-green-400/10"
              )}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLiked(false)}
              className={cn(
                "p-1.5 rounded-lg transition-all",
                liked === false
                  ? "text-red-400 bg-red-400/10"
                  : "text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              )}
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
            <button
              className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all"
              title="Share"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([
    { id: "1", title: "ESP32 WiFi Issues", messages: [], createdAt: new Date().toISOString() },
  ]);
  const [currentSessionId, setCurrentSessionId] = useState("1");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content) return;

    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 2000 + Math.random() * 1500));
    setIsTyping(false);

    const aiMsg: Message = {
      id: generateId(),
      role: "assistant",
      content: DEMO_RESPONSES.default,
      timestamp: new Date().toISOString(),
      confidence: 94 + Math.floor(Math.random() * 5),
      sources: ["ESP-IDF Documentation", "Arduino ESP32 Core", "Espressif Knowledge Base"],
    };
    setMessages((prev) => [...prev, aiMsg]);

    // Update session title
    if (sessions.find((s) => s.id === currentSessionId)?.messages.length === 0) {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? { ...s, title: content.slice(0, 40) + (content.length > 40 ? "..." : "") }
            : s
        )
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const newSession = () => {
    const id = generateId();
    setSessions((prev) => [
      { id, title: "New Chat", messages: [], createdAt: new Date().toISOString() },
      ...prev,
    ]);
    setCurrentSessionId(id);
    setMessages([]);
  };

  const clearMessages = () => setMessages([]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden pt-16">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="flex-shrink-0 glass border-r border-white/10 flex flex-col overflow-hidden"
            >
              {/* Sidebar Header */}
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white flex items-center gap-2">
                    <History className="w-4 h-4 text-blue-400" />
                    Chat History
                  </span>
                  <Badge variant="default" className="text-xs">{sessions.length}</Badge>
                </div>
                <Button onClick={newSession} variant="outline" size="sm" className="w-full gap-2">
                  <Plus className="w-3.5 h-3.5" /> New Chat
                </Button>
              </div>

              {/* Sessions */}
              <div className="flex-1 overflow-y-auto p-3 space-y-1">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => {
                      setCurrentSessionId(session.id);
                      setMessages(session.messages);
                    }}
                    className={cn(
                      "w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all group",
                      currentSessionId === session.id
                        ? "bg-blue-500/20 text-white border border-blue-500/30"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <div className="font-medium truncate">{session.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {new Date(session.createdAt).toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </div>

              {/* Sidebar Footer */}
              <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  IBM Granite Connected
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Chat */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="glass border-b border-white/10 px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft className={cn("w-4 h-4 transition-transform", !sidebarOpen && "rotate-180")} />
              </button>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white text-sm">IoT Assist AI</div>
                <div className="flex items-center gap-1.5 text-xs text-green-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  IBM Granite Active
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearMessages}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                title="Clear chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                title="Export chat"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                title="New chat"
                onClick={newSession}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 animate-glow">
                  <Bot className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  IoT Assist AI
                </h2>
                <p className="text-slate-400 mb-8 max-w-sm">
                  Powered by IBM Granite. Describe your IoT device problem and I'll provide
                  step-by-step guidance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
                  {SUGGESTED_QUESTIONS.map((q, i) => (
                    <motion.button
                      key={i}
                      onClick={() => sendMessage(q)}
                      className="glass rounded-xl px-4 py-3 text-left text-sm text-slate-300 hover:text-white hover:border-blue-500/40 transition-all group"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-2">{q}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Device quick-select */}
                <div className="flex items-center gap-3 mt-8">
                  <span className="text-xs text-slate-500">Quick device:</span>
                  {[
                    { icon: Cpu, label: "ESP32" },
                    { icon: Wifi, label: "NodeMCU" },
                    { icon: Zap, label: "Arduino" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      onClick={() => sendMessage(`I need help with my ${label}`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-lg text-xs text-slate-400 hover:text-white transition-all hover:scale-105"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} onCopy={copyToClipboard} />
            ))}

            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="glass border-t border-white/10 p-4 flex-shrink-0">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-end gap-3">
                {/* Attachment & emoji */}
                <div className="flex items-center gap-1 pb-1">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                    <Smile className="w-4 h-4" />
                  </button>
                </div>

                {/* Text input */}
                <div className="flex-1 relative">
                  <Textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Describe your IoT device problem... (Press Enter to send)"
                    className="min-h-[52px] max-h-32 resize-none pr-12 bg-slate-800/80 border-white/10 focus:border-blue-500/50 text-white placeholder:text-slate-500"
                    rows={1}
                  />
                  <div className="absolute right-2 bottom-2 text-xs text-slate-600">
                    {input.length}/2000
                  </div>
                </div>

                {/* Voice */}
                <button className="p-2.5 rounded-xl glass text-slate-400 hover:text-white hover:border-blue-500/40 transition-all mb-1">
                  <Mic className="w-4 h-4" />
                </button>

                {/* Send */}
                <Button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isTyping}
                  variant="glow"
                  size="icon"
                  className="w-11 h-11 mb-1"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-2 text-xs text-slate-600">
                <Bot className="w-3 h-3" />
                Powered by IBM Granite · RAG · FAISS Vector Search
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
