"use client";
import { motion } from "framer-motion";
import {
  Lightbulb, Camera, Cpu, Wifi, Lock, Activity, Bluetooth,
  Radio, Thermometer, Server, Smartphone, Zap, Bot
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const deviceCategories = [
  {
    icon: Lightbulb,
    name: "Smart Bulbs",
    examples: ["Philips Hue", "LIFX", "TP-Link Kasa", "Govee"],
    protocols: ["WiFi", "Zigbee", "Bluetooth"],
    issues: ["Connection drops", "Color sync", "Firmware updates", "App pairing"],
    color: "yellow",
    count: "200+ models",
  },
  {
    icon: Camera,
    name: "Smart Cameras",
    examples: ["Wyze Cam", "Ring", "Nest Cam", "Arlo"],
    protocols: ["WiFi", "Ethernet", "RTSP"],
    issues: ["Live stream lag", "Motion alerts", "Storage", "Night vision"],
    color: "blue",
    count: "150+ models",
  },
  {
    icon: Cpu,
    name: "ESP32 / ESP8266",
    examples: ["ESP32-WROOM", "ESP8266-12E", "ESP32-S3", "ESP32-C3"],
    protocols: ["WiFi", "Bluetooth", "MQTT"],
    issues: ["Flash errors", "OTA updates", "Deep sleep", "I2C/SPI bugs"],
    color: "red",
    count: "All variants",
  },
  {
    icon: Zap,
    name: "NodeMCU",
    examples: ["NodeMCU v1", "NodeMCU v2", "NodeMCU v3", "LoLin"],
    protocols: ["WiFi", "MQTT", "HTTP"],
    issues: ["Boot loops", "GPIO config", "Lua scripts", "AT commands"],
    color: "orange",
    count: "All variants",
  },
  {
    icon: Server,
    name: "Arduino",
    examples: ["Arduino Uno", "Mega 2560", "Nano", "Nano 33 IoT"],
    protocols: ["Serial", "I2C", "SPI", "USB"],
    issues: ["Sketch upload", "Library conflicts", "Pin mapping", "Power issues"],
    color: "teal",
    count: "All boards",
  },
  {
    icon: Activity,
    name: "Raspberry Pi",
    examples: ["Pi 4", "Pi Zero W", "Pi 3B+", "Pi Pico W"],
    protocols: ["WiFi", "Ethernet", "GPIO", "USB"],
    issues: ["SD card boot", "GPIO control", "SSH setup", "OS config"],
    color: "pink",
    count: "All models",
  },
  {
    icon: Radio,
    name: "Industrial IoT",
    examples: ["Siemens S7", "Allen-Bradley", "Modbus RTU", "OPC-UA"],
    protocols: ["Modbus", "OPC-UA", "PROFIBUS", "EtherNet/IP"],
    issues: ["PLC comms", "Protocol errors", "SCADA integration", "Fieldbus"],
    color: "indigo",
    count: "Major brands",
  },
  {
    icon: Wifi,
    name: "MQTT Devices",
    examples: ["Mosquitto", "HiveMQ", "EMQX", "CloudMQTT"],
    protocols: ["MQTT 3.1", "MQTT 5.0", "MQTTS"],
    issues: ["Broker config", "TLS setup", "QoS levels", "Retained messages"],
    color: "cyan",
    count: "All brokers",
  },
  {
    icon: Bluetooth,
    name: "Bluetooth Devices",
    examples: ["BLE Sensors", "Nordic nRF52", "TI CC2650", "HC-05/06"],
    protocols: ["BLE 5.0", "BT Classic", "Mesh"],
    issues: ["Pairing fails", "GATT services", "Signal loss", "Battery drain"],
    color: "violet",
    count: "BLE 4.0/5.0",
  },
  {
    icon: Lock,
    name: "Smart Locks",
    examples: ["August Lock", "Schlage Encode", "Yale", "Kwikset"],
    protocols: ["WiFi", "Zigbee", "Z-Wave", "Bluetooth"],
    issues: ["Auto-lock fail", "App sync", "Bridge config", "Battery alerts"],
    color: "green",
    count: "50+ brands",
  },
  {
    icon: Smartphone,
    name: "Wearables",
    examples: ["Fitbit", "Garmin", "Samsung Watch", "Custom ESP"],
    protocols: ["BLE", "WiFi", "ANT+", "NFC"],
    issues: ["Sync errors", "GPS issues", "Sensor calibration", "App connect"],
    color: "rose",
    count: "Major brands",
  },
  {
    icon: Thermometer,
    name: "Environmental Sensors",
    examples: ["DHT22", "BME280", "SHT31", "Dallas DS18B20"],
    protocols: ["I2C", "SPI", "1-Wire", "Analog"],
    issues: ["Calibration", "Reading errors", "Power supply", "Protocol bugs"],
    color: "amber",
    count: "100+ sensors",
  },
];

const colorTextMap: Record<string, string> = {
  yellow: "text-yellow-400", blue: "text-blue-400", red: "text-red-400",
  orange: "text-orange-400", teal: "text-teal-400", pink: "text-pink-400",
  indigo: "text-indigo-400", cyan: "text-cyan-400", violet: "text-violet-400",
  green: "text-green-400", rose: "text-rose-400", amber: "text-amber-400",
};
const colorBgMap: Record<string, string> = {
  yellow: "bg-yellow-500/10 border-yellow-500/20",
  blue: "bg-blue-500/10 border-blue-500/20",
  red: "bg-red-500/10 border-red-500/20",
  orange: "bg-orange-500/10 border-orange-500/20",
  teal: "bg-teal-500/10 border-teal-500/20",
  pink: "bg-pink-500/10 border-pink-500/20",
  indigo: "bg-indigo-500/10 border-indigo-500/20",
  cyan: "bg-cyan-500/10 border-cyan-500/20",
  violet: "bg-violet-500/10 border-violet-500/20",
  green: "bg-green-500/10 border-green-500/20",
  rose: "bg-rose-500/10 border-rose-500/20",
  amber: "bg-amber-500/10 border-amber-500/20",
};

export default function DevicesPage() {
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
            <Badge className="mb-4 gap-2"><Cpu className="w-3.5 h-3.5" /> Device Library</Badge>
            <h1 className="text-5xl font-bold text-white mb-6">
              <span className="gradient-text">500+ Devices</span> Supported
            </h1>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              From hobbyist Arduino projects to enterprise industrial PLCs,
              IoT Assist AI understands every device, protocol, and failure mode.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {deviceCategories.map((dev, i) => (
              <motion.div
                key={dev.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <Card className="h-full hover:border-white/20 group transition-all">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${colorBgMap[dev.color]} border flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <dev.icon className={`w-6 h-6 ${colorTextMap[dev.color]}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-white text-base mb-1">{dev.name}</CardTitle>
                        <Badge variant="outline" className="text-xs">{dev.count}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Examples</p>
                        <div className="flex flex-wrap gap-1.5">
                          {dev.examples.map((e) => (
                            <span key={e} className="text-xs px-2 py-0.5 glass rounded-md text-slate-300">{e}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Protocols</p>
                        <div className="flex flex-wrap gap-1.5">
                          {dev.protocols.map((p) => (
                            <Badge key={p} variant="secondary" className="text-xs">{p}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">Common Issues</p>
                        <ul className="space-y-1">
                          {dev.issues.slice(0, 3).map((issue) => (
                            <li key={issue} className="flex items-center gap-2 text-xs text-slate-400">
                              <div className={`w-1 h-1 rounded-full ${colorTextMap[dev.color]}`} style={{ background: "currentColor" }} />
                              {issue}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="mt-16 glass rounded-2xl p-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-white mb-3">
              Don't see your device?
            </h2>
            <p className="text-slate-400 mb-6">
              Our AI can handle any IoT device. Just describe it and we'll figure it out.
            </p>
            <Link href="/chat">
              <Button variant="glow" size="lg" className="gap-2">
                <Bot className="w-5 h-5" />
                Ask AI About Your Device
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
