"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, Github, Twitter, Linkedin, Mail, ExternalLink } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Supported Devices", href: "/devices" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Technology: [
    { label: "IBM Granite AI", href: "#" },
    { label: "RAG Pipeline", href: "#" },
    { label: "IBM Langflow", href: "#" },
    { label: "Vector Database", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "#" },
  ],
};

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@iotassist.ai", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10">
      {/* Gradient top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg gradient-text">IoT Assist AI</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              AI-powered troubleshooting assistant built using IBM Granite Models and
              Retrieval-Augmented Generation. Diagnose IoT device issues instantly.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 transition-all hover:scale-110"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-blue-400 text-sm transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      {link.href === "#" && (
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* IBM Badge */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 glass rounded-lg border border-blue-500/30">
              <span className="text-xs font-semibold gradient-text">
                Powered by IBM Granite & Watsonx
              </span>
            </div>
            <div className="px-3 py-1.5 glass rounded-lg border border-purple-500/30">
              <span className="text-xs font-semibold text-purple-400">
                IBM Hackathon 2024
              </span>
            </div>
          </div>
          <p className="text-slate-500 text-xs">
            © 2024 IoT Assist AI. Built for IBM Hackathon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
