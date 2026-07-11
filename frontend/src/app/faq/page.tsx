"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is IoT Assist AI?",
        a: "IoT Assist AI is an enterprise-grade AI troubleshooting assistant powered by IBM Granite Large Language Models and Retrieval-Augmented Generation (RAG). It helps users diagnose and fix IoT device issues through natural language conversations, providing step-by-step guidance grounded in real device documentation.",
      },
      {
        q: "Which AI models power IoT Assist AI?",
        a: "The core intelligence is provided by IBM Granite 13B, IBM's enterprise-grade foundation model. We also use IBM Langflow for workflow orchestration and IBM Orchestrate for enterprise automation. The RAG pipeline uses FAISS vector search with Sentence Transformers (all-MiniLM-L6-v2) for semantic retrieval.",
      },
      {
        q: "Is IoT Assist AI free to use?",
        a: "Yes! The core troubleshooting chatbot is free for all users. We offer a premium tier with additional features like unlimited chat history, priority support, PDF export, team collaboration, and API access for enterprise deployments.",
      },
      {
        q: "How accurate are the AI responses?",
        a: "Our RAG-based system achieves 99.2% resolution accuracy by grounding every response in real device documentation rather than relying on AI memory alone. Each response includes confidence scores and source citations so you can verify the information.",
      },
    ],
  },
  {
    category: "Devices & Support",
    questions: [
      {
        q: "Which devices does IoT Assist AI support?",
        a: "We support 500+ IoT device categories including ESP32, NodeMCU, Arduino, Raspberry Pi, smart home devices (Philips Hue, Ring, Nest), industrial IoT (Siemens, Allen-Bradley), MQTT brokers, Bluetooth/BLE devices, and environmental sensors. If your device isn't listed, the AI can still help based on device descriptions.",
      },
      {
        q: "Can it handle industrial IoT and PLC devices?",
        a: "Yes. IoT Assist AI has deep knowledge of industrial protocols including Modbus RTU/TCP, OPC-UA, PROFIBUS, EtherNet/IP, and HART. It supports diagnostics for Siemens S7, Allen-Bradley, and other major PLC brands.",
      },
      {
        q: "Does it support MQTT troubleshooting?",
        a: "Absolutely. We cover all major MQTT brokers (Mosquitto, HiveMQ, EMQX), MQTT 3.1/5.0 specifications, TLS configuration, QoS levels, retained messages, LWT (Last Will and Testament), and MQTT bridge configurations.",
      },
    ],
  },
  {
    category: "AI & Technology",
    questions: [
      {
        q: "What is Retrieval-Augmented Generation (RAG)?",
        a: "RAG is an AI technique that combines a language model with a search engine. Instead of relying solely on training data, the AI first retrieves relevant documents from our knowledge base using semantic search (FAISS), then uses those documents as context when generating the answer. This ensures responses are accurate, up-to-date, and grounded in real documentation.",
      },
      {
        q: "How does the vector database work?",
        a: "Device documentation is chunked and converted to high-dimensional embeddings using Sentence Transformers. These embeddings are indexed in FAISS (Facebook AI Similarity Search) for efficient nearest-neighbor lookup. When you ask a question, it's embedded and the most similar document chunks are retrieved within milliseconds.",
      },
      {
        q: "Does the chatbot remember previous conversations?",
        a: "Yes. Each chat session maintains full conversation history. The AI uses this context to understand follow-up questions, track troubleshooting progress, and avoid repeating suggestions. Conversation history is stored in MongoDB and can be exported as PDF.",
      },
      {
        q: "Can I upload my own device documentation?",
        a: "Yes. Admin users can upload PDF, DOCX, TXT, and Markdown documents to the knowledge base. The system automatically chunks, embeds, and indexes them in the FAISS vector database, making the information immediately available to the AI.",
      },
    ],
  },
  {
    category: "Privacy & Security",
    questions: [
      {
        q: "Is my conversation data private?",
        a: "Yes. All conversations are encrypted in transit (TLS 1.3) and at rest. We do not share your data with third parties. You can delete your conversation history at any time. Enterprise users get dedicated data isolation.",
      },
      {
        q: "How is authentication handled?",
        a: "We use JWT (JSON Web Tokens) with refresh token rotation. Passwords are hashed using bcrypt with salt. All API endpoints are protected, and role-based access control (RBAC) ensures users only access their own data. Admin endpoints require elevated privileges.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className={cn(
        "glass rounded-xl border transition-all duration-200",
        open ? "border-blue-500/40" : "border-white/10 hover:border-white/20"
      )}
      layout
    >
      <button
        className="w-full text-left flex items-start justify-between gap-4 p-5"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-white text-sm leading-relaxed">{question}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown className={cn("w-4 h-4 transition-colors", open ? "text-blue-400" : "text-slate-400")} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/10 pt-4">
              <p className="text-slate-400 text-sm leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 gap-2"><HelpCircle className="w-3.5 h-3.5" /> FAQ</Badge>
            <h1 className="text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-slate-400 text-xl">
              Everything you need to know about IoT Assist AI.
            </p>
          </motion.div>

          <div className="space-y-8">
            {faqs.map((cat, ci) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1 }}
              >
                <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">
                  {cat.category}
                </h2>
                <div className="space-y-3">
                  {cat.questions.map((faq) => (
                    <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 glass rounded-2xl p-8 text-center border border-blue-500/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Bot className="w-10 h-10 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
            <p className="text-slate-400 mb-6">
              Ask our AI directly — it knows everything about IoT troubleshooting.
            </p>
            <Link href="/chat">
              <Button variant="glow" size="lg" className="gap-2">
                <Bot className="w-4 h-4" />
                Ask the AI
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
