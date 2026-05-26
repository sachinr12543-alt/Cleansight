"use client";

import { motion } from "framer-motion";
import {
    Activity,
    ShieldCheck,
    Database,
    Cpu,
    Server,
    Globe,
    AlertTriangle,
    Clock3,
    Sparkles,
    CheckCircle2,
    Radar,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const services = [
    {
        name: "Civic Reporting API",
        status: "Operational",
        uptime: "99.98%",
        icon: Globe,
    },
    {
        name: "AI Severity Engine",
        status: "Operational",
        uptime: "99.92%",
        icon: Cpu,
    },
    {
        name: "Civic Score Processor",
        status: "Operational",
        uptime: "99.95%",
        icon: Activity,
    },
    {
        name: "SLA Monitoring System",
        status: "Operational",
        uptime: "99.97%",
        icon: Radar,
    },
    {
        name: "Database Infrastructure",
        status: "Operational",
        uptime: "99.99%",
        icon: Database,
    },
];

export default function SystemStatusPage() {
    return (
        <div className="bg-[#050505] text-white min-h-screen overflow-hidden relative">

            {/* BACKGROUND GLOW */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-yellow-500/10 blur-[180px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[120px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
            </div>

            <Navbar />

            <main className="relative z-10 pt-28 pb-28 px-6">

                <div className="max-w-7xl mx-auto space-y-24">

                    {/* HERO */}
                    <section className="text-center space-y-10">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="inline-flex items-center gap-3 border border-yellow-500/20 bg-yellow-500/10 backdrop-blur-xl px-6 py-3 rounded-full text-yellow-300 text-sm uppercase tracking-[0.25em] font-black"
                        >
                            <Sparkles className="w-4 h-4" />
                            Live Infrastructure Monitoring
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.95]"
                        >
                            <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                System Status
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="max-w-3xl mx-auto text-xl text-gray-400 leading-relaxed"
                        >
                            Real-time transparency for CleanSight Civic Intelligence,
                            AI infrastructure, SLA monitoring, and operational services.
                        </motion.p>

                        <div className="flex justify-center pt-4">
                            <div className="flex items-center gap-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-8 py-4 rounded-full shadow-[0_0_40px_rgba(16,185,129,0.12)]">
                                <CheckCircle2 className="w-5 h-5" />

                                <span className="font-black uppercase tracking-[0.25em] text-sm">
                                    All Systems Operational
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* LIVE STATUS CARDS */}
                    <section className="grid md:grid-cols-2 xl:grid-cols-5 gap-8">

                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition-all duration-500" />

                                    <div className="relative z-10">

                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-black shadow-[0_0_40px_rgba(234,179,8,0.3)] mb-8">
                                            <Icon className="w-7 h-7" />
                                        </div>

                                        <p className="text-lg font-black leading-snug">
                                            {service.name}
                                        </p>

                                        <div className="mt-6">
                                            <p className="text-sm uppercase tracking-[0.25em] text-gray-500 font-bold">
                                                30-Day Uptime
                                            </p>

                                            <h3 className="text-4xl font-black mt-3 bg-gradient-to-r from-yellow-200 to-orange-400 bg-clip-text text-transparent">
                                                {service.uptime}
                                            </h3>
                                        </div>

                                        <div className="mt-8 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-xs uppercase tracking-[0.25em] font-black">
                                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                            {service.status}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </section>

                    {/* INCIDENT + METRICS */}
                    <section className="grid lg:grid-cols-2 gap-10">

                        {/* INCIDENT HISTORY */}
                        <div className="rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden">

                            <div className="p-10 border-b border-white/10">

                                <div className="flex items-center gap-4 mb-6">
                                    <AlertTriangle className="w-7 h-7 text-yellow-400" />

                                    <h2 className="text-4xl font-black">
                                        Incident History
                                    </h2>
                                </div>

                                <p className="text-gray-400 leading-relaxed">
                                    Infrastructure events and operational degradation tracking.
                                </p>
                            </div>

                            <div className="p-10 space-y-8">

                                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-8">
                                    <div className="flex items-center gap-3 text-emerald-400 mb-4">
                                        <ShieldCheck className="w-5 h-5" />

                                        <span className="uppercase tracking-[0.25em] text-sm font-black">
                                            Stable Operations
                                        </span>
                                    </div>

                                    <h3 className="text-3xl font-black">
                                        No Major Incidents
                                    </h3>

                                    <p className="text-gray-400 mt-4 leading-relaxed">
                                        No critical outages or infrastructure failures
                                        have been detected within the last 30 days.
                                    </p>
                                </div>

                                <div className="border border-yellow-500/10 bg-yellow-500/[0.03] rounded-3xl p-8">
                                    <div className="flex items-center gap-3 mb-5">
                                        <Clock3 className="w-5 h-5 text-yellow-400" />

                                        <span className="uppercase tracking-[0.25em] text-sm font-black text-yellow-300">
                                            Last Minor Event
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-2xl font-black">
                                            Temporary Latency Spike
                                        </h4>

                                        <p className="text-gray-400">
                                            12 February · Duration: 14 Minutes
                                        </p>

                                        <p className="text-gray-500 leading-relaxed pt-2">
                                            Automatically resolved by adaptive load balancing
                                            and failover routing infrastructure.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* PERFORMANCE METRICS */}
                        <div className="rounded-[3rem] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 backdrop-blur-2xl p-10">

                            <div className="flex items-center gap-4 mb-10">
                                <Server className="w-7 h-7 text-yellow-400" />

                                <h2 className="text-4xl font-black">
                                    Performance Metrics
                                </h2>
                            </div>

                            <div className="space-y-6">

                                {[
                                    {
                                        title: "Average API Latency",
                                        value: "12 ms",
                                    },
                                    {
                                        title: "AI Processing Time",
                                        value: "0.8 sec",
                                    },
                                    {
                                        title: "Active Reports",
                                        value: "342",
                                    },
                                ].map((metric, i) => (
                                    <div
                                        key={i}
                                        className="bg-black/20 border border-white/10 rounded-3xl p-8 flex items-center justify-between"
                                    >
                                        <div>
                                            <p className="text-sm uppercase tracking-[0.25em] text-gray-500 font-bold">
                                                {metric.title}
                                            </p>

                                            <h3 className="text-3xl font-black mt-3">
                                                {metric.value}
                                            </h3>
                                        </div>

                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-black">
                                            <Activity className="w-6 h-6" />
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </section>

                    {/* INFRASTRUCTURE */}
                    <section className="relative overflow-hidden rounded-[3rem] border border-yellow-500/20 bg-gradient-to-br from-[#121212] to-[#090909] p-14">

                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-500/10 blur-[120px]" />

                        <div className="relative z-10 max-w-5xl">

                            <div className="flex items-center gap-4 mb-8">
                                <Database className="w-7 h-7 text-yellow-400" />

                                <h2 className="text-5xl font-black">
                                    Infrastructure & Monitoring
                                </h2>
                            </div>

                            <p className="text-xl text-gray-400 leading-relaxed">
                                CleanSight operates on resilient cloud infrastructure
                                with continuous monitoring, failover routing,
                                automated health diagnostics, and real-time SLA
                                enforcement. Critical services are monitored 24/7
                                using adaptive alerting and predictive infrastructure intelligence.
                            </p>

                            <div className="grid md:grid-cols-3 gap-6 mt-12">

                                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                                    <h3 className="text-xl font-black">
                                        Real-Time Monitoring
                                    </h3>

                                    <p className="text-gray-400 mt-4 leading-relaxed">
                                        Live operational analytics with automated detection systems.
                                    </p>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                                    <h3 className="text-xl font-black">
                                        AI Infrastructure
                                    </h3>

                                    <p className="text-gray-400 mt-4 leading-relaxed">
                                        Adaptive AI validation engines for civic intelligence workflows.
                                    </p>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                                    <h3 className="text-xl font-black">
                                        SLA Enforcement
                                    </h3>

                                    <p className="text-gray-400 mt-4 leading-relaxed">
                                        Continuous risk scoring and automated escalation protocols.
                                    </p>
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* FOOTER */}
                    <div className="border-t border-white/10 pt-10 text-center text-gray-500 text-sm">
                        © {new Date().getFullYear()} CleanSight Civic Ops —
                        Real-Time System Transparency Portal
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}