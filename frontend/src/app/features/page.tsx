"use client";
import { motion } from "framer-motion";
import {
  MessageSquare, Search, Cpu, Wifi, Settings, Zap, Shield, Network,
  AlertTriangle, TrendingUp, FileText, Mic, Brain, Database, Bot, Globe
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const features = [
  {
    icon: Brain,
    title: "AI Device Diagnosis",
    description:
      "IBM Granite LLM analyzes device symptoms, error codes, and behavior patterns to pinpoint exact hardware and software faults with 99.2% accuracy.",
    color: "blue",
    badge: "IBM Granite",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Understanding",
    description:
      "Simply describe your problem in plain English. No technical jargon needed. Our NLU engine understands context, intent, and device-specific terminology.",
    color: "purple",
    badge: "NLP",
  },
  {
    icon: Search,
    title: "Knowledge Retrieval (RAG)",
    description:
      "FAISS-powered vector search retrieves the most relevant documentation, manuals, and community solutions from our 10M+ knowledge base instantly.",
    color: "cyan",
    badge: "RAG + FAISS",
  },
  {
    icon: FileText,
    title: "Firmware Assistance",
    description:
      "Get step-by-step firmware update guides, rollback instructions, and compatibility checks for any IoT device firmware version.",
    color: "green",
    badge: "Firmware",
  },
  {
    icon: Settings,
    title: "Configuration Support",
    description:
      "Walk through complex device configurations, WiFi setup, MQTT broker config, and cloud connectivity with AI-guided wizards.",
    color: "yellow",
    badge: "Config",
  },
  {
    icon: Zap,
    title: "Real-Time Chat",
    description:
      "WebSocket-powered real-time conversation with sub-2-second response times. Typing indicators, auto-scroll, and conversation memory included.",
    color: "orange",
    badge: "WebSocket",
  },
  {
    icon: Cpu,
    title: "Device Compatibility",
    description:
      "Check cross-device compatibility, protocol support, and integration feasibility across 500+ IoT devices, sensors, and platforms.",
    color: "pink",
    badge: "500+ Devices",
  },
  {
    icon: Network,
    title: "Network Diagnostics",
    description:
      "Diagnose WiFi, Bluetooth, Zigbee, Z-Wave, LoRa, and MQTT connectivity issues. Trace network topology and identify bottlenecks.",
    color: "teal",
    badge: "Multi-Protocol",
  },
  {
    icon: AlertTriangle,
    title: "Error Detection",
    description:
      "Automatic error code lookup, stack trace analysis, and hardware fault detection with detailed explanations and fix instructions.",
    color: "red",
    badge: "Auto-Detect",
  },
  {
    icon: TrendingUp,
    title: "Predictive Troubleshooting",
    description:
      "ML-powered failure prediction identifies potential issues before they occur, reducing downtime with proactive maintenance suggestions.",
    color: "indigo",
    badge: "Predictive AI",
  },
  {
    icon: Mic,
    title: "Voice Input",
    description:
      "Hands-free troubleshooting with Web Speech API integration. Speak your problem and get instant AI responses — perfect for field technicians.",
    color: "violet",
    badge: "Voice AI",
  },
  {
    icon: Globe,
    title: "IBM Orchestrate",
    description:
      "Enterprise workflow automation with IBM Orchestrate for multi-step diagnostics, escalation routing, and team collaboration.",
    color: "slate",
    badge: "IBM Orchestrate",
  },
];

const colorMap: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  green: "text-green-400 bg-green-500/10 border-green-500/20",
  yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  pink: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  teal: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  red: "text-red-400 bg-red-500/10 border-red-500/20",
  indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  slate: "text-slate-300 bg-slate-500/10 border-slate-500/20",
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 gap-2">
              <Bot className="w-3.5 h-3.5" /> Full Feature Suite
            </Badge>
            <h1 className="text-5xl font-bold text-white mb-6">
              Everything You Need to{" "}
              <span className="gradient-text">Fix IoT Devices</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              From simple WiFi reconnection to complex industrial PLC diagnostics —
              IoT Assist AI handles it all with IBM-grade intelligence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const colors = colorMap[f.color] || colorMap.blue;
              const [textColor, bgColor, borderColor] = colors.split(" ");
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                >
                  <Card className="h-full group hover:border-white/20 transition-all duration-300">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-xl ${bgColor} ${borderColor} border flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <f.icon className={`w-6 h-6 ${textColor}`} />
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-base text-white">{f.title}</CardTitle>
                      </div>
                      <Badge variant="secondary" className="w-fit text-xs">{f.badge}</Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
