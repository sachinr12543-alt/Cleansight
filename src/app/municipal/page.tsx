"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ShieldAlert, 
  AlertTriangle, 
  KeyRound, 
  Mail, 
  Activity, 
  Cpu, 
  Globe, 
  Eye, 
  EyeOff, 
  Fingerprint, 
  CheckCircle2, 
  ChevronRight,
  RefreshCw,
  Lock,
  Terminal
} from "lucide-react"

// Scrolling system activity ticks for tactical HUD
const initialTickerLogs = [
  "[SYS_SECURE] Restoring consensus routing on Madurai Node 12... SUCCESS",
  "[TACTICAL] SLA critical breach predicted in Ward 22 anomaly cluster",
  "[FLEET] Tactical sanitation truck #09 dispatched to KK Nagar segment",
  "[AI ENGINE] Re-evaluating waste density profiles in Zone 4... nominal",
  "[MONITOR] Ward 12 Ward Master reporting illegal dumping anomalies",
  "[LEDGER] SHA-256 block hash verified for resolved Incident RPT-001",
  "[SECURITY] Firewall RBAC rules synchronized successfully... SECURE"
]

export default function MunicipalLogin() {
  const router = useRouter()
  
  // Credentials & state managers
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  
  // Tactical UI state managers
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [scanState, setScanState] = useState<"idle" | "scanning" | "success" | "error">("idle")
  const [scanProgress, setScanProgress] = useState(0)
  const [tickerLogs, setTickerLogs] = useState(initialTickerLogs)

  // Scroll ticker logs continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerLogs((prev) => {
        const next = [...prev]
        const first = next.shift()!
        next.push(first)
        return next
      })
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Bioscan & auth checks
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (email !== "officer@gmail.com" || password !== "12345678") {
      setError("AUTHENTICATION DENIED: Clearances levels do not match.")
      setScanState("error")
      setTimeout(() => setScanState("idle"), 2500)
      return
    }

    setError("")
    setIsLoading(true)
    setScanState("scanning")
    setScanProgress(0)

    // Simulate tactical biometric scanner loader progress
    let currentProgress = 0
    const progressInterval = setInterval(() => {
      currentProgress += 10
      setScanProgress(currentProgress)
      if (currentProgress >= 100) {
        clearInterval(progressInterval)
      }
    }, 120)

    await new Promise((resolve) => setTimeout(resolve, 1500))
    setScanState("success")

    await new Promise((resolve) => setTimeout(resolve, 600))
    router.push("/municipal/dashboard")
  }

  return (
    <div className="min-h-screen bg-[#040202] text-white font-sans flex flex-col justify-between relative overflow-hidden cyber-scanlines">
      {/* Tactical Red Cyber HUD Background Grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0" style={{
        backgroundImage: 'linear-gradient(to right, rgba(239, 68, 68, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(239, 68, 68, 0.03) 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }} />
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0" style={{
        backgroundImage: 'linear-gradient(to right, rgba(239, 68, 68, 0.01) 1px, transparent 1px), linear-gradient(to bottom, rgba(239, 68, 68, 0.01) 1px, transparent 1px)',
        backgroundSize: '8px 8px'
      }} />
      <div className="absolute inset-0 cyber-noise pointer-events-none z-0" />

      {/* Floating Holographic Red Ambient lighting */}
      <div className="absolute top-[-25%] left-[-15%] w-[800px] h-[800px] bg-red-950/20 rounded-full blur-[200px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute bottom-[-20%] right-[-10%] w-[900px] h-[900px] bg-red-900/10 rounded-full blur-[220px] pointer-events-none animate-pulse" style={{ animationDuration: '16s' }} />

      {/* Futuristic Tactical Top Header */}
      <header className="w-full z-40 p-5 flex flex-col sm:flex-row items-center justify-between border-b border-red-500/15 bg-black/60 backdrop-blur-md relative">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 border border-red-500/35 bg-red-950/15 rounded-xl flex items-center justify-center relative shadow-[0_0_15px_rgba(239,68,68,0.15)]">
            <ShieldAlert className="w-5 h-5 text-red-500 animate-pulse" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-base font-black tracking-tighter uppercase text-white">CleanSight AI</span>
            <span className="text-[8px] font-black text-red-500/60 uppercase tracking-[0.25em]">Tactical Core Ops v2.6.1</span>
          </div>
        </div>

        {/* Security Command Status Badge */}
        <div className="mt-3 sm:mt-0 flex items-center gap-2.5 px-4 py-2 bg-black/60 border border-red-500/15 rounded-full text-[9px] font-mono tracking-widest text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.08)]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          SYS_SECURE_GATEWAY // LEVEL_ALPHA // NODE_12
        </div>
      </header>

      {/* Cinematic Split Layout Grid */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl w-full mx-auto px-6 py-8 items-center z-10 relative">
        
        {/* Left Side: Animated Smart-City Surveillance HUD (7 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center space-y-6"
        >
          {/* Main Titles */}
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-[9px] font-black tracking-widest uppercase shadow-[0_0_12px_rgba(239,68,68,0.1)]">
              <Terminal className="w-3.5 h-3.5" />
              EMERGENCY RESPONSE DECK
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] text-white">
              MUNICIPAL <br />
              <span className="text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]">OPERATIONS ACCESS</span>
            </h1>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-lg">
              Tactical digital surveillance console governing the Madurai Smart City compliance grid. Sync secure parameters, triage incidents, and deploy cleaning fleet blocks.
            </p>
          </div>

          {/* Interactive Red Conic Radar Surveillance Panel */}
          <div className="glass border border-red-500/15 rounded-[2rem] p-6 relative overflow-hidden h-[240px] flex items-center justify-between shadow-[0_0_30px_rgba(239,68,68,0.03)] text-left">
            
            {/* Red conic radar sweeping scanner layer */}
            <div className="absolute inset-0 pointer-events-none opacity-40 z-0" style={{
              background: 'conic-gradient(from 0deg, transparent 50%, rgba(239, 68, 68, 0.06) 100%)',
              animation: 'radar-sweep 5s linear infinite'
            }} />
            
            <div className="absolute top-3 left-4 text-[7px] font-mono tracking-widest text-red-500/50 uppercase">
              [SPATIAL_TACTICAL_SCANNER]
            </div>

            {/* Custom Interactive SVG Ward Map HUD */}
            <div className="w-[50%] h-full flex items-center justify-center relative z-10">
              <svg className="w-44 h-44 text-red-500/20" viewBox="0 0 100 100" fill="none">
                <polygon points="50,10 80,30 70,70 30,70 20,30" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                <polygon points="50,20 70,35 65,65 35,65 30,35" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 3" />
                <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.3" />
                
                {/* Red alert pulsators */}
                <circle cx="45" cy="30" r="3.5" fill="#EF4444" className="animate-ping" style={{ animationDuration: '1.2s' }} />
                <circle cx="45" cy="30" r="2.5" fill="#EF4444" />
                
                <circle cx="65" cy="55" r="3.5" fill="#EF4444" className="animate-ping" style={{ animationDuration: '1.8s' }} />
                <circle cx="65" cy="55" r="2.5" fill="#EF4444" />
                
                <circle cx="35" cy="60" r="3.5" fill="#EF4444" className="animate-ping" style={{ animationDuration: '2.2s' }} />
                <circle cx="35" cy="60" r="2.5" fill="#EF4444" />
              </svg>
            </div>

            {/* Micro Metrics Cards inside Grid */}
            <div className="w-[45%] h-full flex flex-col justify-center space-y-3 z-10">
              <div className="bg-black/70 border border-red-500/20 px-3.5 py-2.5 rounded-xl flex items-center justify-between font-mono text-[9px]">
                <span className="text-slate-400 font-bold uppercase">SLA COMPACT</span>
                <span className="text-red-400 font-black tracking-wider shadow-[0_0_8px_rgba(239,68,68,0.25)]">94%</span>
              </div>
              <div className="bg-black/70 border border-red-500/20 px-3.5 py-2.5 rounded-xl flex items-center justify-between font-mono text-[9px]">
                <span className="text-slate-400 font-bold uppercase">LATENCY</span>
                <span className="text-red-400 font-black tracking-wider">12ms</span>
              </div>
              <div className="bg-black/70 border border-red-500/20 px-3.5 py-2.5 rounded-xl flex items-center justify-between font-mono text-[9px]">
                <span className="text-slate-400 font-bold uppercase">BREACH_ALARM</span>
                <span className="text-red-400 font-black animate-pulse uppercase">Active</span>
              </div>
            </div>
          </div>

          {/* Real-time Scrolling Command Log */}
          <div className="glass border border-red-500/10 bg-[#050508]/85 p-4 rounded-xl font-mono text-[9px] text-slate-400 overflow-hidden relative shadow-inner text-left">
            <div className="absolute top-2 left-4 text-[7px] text-red-500 uppercase tracking-[0.2em] font-black z-10">[TACTICAL_SYS_FEED]</div>
            <div className="pt-3 space-y-1.5 h-[75px] overflow-hidden flex flex-col justify-end">
              <AnimatePresence mode="popLayout">
                {tickerLogs.slice(-3).map((log) => (
                  <motion.div
                    key={log}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-red-500/60">&gt;&gt;</span>
                    <span className={log.includes('ALERT') || log.includes('breach') || log.includes('SECURITY') ? 'text-red-400 font-bold' : log.includes('SUCCESS') ? 'text-emerald-400' : 'text-slate-300'}>{log}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Charcoal Frosted Login Card with Red Glowing borders (5 cols) */}
        <div className="lg:col-span-5 flex justify-center items-center w-full relative">
          
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-red-950/15 rounded-full blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-black/75 border border-red-500/20 p-8 rounded-[2.5rem] relative overflow-hidden backdrop-blur-2xl shadow-[0_0_50px_rgba(239,68,68,0.06)]"
          >
            {/* Red Glowing top accent line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/80 to-transparent" />

            {/* Bioscan Indicator (Framer-Motion red laser sweep scanner) */}
            <div className="flex flex-col items-center mb-6 relative">
              <div className="w-16 h-16 rounded-full border border-red-500/30 bg-black/50 flex items-center justify-center relative shadow-[0_0_20px_rgba(239,68,68,0.08)] overflow-hidden">
                
                {/* Bioscan Scanner Line Sweep */}
                {scanState === "scanning" && (
                  <motion.div 
                    initial={{ y: -30 }}
                    animate={{ y: 30 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "easeInOut", repeatType: "reverse" }}
                    className="absolute left-0 w-full h-0.5 bg-red-500 shadow-[0_0_8px_#EF4444] z-20"
                  />
                )}

                <div className="absolute inset-1.5 rounded-full border border-dashed border-red-500/10 animate-spin" style={{ animationDuration: '15s' }} />
                
                {/* State Icons */}
                {scanState === "idle" && <Fingerprint className="w-7 h-7 text-red-500/70" />}
                {scanState === "scanning" && <Fingerprint className="w-7 h-7 text-red-500 animate-pulse" />}
                {scanState === "success" && <CheckCircle2 className="w-7 h-7 text-emerald-400 animate-pulse" />}
                {scanState === "error" && <AlertTriangle className="w-7 h-7 text-red-500" />}
              </div>

              {/* Secure Label */}
              <span className="mt-4 px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-[8px] font-black uppercase tracking-[0.2em]">
                {scanState === "scanning" ? `INGESTING BIOMETRICS: ${scanProgress}%` : scanState === "success" ? "SECURITY CLEARANCE COMPLY" : "OFFICER VERIFICATION SECURE"}
              </span>
            </div>

            <div className="text-center mb-6 text-left">
              <h2 className="text-2xl font-black uppercase tracking-tighter text-white">MUNICIPAL ACCESS</h2>
              <p className="text-[8px] text-slate-500 mt-1 tracking-widest uppercase font-bold">Consensus authentication protocol</p>
            </div>

            {/* Error logs */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-xs mb-6 text-center flex items-center justify-center gap-2 font-mono"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Officer Email */}
              <div className="space-y-1.5 text-left">
                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest block ml-1">
                  OFFICER CREDENTIAL ID
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-[14px] text-slate-600 group-focus-within:text-red-500 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    placeholder="officer@gmail.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-black border border-white/10 rounded-xl outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-all font-mono text-[10px] placeholder-slate-800 text-white uppercase"
                  />
                  <div className="absolute right-4 top-[14px] text-[7px] font-mono text-slate-700 group-focus-within:text-red-500/50 uppercase">[AUTH_LDAP]</div>
                </div>
              </div>

              {/* Officer Password */}
              <div className="space-y-1.5 text-left">
                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest block ml-1">
                  TACTICAL KEYPASS CODE
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-[14px] text-slate-600 group-focus-within:text-red-500 transition-colors">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3 bg-black border border-white/10 rounded-xl outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-all font-mono text-[10px] placeholder-slate-800 text-white tracking-widest"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-[14px] text-slate-600 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember session toggle */}
              <div className="flex items-center justify-between pt-1 text-[8px] font-mono text-slate-500">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer appearance-none w-3.5 h-3.5 border border-white/10 rounded bg-[#050508] checked:bg-red-600 checked:border-red-600 transition-all"
                  />
                  <span className="peer-checked:text-white uppercase transition-colors">RETAIN SESSION BLOCK</span>
                </label>
                <span className="uppercase text-red-500 font-bold shrink-0 flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" />
                  CRITICAL CLEARANCE
                </span>
              </div>

              {/* Submit Access button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-700 to-red-500 hover:from-red-600 hover:to-red-400 text-white py-3.5 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all hover:scale-[1.01] active:scale-[0.99] shadow-[0_0_20px_rgba(239,68,68,0.15)] hover:shadow-[0_0_35px_rgba(239,68,68,0.3)] disabled:opacity-50 cursor-pointer border border-red-500/25 relative overflow-hidden"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                    <span>Synchronizing Command Bioscan...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-1.5 w-full">
                    <span>ACCESS MUNICIPAL GRID</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </button>
            </form>

            {/* Dev Login Tips */}
            <div className="mt-5 pt-4 border-t border-white/5 text-center bg-black/40 rounded-xl p-3">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">EMERGENCY LEDGER PERMIT</span>
              <span className="text-[9px] text-red-400 font-mono font-black mt-1 block">
                officer@gmail.com <span className="text-slate-600 font-sans">/</span> 12345678
              </span>
            </div>
          </motion.div>
        </div>

      </main>

      {/* Footer System Branding */}
      <footer className="w-full z-40 p-4 border-t border-white/5 bg-black/60 backdrop-blur-md flex flex-col md:flex-row items-center justify-between text-[8px] font-mono tracking-widest text-slate-500">
        <div>MADURAI CITY CORPORATION • EMERGENCY OPS COMMAND DECK</div>
        <div className="mt-2 md:mt-0 flex items-center gap-4">
          <span className="hover:text-white cursor-pointer transition-colors">SECURITY COMPLIANCE ACT COMPLY</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition-colors">THREAT LEVEL: ELEVATED</span>
        </div>
      </footer>
    </div>
  )
}
