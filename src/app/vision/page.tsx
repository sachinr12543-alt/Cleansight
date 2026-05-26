"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Trophy, Users, Target, Map as MapIcon, 
  Clock, AlertTriangle, ArrowRight, CheckCircle, 
  Activity, Globe, Sparkles, Navigation, Shield 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function VisionPage() {
  // Real-time counter simulation for premium visual feel
  const [activeGuardians, setActiveGuardians] = useState(1482);
  const [issuesResolved, setIssuesResolved] = useState(3842);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveGuardians(prev => prev + (Math.random() > 0.7 ? 1 : 0));
      setIssuesResolved(prev => prev + (Math.random() > 0.5 ? 1 : 0));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#050507] text-white min-h-screen flex flex-col pt-20 overflow-x-hidden font-sans selection:bg-primary/30">
      <Navbar />

      {/* AMBIENT GLOW ORBS */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-orange-500/5 to-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[50%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-yellow-500/5 to-orange-500/5 blur-[140px] rounded-full pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center justify-center px-6 py-20 z-10">
        {/* Holographic grid and concentric rings background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none z-0" />
        
        {/* Rotating Sacred Lotus Geometry overlay */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] opacity-10 pointer-events-none z-0 flex items-center justify-center text-primary"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="0.05" strokeDasharray="1 1" />
            <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.05" strokeDasharray="2 1" />
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.05" />
            <path d="M 50 10 C 40 30, 40 40, 50 50 C 60 40, 60 30, 50 10" stroke="currentColor" strokeWidth="0.1" />
            <path d="M 50 90 C 40 70, 40 60, 50 50 C 60 60, 60 70, 50 90" stroke="currentColor" strokeWidth="0.1" />
            <path d="M 10 50 C 30 40, 40 40, 50 50 C 40 60, 30 60, 10 50" stroke="currentColor" strokeWidth="0.1" />
            <path d="M 90 50 C 70 40, 60 40, 50 50 C 60 60, 70 60, 90 50" stroke="currentColor" strokeWidth="0.1" />
          </svg>
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-12">
          {/* Holographic Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(212,175,55,0.05)] mx-auto"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Civic Infrastructure Protocol v4.0.0
          </motion.div>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.85]"
            >
              <span className="bg-gradient-to-r from-orange-400 via-yellow-500 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,165,0,0.3)]">
                Madurai Once Revered.
              </span>
              <br />
              <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]">Now Reimagined.</span>
            </motion.h1>

            {/* Glowing active line animation */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "20%" }}
              transition={{ delay: 0.6, duration: 1.2, ease: "circOut" }}
              className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 shadow-[0_0_15px_rgba(212,175,55,0.8)]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Transforming urban pressure into streamlined municipal precision.
            Every citizen a guardian. Every report geo-verified. 
            Restoring the ancient Lotus City grid.
          </motion.p>

          {/* Quick Metrics display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-6 border-t border-white/5"
          >
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-mono">{activeGuardians}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1">Active Guardians</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-mono">{issuesResolved}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1">Verified Clearances</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-mono">12ms</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1">Triage Latency</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-primary font-mono">94.2%</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1">SLA Compliance</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
          >
            <Link href="/login">
              <Button className="bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 text-black px-12 py-8 text-lg font-black uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(255,165,0,0.35)] hover:scale-105 hover:shadow-[0_0_50px_rgba(255,165,0,0.5)] transition-all cursor-pointer flex items-center gap-3">
                Join the Civic Movement
                <ArrowRight className="w-5 h-5 text-black" />
              </Button>
            </Link>
            <Link href="/impact">
              <Button variant="outline" className="border-white/10 hover:border-primary/50 text-white bg-transparent px-10 py-8 text-sm font-black uppercase tracking-widest rounded-full hover:bg-white/5 transition-all flex items-center gap-3">
                Explore Civic Intelligence
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ACCOUNTABILITY SECTION (CIVIC RESPONSIBILITY ENGINE) */}
      <section className="py-40 px-6 bg-neutral-950/60 relative border-y border-white/5">
        <div className="max-w-6xl mx-auto space-y-24">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em]">
              <Activity className="w-4 h-4 animate-pulse" />
              Strategic Protocols
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase">
              Civic Responsibility Engine
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-light">
              Every action counts. Built around a triple-validation node system to ensure perfect civic accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="w-6 h-6" />,
                title: "Report with Proof",
                desc: "Upload geotagged waste issues with real-time photographic and spatial validation.",
                badge: "GEO-VERIFIED"
              },
              {
                icon: <Trophy className="w-6 h-6" />,
                title: "Earn Civic Score",
                desc: "Points automatically assigned based on severity matrix, ward weight, and confirmation.",
                badge: "GAMIFIED CREDITS"
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Ward Leaderboards",
                desc: "Foster healthy neighborhood competition. Track your ward's relative cleanliness in real-time.",
                badge: "GLOBAL STANDING"
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "Municipal Resolution",
                desc: "Enforce strict, transparent SLA timelines. Keep track of resolving officers' audit history.",
                badge: "SLA-GUARANTEED"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, boxShadow: "0 0 30px rgba(212,175,55,0.05)" }}
                className="bg-neutral-900/40 backdrop-blur-xl p-10 rounded-[2rem] border border-white/5 flex flex-col justify-between h-full relative group overflow-hidden"
              >
                {/* Visual Accent Glow on Hover */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="space-y-8">
                  <div className="text-primary mb-6 p-4 rounded-2xl bg-primary/5 group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300 w-14 h-14 flex items-center justify-center border border-primary/10 shadow-[0_0_15px_rgba(212,175,55,0.05)]">
                    {item.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight text-white uppercase">{item.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest font-mono">{item.badge}</span>
                  <Sparkles className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CIVIC SCORE SECTION */}
      <section className="py-40 px-6 bg-black relative z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none animate-pulse" />

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8 text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-[10px] font-black uppercase tracking-[0.2em]">
              <Trophy className="w-3.5 h-3.5" />
              Smart Reputation Protocol
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              The Civic Score Protocol
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed font-light">
              We reward verified actions. Build your standing from a basic *Civic Participant* up to a globally recognized *Smart City Ambassador*. Your reputation score acts as a weighting vector for future municipal resource distribution.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { action: "Valid Report Submission", pts: "+20 Pts", color: "text-emerald-400", bg: "bg-emerald-500/5 border-emerald-500/10" },
                { action: "Before & After Upload", pts: "+10 Pts", color: "text-emerald-400", bg: "bg-emerald-500/5 border-emerald-500/10" },
                { action: "Critical Escalation verified", pts: "+15 Pts", color: "text-emerald-400", bg: "bg-emerald-500/5 border-emerald-500/10" },
                { action: "Spam / False Flag Penalty", pts: "-30 Pts", color: "text-red-400", bg: "bg-red-500/5 border-red-500/10" },
              ].map((rule, idx) => (
                <div key={idx} className={`bg-neutral-900/50 border p-4 rounded-2xl flex justify-between items-center relative group overflow-hidden ${rule.bg}`}>
                  <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">{rule.action}</span>
                  <span className={`text-xs font-black font-mono shrink-0 px-2.5 py-1 rounded-lg bg-black/40 ${rule.color}`}>{rule.pts}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-lg bg-neutral-900/60 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 shadow-[0_0_50px_rgba(212,175,55,0.03)] relative overflow-hidden"
          >
            {/* Holographic Glow Badge on top of card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
              <h3 className="text-2xl font-black text-white flex items-center gap-3 uppercase tracking-tighter">
                <Globe className="text-primary w-6 h-6 animate-pulse" /> Ward Leaderboard
              </h3>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest font-mono">GRID SYNC ACTIVE</span>
            </div>

            <div className="space-y-6">
              {[
                { rank: "#1", name: "Ward 12 – Anna Nagar", score: 8420, maxScore: 10000, color: "from-orange-500 to-yellow-500", glow: "rgba(251,146,60,0.15)" },
                { rank: "#2", name: "Ward 08 – K.K Nagar", score: 7890, maxScore: 10000, color: "from-yellow-500 to-yellow-400", glow: "rgba(234,179,8,0.1)" },
                { rank: "#3", name: "Ward 03 – Goripalayam", score: 6540, maxScore: 10000, color: "from-zinc-500 to-zinc-400", glow: "rgba(255,255,255,0.05)" },
                { rank: "#4", name: "Ward 14 – Meenakshi", score: 5820, maxScore: 10000, color: "from-amber-600 to-amber-800", glow: "rgba(217,119,6,0.05)" }
              ].map((ward, idx) => (
                <div key={idx} className="space-y-2 group">
                  <div className="flex justify-between items-center text-xs font-mono font-bold">
                    <span className="text-white flex items-center gap-3">
                      <span className="text-primary font-black">{ward.rank}</span>
                      <span className="uppercase tracking-widest text-zinc-300">{ward.name}</span>
                    </span>
                    <span className="text-primary font-black bg-primary/5 px-2.5 py-1 rounded-lg border border-primary/10 shadow-[0_0_15px_rgba(212,175,55,0.05)]">{ward.score} pts</span>
                  </div>
                  
                  {/* Glowing custom progress bars */}
                  <div className="w-full bg-[#111827] rounded-full h-3 border border-white/5 overflow-hidden p-[2px]">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(ward.score / ward.maxScore) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "circOut", delay: idx * 0.15 }}
                      className={`h-full rounded-full bg-gradient-to-r ${ward.color} relative`}
                      style={{ boxShadow: `0 0 10px ${ward.glow}` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SMART IMPACT MAP SECTION */}
      <section className="py-40 px-6 bg-neutral-950/60 relative border-y border-white/5 z-10 overflow-hidden">
        {/* Radar sweeps animation behind */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <motion.div 
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
            className="w-[800px] h-[800px] rounded-full border border-primary"
          />
          <motion.div 
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 2 }}
            className="w-[800px] h-[800px] rounded-full border border-primary"
          />
        </div>

        <div className="max-w-6xl mx-auto space-y-20">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em]">
              <Navigation className="w-4 h-4" />
              Geo-Spatial Layer
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Smart Impact Map</h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-light">Interactive vector overlays power Madurai's municipal control center.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <AlertTriangle className="text-red-500 w-8 h-8" />,
                title: "Severity Heatmaps",
                desc: "Color-coded hotpins indicating waste accumulation zones based on real-time citizen updates.",
                status: "ACTIVE",
                statusColor: "bg-red-500 text-red-500"
              },
              {
                icon: <Clock className="text-orange-500 w-8 h-8" />,
                title: "Live SLA Countdowns",
                desc: "Dynamic countdown timers overlaid on map tags indicating municipal response deadlines.",
                status: "MONITORING",
                statusColor: "bg-orange-500 text-orange-500"
              },
              {
                icon: <MapIcon className="text-yellow-500 w-8 h-8" />,
                title: "Ward Boundaries",
                desc: "Vector boundaries displaying real-time compliance rate rankings and ward active dispatches.",
                status: "NOMINAL",
                statusColor: "bg-emerald-500 text-emerald-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-10 border border-white/5 rounded-[2rem] bg-black/60 backdrop-blur-xl flex flex-col justify-between h-full group hover:border-primary/20 transition-all relative overflow-hidden"
              >
                <div className="space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className={`flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.02] border border-white/5 text-[9px] font-black font-mono tracking-widest ${item.statusColor.split(' ')[1]}`}>
                      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${item.statusColor.split(' ')[0]}`} />
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-white uppercase tracking-tight">{item.title}</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-white/5 text-left">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Geo-Sync: Zone {index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-44 relative overflow-hidden flex items-center justify-center text-center px-6 bg-black border-t border-white/5 z-10">
        {/* Giant glowing orb */}
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-br from-orange-500/10 via-yellow-500/10 to-transparent blur-[120px] rounded-full pointer-events-none animate-pulse" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(212,175,55,0.05)] mx-auto">
              <Shield className="w-3.5 h-3.5" />
              Civic Sovereignty Awaits
            </div>
            
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
              This Is Not an App.<br />
              <span className="bg-gradient-to-r from-orange-400 via-primary to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,165,0,0.3)]">
                It Is Infrastructure.
              </span>
            </h2>
          </motion.div>

          <p className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto font-light">
            The future grid of Madurai depends on accountable citizens. Claim your node and stand up for your ward today.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/login">
              <Button className="bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 text-black hover:text-black px-14 py-9 text-2xl font-black uppercase tracking-widest rounded-full shadow-[0_0_50px_rgba(255,165,0,0.4)] hover:scale-110 hover:shadow-[0_0_70px_rgba(255,165,0,0.6)] transition-all duration-300 cursor-pointer">
                Claim Your Access Code
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
