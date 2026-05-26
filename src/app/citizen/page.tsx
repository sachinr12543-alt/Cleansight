"use client"

import { useState, useEffect, useRef } from "react"
import { ReportForm } from "@/components/citizen/ReportForm"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Flame, 
  Trophy, 
  Sparkles, 
  Crown, 
  ShieldCheck, 
  Activity, 
  Users, 
  Award,
  ChevronRight,
  Info,
  Clock,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Cpu,
  Zap,
  ChevronUp,
  ArrowRight,
  User,
  AlertTriangle,
  ZapOff,
  FlameKindling,
  Sparkle
} from "lucide-react"

// Mock Leaderboard neighbors data for competitive gamification
const initialLeaderboard = [
  { rank: 1, name: "Arun_Legend", score: 2450, rankBadge: "Lotus Protector 👑", active: false, trend: "up", avatarColor: "from-yellow-400 to-amber-600" },
  { rank: 2, name: "Meenakshi_Guard", score: 1820, rankBadge: "Gold Sentinel", active: false, trend: "same", avatarColor: "from-slate-300 to-slate-500" },
  { rank: 3, name: "You (Civic Guardian)", score: 960, rankBadge: "Elite Guardian", active: true, trend: "up", avatarColor: "from-cyan-400 to-teal-600" },
  { rank: 4, name: "LotusWatcher_99", score: 810, rankBadge: "Watcher", active: false, trend: "down", avatarColor: "from-purple-400 to-indigo-600" },
  { rank: 5, name: "TempleCity_Buster", score: 550, rankBadge: "Watcher", active: false, trend: "same", avatarColor: "from-orange-400 to-red-600" }
]

// Achievement badge data with rarities and hover tooltips
const badges = [
  { id: "b0", title: "Lotus Overlord", desc: "Unlock 2000+ XP points. Recognized as a paramount defender of structural stability.", icon: "🌌", rarity: "Mythic", color: "border-pink-500/40 text-pink-400 bg-pink-500/5 shadow-[0_0_15px_rgba(236,72,153,0.2)] hover:border-pink-400 hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]" },
  { id: "b1", title: "Lotus Sentinel", desc: "Unlock 500+ XP points. Represents dedicated visual defense of Madurai grid.", icon: "🌸", rarity: "Epic", color: "border-cyan-500/30 text-cyan-400 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]" },
  { id: "b2", title: "7-Day Streak 🔥", desc: "Maintained a continuous daily reporting streak for over 7 days. High compliance rating.", icon: "🔥", rarity: "Legendary", color: "border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/5 shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]" },
  { id: "b3", title: "Trash Buster", desc: "Successfully resolved 10 or more critical garbage overflows in compliance wards.", icon: "🗑️", rarity: "Rare", color: "border-purple-500/30 text-purple-400 bg-purple-500/5 shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:border-purple-450 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]" }
]

const initialReports = [
  {
    id: "rep-001",
    category: "Garbage Overflow",
    severity: "High",
    ward: "12",
    status: "Resolved",
    pointsAwarded: 35,
    createdAt: { toMillis: () => Date.now() - 172800000 },
    imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400",
    location: { lat: 9.9252, lng: 78.1198 }
  },
  {
    id: "rep-002",
    category: "Drain Blockage",
    severity: "Medium",
    ward: "08",
    status: "Pending",
    pointsAwarded: 20,
    createdAt: { toMillis: () => Date.now() - 86400000 },
    imageUrl: "https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?auto=format&fit=crop&q=80&w=400",
    location: { lat: 9.9312, lng: 78.1258 }
  }
]

export default function CitizenDashboard() {
  const router = useRouter()
  
  const [activeUser] = useState<any>({
    uid: "mock-citizen-uid",
    email: "user@gmail.com",
    displayName: "Guardian of Madurai"
  })

  // User Stats & XP Engine
  const [reports, setReports] = useState<any[]>(initialReports)
  const [userPoints, setUserPoints] = useState(960)
  const [stats, setStats] = useState({
    total: 2,
    valid: 1,
    false: 0,
    highSeverity: 1,
  })
  
  // Dynamic Streak & Countdown Timer State
  const [streakDays, setStreakDays] = useState(9)
  const [streakActive, setStreakActive] = useState(true)
  const [streakTimer, setStreakTimer] = useState("4h 12m")
  const [streakFreezes, setStreakFreezes] = useState(2) // Streak freeze tokens
  
  // Daily Mission states
  const [missions, setMissions] = useState([
    { id: "m1", text: "Report 1 Civic Issue", done: false, xp: 35, type: "XP + Streak Shield" },
    { id: "m2", text: "Upload Photographic Evidence", done: false, xp: 10, type: "XP + Grid Boost" },
    { id: "m3", text: "Verify Local Ward Anomaly", done: true, xp: 15, type: "XP Only" }
  ])

  // Rarity Badge Hover Details
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null)

  // Leaderboard states
  const [leaderboard, setLeaderboard] = useState(initialLeaderboard)
  
  // Particle Explosion triggers
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; val: string }[]>([])
  const particleIdRef = useRef(0)
  
  // Rank-up dialog controller
  const [showRankUp, setShowRankUp] = useState(false)
  const [rankName, setRankName] = useState("Elite Guardian")
  
  // XP Burst Notification triggers
  const [floatingXp, setFloatingXp] = useState<string | null>(null)

  // Recalculate rank names
  useEffect(() => {
    let nextRank = "Watcher"
    if (userPoints >= 2000) nextRank = "Madurai Legend 👑"
    else if (userPoints >= 1500) nextRank = "Lotus Protector"
    else if (userPoints >= 1000) nextRank = "Gold Sentinel"
    else if (userPoints >= 500) nextRank = "Elite Guardian"
    else if (userPoints >= 200) nextRank = "Watcher"
    
    if (nextRank !== rankName) {
      setRankName(nextRank)
      setShowRankUp(true)
    }

    setLeaderboard(prev => prev.map(member => 
      member.active ? { ...member, score: userPoints, rankBadge: nextRank } : member
    ).sort((a, b) => b.score - a.score))

  }, [userPoints])

  // Spark particle explosion on report submissions
  const triggerGoldExplosion = () => {
    const newParticles: { id: number; x: number; y: number; val: string }[] = []
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x: Math.random() * 320 - 160,
        y: Math.random() * -240 - 50,
        val: Math.random() > 0.6 ? "+XP ⚡" : Math.random() > 0.35 ? "🔥" : "✨"
      })
    }
    setParticles(newParticles)
    setTimeout(() => {
      setParticles([])
    }, 1600)
  }

  // Handle report submission
  const handleNewReport = (newReport: any) => {
    const reportObj = {
      id: `rep-${Math.floor(1000 + Math.random() * 9000)}`,
      ...newReport,
      createdAt: { toMillis: () => Date.now() }
    }

    setReports([reportObj, ...reports])
    const pointsEarned = newReport.pointsAwarded || 20
    const isHigh = newReport.severity === "High"

    setUserPoints(prev => prev + pointsEarned)
    setStats(prev => ({
      total: prev.total + 1,
      valid: prev.valid,
      false: prev.false,
      highSeverity: prev.highSeverity + (isHigh ? 1 : 0)
    }))

    // Increment Streak Flame count
    setStreakDays(prev => prev + 1)
    setStreakActive(true)
    setStreakTimer("24h 00m")

    // Check off daily missions
    setMissions(prev => prev.map(m => {
      if (m.id === "m1") return { ...m, done: true }
      if (m.id === "m2") return { ...m, done: true }
      return m
    }))

    // Trigger explosive visual feedback
    setFloatingXp(`+${pointsEarned} XP REGISTERED! 🚀`)
    triggerGoldExplosion()
    setTimeout(() => setFloatingXp(null), 3000)
  }

  const nextTierPoints = userPoints >= 2000 ? 5000 : userPoints >= 1500 ? 2000 : userPoints >= 1000 ? 1500 : userPoints >= 500 ? 1000 : 500
  const progressRatio = (userPoints / nextTierPoints) * 100

  // Calculate Streak motivational title
  const getStreakTitle = (days: number) => {
    if (days >= 30) return "Madurai Elite Guardian"
    if (days >= 20) return "Urban Legend"
    if (days >= 14) return "City Protector"
    if (days >= 7) return "Civic Warrior"
    if (days >= 3) return "Waste Sentinel"
    return "Street Guardian"
  }

  // Streak energy flame levels
  const getFlameLevel = (days: number) => {
    if (days >= 30) return { size: "w-16 h-16", color: "text-pink-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)] animate-pulse", label: "Blazing Energy Aura" }
    if (days >= 10) return { size: "w-12 h-12", color: "text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)] animate-bounce", label: "Raging Fire" }
    return { size: "w-8 h-8", color: "text-orange-500 drop-shadow-[0_0_5px_rgba(249,115,22,0.7)]", label: "Small Spark" }
  }

  const currentFlame = getFlameLevel(streakDays)

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#070b14] via-[#0f1729] to-[#0a0f1f] text-white flex flex-col justify-between pt-[50px] relative overflow-hidden font-sans cyber-scanlines">
      
      {/* Background Holographic Grid / Telemetries Overlay */}
      <div className="absolute inset-0 cyber-hud-grid opacity-[0.06] pointer-events-none z-0" />
      <div className="absolute inset-0 cyber-hud-grid-fine opacity-[0.03] pointer-events-none z-0" />
      
      {/* Premium Ambient Radial Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-gradient-to-tr from-[#0D9488]/5 to-transparent rounded-full blur-[240px] pointer-events-none z-0 animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-gradient-to-bl from-pink-500/5 to-transparent rounded-full blur-[260px] pointer-events-none z-0 animate-pulse" style={{ animationDuration: '18s' }} />
      <div className="absolute top-[30%] left-[40%] w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[200px] pointer-events-none z-0" />

      {/* Floating Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-400/20 blur-[1px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * -100 - 50, 0],
              x: [0, Math.random() * 60 - 30, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, Math.random() * 1.5 + 1, 1],
            }}
            transition={{
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Triumphant Rank-up Cinematic Popup */}
      <AnimatePresence>
        {showRankUp && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-3xl z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="max-w-md w-full bg-gradient-to-b from-[#1b1c2b] to-[#0c0d17] border border-cyan-500/35 p-6 rounded-2xl text-center relative overflow-hidden shadow-[0_0_60px_rgba(6,182,212,0.2)] font-mono"
            >
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-conic-gradient from-transparent to-[#00F0FF]/10 animate-spin" style={{ animationDuration: '12s' }} />
              
              <div className="w-16 h-16 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center mx-auto mb-4 relative z-10 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                <Crown className="w-8 h-8 text-cyan-400 animate-bounce" />
              </div>

              <h2 className="text-cyan-400 uppercase font-black tracking-[0.3em] text-[9px] mb-1">TIER ADVANCEMENT COMPLETED</h2>
              <h3 className="text-2xl font-black uppercase text-white mb-3 tracking-tighter leading-none">
                NEW CIVIC RANK UNLOCKED!
              </h3>
              
              <div className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-teal-500 text-black font-black text-xs uppercase tracking-widest inline-block shadow-[0_0_15px_rgba(6,182,212,0.3)] mb-4">
                {rankName}
              </div>

              <p className="text-slate-400 font-light mb-6 leading-relaxed text-[11px]">
                Your outstanding consistency in reporting anomalies and securing structural integrity within the Madurai grid has elevated your civic credentials. Outstanding work, Sentinel!
              </p>

              <button
                onClick={() => setShowRankUp(false)}
                className="w-full py-3 bg-white text-black hover:bg-cyan-400 transition-all font-black text-[9px] uppercase tracking-widest rounded-xl shadow-[0_8px_16px_rgba(255,255,255,0.15)] cursor-pointer z-10 relative duration-300"
              >
                Accept Honors & Resume Control
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating XP Gain Ticker Bubble */}
      <AnimatePresence>
        {floatingXp && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.85 }}
            className="fixed bottom-12 left-[50%] -translate-x-[50%] glass border border-cyan-500/35 bg-black/90 px-6 py-2.5 rounded-full text-cyan-400 font-black tracking-widest text-[9px] uppercase shadow-[0_12px_40px_rgba(0,240,255,0.2)] flex items-center gap-3 z-40"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
            <span>{floatingXp}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacious 15-inch Optimized Container Spacing */}
      <main className="flex-grow w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 z-10 relative flex flex-col gap-5 lg:gap-6">
        
        {/* Cockpit Status Subheader Grid telemetry */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-gradient-to-r from-black/80 to-[#0f1729]/80 border border-cyan-500/10 p-3 px-5 rounded-2xl text-[9px] font-mono tracking-wider text-cyan-400 shadow-[0_4px_25px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#00F0FF]" />
            <span className="text-slate-500 font-semibold uppercase">SECURITY SYSTEM:</span>
            <span className="font-bold text-white tracking-widest">CIVIC GRID ONLINE</span>
          </div>

          {/* Animated small live grid meters */}
          <div className="flex items-center gap-5 text-[8px]">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">MUNICIPAL DESK:</span>
              <span className="text-cyan-400 font-black">SYNCED</span>
            </div>
            <span>|</span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">AI ASSESSOR:</span>
              <span className="text-[#D4AF37] font-black animate-pulse">SCANNING</span>
            </div>
            <span>|</span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">LATENCY:</span>
              <span className="text-cyan-400 font-black">1.04ms</span>
            </div>
          </div>
        </div>

        {/* Hero Section Redesign: Premium Civic Identity Panel (12 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Left Panel (Col-span-4): Citizen Dossier Profile */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0c1325] via-[#080d1a] to-[#040710] border border-cyan-500/15 shadow-[0_12px_40px_rgba(6,182,212,0.05)] hover:border-cyan-500/35 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              {/* Corner decorative bracket */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-cyan-500/20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-cyan-500/20 pointer-events-none" />
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-slate-500 uppercase">[GUARDIAN_DOSSIER_SYSTEM]</div>
              
              <div className="pt-2 text-left font-mono space-y-4">
                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                  {/* Holographic Avatar Orb */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 p-0.5 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0 relative overflow-hidden group">
                    <div className="w-full h-full rounded-full bg-[#050914] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent animate-pulse" />
                      <User className="w-7 h-7 text-cyan-400 filter drop-shadow-[0_0_6px_rgba(20,184,166,0.4)]" />
                    </div>
                    {/* Ring Sweep line */}
                    <div className="absolute inset-0 rounded-full border border-cyan-400/30 animate-ping" style={{ animationDuration: '3s' }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-black text-white uppercase tracking-tight">{activeUser.displayName}</h3>
                      <Crown className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]/10 animate-bounce" />
                    </div>
                    <span className="text-[7.5px] text-cyan-400 font-extrabold block mt-0.5 tracking-widest">CIVIC MULTIPLIER ACTIVE</span>
                    <span className="text-[6.5px] text-slate-500 block uppercase tracking-wider mt-0.5">SECTOR REPUTATION RANK</span>
                  </div>
                </div>

                <div className="space-y-2 text-[8px] text-slate-400 uppercase">
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Credibility score</span>
                    <span className="text-cyan-400 font-black tracking-wider">98.2% ALPHA</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[#D4AF37]" /> Active multiplier</span>
                    <span className="text-[#D4AF37] font-black tracking-wider">x1.5 consistent</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-teal-400" /> Compliance cleared</span>
                    <span className="text-white font-black">{stats.total} anomalies</span>
                  </div>
                  <div className="flex justify-between items-center pb-0.5">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-orange-400" /> Operations Zone</span>
                    <span className="text-orange-400 font-black">WARD 12</span>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/5 p-2 rounded-xl text-[7.5px] font-mono text-slate-500 uppercase text-center mt-2 flex items-center justify-between">
                <span>REPUTATION SYNC: TRUE</span>
                <span className="text-cyan-400">LEVEL 12 SENTINEL</span>
              </div>
            </div>
          </div>

          {/* Center Panel (Col-span-4): Addictive Streak Impact Engine */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#241117] via-[#14080d] to-[#0a0407] border border-orange-500/15 shadow-[0_12px_40px_rgba(249,115,22,0.05)] hover:border-orange-500/35 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-orange-500 uppercase font-black animate-pulse">[IMPACT_STREAK_ENGINE]</div>

              <div className="flex flex-col items-center justify-center pt-2 text-center space-y-3 font-mono relative">
                
                {/* Massive Circular progress ring with glowing flame aura */}
                <div className="w-24 h-24 relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-orange-500/5 animate-pulse filter blur-md pointer-events-none" />
                  
                  {/* Energy Aura particles sweep around progress circle */}
                  <div className="absolute inset-0 rounded-full border border-orange-500/5 animate-spin" style={{ animationDuration: '8s' }} />

                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="streakFlameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EF4444" />
                        <stop offset="60%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                      <filter id="flameGlow" x="-10%" y="-10%" width="120%" height="120%">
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
                      stroke="url(#streakFlameGrad)" 
                      strokeWidth="6" 
                      fill="transparent" 
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * Math.min(streakDays, 30)) / 30 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      filter="url(#flameGlow)"
                      className="animate-pulse"
                    />
                  </svg>
                  
                  <div className="absolute flex flex-col items-center justify-center">
                    {/* Heat intensity animated flame */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.15, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 1.5, 
                        ease: "easeInOut" 
                      }}
                    >
                      <Flame className={`${currentFlame.size} ${currentFlame.color} fill-orange-500/10`} />
                    </motion.div>
                    <span className="text-xl font-black text-white leading-none mt-1">{streakDays}D</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-tight leading-none">{streakDays} DAY CIVIC STREAK</h3>
                  <span className="text-[7.5px] text-orange-400 font-extrabold block mt-1.5 uppercase tracking-widest bg-orange-500/10 border border-orange-500/20 px-2.5 py-0.5 rounded-full inline-block">
                    {getStreakTitle(streakDays)}
                  </span>
                  <span className="text-[6.5px] text-slate-500 block uppercase font-light mt-1">Heat Index: {currentFlame.label}</span>
                </div>
              </div>

              {/* Urgency countdown bar & Streak Freeze trigger */}
              <div className="grid grid-cols-12 items-center gap-2 bg-gradient-to-r from-red-950/20 to-orange-950/20 border border-red-500/20 p-2 rounded-xl animate-pulse">
                <div className="col-span-8 text-left font-mono">
                  <span className="text-[6.5px] text-red-400 font-black block leading-none">EXPIRATION WARNING ⚠️</span>
                  <span className="text-[9.5px] font-black text-white block mt-0.5 tracking-tight">{streakTimer} Left</span>
                </div>
                
                {/* Active streak freeze CTA */}
                <div className="col-span-4 text-right">
                  <button 
                    onClick={() => {
                      if (streakFreezes > 0) {
                        setStreakFreezes(prev => prev - 1)
                        setStreakTimer("24h 00m")
                        setFloatingXp("STREAK FROZEN ❄️ GRACE PERIOD SECURED!")
                      }
                    }}
                    className="w-full py-1 bg-red-500/10 hover:bg-red-500 text-red-450 hover:text-white border border-red-500/30 rounded text-[7px] font-black uppercase transition-all shrink-0 cursor-pointer"
                  >
                    FREEZE ({streakFreezes})
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel (Col-span-4): Daily Missions Checklist */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#1c1811] via-[#0e0c08] to-[#050403] border border-amber-500/15 shadow-[0_12px_40px_rgba(245,158,11,0.05)] hover:border-amber-500/35 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-4 h-full">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-[#D4AF37] uppercase">[CIVIC_MISSION_CONTROL]</div>
              
              <div className="pt-2 text-left font-mono flex-grow flex flex-col justify-between gap-3">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-black uppercase text-white flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                      COMPLIANCE MISSIONS
                    </h3>
                    <span className="text-[6.5px] text-slate-500">66% COMPLETE</span>
                  </div>

                  <div className="space-y-2 text-[8px]">
                    {missions.map(mission => (
                      <div 
                        key={mission.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                          mission.done 
                            ? 'bg-teal-900/10 border-teal-500/20 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.05)]' 
                            : 'bg-black/50 border-white/5 text-slate-400 hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle className={`w-3.5 h-3.5 shrink-0 ${mission.done ? 'text-teal-400' : 'text-slate-600'}`} />
                          <div>
                            <span className={mission.done ? 'line-through font-bold text-slate-300' : 'font-semibold text-slate-200'}>{mission.text}</span>
                            <span className="text-[6px] text-slate-500 block uppercase font-light mt-0.5">{mission.type}</span>
                          </div>
                        </div>
                        <span className="font-extrabold text-[#D4AF37]">+{mission.xp} XP</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress bar and freeze display */}
                <div className="space-y-1.5">
                  <div className="w-full bg-black/45 rounded-full h-1 overflow-hidden border border-white/5">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-[#D4AF37]" style={{ width: '66%' }} />
                  </div>
                  <div className="flex justify-between text-[6.5px] text-slate-500 uppercase tracking-wider">
                    <span>Missions refresh in 12h 48m</span>
                    <span className="text-[#D4AF37] font-bold">Grid multiplier: x1.5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 2-Column Responsive Dashboard deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          
          {/* Left Column: Ingestion Terminal & Historical Ledgers (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
            
            {/* Cyber Upload Report Form */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0c132b] via-[#060a17] to-[#03050c] border border-blue-500/15 shadow-[0_12px_40px_rgba(59,130,246,0.05)] hover:border-blue-500/35 hover:scale-[1.002] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-cyan-400 uppercase">[AI_SCAN_INGESTION_TERMINAL]</div>
              <div className="pt-2">
                <ReportForm 
                  user={activeUser} 
                  onReportSubmitted={handleNewReport} 
                />
              </div>
            </div>

            {/* Historical Resolutions Ledger */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0a0a0f] via-[#050508] to-[#020204] border border-white/5 shadow-xl hover:border-cyan-500/20 hover:scale-[1.002] transition-all duration-300 h-[220px] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-slate-500 uppercase">[CIVIC_LEDGER]</div>
              
              <div className="flex items-center gap-2 mt-2 mb-2 text-left">
                <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="text-[10px] font-black uppercase text-white tracking-tight">RESOLUTION HISTORICAL LEDGER</span>
              </div>

              <div className="flex-grow overflow-y-auto max-h-[140px] cyber-scrollbar space-y-2 pr-2 pt-1 font-mono text-[8.5px] text-slate-400">
                {reports.map((report: any) => (
                  <div 
                    key={report.id}
                    className="p-2.5 bg-[#05050c]/80 border border-white/5 rounded-xl flex items-center justify-between text-left hover:border-cyan-500/25 transition-all cursor-pointer group"
                  >
                    <div>
                      <span className="font-extrabold text-slate-200 uppercase text-[9px] block leading-none group-hover:text-cyan-400 transition-colors">{report.category}</span>
                      <div className="flex items-center gap-2 mt-1.5 text-[7px]">
                        <span className="px-1 py-0.2 bg-slate-900 border border-white/5 text-slate-300 rounded font-semibold">WARD {report.ward}</span>
                        <span className={`font-black ${report.severity === 'High' || report.severity === 'Critical' ? 'text-red-400 animate-pulse' : 'text-slate-500'}`}>{report.severity.toUpperCase()} PRIORITY</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-550 font-light">ID: {report.id}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[#D4AF37] font-black text-[11px] block leading-none">+{report.pointsAwarded || "20"} XP</span>
                      <span className="text-[6px] text-emerald-400 font-extrabold uppercase bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded mt-1 inline-block">VERIFIED</span>
                    </div>
                  </div>
                ))}

                {reports.length === 0 && (
                  <div className="text-center py-6 text-slate-500 uppercase tracking-widest text-[7.5px]">NO TRANSACTION HISTORY GENERATED.</div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Esports Leaderboard rivals & Collectible Badge Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
            
            {/* Social Competitors Rank Rivals scoreboard */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#170c26] via-[#090514] to-[#04020a] border border-purple-500/15 shadow-[0_12px_40px_rgba(139,92,246,0.05)] hover:border-purple-400/35 hover:scale-[1.002] transition-all duration-300 flex flex-col justify-between h-[300px] relative overflow-hidden">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-purple-400 uppercase">[CIVIC_ESPORTS_LEADERBOARD]</div>

              <div className="pt-2 text-left font-mono flex-grow flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black uppercase text-white flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-[#D4AF37] animate-bounce" />
                      ESPORTS PRESTIGE LEAGUE
                    </h3>
                    <span className="text-[7px] text-purple-400 font-bold uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full">ACTIVE WEEK</span>
                  </div>

                  {/* Rivals XP Ticker */}
                  <div className="p-3 bg-purple-950/20 border border-purple-500/25 rounded-xl flex items-center justify-between text-[8px] font-mono shadow-[0_0_12px_rgba(139,92,246,0.04)]">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-purple-400 animate-pulse shrink-0" />
                      <span className="text-slate-350">You are <strong className="text-purple-400 font-black">120 XP</strong> away from Rank #2 (Meenakshi_Guard)</span>
                    </div>
                    <ChevronUp className="w-3.5 h-3.5 text-purple-400 animate-bounce" />
                  </div>

                  {/* esports top 3 podium highlights */}
                  <div className="grid grid-cols-3 gap-2 py-1 items-end border-b border-white/5 pb-2 text-[8px] leading-none">
                    {/* Rank 2 (left) */}
                    <div className="bg-black/40 border border-slate-500/25 rounded-xl p-1.5 text-center flex flex-col items-center gap-1 relative overflow-hidden shadow-[0_4px_15px_rgba(255,255,255,0.02)]">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-slate-400" />
                      <span className="text-xl">🥈</span>
                      <span className="font-bold text-slate-200 block truncate max-w-[65px]">Meenakshi</span>
                      <span className="text-[7px] text-[#D4AF37] font-extrabold mt-0.5">1820 XP</span>
                    </div>

                    {/* Rank 1 (center) */}
                    <div className="bg-gradient-to-b from-[#D4AF37]/15 to-[#030305]/60 border border-[#D4AF37]/35 rounded-xl p-2.5 text-center flex flex-col items-center gap-1 relative overflow-hidden shadow-[0_4px_20px_rgba(212,175,55,0.1)] scale-105">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-[#D4AF37]" />
                      <span className="text-2xl animate-pulse">👑</span>
                      <span className="font-black text-[#D4AF37] block truncate max-w-[70px]">Arun_Legend</span>
                      <span className="text-[8.5px] text-white font-black mt-0.5">2450 XP</span>
                    </div>

                    {/* Rank 3 (right, you) */}
                    <div className="bg-cyan-950/20 border border-cyan-500/35 rounded-xl p-1.5 text-center flex flex-col items-center gap-1 relative overflow-hidden shadow-[0_4px_15px_rgba(6,182,212,0.05)]">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-cyan-400" />
                      <span className="text-xl">🥉</span>
                      <span className="font-bold text-cyan-400 block truncate max-w-[65px]">You (Civic)</span>
                      <span className="text-[7px] text-[#D4AF37] font-extrabold mt-0.5">960 XP</span>
                    </div>
                  </div>

                  {/* Leaderboard List */}
                  <div className="space-y-1.5 max-h-[85px] overflow-y-auto cyber-scrollbar pr-1">
                    {leaderboard.map((member) => (
                      <div 
                        key={member.name}
                        className={`p-2 rounded-xl border flex items-center justify-between transition-all ${
                          member.active 
                            ? 'bg-gradient-to-r from-purple-500/10 to-transparent border-purple-500/35 text-white shadow-[0_4px_15px_rgba(139,92,246,0.08)]' 
                            : 'bg-[#050508]/60 border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-4.5 h-4.5 text-center font-black text-[8px] rounded flex items-center justify-center shrink-0 ${
                            member.rank === 1 ? 'bg-[#D4AF37] text-black' :
                            member.rank === 2 ? 'bg-slate-300 text-black' :
                            member.rank === 3 ? 'bg-cyan-400 text-black' : 'text-slate-500 bg-slate-900'
                          }`}>
                            {member.rank}
                          </span>
                          <div>
                            <span className={`font-bold text-[8.5px] block ${member.active ? 'text-purple-300' : 'text-slate-200'}`}>{member.name}</span>
                            <span className="text-[5.5px] text-slate-500 uppercase block leading-none">{member.rankBadge}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1.5 text-[8px]">
                          {member.trend === 'up' && <ChevronUp className="w-3 h-3 text-emerald-400" />}
                          {member.trend === 'down' && <ChevronUp className="w-3 h-3 text-red-500 transform rotate-180" />}
                          {member.trend === 'same' && <span className="w-1 h-1 rounded-full bg-slate-600" />}
                          <span className="font-extrabold text-white">{member.score} XP</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements Trophy Cases badges case */}
            <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0c0d1b] via-[#060710] to-[#030308] border border-cyan-500/15 shadow-[0_12px_40px_rgba(6,182,212,0.05)] hover:border-cyan-500/35 hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between h-[180px] relative overflow-hidden">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-cyan-400 uppercase">[HONORS_CASE]</div>
              
              <h3 className="text-xs font-black uppercase text-white mb-2 mt-2 flex items-center gap-2 text-left font-mono">
                <Award className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                COLLECTIBLE PRESTIGE BADGES
              </h3>

              {/* Rarity tooltip description states */}
              <div className="relative flex-grow">
                <div className="grid grid-cols-4 gap-2.5 py-0.5 relative z-10">
                  {badges.map(badge => (
                    <motion.button 
                      key={badge.id}
                      onMouseEnter={() => setActiveTooltip(badge.desc)}
                      onMouseLeave={() => setActiveTooltip(null)}
                      whileHover={{ scale: 1.08, rotateY: 15 }}
                      className={`p-2 rounded-xl border ${badge.color} transition-all duration-300 relative overflow-hidden flex flex-col items-center justify-center text-center cursor-pointer`}
                    >
                      <span className="text-2xl mb-1 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">{badge.icon}</span>
                      <span className="text-[6.5px] font-black uppercase tracking-tight block leading-none text-slate-200">{badge.title}</span>
                      <span className="text-[5.5px] text-slate-500 mt-1 uppercase font-mono tracking-widest font-black leading-none">{badge.rarity}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Animated tooltip box */}
                <AnimatePresence>
                  {activeTooltip && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute inset-0 bg-black/95 border border-cyan-500/35 rounded-xl flex items-center justify-center p-3 font-mono text-[8.5px] text-slate-350 text-center uppercase tracking-wider z-20 backdrop-blur-md"
                    >
                      <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mr-1.5" />
                      <span>{activeTooltip}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* AI Community Impact & Telemetries indicators */}
            <div className="rounded-2xl p-5 bg-[#080d19]/60 border border-teal-500/10 shadow-2xl hover:border-teal-500/20 hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between h-[180px] relative overflow-hidden">
              <div className="absolute top-2.5 left-5 text-[8px] font-mono tracking-widest text-[#D4AF37] uppercase">[COMMUNITY_TELEMETRY]</div>

              <div className="space-y-2 mt-4 font-mono text-[8.5px] text-slate-400 text-left">
                <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                  <span>Community Cleanliness Impact</span>
                  <span className="text-teal-400 font-extrabold uppercase tracking-wider shadow-[0_0_8px_#00F0FF]">+8% CLEARANCE</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                  <span>Civic benefits indices</span>
                  <span className="text-teal-400 font-extrabold uppercase tracking-wider">12 citizens today</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                  <span>Overflow Escalation Prevention</span>
                  <span className="text-teal-400 font-extrabold uppercase tracking-wider">3 INCIDENTS SECURED</span>
                </div>
                <div className="flex justify-between items-center pb-0.5">
                  <span>SLA compliance level</span>
                  <span className="text-[#D4AF37] font-extrabold uppercase">100% NOMINAL</span>
                </div>

                <p className="text-[6.5px] text-slate-500 uppercase tracking-widest text-center mt-1">
                  COMMISSION BLOCKCHAIN SYNC NOMINAL CODE 200
                </p>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full z-40 p-3.5 border-t border-white/5 bg-black/50 backdrop-blur-md flex flex-col md:flex-row items-center justify-between text-[8px] font-mono tracking-widest text-slate-500">
        <div>MADURAI CITY Smart Governance Initiative Citizen Command Deck</div>
        <div className="flex items-center gap-3">
          <span>Active Streak: {streakDays} days</span>
          <span>•</span>
          <span>Reputation: Alpha Grade</span>
        </div>
      </footer>
    </div>
  )
}
