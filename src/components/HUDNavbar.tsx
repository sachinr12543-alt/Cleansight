"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import logoImg from "../../public/favicon.png"
import { Bell, Activity, User, ChevronDown, Cpu, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function HUDNavbar() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-[#D4AF37]/15 backdrop-blur-xl h-14 flex items-center shadow-[0_0_20px_rgba(0,0,0,0.4)]">
      <div className="container mx-auto px-4 flex items-center justify-between w-full">
        
        {/* Left: Branding & Core Node Indicator */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all overflow-hidden relative shadow-[0_0_10px_rgba(212,175,55,0.1)]">
            <Image src={logoImg} alt="CleanSight Logo" fill className="object-contain p-1" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-black tracking-tighter uppercase leading-none liquid-gold-text">CleanSight</span>
            <span className="text-[7px] font-black text-slate-500 uppercase tracking-[0.25em]">Civic Ops v2.6.1</span>
          </div>
        </Link>

        {/* Center: Live City Telemetry Status Indicator */}
        <div className="hidden lg:flex items-center gap-3 px-3 py-1 bg-black/40 border border-[#D4AF37]/10 rounded-full font-mono text-[9px] text-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.02)]">
          <motion.span 
            animate={{ scale: [1, 1.3, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }} 
            className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block shrink-0 shadow-[0_0_5px_#10B981]" 
          />
          <span className="tracking-widest uppercase font-black">MADURAI GRID: ONLINE (94% SLA COMPLY)</span>
        </div>

        {/* Right: Quick actions, notifications & Profiles */}
        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-wider">
          
          {/* Main Navigation Links */}
          <div className="hidden md:flex items-center gap-5 text-slate-400">
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <Link href="/citizen" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              Citizen Hub
            </Link>
            <Link href="/municipal" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-red-400" />
              Municipal Area
            </Link>
          </div>

          {/* Interactive Notifications Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors border border-white/5 text-slate-300 relative hover:text-white"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-64 glass gold-border p-4 rounded-xl shadow-2xl font-mono text-[9px] text-slate-400 text-left space-y-2.5 z-50 backdrop-blur-2xl"
                >
                  <div className="text-[7px] text-[#D4AF37] font-black uppercase border-b border-[#D4AF37]/15 pb-1">active alarms</div>
                  <div className="hover:text-white cursor-pointer transition-colors border-b border-white/5 pb-1">[ALERT] Ward 12 SLA approaching breach</div>
                  <div className="hover:text-white cursor-pointer transition-colors border-b border-white/5 pb-1">[SYSTEM] Ledger transaction #9482 verified</div>
                  <div className="hover:text-white cursor-pointer transition-colors">[AI] Fleet dispatch adjusted in Sector 4</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-[#D4AF37]/10 rounded-xl hover:border-[#D4AF37]/30 transition-all font-mono text-slate-300 text-[9px]"
            >
              <User className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">Active Node</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 glass gold-border p-3 rounded-xl shadow-2xl font-mono text-[9px] text-slate-400 text-left space-y-2 z-50 backdrop-blur-2xl"
                >
                  <Link href="/login" className="block hover:text-[#D4AF37] cursor-pointer transition-colors border-b border-white/5 pb-1.5 uppercase">Switch Accounts</Link>
                  <Link href="/citizen" className="block hover:text-[#D4AF37] cursor-pointer transition-colors border-b border-white/5 pb-1.5 uppercase">Citizen Scoreboard</Link>
                  <Link href="/municipal" className="block hover:text-[#D4AF37] cursor-pointer transition-colors uppercase">Officer Console</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </nav>
  )
}
