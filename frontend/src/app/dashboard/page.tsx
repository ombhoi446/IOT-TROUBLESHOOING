"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2, Clock, BookOpen, TrendingUp, Users, Activity,
  MessageSquare, Cpu, Brain, BarChart2, PieChart, RefreshCw, Bot,
  Shield, Zap, AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  ArcElement, Title, Tooltip, Legend, Filler
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: "#94a3b8", font: { size: 11 } } },
  },
  scales: {
    x: { ticks: { color: "#64748b" }, grid: { color: "rgba(148,163,184,0.06)" } },
    y: { ticks: { color: "#64748b" }, grid: { color: "rgba(148,163,184,0.06)" } },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "bottom" as const, labels: { color: "#94a3b8", font: { size: 11 } } },
  },
};

const generateDailyData = () =>
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(() =>
    Math.floor(Math.random() * 200 + 50)
  );

const statCards = [
  { title: "Issues Resolved", value: "12,847", change: "+18.2%", icon: CheckCircle2, color: "green" },
  { title: "Open Tickets", value: "234", change: "-5.1%", icon: Clock, color: "yellow" },
  { title: "Knowledge Articles", value: "4,521", change: "+12.4%", icon: BookOpen, color: "blue" },
  { title: "AI Accuracy", value: "99.2%", change: "+0.3%", icon: Brain, color: "purple" },
  { title: "Active Users", value: "3,412", change: "+24.7%", icon: Users, color: "cyan" },
  { title: "Avg Response", value: "1.8s", change: "-0.2s", icon: Zap, color: "orange" },
];

const recentChats = [
  { user: "user_a7x2", device: "ESP32-WROOM", issue: "WiFi keeps disconnecting", status: "resolved", time: "2m ago" },
  { user: "user_b3k9", device: "Raspberry Pi 4", issue: "SSH connection refused", status: "resolved", time: "5m ago" },
  { user: "user_c1p4", device: "Arduino Nano 33", issue: "BLE not advertising", status: "active", time: "8m ago" },
  { user: "user_d8m2", device: "NodeMCU v3", issue: "OTA update failed at 67%", status: "resolved", time: "12m ago" },
  { user: "user_e5f7", device: "Philips Hue Bridge", issue: "Bulbs not responding", status: "active", time: "15m ago" },
  { user: "user_f2j1", device: "MQTT Mosquitto", issue: "TLS handshake failure", status: "resolved", time: "20m ago" },
  { user: "user_g9n6", device: "Smart Lock (August)", issue: "Offline after firmware update", status: "escalated", time: "23m ago" },
];

const colorMap: Record<string, string> = {
  green: "text-green-400 bg-green-500/10",
  yellow: "text-yellow-400 bg-yellow-500/10",
  blue: "text-blue-400 bg-blue-500/10",
  purple: "text-purple-400 bg-purple-500/10",
  cyan: "text-cyan-400 bg-cyan-500/10",
  orange: "text-orange-400 bg-orange-500/10",
};

export default function DashboardPage() {
  const [refreshing, setRefreshing] = useState(false);
  const [chartData, setChartData] = useState({
    daily: generateDailyData(),
    weekly: generateDailyData(),
  });

  const refresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setChartData({ daily: generateDailyData(), weekly: generateDailyData() });
    setRefreshing(false);
  };

  // Chart data
  const issuesBarData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Issues Resolved",
        data: chartData.daily,
        backgroundColor: "rgba(59,130,246,0.7)",
        borderColor: "#3b82f6",
        borderWidth: 1,
        borderRadius: 6,
      },
      {
        label: "New Issues",
        data: chartData.weekly,
        backgroundColor: "rgba(139,92,246,0.7)",
        borderColor: "#8b5cf6",
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const userActivityData = {
    labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"],
    datasets: [
      {
        label: "Active Users",
        data: [45, 22, 89, 234, 312, 287, 165],
        fill: true,
        backgroundColor: "rgba(6,182,212,0.1)",
        borderColor: "#06b6d4",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#06b6d4",
      },
    ],
  };

  const deviceTypesData = {
    labels: ["ESP32/ESP8266", "Raspberry Pi", "Arduino", "Smart Home", "Industrial", "MQTT/Broker"],
    datasets: [
      {
        data: [32, 18, 22, 15, 8, 5],
        backgroundColor: [
          "rgba(59,130,246,0.8)",
          "rgba(139,92,246,0.8)",
          "rgba(6,182,212,0.8)",
          "rgba(16,185,129,0.8)",
          "rgba(245,158,11,0.8)",
          "rgba(236,72,153,0.8)",
        ],
        borderWidth: 0,
      },
    ],
  };

  const accuracyTrendData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "AI Accuracy %",
        data: [96.1, 96.8, 97.2, 97.9, 98.4, 98.9, 99.2],
        fill: true,
        backgroundColor: "rgba(139,92,246,0.1)",
        borderColor: "#8b5cf6",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#8b5cf6",
      },
    ],
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <Badge className="mb-2 gap-2"><BarChart2 className="w-3.5 h-3.5" /> Admin Dashboard</Badge>
              <h1 className="text-3xl font-bold text-white">
                IoT Assist AI <span className="gradient-text">Analytics</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-lg text-sm">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Live</span>
              </div>
              <Button variant="outline" size="sm" onClick={refresh} disabled={refreshing} className="gap-2">
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </motion.div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {statCards.map((stat, i) => {
              const [textColor, bgColor] = colorMap[stat.color].split(" ");
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <Card className="text-center p-4 hover:border-white/20 transition-all">
                    <div className={`w-10 h-10 rounded-xl ${bgColor} flex items-center justify-center mx-auto mb-3`}>
                      <stat.icon className={`w-5 h-5 ${textColor}`} />
                    </div>
                    <div className={`text-2xl font-bold ${textColor} mb-0.5`}>{stat.value}</div>
                    <div className="text-xs text-slate-500 mb-1">{stat.title}</div>
                    <div className={`text-xs font-medium ${stat.change.startsWith("+") || stat.change.startsWith("-0") ? "text-green-400" : "text-red-400"}`}>
                      {stat.change}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Bar Chart */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-blue-400" />
                    Daily Issues Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <Bar data={issuesBarData} options={chartOptions} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Doughnut */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-purple-400" />
                    Device Types
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <Doughnut data={deviceTypesData} options={doughnutOptions} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    User Activity (Today)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-52">
                    <Line data={userActivityData} options={chartOptions} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-white flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-400" />
                    AI Accuracy Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-52">
                    <Line data={accuracyTrendData} options={{
                      ...chartOptions,
                      scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, min: 94, max: 100 } }
                    }} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Recent Chats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-base text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  Recent Conversations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left">
                        {["User", "Device", "Issue", "Status", "Time"].map((h) => (
                          <th key={h} className="pb-3 pr-4 text-xs font-medium text-slate-500 uppercase tracking-wide">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {recentChats.map((chat, i) => (
                        <tr
                          key={i}
                          className="border-b border-white/5 hover:bg-white/3 transition-colors"
                        >
                          <td className="py-3 pr-4 text-slate-300 font-mono text-xs">{chat.user}</td>
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-1.5">
                              <Cpu className="w-3.5 h-3.5 text-blue-400" />
                              <span className="text-white text-xs">{chat.device}</span>
                            </div>
                          </td>
                          <td className="py-3 pr-4 text-slate-400 text-xs max-w-xs truncate">{chat.issue}</td>
                          <td className="py-3 pr-4">
                            <Badge
                              variant={
                                chat.status === "resolved" ? "success" :
                                chat.status === "active" ? "default" : "warning"
                              }
                              className="text-xs"
                            >
                              {chat.status}
                            </Badge>
                          </td>
                          <td className="py-3 text-slate-500 text-xs">{chat.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Status */}
          <motion.div
            className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            {[
              { icon: Bot, label: "IBM Granite", status: "Operational", color: "green" },
              { icon: Brain, label: "FAISS Vector DB", status: "Operational", color: "green" },
              { icon: Shield, label: "Auth Service", status: "Operational", color: "green" },
            ].map((s) => (
              <Card key={s.label} className="flex items-center gap-3 p-4">
                <div className="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{s.label}</div>
                  <div className="flex items-center gap-1.5 text-xs text-green-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {s.status}
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
