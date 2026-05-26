"use client";

import { motion } from "framer-motion";
import {
    Activity,
    Cpu,
    Database,
    AlertTriangle,
    ShieldCheck,
    Clock,
    MapPin,
    Radar,
    Sparkles,
    Shield,
    Globe2,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DiagnosticsPage() {
    const systemStats = [
        {
            icon: <Cpu className="w-7 h-7" />,
            title: "AI Accuracy",
            value: "97.8%",
            status: "Optimal",
        },
        {
            icon: <Activity className="w-7 h-7" />,
            title: "Active Reports",
            value: "328",
            status: "Live",
        },
        {
            icon: <AlertTriangle className="w-7 h-7" />,
            title: "SLA Risk",
            value: "12 Cases",
            status: "Monitor",
        },
        {
            icon: <Database className="w-7 h-7" />,
            title: "Latency",
            value: "14ms",
            status: "Stable",
        },
    ];

    return (
        <div className="bg-[#050505] text-white min-h-screen flex flex-col overflow-hidden relative">

            {/* GLOBAL GOLDEN GLOW */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-yellow-500/10 blur-[180px]" />
                <div className="absolute top-[40%] right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[140px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-400/5 blur-[120px]" />
            </div>

            <Navbar />

            <main className="flex-grow relative z-10 pt-24">

                {/* HERO */}
                <section className="relative min-h-[90vh] flex items-center justify-center px-6 border-b border-white/5 overflow-hidden">

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

                    {/* RADIAL */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.15),transparent_60%)]" />

                    <div className="max-w-7xl mx-auto text-center relative z-10 space-y-10">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="inline-flex items-center gap-3 border border-yellow-500/20 bg-yellow-500/10 backdrop-blur-xl px-6 py-3 rounded-full text-yellow-300 text-sm uppercase tracking-[0.25em] font-bold"
                        >
                            <Radar className="w-4 h-4" />
                            Real-Time Civic Diagnostics
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="text-6xl md:text-8xl font-black uppercase tracking-[-0.05em] leading-[0.95]"
                        >
                            <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                Civic Intelligence
                            </span>

                            <br />

                            <span className="text-white">
                                Control Layer
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="max-w-3xl mx-auto text-xl text-gray-400 leading-relaxed"
                        >
                            Advanced operational monitoring for AI validation,
                            SLA enforcement, fraud detection, geospatial analysis,
                            and ward-level sanitation intelligence.
                        </motion.p>

                        <div className="flex flex-wrap items-center justify-center gap-5 pt-4">

                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">
                                    System Status
                                </p>
                                <h3 className="text-xl font-bold">
                                    Operational
                                </h3>
                            </div>

                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">
                                    AI Engine
                                </p>
                                <h3 className="text-xl font-bold">
                                    Active Learning
                                </h3>
                            </div>

                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">
                                    Governance
                                </p>
                                <h3 className="text-xl font-bold">
                                    Transparent
                                </h3>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SYSTEM HEALTH */}
                <section className="py-28 px-6 border-b border-white/5">
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm font-bold">
                                System Intelligence
                            </p>

                            <h2 className="text-5xl md:text-6xl font-black mt-4">
                                Live Operational Health
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

                            {systemStats.map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition-all duration-500" />

                                    <div className="relative z-10">

                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-black shadow-[0_0_40px_rgba(234,179,8,0.3)] mb-8">
                                            {item.icon}
                                        </div>

                                        <p className="text-sm uppercase tracking-[0.25em] text-gray-500 font-bold">
                                            {item.title}
                                        </p>

                                        <h3 className="text-5xl font-black mt-4 tracking-tight bg-gradient-to-r from-yellow-200 to-orange-400 bg-clip-text text-transparent">
                                            {item.value}
                                        </h3>

                                        <div className="mt-6 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs uppercase tracking-[0.25em] font-black">
                                            <Sparkles className="w-3 h-3" />
                                            {item.status}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SEVERITY MATRIX */}
                <section className="py-28 px-6 border-b border-white/5 relative">

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.08),transparent_70%)]" />

                    <div className="max-w-6xl mx-auto relative z-10">

                        <div className="text-center mb-16">
                            <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm font-bold">
                                AI Classification
                            </p>

                            <h2 className="text-5xl md:text-6xl font-black mt-4">
                                Severity Intelligence Matrix
                            </h2>
                        </div>

                        <div className="rounded-[3rem] border border-yellow-500/20 bg-gradient-to-b from-[#121212] to-[#090909] backdrop-blur-2xl p-10 md:p-14 shadow-[0_0_80px_rgba(234,179,8,0.08)]">

                            <div className="space-y-10">

                                {[
                                    {
                                        label: "High Severity",
                                        percentage: "18%",
                                        color: "text-red-500",
                                        badge: "Critical",
                                        bg: "bg-red-500/10",
                                        border: "border-red-500/20",
                                    },
                                    {
                                        label: "Medium Severity",
                                        percentage: "42%",
                                        color: "text-amber-400",
                                        badge: "Elevated",
                                        bg: "bg-amber-500/10",
                                        border: "border-amber-500/20",
                                    },
                                    {
                                        label: "Low Severity",
                                        percentage: "40%",
                                        color: "text-emerald-400",
                                        badge: "Nominal",
                                        bg: "bg-emerald-500/10",
                                        border: "border-emerald-500/20",
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8 last:border-none last:pb-0"
                                    >
                                        <div>
                                            <h3 className="text-2xl font-black uppercase tracking-wide">
                                                {item.label}
                                            </h3>

                                            <p className="text-gray-500 mt-2">
                                                AI-generated sanitation risk classification
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <span className={`text-5xl font-black ${item.color}`}>
                                                {item.percentage}
                                            </span>

                                            <span className={`px-5 py-2 rounded-full border text-xs uppercase tracking-[0.25em] font-black ${item.bg} ${item.border} ${item.color}`}>
                                                {item.badge}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SLA + FRAUD */}
                <section className="py-28 px-6 border-b border-white/5">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

                        {/* SLA */}
                        <div className="rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden">

                            <div className="p-10 border-b border-white/10">
                                <div className="flex items-center gap-4 mb-4">
                                    <Clock className="w-7 h-7 text-yellow-400" />

                                    <h2 className="text-4xl font-black">
                                        SLA Breach Monitor
                                    </h2>
                                </div>

                                <p className="text-gray-400 leading-relaxed">
                                    Escalation intelligence for municipal accountability and rapid response tracking.
                                </p>
                            </div>

                            <div className="divide-y divide-white/5">

                                {[
                                    {
                                        id: "#CX1203",
                                        ward: "Ward 8",
                                        time: "45 Min",
                                        risk: "Critical",
                                        color: "text-red-500",
                                    },
                                    {
                                        id: "#CX1290",
                                        ward: "Ward 3",
                                        time: "2 Hours",
                                        risk: "Medium",
                                        color: "text-amber-400",
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="p-8 hover:bg-white/[0.03] transition-all duration-300 flex items-center justify-between"
                                    >
                                        <div className="space-y-2">
                                            <p className="font-mono text-gray-500">
                                                {item.id}
                                            </p>

                                            <h3 className="text-2xl font-black">
                                                {item.ward}
                                            </h3>
                                        </div>

                                        <div className="text-right">
                                            <p className={`text-3xl font-black ${item.color}`}>
                                                {item.time}
                                            </p>

                                            <p className="text-xs uppercase tracking-[0.25em] text-gray-500 mt-2">
                                                {item.risk}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FRAUD */}
                        <div className="rounded-[3rem] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 backdrop-blur-2xl p-10">

                            <div className="flex items-center gap-4 mb-8">
                                <Shield className="w-7 h-7 text-yellow-400" />

                                <h2 className="text-4xl font-black">
                                    Fraud Detection
                                </h2>
                            </div>

                            <div className="space-y-6">

                                <div className="p-8 rounded-3xl bg-red-500/5 border border-red-500/10 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <ShieldCheck className="w-6 h-6 text-red-500" />

                                        <div>
                                            <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                                                Duplicate Reports
                                            </p>

                                            <h3 className="text-2xl font-black mt-2">
                                                Pattern Abuse Detected
                                            </h3>
                                        </div>
                                    </div>

                                    <span className="text-5xl font-black text-red-500">
                                        21
                                    </span>
                                </div>

                                <div className="p-8 rounded-3xl bg-amber-500/5 border border-amber-500/10 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <MapPin className="w-6 h-6 text-amber-400" />

                                        <div>
                                            <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                                                Geo Validation
                                            </p>

                                            <h3 className="text-2xl font-black mt-2">
                                                Location Mismatch
                                            </h3>
                                        </div>
                                    </div>

                                    <span className="text-5xl font-black text-amber-400">
                                        7
                                    </span>
                                </div>

                            </div>
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="relative py-36 overflow-hidden">

                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-500" />

                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(0,0,0,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.3)_1px,transparent_1px)] bg-[size:70px_70px]" />

                    <div className="relative z-10 max-w-5xl mx-auto text-center px-6 space-y-10">

                        <div className="inline-flex items-center gap-3 bg-black/10 border border-black/10 px-6 py-3 rounded-full backdrop-blur-xl text-black font-black uppercase tracking-[0.25em] text-sm">
                            <Globe2 className="w-4 h-4" />
                            Civic Transparency Infrastructure
                        </div>

                        <h2 className="text-6xl md:text-8xl font-black text-black tracking-[-0.05em] leading-[0.95]">
                            Transparency
                            <br />
                            Is Civic Power
                        </h2>

                        <p className="text-2xl text-black/80 font-bold max-w-3xl mx-auto leading-relaxed">
                            When intelligence, accountability, and governance
                            operate together — cities evolve faster.
                        </p>

                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}