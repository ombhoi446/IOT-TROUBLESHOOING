"use client";
import { motion } from "framer-motion";
import { ArrowDown, User, Monitor, Cpu, Database, BookOpen, MessageSquare, Bot, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const steps = [
  {
    id: 1,
    icon: User,
    title: "User Input",
    description: "User types or speaks their IoT device problem in natural language — no technical jargon required.",
    color: "blue",
    detail: "Supports text, voice, and image uploads",
  },
  {
    id: 2,
    icon: Monitor,
    title: "Frontend Processing",
    description: "Next.js frontend captures input, validates, and sends to FastAPI backend over WebSocket for real-time streaming.",
    color: "purple",
    detail: "WebSocket + REST API",
  },
  {
    id: 3,
    icon: Bot,
    title: "IBM Granite LLM",
    description: "IBM Granite model receives the query with conversation history and generates an initial context-aware understanding.",
    color: "cyan",
    detail: "IBM Granite 13B model",
  },
  {
    id: 4,
    icon: Cpu,
    title: "IBM Langflow",
    description: "Langflow orchestrates the AI workflow — intent classification, device identification, and problem categorization.",
    color: "green",
    detail: "Visual AI workflow engine",
  },
  {
    id: 5,
    icon: Database,
    title: "FAISS Vector Database",
    description: "Sentence Transformers embed the query and FAISS performs semantic similarity search across 10M+ device documents.",
    color: "yellow",
    detail: "Sub-50ms semantic search",
  },
  {
    id: 6,
    icon: BookOpen,
    title: "Knowledge Base",
    description: "Relevant documentation chunks, manuals, troubleshooting guides, and community solutions are retrieved and ranked.",
    color: "orange",
    detail: "10M+ indexed documents",
  },
  {
    id: 7,
    icon: MessageSquare,
    title: "AI Response",
    description: "IBM Granite synthesizes the retrieved context into a precise, step-by-step troubleshooting response with citations.",
    color: "pink",
    detail: "Grounded, accurate answers",
  },
];

const techStack = [
  { name: "IBM Granite", desc: "Core LLM", color: "blue" },
  { name: "LangChain", desc: "LLM Framework", color: "purple" },
  { name: "FAISS", desc: "Vector DB", color: "cyan" },
  { name: "IBM Langflow", desc: "AI Orchestration", color: "green" },
  { name: "FastAPI", desc: "Backend", color: "yellow" },
  { name: "MongoDB", desc: "Database", color: "orange" },
  { name: "Next.js", desc: "Frontend", color: "pink" },
  { name: "WebSocket", desc: "Real-Time", color: "teal" },
];

const colorTextMap: Record<string, string> = {
  blue: "text-blue-400", purple: "text-purple-400", cyan: "text-cyan-400",
  green: "text-green-400", yellow: "text-yellow-400", orange: "text-orange-400",
  pink: "text-pink-400", teal: "text-teal-400",
};
const colorBgMap: Record<string, string> = {
  blue: "bg-blue-500/10 border-blue-500/30", purple: "bg-purple-500/10 border-purple-500/30",
  cyan: "bg-cyan-500/10 border-cyan-500/30", green: "bg-green-500/10 border-green-500/30",
  yellow: "bg-yellow-500/10 border-yellow-500/30", orange: "bg-orange-500/10 border-orange-500/30",
  pink: "bg-pink-500/10 border-pink-500/30", teal: "bg-teal-500/10 border-teal-500/30",
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 gap-2"><Bot className="w-3.5 h-3.5" /> AI Workflow</Badge>
            <h1 className="text-5xl font-bold text-white mb-6">
              How <span className="gradient-text">IoT Assist AI</span> Works
            </h1>
            <p className="text-slate-400 text-xl max-w-xl mx-auto">
              A 7-step AI pipeline that transforms your device problem into an
              accurate, grounded solution in under 2 seconds.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent hidden sm:block" />

            <div className="space-y-4">
              {steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                  {/* Icon */}
                  <div className="relative flex-shrink-0">
                    <div
                      className={`w-16 h-16 rounded-2xl ${colorBgMap[step.color]} border flex items-center justify-center group-hover:scale-110 transition-all`}
                    >
                      <step.icon className={`w-7 h-7 ${colorTextMap[step.color]}`} />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-white/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-slate-400">{step.id}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <Card className="hover:border-white/20 transition-all">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="font-semibold text-white text-lg">{step.title}</h3>
                          <Badge variant="outline" className="text-xs whitespace-nowrap">
                            {step.detail}
                          </Badge>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                      </CardContent>
                    </Card>

                    {/* Arrow to next */}
                    {i < steps.length - 1 && (
                      <div className="flex justify-start sm:justify-start ml-8 mt-1">
                        <ArrowDown className={`w-4 h-4 ${colorTextMap[steps[i + 1]?.color || "blue"]} animate-bounce`} />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-white mb-8">
              Full Technology Stack
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {techStack.map((t, i) => (
                <motion.div
                  key={t.name}
                  className={`glass rounded-xl p-4 ${colorBgMap[t.color]} border`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`font-semibold ${colorTextMap[t.color]}`}>{t.name}</div>
                  <div className="text-slate-400 text-xs mt-1">{t.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Success rate */}
          <motion.div
            className="mt-16 glass rounded-2xl p-8 text-center border border-green-500/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">
              99.2% Resolution Rate
            </h3>
            <p className="text-slate-400">
              Our RAG pipeline ensures every answer is grounded in real device documentation,
              not hallucinated. Confidence scores are displayed with every response.
            </p>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
