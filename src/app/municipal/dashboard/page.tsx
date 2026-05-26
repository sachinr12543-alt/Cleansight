"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { HUDNavbar } from "@/components/HUDNavbar"
import { Badge } from "@/components/ui/badge"
import { 
  Phone, 
  AlertTriangle, 
  TrendingUp, 
  Cpu, 
  ShieldAlert, 
  Clock, 
  MapPin, 
  Sliders, 
  Activity, 
  Zap, 
  RefreshCw, 
  Trophy, 
  SlidersHorizontal, 
  User, 
  PlusCircle, 
  Calendar,
  Network,
  Truck,
  CheckCircle2,
  AlertOctagon,
  Shield,
  ShieldCheck,
  ZapOff,
  Flame,
  Radio,
  FileSpreadsheet,
  Award
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// Dynamically import WardMap to avoid SSR leaks in Leaflet
const WardMap = dynamic(() => import("@/components/WardMap"), { ssr: false })

type Report = {
  id: string
  ward: string
  area: string
  issue: string
  severity: "Low" | "Medium" | "High" | "Critical"
  reportedAt: string
  status: "Pending" | "In Progress" | "Resolved"
  cleanerPhone: string
  lat: number
  lng: number
  escalationLevel: number
}

const initialReports: Report[] = [
  {
    id: "RPT-001",
    ward: "12",
    area: "Anna Nagar",
    issue: "Garbage Overflow",
    severity: "Critical",
    reportedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
    status: "Pending",
    cleanerPhone: "9876543210",
    lat: 9.9272,
    lng: 78.1408,
    escalationLevel: 1
  },
  {
    id: "RPT-002",
    ward: "18",
    area: "KK Nagar",
    issue: "Drain Blockage",
    severity: "High",
    reportedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    status: "In Progress",
    cleanerPhone: "9876512345",
    lat: 9.9190,
    lng: 78.1400,
    escalationLevel: 0
  },
  {
    id: "RPT-003",
    ward: "12",
    area: "Shenoy Nagar",
    issue: "Street Light Broken",
    severity: "Medium",
    reportedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: "Pending",
    cleanerPhone: "9876599999",
    lat: 9.9320,
    lng: 78.1350,
    escalationLevel: 0
  },
  {
    id: "RPT-004",
    ward: "22",
    area: "Meenakshi Bazaar",
    issue: "Illegal Dumping",
    severity: "Critical",
    reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: "Pending",
    cleanerPhone: "9876577777",
    lat: 9.9252,
    lng: 78.1198,
    escalationLevel: 2
  }
]

const neighborLeaderboard = [
  { name: "Arun_Legend", score: 2450, ward: "12", tier: "Lotus Protector" },
  { name: "Meenakshi_Guard", score: 1820, ward: "12", tier: "Gold Sentinel" },
  { name: "You (Civic Guard)", score: 960, ward: "18", tier: "Elite Guardian" },
  { name: "LotusWatcher_99", score: 810, ward: "08", tier: "Watcher" }
]

const initialAiLogs = [
  "[0.04s] THREAT SCAN: Unresolved anomaly clusters detected in Ward 12.",
  "[0.18s] SLA METRIC: SLA Breach imminent in Ward 18 KK Nagar - 85% Risk.",
  "[0.34s] DISPATCH REROUTING: Sanitation crew #05 diverted to Sector 22 coordinates.",
  "[0.50s] SHIELD INTEGRITY: Operations node sync Nominal."
]

// Gamified efficiency badges
const officerBadges = [
  { title: "Crisis Commander", icon: "🎖️", desc: "100% Critical Triage", rarity: "Epic", color: "border-red-500/30 text-red-400 bg-red-500/5 shadow-[0_0_10px_rgba(239,68,68,0.15)]" },
  { title: "Grid Protector", icon: "🛡️", desc: "98% compliance index", rarity: "Legendary", color: "border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 shadow-[0_0_10px_rgba(212,175,55,0.15)]" },
  { title: "AI Operations Chief", icon: "🤖", desc: "Cleared 20+ AI dispatches", rarity: "Common", color: "border-slate-500/30 text-slate-400 bg-slate-500/5" }
]

export default function MunicipalDashboard() {
  const [selectedWard, setSelectedWard] = useState<string | null>(null)
  const [reports, setReports] = useState<Report[]>(initialReports)
  const [leaderboard] = useState(neighborLeaderboard)
  const [aiLogs, setAiLogs] = useState(initialAiLogs)
  
  const [livePulse, setLivePulse] = useState(true)
  const [timestamp, setTimestamp] = useState("")

  // Active status tickers
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePulse(prev => !prev)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTimestamp(now.toLocaleTimeString("en-US", { hour12: false }))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const updateStatus = (id: string, newStatus: "Pending" | "In Progress" | "Resolved") => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r))
  }

  const changeSeverity = (id: string, newSev: "Low" | "Medium" | "High" | "Critical") => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, severity: newSev } : r))
  }

  const escalateIncident = (id: string) => {
    setReports(prev => prev.map(r => {
      if (r.id === id) {
        const nextEsc = Math.min(r.escalationLevel + 1, 3) as 0 | 1 | 2 | 3
        return { ...r, escalationLevel: nextEsc }
      }
      return r
    }))
  }

  const slaBreached = (date: string) => {
    const diff = (new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60)
    return diff > 24
  }

  const filteredReports = selectedWard
    ? reports.filter(r => r.ward === selectedWard || `Ward ${r.ward}` === selectedWard)
    : reports

  const breachCount = reports.filter(r => slaBreached(r.reportedAt) && r.status !== "Resolved").length
  const compliancePercent = 100 - (breachCount / reports.length) * 100

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#071018] via-[#0b1220] to-[#0a1020] text-white flex flex-col justify-between pt-[50px] relative overflow-hidden font-sans cyber-scanlines">
      {/* Background grids */}
      <div className="absolute inset-0 cyber-hud-grid pointer-events-none opacity-[0.06] z-0" />
      <div className="absolute inset-0 cyber-hud-grid-fine pointer-events-none opacity-[0.03] z-0" />
      
      {/* Radial lighting glows */}
      <div className="absolute top-[-25%] right-[-10%] w-[900px] h-[900px] bg-red-950/10 rounded-full blur-[230px] pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[900px] h-[900px] bg-[#D4AF37]/5 rounded-full blur-[240px] pointer-events-none z-0 animate-pulse" style={{ animationDuration: '14s' }} />

      {/* Floating Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-red-500/15 blur-[1px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * -100 - 50, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 6 + 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <HUDNavbar />

      {/* Main High-Density Grid Container */}
      <main className="flex-grow w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 z-10 relative flex flex-col gap-5 lg:gap-6">
        
        {/* City Operations Control Strip (Immediately below navbar) */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3.5 bg-[#0a1324]/80 border border-red-500/15 p-3 px-5 rounded-2xl text-[8.5px] font-mono tracking-wider shadow-[0_4px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shadow-[0_0_8px_#EF4444]" />
            <span className="text-slate-500 uppercase">GRID HEALT:</span>
            <span className="font-black text-red-500 tracking-widest animate-pulse">ACTIVE ALERTS</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Cpu className="w-3.5 h-3.5 text-teal-400 animate-spin" style={{ animationDuration: '12s' }} />
            <span className="text-slate-500">AI AGENT:</span>
            <span className="text-teal-400 font-extrabold uppercase">SCANNING</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Network className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-slate-500">SECTORS:</span>
            <span className="text-white font-extrabold">24 SECURED</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Truck className="w-3.5 h-3.5 text-[#3B82F6] animate-pulse" />
            <span className="text-slate-500">FLEETS ONLINE:</span>
            <span className="text-[#3B82F6] font-extrabold">12 DISPATCHED</span>
          </div>

          <div className="flex items-center gap-2.5">
            <AlertOctagon className="w-3.5 h-3.5 text-red-400 animate-bounce" />
            <span className="text-slate-500">EMERGENCY RATE:</span>
            <span className="text-red-400 font-extrabold uppercase">CRITICAL</span>
          </div>

          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-slate-500">SLA COMPLIANCE:</span>
            <span className="text-[#D4AF37] font-extrabold">{compliancePercent.toFixed(1)}%</span>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-300 font-extrabold">{timestamp || "00:00:00"}</span>
          </div>
        </div>

        {/* Municipal Hero Section (Command Center Hero Fold) - 12 cols */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Left Hero Card (Col-span-4): Officer Identity Dossier */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0e172a] via-[#090f1e] to-[#040812] border border-red-500/15 shadow-[0_12px_40px_rgba(239,68,68,0.03)] hover:border-red-500/35 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-slate-500 uppercase">[OPERATIONAL_DOSSIER]</div>
              
              <div className="pt-2 text-left font-mono space-y-3.5">
                <div className="flex items-center gap-4 border-b border-white/5 pb-3">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-red-500/20 to-[#D4AF37]/10 border border-red-500/25 flex items-center justify-center text-red-400 relative overflow-hidden group shrink-0">
                    <div className="absolute inset-0 bg-[#D4AF37]/5 animate-pulse" />
                    <User className="w-8 h-8 text-red-400 filter drop-shadow-[0_0_6px_rgba(239,68,68,0.4)]" />
                    <div className="absolute -inset-0.5 rounded-xl border border-white/5 animate-ping" style={{ animationDuration: '4s' }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black text-white uppercase tracking-tight">Smart City Marshal</h3>
                      <Shield className="w-3.5 h-3.5 text-red-400 fill-red-400/10 animate-pulse" />
                    </div>
                    <span className="text-[7.5px] text-red-400 font-black block mt-0.5 tracking-widest">OFFICER CLEARANCE: LEVEL 4 ALPHA</span>
                    <span className="text-[6.5px] text-slate-500 block uppercase tracking-wider mt-0.5">MADURAI CIVIC SECURITY BOARD</span>
                  </div>
                </div>

                <div className="space-y-2 text-[8px] text-slate-400 uppercase">
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-red-400" /> AI Trust Score</span>
                    <span className="text-red-400 font-black tracking-wider">98.2% ALPHA</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[#D4AF37]" /> Response efficiency</span>
                    <span className="text-[#D4AF37] font-black tracking-wider">99.4% NOMINAL</span>
                  </div>
                  <div className="flex justify-between items-center pb-0.5">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-teal-400" /> Triage Clearance Speed</span>
                    <span className="text-teal-400 font-black">14 MIN AVERAGE</span>
                  </div>
                </div>
              </div>

              <div className="bg-black/45 border border-white/5 p-2 rounded-xl text-[7.5px] font-mono text-slate-500 uppercase text-center mt-2 flex items-center justify-between">
                <span>SECTOR: SECURE GATEWAY</span>
                <span className="text-red-400">SYNC_NOMINAL_2026</span>
              </div>
            </div>
          </div>

          {/* Center Hero Card (Col-span-4): Live City Status SVG progress ring */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#1d1612] via-[#120e0a] to-[#080604] border border-[#D4AF37]/25 shadow-xl hover:border-[#D4AF37]/45 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-[#D4AF37] uppercase font-black">[CITY_INTELLIGENCE_STATUS]</div>

              <div className="flex flex-col items-center justify-center pt-2 text-center space-y-3.5 font-mono relative">
                
                {/* Giant circular city health visual ring */}
                <div className="w-24 h-24 relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#D4AF37]/5 animate-pulse filter blur-md pointer-events-none" />
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="cityHealthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EF4444" />
                        <stop offset="60%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#D4AF37" />
                      </linearGradient>
                      <filter id="cityGlow" x="-10%" y="-10%" width="120%" height="120%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="6" fill="transparent" />
                    <motion.circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      stroke="url(#cityHealthGrad)" 
                      strokeWidth="6" 
                      fill="transparent" 
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * 85) / 100 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      filter="url(#cityGlow)"
                      className="animate-pulse"
                    />
                  </svg>
                  
                  <div className="absolute flex flex-col items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                      <Activity className="w-8 h-8 text-orange-500 filter drop-shadow-[0_0_8px_rgba(249,115,22,0.7)]" />
                    </motion.div>
                    <span className="text-lg font-black text-white leading-none mt-1">85%</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-tight leading-none">CITY HEALT MATRIX: STABLE</h3>
                  <span className="text-[7px] text-[#D4AF37] font-extrabold block mt-1.5 uppercase tracking-widest bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-2.5 py-0.5 rounded-full inline-block animate-pulse">
                    AI THREAT LEVEL: CLASS-3 WARNING
                  </span>
                </div>
              </div>

              <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 p-2 rounded-xl text-[7.5px] font-mono text-[#D4AF37] uppercase text-center mt-1 flex items-center justify-between">
                <span>RECOVERY RATE: NOMINAL</span>
                <span>+8% EFFICIENCY BOOSTED</span>
              </div>
            </div>
          </div>

          {/* Right Hero Card (Col-span-4): Critical incident logs alert queue */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#241113] via-[#14080a] to-[#080405] border border-red-500/15 shadow-xl hover:border-red-500/35 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-red-500 uppercase font-black animate-pulse">[URGENT_CRITICAL_TRIAL]</div>
              
              <div className="pt-2 text-left font-mono flex-grow flex flex-col justify-between gap-2.5">
                <div>
                  <h3 className="text-xs font-black uppercase text-white flex items-center gap-1.5 mb-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-bounce" />
                    CRITICAL ALERTS INCIDENT QUEUE
                  </h3>

                  <div className="space-y-1.5 text-[8px] text-slate-400">
                    <div className="p-2 bg-red-950/20 border border-red-500/25 rounded-xl flex items-center justify-between shadow-[0_0_10px_rgba(239,68,68,0.05)] animate-pulse">
                      <span>RPT-001 SECTOR 12 GARBAGE OVERFLOW</span>
                      <span className="text-red-400 font-extrabold uppercase shrink-0 font-bold ml-1.5">25h BREACHED</span>
                    </div>
                    <div className="p-2 bg-black/50 border border-white/5 rounded-xl flex items-center justify-between">
                      <span>RPT-004 SECTOR 22 ILLEGAL DUMPING</span>
                      <span className="text-red-400 font-extrabold uppercase shrink-0 font-bold ml-1.5">2h RUNNING</span>
                    </div>
                  </div>
                </div>

                <div className="text-[6.5px] text-slate-500 font-mono text-center uppercase tracking-widest">
                  URGENT STATUS TICKER LOG
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 12-Column Operational Grid (Row 2: SLA compliance breach matrix, Map Heatmap, AI Severity Engine) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Widget 1: SLA Breach Matrix - 4 cols */}
          <div className="lg:col-span-4 rounded-2xl p-5 bg-[#08080a]/80 border border-red-500/10 shadow-2xl hover:border-red-500/25 transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-[260px]">
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[BREACH_MATRIX]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
                  SLA BREACH MATRIX LOGS
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">COMPLIANCE PERFORMANCE MATRIX</span>
              </div>
              <Badge className="bg-red-500/10 text-red-400 border border-red-500/20 text-[7px] font-mono tracking-wider">ACTIVE_BREACHES</Badge>
            </div>

            <div className="flex items-center justify-between gap-4 py-2 font-mono">
              <div className="flex items-center gap-4">
                {/* Circular compliance chart */}
                <div className="w-16 h-16 relative flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="8" fill="transparent" />
                    <motion.circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      stroke="#EF4444" 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * compliancePercent) / 100 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-[10px] font-black text-white">
                    <span>{compliancePercent.toFixed(0)}%</span>
                  </div>
                </div>

                <div className="text-left leading-none">
                  <div className="text-2xl font-black text-red-400 tracking-tighter">
                    {breachCount} DEVIATIONS
                  </div>
                  <span className="text-[7.5px] text-slate-550 uppercase font-bold block mt-1 tracking-wider">SLA BREACH DETECTOR</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-black text-[#D4AF37] leading-none">
                  {reports.filter(r => r.status !== "Resolved").length}
                </div>
                <span className="text-[7px] text-slate-500 uppercase block mt-1 tracking-wider">RUNNING PROTOCOLS</span>
              </div>
            </div>

            {/* SLA breach alert strip with warnings */}
            <div className="bg-red-950/20 border border-red-500/20 p-2.5 rounded-xl font-mono text-[8px] flex items-center gap-2.5 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.05)]">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <div className="text-left text-red-400">
                <span className="font-extrabold uppercase block leading-none">THREAT LEVEL ELEVATED</span>
                <span className="text-[7px] text-slate-400 block mt-0.5">SLA COMPLIANCE DEPLETED BELOW 80% IN SECTOR 12.</span>
              </div>
            </div>
          </div>

          {/* Widget 2: Live Heatmap (Leaflet Ward Map Overlay) - 4 cols */}
          <div className="lg:col-span-4 rounded-2xl p-5 bg-[#08080a]/80 border border-white/5 shadow-2xl hover:border-teal-500/20 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-3 h-[260px]">
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[HOLOGRAPHIC_CITY_MAP]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                  MADURAI OPERATIONAL GRID
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">SPATIAL SECTOR COMPLIANCE HEATMAP</span>
              </div>
              {selectedWard && (
                <button 
                  onClick={() => setSelectedWard(null)} 
                  className="text-[7.5px] bg-[#1F2937]/60 hover:bg-teal-500 hover:text-black border border-white/10 hover:border-teal-400 px-2 py-0.5 rounded text-slate-300 font-bold uppercase transition-all"
                >
                  Clear filter
                </button>
              )}
            </div>

            {/* Tactical Border Glow map container capped height to prevent scrolling leaks */}
            <div className="flex-grow rounded-xl overflow-hidden border border-[#D4AF37]/20 relative shadow-[0_0_15px_rgba(212,175,55,0.06)] bg-black/40">
              <WardMap reports={reports} setSelectedWard={setSelectedWard} />
            </div>
          </div>

          {/* Widget 3: AI Threat Analysis Core - 4 cols */}
          <div className="lg:col-span-4 rounded-2xl p-5 bg-[#08080a]/80 border border-teal-500/10 shadow-2xl hover:border-teal-500/25 transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-[260px] group">
            
            {/* Scanline sweep line animation effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
              <motion.div 
                className="w-full h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_8px_rgba(20,184,166,0.6)]"
                animate={{ y: [0, 258, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              />
            </div>
            
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-[#3B82F6] uppercase font-black">[AI_THREAT_ANALYSIS_CORE]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#3B82F6] animate-pulse" />
                  PREDICTIVE DISPATCH CONSOLE
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">AI DISPATCH AUTOMATIONS TICKERS</span>
              </div>
              <Badge className="bg-[#3B82F6]/10 text-teal-400 border border-teal-500/20 text-[7px] font-mono tracking-widest">LIVE_ENGINE</Badge>
            </div>

            {/* Smart Prediction ticker log scrollable */}
            <div className="flex-grow overflow-y-auto cyber-scrollbar font-mono text-[8px] text-slate-400 space-y-2 py-1 pr-1.5">
              {aiLogs.map((log, idx) => (
                <div key={idx} className="p-2 bg-black/60 border border-white/5 rounded-xl leading-relaxed flex items-start gap-2 hover:border-[#3B82F6]/30 transition-all duration-200">
                  <span className="text-[#3B82F6] font-extrabold shrink-0 animate-pulse">&gt;&gt;</span> 
                  <span>{log}</span>
                </div>
              ))}
            </div>

            <div className="bg-black/80 border border-teal-500/10 p-2.5 rounded-xl font-mono text-[7px] text-slate-400 text-center uppercase tracking-wider flex items-center justify-between">
              <span>Threat Index: <strong className="text-orange-400">CLASS-C LEVEL</strong></span>
              <span>Sync Speed: <strong className="text-teal-400">12ms Nominal</strong></span>
            </div>
          </div>

        </div>

        {/* Third Row Grid: Widgets 5 to 8 (Complaints Deck, Fleet Console, Ward Stats) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Widget 5: Incident Response Command Deck - 6 cols */}
          <div className="lg:col-span-6 rounded-2xl p-5 bg-[#08080a]/80 border border-white/5 shadow-2xl hover:border-teal-500/20 hover:scale-[1.002] transition-all duration-300 h-[320px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[INCIDENT_COMMAND_DECK]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
                  {selectedWard ? `INCIDENT DECK: SECTOR ${selectedWard.replace('Ward ', '')}` : 'MUNICIPAL INCIDENT COMMAND DECK'}
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">COMPLAINT TRIAGE & COMPLIANCE GATEWAY</span>
              </div>
              <Badge className="bg-black/60 border border-[#D4AF37]/25 text-[#D4AF37] text-[7.5px] font-mono tracking-wider">{filteredReports.length} ANOMALIES FOUND</Badge>
            </div>

            {/* Scrollable telemetry listing capped to fit perfectly inside screen fold */}
            <div className="flex-grow overflow-y-auto cyber-scrollbar space-y-2.5 my-2.5 pr-2 pt-1 font-mono text-[8.5px]">
              <AnimatePresence mode="popLayout">
                {filteredReports.map((report) => {
                  const isBreached = slaBreached(report.reportedAt) && report.status !== "Resolved"
                  const isCritical = report.severity === "Critical"
                  return (
                    <motion.div
                      key={report.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className={`p-3 bg-black/60 border rounded-xl relative overflow-hidden transition-all flex flex-col justify-between gap-3 ${
                        isCritical 
                          ? 'border-red-500/40 shadow-[0_0_12px_rgba(239,68,68,0.2)] animate-pulse' 
                          : isBreached 
                            ? 'border-orange-500/30' 
                            : 'border-white/5 hover:border-[#D4AF37]/35'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${isCritical ? 'bg-red-500' : 'bg-teal-400'}`} />
                            <span className="text-[7.5px] text-[#D4AF37] font-black">{report.id}</span>
                          </div>
                          <h4 className="font-extrabold text-slate-200 mt-1 uppercase text-[9.5px]">{report.issue}</h4>
                          <span className="text-slate-500 block mt-1">{report.area} • Ward {report.ward}</span>
                        </div>

                        {/* Interactive Easing Selectors */}
                        <div className="flex items-center gap-2 shrink-0">
                          {/* Severity Selector */}
                          <select
                            value={report.severity}
                            onChange={(e) => changeSeverity(report.id, e.target.value as any)}
                            className="bg-[#030305] border border-white/10 text-slate-300 rounded px-1.5 py-0.8 text-[7.5px] outline-none cursor-pointer font-bold focus:border-[#D4AF37]"
                          >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                          </select>

                          {/* Status Selector */}
                          <select
                            value={report.status}
                            onChange={(e) => updateStatus(report.id, e.target.value as any)}
                            className="bg-[#030305] border border-white/10 text-slate-300 rounded px-1.5 py-0.8 text-[7.5px] outline-none cursor-pointer font-bold focus:border-[#D4AF37]"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                        </div>
                      </div>

                      {/* Fast Controls Actions */}
                      <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[8px]">
                        <span className="text-slate-500">Escalation LVL: <strong className="text-red-400">{report.escalationLevel}</strong></span>
                        
                        <div className="flex items-center gap-2">
                          {report.status !== "Resolved" && (
                            <button
                              onClick={() => escalateIncident(report.id)}
                              className="px-2 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded text-[7.5px] transition-all font-bold cursor-pointer"
                            >
                              Escalate
                            </button>
                          )}
                          <a
                            href={`tel:${report.cleanerPhone}`}
                            className="px-2.5 py-1 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/25 rounded text-[7.5px] flex items-center gap-1.5 transition-all font-bold"
                          >
                            <Phone className="w-2.5 h-2.5" />
                            Dispatch ({report.cleanerPhone})
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>

              {filteredReports.length === 0 && (
                <div className="text-center py-6 text-slate-500 tracking-wider">NO INCIDENTS REGISTERED FOR THIS WARD SECTOR.</div>
              )}
            </div>
          </div>

          {/* Widget 6: Dispatch Fleet Console Queue - 3 cols */}
          <div className="lg:col-span-3 rounded-2xl p-5 bg-[#08080a]/80 border border-white/5 shadow-2xl hover:border-[#3B82F6]/25 hover:scale-[1.002] transition-all duration-300 h-[320px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[FLEET_DISPATCH]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#3B82F6] animate-pulse" />
                  FLEET DISPATCH QUEUE
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">REAL-TIME SANITATION LOGISTICS</span>
              </div>
              <Badge className="bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20 text-[7px] font-mono tracking-wider">SECURED</Badge>
            </div>

            <div className="flex-grow overflow-y-auto cyber-scrollbar space-y-2.5 my-3 pr-1.5 pt-1 font-mono text-[8px] text-slate-400">
              <div className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex justify-between items-center hover:border-[#3B82F6]/25 transition-all">
                <div>
                  <span className="font-extrabold text-slate-200 block">FLEET TRUCK #05</span>
                  <span className="text-[6.5px] text-slate-550">WARD 12 • DISPOSAL INCIDENT</span>
                </div>
                <span className="text-[7.5px] px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 font-black rounded uppercase">EN ROUTE</span>
              </div>
              
              <div className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex justify-between items-center hover:border-[#3B82F6]/25 transition-all">
                <div>
                  <span className="font-extrabold text-slate-200 block">FLEET TRUCK #12</span>
                  <span className="text-[6.5px] text-slate-550">WARD 18 • TRIAGE COMPLETED</span>
                </div>
                <span className="text-[7.5px] px-2 py-0.5 bg-teal-500/10 border border-teal-500/20 text-teal-400 font-black rounded uppercase">DISPATCHED</span>
              </div>

              <div className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex justify-between items-center hover:border-[#3B82F6]/25 transition-all">
                <div>
                  <span className="font-extrabold text-slate-200 block">CLEANER RADAR #02</span>
                  <span className="text-[6.5px] text-slate-550">WARD 22 • ACTION REQUIRED</span>
                </div>
                <span className="text-[7.5px] px-2 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 font-black rounded uppercase animate-pulse">DELAYED</span>
              </div>

              <div className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex justify-between items-center hover:border-[#3B82F6]/25 transition-all">
                <div>
                  <span className="font-extrabold text-slate-200 block">FLEET TRUCK #14</span>
                  <span className="text-[6.5px] text-slate-550">WARD 12 • IDLE MATRIX</span>
                </div>
                <span className="text-[7.5px] px-2 py-0.5 bg-slate-900 border border-white/10 text-slate-400 font-black rounded uppercase">STANDBY</span>
              </div>
            </div>

            <div className="text-[7px] text-slate-500 font-mono text-center uppercase tracking-widest bg-slate-950/40 p-2 rounded-xl border border-white/5">
              COMMUNICATION MATRIX COMPLY
            </div>
          </div>

          {/* Widget 7: District Efficiency Grid (Ward Performance Statistics) - 3 cols */}
          <div className="lg:col-span-3 rounded-2xl p-5 bg-[#08080a]/80 border border-white/5 shadow-2xl hover:border-emerald-500/25 hover:scale-[1.002] transition-all duration-300 h-[320px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-2.5 left-5 text-[7px] font-mono tracking-widest text-slate-500 uppercase block">[DISTRICT_EFFICIENCY]</div>
            
            <div className="flex justify-between items-start pt-2">
              <div>
                <h3 className="text-xs font-black uppercase text-white tracking-tight flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  DISTRICT WARD STATS
                </h3>
                <span className="text-[7px] text-slate-500 font-mono block mt-0.5">COMPLIANCE STATISTICS SYNCED</span>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[7px] font-mono">NOMINAL</Badge>
            </div>

            <div className="space-y-4 my-auto pt-2 font-mono text-[8px] text-slate-450">
              <div className="space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>WARD 12 (ANNA NAGAR)</span>
                  <span className="text-emerald-400">92% CLEARANCE</span>
                </div>
                <div className="w-full bg-slate-900 border border-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-450 h-full rounded-full" style={{ width: '92%' }} />
                </div>
                <div className="flex justify-between text-[6.5px] text-slate-500 uppercase font-light">
                  <span>RANK: #1 IN DISTRICT</span>
                  <span className="text-emerald-400">▲ +4.2% AI PREDICT</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>WARD 18 (KK NAGAR)</span>
                  <span className="text-yellow-400">76% CLEARANCE</span>
                </div>
                <div className="w-full bg-slate-900 border border-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-yellow-450 h-full rounded-full" style={{ width: '76%' }} />
                </div>
                <div className="flex justify-between text-[6.5px] text-slate-500 uppercase font-light">
                  <span>RANK: #3 IN DISTRICT</span>
                  <span className="text-yellow-400">▼ -1.5% AI PREDICT</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-bold">
                  <span>WARD 22 (MEENAKSHI)</span>
                  <span className="text-red-400">45% CLEARANCE</span>
                </div>
                <div className="w-full bg-slate-900 border border-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: '45%' }} />
                </div>
                <div className="flex justify-between text-[6.5px] text-slate-500 uppercase font-light">
                  <span>RANK: #8 IN DISTRICT</span>
                  <span className="text-red-400">▲ +12% AI PREDICT</span>
                </div>
              </div>
            </div>

            <div className="text-[6.5px] text-slate-500 font-mono text-center uppercase tracking-wider bg-slate-950/40 p-2 rounded-xl border border-white/5">
              CLEARANCE RATIOS SECURED REAL-TIME
            </div>
          </div>

        </div>

      </main>

      {/* Control room branding footer */}
      <footer className="w-full z-40 p-3.5 border-t border-white/5 bg-black/50 backdrop-blur-md flex flex-col md:flex-row items-center justify-between text-[8px] font-mono tracking-widest text-slate-500">
        <div>MADURAI CITY Smart City AI-Powered Command Center Grid</div>
        <div className="mt-2 md:mt-0 flex items-center gap-4">
          <span className="hover:text-white cursor-pointer transition-all">SYSTEM STATUS: FULL NOMINAL SECURE</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition-all">AI ACCURACIES: 98.4%</span>
        </div>
      </footer>
    </div>
  )
}
