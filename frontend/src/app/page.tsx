"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Wifi, Cpu, Zap, Shield, ArrowRight, Play, Github,
  MessageSquare, Database, Brain, Network, ChevronRight,
  CheckCircle2, Sparkles, Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const floatingIcons = [
  { icon: Wifi, x: "10%", y: "20%", delay: 0, color: "#3b82f6" },
  { icon: Cpu, x: "85%", y: "15%", delay: 0.5, color: "#8b5cf6" },
  { icon: Zap, x: "92%", y: "60%", delay: 1, color: "#06b6d4" },
  { icon: Shield, x: "5%", y: "70%", delay: 1.5, color: "#10b981" },
  { icon: Network, x: "75%", y: "80%", delay: 2, color: "#f59e0b" },
  { icon: Database, x: "20%", y: "85%", delay: 0.8, color: "#ec4899" },
];

const stats = [
  { value: "50K+", label: "Issues Resolved" },
  { value: "500+", label: "Device Types" },
  { value: "99.2%", label: "Accuracy Rate" },
  { value: "<2s", label: "Response Time" },
];

const features = [
  { icon: Brain, title: "IBM Granite AI", desc: "Powered by IBM Granite LLM for accurate IoT diagnostics", color: "blue" },
  { icon: Database, title: "RAG Pipeline", desc: "Retrieval-Augmented Generation with FAISS vector search", color: "purple" },
  { icon: Network, title: "Langflow Integration", desc: "Visual AI workflow orchestration with IBM Langflow", color: "cyan" },
  { icon: Zap, title: "Real-Time Analysis", desc: "Instant device diagnosis with sub-2-second response", color: "green" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              background: ["#3b82f6", "#8b5cf6", "#06b6d4"][i % 3],
              animationDelay: Math.random() * 6 + "s",
              animationDuration: (Math.random() * 4 + 4) + "s",
              opacity: 0.4,
            }}
          />
        ))}

        {/* Floating IoT Icons */}
        {floatingIcons.map(({ icon: Icon, x, y, delay, color }) => (
          <motion.div
            key={color + x}
            className="absolute hidden lg:flex items-center justify-center w-12 h-12 glass rounded-xl"
            style={{ left: x, top: y }}
            animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon style={{ color }} className="w-5 h-5" />
          </motion.div>
        ))}

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="default" className="mb-6 px-4 py-1.5 text-sm gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              IBM Hackathon 2024 — AI Innovation Track
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-white">Smart IoT Device</span>
            <br />
            <span className="gradient-text text-glow">Troubleshooting</span>
            <br />
            <span className="text-white">Chatbot</span>
          </motion.h1>

          <motion.p
            className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            AI-powered troubleshooting assistant built using{" "}
            <span className="text-blue-400 font-semibold">IBM Granite Models</span> and{" "}
            <span className="text-purple-400 font-semibold">Retrieval-Augmented Generation</span>.
            Diagnose and fix any IoT device issue instantly.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/chat">
              <Button variant="glow" size="xl" className="gap-2">
                <Bot className="w-5 h-5" />
                Try AI Now
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button variant="outline" size="xl" className="gap-2">
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="glass" size="xl" className="gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </Button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="glass rounded-xl p-4 text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronRight className="w-5 h-5 text-slate-400 rotate-90" />
        </motion.div>
      </section>

      {/* Features Highlight */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Badge className="mb-4">Core Technology</Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            Powered by <span className="gradient-text">IBM AI Stack</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Enterprise-grade AI infrastructure for reliable IoT troubleshooting
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="glass rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-${f.color}-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <f.icon className={`w-6 h-6 text-${f.color}-400`} />
              </div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-4xl mx-auto glass rounded-3xl p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-cyan-600/10 rounded-3xl" />
          <div className="relative z-10">
            <Badge variant="secondary" className="mb-4">Get Started Free</Badge>
            <h2 className="text-4xl font-bold text-white mb-4">
              Fix Your IoT Device in{" "}
              <span className="gradient-text">Under 2 Seconds</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
              Just describe your problem in plain English. Our AI will identify the issue,
              search the knowledge base, and give you step-by-step guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                "No technical knowledge required",
                "500+ device types supported",
                "IBM Granite powered",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  {t}
                </div>
              ))}
            </div>
            <Link href="/chat">
              <Button variant="glow" size="xl" className="gap-2">
                <MessageSquare className="w-5 h-5" />
                Start Troubleshooting
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
