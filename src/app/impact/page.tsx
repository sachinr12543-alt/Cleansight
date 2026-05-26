"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Clock, CheckCircle, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveDashboard } from "@/components/LiveDashboard";
import Link from "next/link";

export default function ImpactPage() {
    const [activeTab, setActiveTab] = useState<"overview" | "dashboard">("overview");
    const isOverview = activeTab === "overview";

    return (
        <AnimatePresence mode="wait">
            {!isOverview ? (
                <motion.div
                    key="dashboard"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <LiveDashboard setActiveTab={setActiveTab} />
                </motion.div>
            ) : (
                <motion.div
                    key="overview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="min-h-screen flex flex-col bg-[#0B0B0F] text-white selection:bg-primary/30"
                >
                    <Navbar />

                    <main className="flex-grow pt-20 gold-grid-bg">

                        {/* HERO */}
                        <section className="min-h-[80vh] flex items-center justify-center px-6 relative border-b border-white/5">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_70%)]" />

                            <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
                                <motion.h1
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="text-5xl md:text-7xl font-black tracking-tighter liquid-gold-text uppercase leading-none"
                                >
                                    Impact Is Measured.<br />Not Promised.
                                </motion.h1>

                                <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                                    Real-time civic intelligence transforming Madurai’s sanitation
                                    ecosystem through measurable accountability.
                                </p>

                                <Button
                                    onClick={() => setActiveTab("dashboard")}
                                    className="bg-primary text-black hover:bg-yellow-400 px-10 py-7 rounded-full text-xl font-black uppercase tracking-widest shadow-[0_0_50px_rgba(212,175,55,0.3)] transition-all hover:scale-105 mt-10 cursor-pointer"
                                >
                                    View Live Dashboard <ArrowRight className="ml-3 w-6 h-6" />
                                </Button>
                    </div>
                </section>

                {/* KPI SECTION */}
                <section className="py-32 px-6">
                    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
                        {[
                            { icon: <BarChart3 className="w-8 h-8" />, title: "Total Reports", value: "12,482", sub: "+18% this month" },
                            { icon: <CheckCircle className="w-8 h-8" />, title: "SLA Compliance", value: "94.6%", sub: "Above target" },
                            { icon: <Clock className="w-8 h-8" />, title: "Avg Resolution", value: "7.4 hrs", sub: "-22% faster" },
                            { icon: <TrendingUp className="w-8 h-8" />, title: "Civic Score Growth", value: "+31%", sub: "Citizen engagement up" }
                        ].map((metric, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="glass gold-border p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                                    {metric.icon}
                                </div>
                                <div className="text-primary mb-6 gold-glow inline-flex p-4 rounded-xl bg-primary/10 border border-primary/20">
                                    {metric.icon}
                                </div>
                                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">{metric.title}</h3>
                                <p className="text-5xl font-black mt-4 tracking-tighter liquid-gold-text">{metric.value}</p>
                                <p className="text-xs font-bold text-emerald-500 mt-4 uppercase tracking-widest">{metric.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* WARD PERFORMANCE */}
                <section className="py-32 px-6 bg-black/40 border-y border-white/5 relative overflow-hidden">
                    <div className="max-w-5xl mx-auto text-center space-y-12 z-10 relative">
                        <h2 className="text-5xl font-black tracking-tighter uppercase liquid-gold-text">
                            Ward-Level Transparency
                        </h2>

                        <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                            Every ward’s cleanliness index is publicly visible.
                            Healthy competition drives systemic improvement.
                        </p>

                        <div className="glass gold-border p-12 rounded-[2.5rem] shadow-2xl">
                            <div className="space-y-6 text-left w-full">
                                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">Ward 12 – Anna Nagar</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-emerald-500">96%</span>
                                        <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20 font-black tracking-widest uppercase">Elite</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-b border-white/5 pb-6 pt-2">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">Ward 8 – K.K Nagar</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-amber-500">82%</span>
                                        <span className="text-[10px] bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full border border-amber-500/20 font-black tracking-widest uppercase">Stable</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <span className="text-lg font-bold uppercase tracking-widest text-white">Ward 3 – Goripalayam</span>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl font-black text-red-500">64%</span>
                                        <span className="text-[10px] bg-red-500/10 text-red-500 px-3 py-1 rounded-full border border-red-500/20 font-black tracking-widest uppercase">Critical</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SYSTEM IMPACT */}
                <section className="py-32 px-6">
                    <div className="max-w-6xl mx-auto text-center space-y-16">
                        <div className="space-y-6">
                            <h2 className="text-5xl font-black tracking-tighter uppercase liquid-gold-text">
                                Beyond Clean Streets
                            </h2>

                            <p className="text-xl text-slate-400 font-light leading-relaxed">
                                CleanSight is not waste management software.<br />
                                It is <span className="text-primary italic font-medium">civic behavioral infrastructure.</span>
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
                            <div className="glass p-8 rounded-3xl gold-border hover:bg-white/[0.02] transition-colors">
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-primary mb-4">Public Health</h4>
                                <p className="text-sm font-light leading-relaxed text-slate-300">Reduced vector breeding zones through predictive clearance.</p>
                            </div>

                            <div className="glass p-8 rounded-3xl gold-border hover:bg-white/[0.02] transition-colors">
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-primary mb-4">Economic Uplift</h4>
                                <p className="text-sm font-light leading-relaxed text-slate-300">Cleaner zones increase commercial trust and land value.</p>
                            </div>

                            <div className="glass p-8 rounded-3xl gold-border hover:bg-white/[0.02] transition-colors">
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-primary mb-4">Trust Index</h4>
                                <p className="text-sm font-light leading-relaxed text-slate-300">Transparent SLA builds undeniable municipal accountability.</p>
                            </div>

                            <div className="glass p-8 rounded-3xl gold-border hover:bg-white/[0.02] transition-colors">
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-primary mb-4">Citizen Pride</h4>
                                <p className="text-sm font-light leading-relaxed text-slate-300">Gamified civic engagement restores city ownership.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-32 bg-primary/10 border-t border-primary/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1),transparent_70%)]" />
                    <div className="container mx-auto px-6 text-center relative z-10">
                        <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase liquid-gold-text">
                            Impact Is the New Infrastructure.
                        </h2>

                        <p className="text-2xl mb-12 text-slate-300 font-light italic">
                            When citizens and systems align, cities transform.
                        </p>

                        <Link href="/report">
                            <Button className="bg-white text-black hover:bg-white/90 px-12 py-8 text-xl font-black rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all hover:scale-105 uppercase tracking-widest">
                                Join the Movement
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </motion.div>
    )}
</AnimatePresence>
);
}
