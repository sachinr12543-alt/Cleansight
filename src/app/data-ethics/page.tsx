"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
    ShieldCheck,
    Scale,
    Eye,
    Sparkles,
    Database,
    Lock,
    Globe,
    BadgeCheck,
} from "lucide-react";

export default function DataEthicsPage() {
    const principles = [
        {
            title: "Transparency",
            icon: Eye,
            desc: "All AI logic, civic scoring systems, and operational decisions remain explainable and reviewable.",
        },
        {
            title: "Accountability",
            icon: ShieldCheck,
            desc: "Administrative oversight exists for every automated action impacting governance or citizens.",
        },
        {
            title: "Fairness",
            icon: Scale,
            desc: "AI systems are continuously evaluated to prevent systemic bias and ensure neutrality.",
        },
        {
            title: "Data Minimization",
            icon: Database,
            desc: "Only essential civic data required for operations and governance is collected.",
        },
        {
            title: "Privacy Protection",
            icon: Lock,
            desc: "Citizen dignity and privacy remain central to every data-handling process.",
        },
        {
            title: "Public Benefit",
            icon: Globe,
            desc: "Technology is designed solely to improve sanitation, efficiency, and civic welfare.",
        },
    ];

    return (
        <div className="bg-[#060606] text-white min-h-screen overflow-hidden relative">
            {/* GOLDEN BACKGROUND GLOW */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-yellow-500/10 blur-[160px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[140px]" />
            </div>

            <Navbar />

            <main className="relative z-10 pt-32 pb-24 px-6">
                <div className="max-w-6xl mx-auto space-y-24">

                    {/* HERO */}
                    <section className="text-center space-y-8">
                        <div className="inline-flex items-center gap-2 border border-yellow-500/20 bg-yellow-500/10 px-5 py-2 rounded-full text-yellow-300 text-sm backdrop-blur-md">
                            <Sparkles className="w-4 h-4" />
                            Ethical Intelligence Governance
                        </div>

                        <h1 className="text-6xl md:text-7xl font-black leading-tight tracking-tight">
                            <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                Data Ethics
                            </span>
                            <br />
                            Framework
                        </h1>

                        <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
                            CleanSight Civic Intelligence operates with responsible AI,
                            transparent governance, and citizen-first ethical standards
                            to ensure trust, fairness, and accountability in public systems.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">Governance Model</p>
                                <p className="font-semibold">Human-Centered AI</p>
                            </div>

                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">Data Policy</p>
                                <p className="font-semibold">Zero Monetization</p>
                            </div>

                            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-6 py-4">
                                <p className="text-yellow-400 text-sm">Framework Status</p>
                                <p className="font-semibold">Active Governance</p>
                            </div>
                        </div>
                    </section>

                    {/* ETHICAL FOUNDATION */}
                    <section className="grid md:grid-cols-2 gap-10 items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 text-yellow-400 font-semibold">
                                <BadgeCheck className="w-5 h-5" />
                                Ethical Foundation
                            </div>

                            <h2 className="text-4xl font-bold">
                                Responsible Civic Intelligence
                            </h2>

                            <p className="text-gray-400 leading-relaxed text-lg">
                                CleanSight believes civic data belongs to the
                                communities it represents. Every technological
                                decision is designed to improve public infrastructure
                                while preserving privacy, dignity, and trust.
                            </p>

                            <p className="text-gray-400 leading-relaxed">
                                Our governance framework ensures fairness,
                                transparency, and accountability across AI systems,
                                civic reporting, and operational workflows.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 blur-3xl rounded-full" />

                            <div className="relative bg-gradient-to-b from-[#151515] to-[#0B0B0F] border border-yellow-500/20 rounded-3xl p-10 backdrop-blur-xl shadow-2xl shadow-yellow-500/10">
                                <div className="space-y-8">
                                    <div>
                                        <p className="text-yellow-400 text-sm mb-2">
                                            Effective Date
                                        </p>
                                        <h3 className="text-2xl font-bold">
                                            {new Date().toLocaleDateString()}
                                        </h3>
                                    </div>

                                    <div className="border-t border-white/10 pt-6">
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            This framework governs the ethical use
                                            of AI, civic data, and digital governance
                                            operations across the CleanSight ecosystem.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CORE PRINCIPLES */}
                    <section className="space-y-14">
                        <div className="text-center space-y-4">
                            <p className="text-yellow-400 font-semibold tracking-widest uppercase text-sm">
                                Core Principles
                            </p>

                            <h2 className="text-5xl font-bold">
                                Ethical Standards
                            </h2>

                            <p className="text-gray-400 max-w-2xl mx-auto">
                                Every AI workflow and governance process is built
                                on these foundational principles.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {principles.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={index}
                                        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-yellow-500/30 transition-all duration-500"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition-all duration-500" />

                                        <div className="relative z-10 space-y-5">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                                                <Icon className="w-7 h-7 text-black" />
                                            </div>

                                            <h3 className="text-2xl font-bold">
                                                {item.title}
                                            </h3>

                                            <p className="text-gray-400 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* RESPONSIBLE AI */}
                    <section className="relative overflow-hidden rounded-[40px] border border-yellow-500/20 bg-gradient-to-br from-[#111111] to-[#0A0A0A] p-12 md:p-16">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 blur-[120px]" />

                        <div className="relative z-10 max-w-4xl space-y-8">
                            <div className="inline-flex items-center gap-2 text-yellow-400 font-semibold">
                                <Sparkles className="w-5 h-5" />
                                Responsible AI Usage
                            </div>

                            <h2 className="text-5xl font-bold leading-tight">
                                Human Oversight
                                <br />
                                Over Automation
                            </h2>

                            <p className="text-lg text-gray-400 leading-relaxed">
                                CleanSight utilizes AI for severity analysis,
                                geospatial validation, fraud prevention, and civic
                                intelligence. Every AI-generated action remains under
                                administrative supervision and continuous ethical review.
                            </p>

                            <div className="grid md:grid-cols-3 gap-6 pt-6">
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <p className="text-yellow-400 text-sm mb-2">
                                        AI Monitoring
                                    </p>
                                    <h3 className="font-semibold text-xl">
                                        Bias Detection
                                    </h3>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <p className="text-yellow-400 text-sm mb-2">
                                        Citizen Rights
                                    </p>
                                    <h3 className="font-semibold text-xl">
                                        Manual Review Access
                                    </h3>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <p className="text-yellow-400 text-sm mb-2">
                                        Governance
                                    </p>
                                    <h3 className="font-semibold text-xl">
                                        Transparent Decision Logs
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CIVIC SCORE */}
                    <section className="grid lg:grid-cols-2 gap-10">
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl space-y-6">
                            <h2 className="text-3xl font-bold text-yellow-400">
                                Civic Score Integrity
                            </h2>

                            <p className="text-gray-400 leading-relaxed">
                                Civic Scores are generated using transparent,
                                explainable, and reviewable criteria.
                            </p>

                            <ul className="space-y-4 text-gray-300">
                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2" />
                                    No arbitrary penalties or manipulation
                                </li>

                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2" />
                                    Full administrative audit tracking
                                </li>

                                <li className="flex items-start gap-3">
                                    <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2" />
                                    Consistent validation-based scoring
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-3xl p-10 backdrop-blur-xl space-y-6">
                            <h2 className="text-3xl font-bold">
                                No Data Monetization
                            </h2>

                            <p className="text-gray-300 leading-relaxed">
                                CleanSight never sells, rents, or commercializes
                                citizen data. Civic intelligence remains strictly
                                within public governance ecosystems.
                            </p>

                            <div className="pt-4 border-t border-white/10">
                                <p className="text-yellow-400 font-medium">
                                    Privacy-First Governance Architecture
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* ACCESSIBILITY */}
                    <section className="space-y-8 text-center">
                        <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm font-semibold">
                            Inclusivity & Accessibility
                        </p>

                        <h2 className="text-5xl font-bold">
                            Technology For Every Citizen
                        </h2>

                        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
                            CleanSight ensures equitable digital access across
                            all demographics and wards. Civic technology should
                            reduce inequality and empower participation for everyone.
                        </p>
                    </section>

                    {/* CONTACT */}
                    <section className="relative overflow-hidden rounded-[40px] border border-yellow-500/20 bg-white/5 backdrop-blur-2xl p-12">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-orange-500/5" />

                        <div className="relative z-10 space-y-6 text-center">
                            <p className="text-yellow-400 uppercase tracking-[0.25em] text-sm font-semibold">
                                Ethics & Governance
                            </p>

                            <h2 className="text-4xl font-bold">
                                Civic Ethics Committee
                            </h2>

                            <div className="space-y-2 text-gray-400 text-lg">
                                <p>ethics@cleansight.gov</p>
                                <p>Madurai Smart Civic Division</p>
                            </div>
                        </div>
                    </section>

                    {/* FOOTER */}
                    <div className="border-t border-white/10 pt-10 text-center text-gray-500 text-sm">
                        © {new Date().getFullYear()} CleanSight Civic Ops —
                        Ethical Intelligence Framework
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}