"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MdEmail, MdLock, MdArrowForward } from "react-icons/md";
import { ShieldCheck, Check, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {

    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple citizen login simulation
    if (email === "user@gmail.com" && password === "123456") {
      router.push("/citizen");
    } else {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#050507] text-white flex flex-col relative overflow-hidden font-sans">
      {/* Background Animated Gradient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-yellow-500/10 blur-[150px] rounded-full animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-primary/10 blur-[180px] rounded-full animate-pulse pointer-events-none" style={{ animationDuration: '12s' }} />

      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-10 pointer-events-none z-0" />

      {/* Lotus/Mandala Grid Background Pattern (Meenakshi Temple City Design Reference) */}
      <div className="absolute inset-0 opacity-15 pointer-events-none z-0 flex items-center justify-center">
        <svg className="w-[800px] h-[800px] text-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="0.05" strokeDasharray="1 1" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.05" strokeDasharray="1 1" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.05" strokeDasharray="1 1" />
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.05" />
          
          <path d="M 50 10 C 40 30, 40 40, 50 50 C 60 40, 60 30, 50 10" stroke="currentColor" strokeWidth="0.1" />
          <path d="M 50 90 C 40 70, 40 60, 50 50 C 60 60, 60 70, 50 90" stroke="currentColor" strokeWidth="0.1" />
          <path d="M 10 50 C 30 40, 40 40, 50 50 C 40 60, 30 60, 10 50" stroke="currentColor" strokeWidth="0.1" />
          <path d="M 90 50 C 70 40, 60 40, 50 50 C 60 60, 70 60, 90 50" stroke="currentColor" strokeWidth="0.1" />
          
          <path d="M 20 20 C 35 25, 42 38, 50 50 C 38 42, 25 35, 20 20" stroke="currentColor" strokeWidth="0.08" />
          <path d="M 80 80 C 65 75, 58 62, 50 50 C 62 58, 75 65, 80 80" stroke="currentColor" strokeWidth="0.08" />
          <path d="M 80 20 C 65 25, 58 38, 50 50 C 62 42, 75 35, 80 20" stroke="currentColor" strokeWidth="0.08" />
          <path d="M 20 80 C 35 75, 42 62, 50 50 C 38 58, 25 65, 20 80" stroke="currentColor" strokeWidth="0.08" />
        </svg>
      </div>

      {/* Header / Navigation */}
      <header className="absolute top-0 left-0 w-full z-50 p-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-all">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Central Operations
        </Link>
        <div className="flex items-center gap-3">
          <img src="/favicon.png?v=2" alt="CleanSight Logo" className="w-8 h-8 object-contain" />
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tighter uppercase leading-none liquid-gold-text">CleanSight</span>
            <span className="text-[8px] font-black text-slate-500 uppercase tracking-[0.3em]">Civic Ops v2.6.1</span>
          </div>
        </div>
      </header>

      {/* Split Hero / Login Content Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-7xl mx-auto px-6 w-full py-32 z-10 relative items-center min-h-screen">
        
        {/* Left Side: Hero Brand / Concept Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 self-start text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(212,175,55,0.05)]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Civic Sovereignty Initiated
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            Join the <br />
            <span className="bg-gradient-to-r from-yellow-500 via-primary to-yellow-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(212,175,55,0.15)]">
              Civic Movement
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed max-w-xl">
            Become a <span className="text-white font-semibold">Guardian of Madurai</span>. Report issues, protect your ward, and help build a cleaner smart city through civic intelligence.
          </p>

          {/* Trust Indicators */}
          <div className="space-y-4 pt-6 border-t border-white/5 max-w-md">
            <div className="flex items-center gap-3 group">
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors">Geo-Verified Reports</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors">Real-Time Ward Tracking</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors">Municipal Accountability</span>
            </div>
          </div>

          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest pt-4">
            Powered by CleanSight Civic Infrastructure Protocol
          </div>
        </motion.div>

        {/* Right Side: Glassmorphism Login Form */}
        <div className="lg:col-span-5 flex justify-center items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-md glass gold-border p-10 rounded-[2.5rem] shadow-[0_0_50px_rgba(212,175,55,0.03)] relative overflow-hidden backdrop-blur-2xl bg-white/[0.01]"
          >
            {/* Soft inner glow behind form */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Glowing CTA Badge */}
            <div className="flex justify-center mb-6">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[9px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(212,175,55,0.1)] animate-pulse">
                Civic Guardian Access
              </span>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter">
                Access Node
              </h2>
              <p className="text-xs text-slate-500 mt-2 tracking-widest uppercase">
                Synchronize Citizen Credentials
              </p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-xs mb-6 text-center flex items-center justify-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">
                  Citizen Identifier (Email)
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-[17px] text-slate-500 group-focus-within:text-primary transition-colors">
                    <MdEmail className="text-lg" />
                  </div>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-black/60 border border-white/10 rounded-xl outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-mono text-sm placeholder-slate-700 text-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">
                  Secure Passkey
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-[17px] text-slate-500 group-focus-within:text-primary transition-colors">
                    <MdLock className="text-lg" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-black/60 border border-white/10 rounded-xl outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-mono text-sm placeholder-slate-700 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/95 text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] disabled:opacity-50 cursor-pointer"
              >
                {loading ? "Establishing Link..." : "Synchronize System"}
                <MdArrowForward className="text-base" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">
                Demo access node:
              </span>
              <span className="text-[10px] text-primary font-mono font-black mt-1 block">
                user@gmail.com <span className="text-slate-600">/</span> 123456
              </span>
            </div>
          </motion.div>
        </div>

      </div>

    </main>
  );
}