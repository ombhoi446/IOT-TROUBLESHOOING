"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  Mail, Phone, MapPin, Send, MessageSquare, Github,
  Twitter, Linkedin, CheckCircle2, Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  deviceType: string;
  message: string;
}

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@iotassist.ai", href: "mailto:hello@iotassist.ai" },
  { icon: MessageSquare, label: "Discord", value: "discord.gg/iotassist", href: "#" },
  { icon: Github, label: "GitHub", value: "github.com/iotassist-ai", href: "#" },
];

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 gap-2"><Mail className="w-3.5 h-3.5" /> Get in Touch</Badge>
            <h1 className="text-5xl font-bold text-white mb-6">
              Contact <span className="gradient-text">Our Team</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-xl mx-auto">
              Have a question, found a bug, or want to partner with us?
              We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div>
                <h2 className="text-xl font-bold text-white mb-6">Let's Talk</h2>
                <div className="space-y-4">
                  {contactInfo.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      className="flex items-center gap-3 glass rounded-xl p-4 hover:border-blue-500/40 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <c.icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">{c.label}</div>
                        <div className="text-sm text-white">{c.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-400 mb-3">Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/40 transition-all hover:scale-110"
                    >
                      <s.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <Card className="overflow-hidden">
                <div className="h-48 bg-slate-800/50 relative flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20">
                    <svg viewBox="0 0 400 200" className="w-full h-full">
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="400" height="200" fill="url(#grid)" />
                      <circle cx="200" cy="100" r="8" fill="#3b82f6" opacity="0.8" />
                      <circle cx="200" cy="100" r="20" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
                      <circle cx="200" cy="100" r="35" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.2" />
                    </svg>
                  </div>
                  <div className="relative z-10 text-center">
                    <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">San Francisco, CA</p>
                    <p className="text-xs text-slate-600">IBM Innovation Center</p>
                  </div>
                </div>
              </Card>

              {/* IBM Badge */}
              <div className="glass rounded-xl p-4 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <Bot className="w-5 h-5 text-purple-400" />
                  <span className="font-semibold text-white text-sm">IBM Hackathon Project</span>
                </div>
                <p className="text-slate-400 text-xs">
                  Built for IBM's AI Innovation Challenge 2024, leveraging
                  IBM Granite, Watsonx, Langflow, and Orchestrate.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-2">
                <CardContent className="p-6">
                  {submitted ? (
                    <motion.div
                      className="flex flex-col items-center justify-center py-12 text-center"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <CheckCircle2 className="w-16 h-16 text-green-400 mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-slate-400">
                        We'll get back to you within 24 hours.
                      </p>
                      <Button
                        onClick={() => setSubmitted(false)}
                        variant="outline"
                        className="mt-6"
                      >
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <h2 className="text-xl font-bold text-white mb-6">Send Us a Message</h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-400 block mb-1.5">
                            Full Name *
                          </label>
                          <Input
                            {...register("name", { required: "Name is required" })}
                            placeholder="John Doe"
                          />
                          {errors.name && (
                            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-400 block mb-1.5">
                            Email Address *
                          </label>
                          <Input
                            {...register("email", {
                              required: "Email is required",
                              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                            })}
                            type="email"
                            placeholder="john@example.com"
                          />
                          {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-400 block mb-1.5">
                            Subject *
                          </label>
                          <Input
                            {...register("subject", { required: "Subject is required" })}
                            placeholder="Device troubleshooting help"
                          />
                          {errors.subject && (
                            <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-400 block mb-1.5">
                            Device Type
                          </label>
                          <Input
                            {...register("deviceType")}
                            placeholder="e.g. ESP32, Arduino, Smart Bulb"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-slate-400 block mb-1.5">
                          Message *
                        </label>
                        <Textarea
                          {...register("message", { required: "Message is required", minLength: { value: 20, message: "Message must be at least 20 characters" } })}
                          placeholder="Describe your IoT device issue in detail..."
                          className="min-h-[140px]"
                        />
                        {errors.message && (
                          <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-4 pt-2">
                        <Button
                          type="submit"
                          variant="glow"
                          size="lg"
                          disabled={isSubmitting}
                          className="flex-1 sm:flex-none gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Send Message
                            </>
                          )}
                        </Button>
                        <p className="text-xs text-slate-500 hidden sm:block">
                          Response within 24 hours
                        </p>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
