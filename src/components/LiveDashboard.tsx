"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import logoImg from "../../public/favicon.png";
import {
    Activity,
    Bell,
    Clock,
    ShieldAlert,
    Trash2,
    Users,
    ThumbsUp,
    RefreshCw,
    Trophy,
    TrendingUp,
    TrendingDown,
    MapPin,
    AlertTriangle,
    ChevronDown,
    Sparkles,
    CheckCircle2,
    ArrowLeft,
    CheckCircle,
    Zap,
    MessageSquare,
    Award
} from "lucide-react";

interface LiveDashboardProps {
    setActiveTab: (tab: "overview" | "dashboard") => void;
}

export function LiveDashboard({ setActiveTab }: LiveDashboardProps) {
    // 1. Real-time Clock
    const [currentTime, setCurrentTime] = useState<Date | null>(null);
    useEffect(() => {
        setCurrentTime(new Date());
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // 2. Refresh Simulation
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [refreshCounter, setRefreshCounter] = useState(0);

    // Dynamic stats that jitter on refresh to simulate live sensor feeds
    const [stats, setStats] = useState({
        reports: 1284,
        reportsTrend: 12,
        zones: 842,
        zonesTrend: 8,
        workers: 324,
        satisfaction: 96,
        satisfactionTrend: 1.5,
        wasteCollected: 12.4,
        complaintsResolved: 214,
        smartBins: 148,
        emergencyClosed: 32,
        overallProgress: 78
    });

    // Activity cards state
    const [activities, setActivities] = useState([
        {
            id: 1,
            ward: "Anna Nagar",
            wardNo: "Ward 12",
            status: "Cleaning in Progress",
            statusType: "progress", // progress, completed, pending, emergency
            priority: "High",
            workers: 12,
            updated: "2 mins ago"
        },
        {
            id: 2,
            ward: "Mattuthavani",
            wardNo: "Ward 05",
            status: "Completed",
            statusType: "completed",
            priority: "Medium",
            workers: 6,
            updated: "10 mins ago"
        },
        {
            id: 3,
            ward: "K.K Nagar",
            wardNo: "Ward 08",
            status: "Pending Verification",
            statusType: "pending",
            priority: "Low",
            workers: 4,
            updated: "18 mins ago"
        },
        {
            id: 4,
            ward: "Thiruparankundram",
            wardNo: "Ward 22",
            status: "Emergency Cleanup Active",
            statusType: "emergency",
            priority: "Critical",
            workers: 15,
            updated: "Just now"
        }
    ]);

    // Live Feed items state
    const [feedItems, setFeedItems] = useState([
        { id: 1, text: "Garbage collection vehicle reached Anna Nagar Zone 3", time: "Just now", type: "success" },
        { id: 2, text: "Street cleaning completed near Periyar Bus Stand", time: "3 mins ago", type: "info" },
        { id: 3, text: "Citizen complaint resolved successfully in Ward 9", time: "7 mins ago", type: "success" },
        { id: 4, text: "Waste segregation drive active in K.K Nagar", time: "12 mins ago", type: "warning" },
        { id: 5, text: "Emergency response team deployed near Goripalayam", time: "15 mins ago", type: "emergency" },
        { id: 6, text: "Smart bin overflow detected in Ward 14 - Meenakshi", time: "22 mins ago", type: "warning" }
    ]);

    // Leaderboard state
    const [leaderboard, setLeaderboard] = useState([
        { rank: 1, ward: "Ward 12 – Anna Nagar", score: 8420, trend: "+4.2%", color: "from-amber-400 to-yellow-600" },
        { rank: 2, ward: "Ward 08 – K.K Nagar", score: 7890, trend: "+2.8%", color: "from-yellow-500 to-amber-600" },
        { rank: 3, ward: "Ward 03 – Goripalayam", score: 6540, trend: "+1.5%", color: "from-orange-400 to-orange-600" },
        { rank: 4, ward: "Ward 14 – Meenakshi", score: 5820, trend: "+0.9%", color: "from-yellow-600 to-amber-800" }
    ]);

    // Notifications Dropdown State
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(3);
    const [notifications, setNotifications] = useState([
        { id: 1, title: "SLA Deadline Breach Risk", desc: "Ward 4 response time approaching limits.", time: "1 min ago", read: false, type: "warning" },
        { id: 2, title: "Asset Alert: Truck #14-B", desc: "Unscheduled detour detected in Goripalayam.", time: "5 mins ago", read: false, type: "alert" },
        { id: 3, title: "Sensor Triggered: Smart Bin 42", desc: "Overflow warning active at Meenakshi Kovil Street.", time: "12 mins ago", read: false, type: "alert" },
        { id: 4, title: "System Sync Complete", desc: "All 324 field workers reporting online.", time: "30 mins ago", read: true, type: "info" }
    ]);

    // Particles array for visual background enhancement
    const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number }[]>([]);

    useEffect(() => {
        // Generate random particles positions on client side
        const items = Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            delay: Math.random() * 5,
            duration: Math.random() * 15 + 10
        }));
        setParticles(items);
    }, []);

    // 3. Live Feed Simulation: Add new items periodically
    const feedPool = [
        "Smart sweep sensor reports optimal air purity in Periyar Bus Stand.",
        "Sanitation Unit #08 dispatched to Thiruparankundram bypass.",
        "AI Dispatch: Trash compactor loaded, heading to municipal dump yard.",
        "Smart Bin #94 at Madurai Junction emptied ahead of schedule.",
        "Citizen high-five: Ward 12 staff praised for rapid response.",
        "System diagnostics: 98.4% of municipal smart sensors responding.",
        "Emergency: Water stagnation reported near Goripalayam junction.",
        "Waste segregation outreach program initiated at Madurai College grounds."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const randomText = feedPool[Math.floor(Math.random() * feedPool.length)];
            const isEmergency = randomText.includes("Emergency");
            const isSuccess = randomText.includes("successfully") || randomText.includes("optimal") || randomText.includes("high-five");
            const type = isEmergency ? "emergency" : isSuccess ? "success" : "info";

            setFeedItems(prev => [
                {
                    id: Date.now(),
                    text: randomText,
                    time: "Just now",
                    type
                },
                ...prev.slice(0, 5) // Keep last 6 items
            ]);

            // Randomly trigger minor shifts in other stats to feel extremely reactive
            setStats(prev => ({
                ...prev,
                reports: prev.reports + (Math.random() > 0.6 ? 1 : 0),
                wasteCollected: parseFloat((prev.wasteCollected + (Math.random() * 0.1)).toFixed(1)),
                complaintsResolved: prev.complaintsResolved + (Math.random() > 0.7 ? 1 : 0)
            }));
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    // Refresh click handler
    const handleRefresh = () => {
        if (isRefreshing) return;
        setIsRefreshing(true);

        setTimeout(() => {
            setIsRefreshing(false);
            setRefreshCounter(prev => prev + 1);

            // Shuffling or shifting statistics with jitter on refresh
            setStats(prev => ({
                ...prev,
                reports: prev.reports + Math.floor(Math.random() * 5) - 1,
                zones: prev.zones + Math.floor(Math.random() * 3) - 1,
                workers: 320 + Math.floor(Math.random() * 10),
                satisfaction: Math.min(99, Math.max(92, prev.satisfaction + (Math.random() > 0.5 ? 1 : -1))),
                wasteCollected: parseFloat((prev.wasteCollected + Math.random() * 0.5).toFixed(1)),
                complaintsResolved: prev.complaintsResolved + Math.floor(Math.random() * 4),
                overallProgress: Math.min(100, Math.max(70, prev.overallProgress + (Math.random() > 0.5 ? 1 : -1)))
            }));

            // Shuffle activities slightly or update "updated" times
            setActivities(prev =>
                prev.map((act, i) => {
                    const timePool = ["Just now", "1 min ago", "4 mins ago", "12 mins ago", "20 mins ago"];
                    // Random status rotation or worker change
                    const statusTypes = ["progress", "completed", "pending", "emergency"];
                    const statusTexts = ["Cleaning in Progress", "Completed", "Pending Verification", "Emergency Cleanup Active"];
                    const pIdx = Math.floor(Math.random() * statusTypes.length);

                    // Add some variability to a few items
                    if (Math.random() > 0.5) {
                        return {
                            ...act,
                            workers: act.workers + Math.floor(Math.random() * 3) - 1,
                            updated: timePool[Math.floor(Math.random() * timePool.length)]
                        };
                    }
                    return {
                        ...act,
                        updated: "Just now"
                    };
                })
            );

            // Update leaderboard scores slightly
            setLeaderboard(prev =>
                prev.map((item, idx) => ({
                    ...item,
                    score: item.score + Math.floor(Math.random() * 40) + 10
                })).sort((a, b) => b.score - a.score)
                .map((item, idx) => ({ ...item, rank: idx + 1 }))
            );
        }, 1200);
    };

    // Mark notifications as read
    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        setUnreadCount(0);
    };

    // Formatting date and time
    const formatTime = (date: Date | null) => {
        if (!date) return "00:00:00 AM";
        return date.toLocaleTimeString("en-US", { hour12: false });
    };

    const formatDate = (date: Date | null) => {
        if (!date) return "SYSTEM LOADING";
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric"
        }).toUpperCase();
    };

    return (
        <div className="relative min-h-screen bg-[#0B0B0F] text-slate-100 overflow-x-hidden selection:bg-primary/30 selection:text-primary font-mono">
            {/* 1. Cyber Grid & Glowing Particle Background */}
            <div className="absolute inset-0 z-0 gold-grid-bg pointer-events-none" />

            {/* Glowing blur radial blobs that animate position slightly */}
            <div className="absolute top-[10%] left-[5%] w-[45rem] h-[45rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_60%)] filter blur-3xl pointer-events-none z-0" />
            <div className="absolute bottom-[20%] right-[10%] w-[50rem] h-[50rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_65%)] filter blur-3xl pointer-events-none z-0" />
            <div className="absolute top-[40%] right-[25%] w-[35rem] h-[35rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06),transparent_70%)] filter blur-3xl pointer-events-none z-0" />

            {/* Glowing Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute rounded-full bg-primary"
                        style={{
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            boxShadow: "0 0 10px rgba(212, 175, 55, 0.8)",
                            opacity: Math.random() * 0.5 + 0.2
                        }}
                        animate={{
                            y: ["0px", "-150px", "0px"],
                            opacity: [0.2, 0.9, 0.2],
                            scale: [1, 1.5, 1]
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            delay: p.delay,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Main Content Layout Wrapper */}
            <div className="relative z-10 flex flex-col min-h-screen">
                
                {/* 2. Top Sticky Navbar */}
                <header className="sticky top-0 w-full z-40 bg-black/50 backdrop-blur-xl border-b border-primary/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] shadow-amber-950/15">
                    <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
                        {/* Logo and Switch */}
                        <div className="flex items-center gap-6">
                            {/* Go back back-arrow */}
                            <button
                                onClick={() => setActiveTab("overview")}
                                className="group flex items-center justify-center w-10 h-10 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary transition-all text-primary"
                                title="Exit Command Center"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                            </button>

                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-lg border border-primary/30 flex items-center justify-center bg-primary/10 transition-all gold-glow overflow-hidden relative">
                                        <Image src={logoImg} alt="CleanSight Logo" fill className="object-contain p-0.5" />
                                    </div>
                                    <span className="text-lg font-black tracking-tighter uppercase leading-none bg-gradient-to-r from-[#F9D423] via-[#FF4E50] to-[#F9D423] text-transparent bg-clip-text animate-pulse">
                                        CleanSight
                                    </span>
                                </div>
                                <span className="text-[10px] font-bold text-primary/60 uppercase tracking-[0.25em] mt-0.5">
                                    AI Command Center
                                </span>
                            </div>
                        </div>

                        {/* Title & Pulse System Status (Center for desktop) */}
                        <div className="hidden lg:flex items-center gap-6 border-x border-primary/10 px-8 h-20">
                            <span className="text-sm font-black tracking-widest text-slate-100 uppercase">
                                Live Dashboard
                            </span>
                            <div className="flex items-center gap-2 bg-emerald-950/20 border border-emerald-500/30 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-[10px] font-black text-emerald-400 tracking-wider uppercase">
                                    Municipal Network Active
                                </span>
                            </div>
                        </div>

                        {/* Clock & Notifications & Profile */}
                        <div className="flex items-center gap-4 md:gap-6">
                            {/* Live Clock */}
                            <div className="hidden sm:flex flex-col text-right">
                                <span className="text-xs font-bold text-primary tracking-widest leading-none">
                                    {formatTime(currentTime)}
                                </span>
                                <span className="text-[9px] font-bold text-slate-500 tracking-wider mt-1">
                                    {formatDate(currentTime)}
                                </span>
                            </div>

                            {/* Divider */}
                            <span className="hidden sm:block w-px h-6 bg-primary/20" />

                            {/* Notifications Bell */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                    className={`relative p-2.5 rounded-lg border transition-all ${
                                        isNotificationOpen
                                            ? "border-primary bg-primary/10 text-primary shadow-[0_0_12px_rgba(212,175,55,0.2)]"
                                            : "border-primary/20 bg-slate-950/60 text-slate-400 hover:text-primary hover:border-primary/50 hover:bg-primary/10"
                                    }`}
                                >
                                    <Bell className="w-5 h-5" />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative flex items-center justify-center rounded-full h-4 w-4 bg-red-500 text-[8px] font-black text-white">
                                                {unreadCount}
                                            </span>
                                        </span>
                                    )}
                                </button>

                                {/* Notification Dropdown Menu */}
                                <AnimatePresence>
                                    {isNotificationOpen && (
                                        <>
                                            {/* Click outside backdrop */}
                                            <div
                                                className="fixed inset-0 z-40 bg-transparent"
                                                onClick={() => setIsNotificationOpen(false)}
                                            />
                                            
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute right-0 mt-3 w-80 sm:w-96 rounded-xl border border-primary/30 bg-slate-950/95 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.9)] shadow-primary/10 z-50 overflow-hidden"
                                            >
                                                {/* Header */}
                                                <div className="flex items-center justify-between px-4 py-3 bg-primary/10 border-b border-primary/20">
                                                    <div className="flex items-center gap-2">
                                                        <Activity className="w-4 h-4 text-primary animate-pulse" />
                                                        <span className="text-[11px] font-black uppercase text-primary tracking-wider">
                                                            Active System Alerts
                                                        </span>
                                                    </div>
                                                    {unreadCount > 0 && (
                                                        <button
                                                            onClick={markAllRead}
                                                            className="text-[9px] font-bold text-slate-500 hover:text-primary uppercase tracking-wider transition-colors"
                                                        >
                                                            Mark all read
                                                        </button>
                                                    )}
                                                </div>

                                                {/* Alerts List */}
                                                <div className="max-h-[300px] overflow-y-auto divide-y divide-primary/10 custom-scrollbar">
                                                    {notifications.map((n) => (
                                                        <div
                                                            key={n.id}
                                                            className={`p-4 transition-colors hover:bg-slate-900/60 ${
                                                                !n.read ? "bg-primary/[0.02]" : ""
                                                            }`}
                                                        >
                                                            <div className="flex items-start justify-between gap-2">
                                                                <div className="flex items-center gap-1.5">
                                                                    {!n.read && (
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(212,175,55,1)]" />
                                                                    )}
                                                                    <span className={`text-[10px] font-bold tracking-wide uppercase ${
                                                                        n.type === "alert" ? "text-red-400" : n.type === "warning" ? "text-amber-400" : "text-primary"
                                                                    }`}>
                                                                        {n.title}
                                                                    </span>
                                                                </div>
                                                                <span className="text-[8px] font-bold text-slate-600">{n.time}</span>
                                                            </div>
                                                            <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">
                                                                {n.desc}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* View All Footer */}
                                                <div className="px-4 py-2.5 bg-black/40 border-t border-primary/10 text-center">
                                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest cursor-default">
                                                        AI Ops Center v2.6.1
                                                    </span>
                                                </div>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Avatar placeholder with glowing status */}
                            <div className="relative group">
                                <div className="w-10 h-10 rounded-lg border border-primary/30 bg-gradient-to-br from-primary/10 to-slate-950 flex items-center justify-center hover:border-primary transition-all cursor-pointer shadow-[0_0_10px_rgba(212,175,55,0.05)] overflow-hidden">
                                    <span className="text-xs font-black text-primary">MD</span>
                                </div>
                                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-black" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* 3. Main Body Content Grid */}
                <main className="flex-grow max-w-[1600px] w-full mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
                    
                    {/* TOP STATS BAR (Hero Analytics Cards) */}
                    <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                title: "Total Citizen Reports",
                                value: stats.reports.toLocaleString(),
                                sub: `+${stats.reportsTrend}% from yesterday`,
                                trendUp: true,
                                icon: <ShieldAlert className="w-6 h-6 text-primary" />,
                                glowColor: "group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] group-hover:border-primary/40"
                            },
                            {
                                title: "Areas Cleaned Today",
                                value: `${stats.zones} Zones`,
                                sub: `+${stats.zonesTrend}% vs weekly avg`,
                                trendUp: true,
                                icon: <Trash2 className="w-6 h-6 text-emerald-400" />,
                                glowColor: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] group-hover:border-emerald-500/40"
                            },
                            {
                                title: "Active Sanitation Workers",
                                value: `${stats.workers} Online`,
                                sub: "Live GPS Tracking Active",
                                pulse: true,
                                icon: <Users className="w-6 h-6 text-primary" />,
                                glowColor: "group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] group-hover:border-primary/40"
                            },
                            {
                                title: "Citizen Satisfaction",
                                value: `${stats.satisfaction}% Positive`,
                                sub: `+${stats.satisfactionTrend}% this month`,
                                trendUp: true,
                                icon: <ThumbsUp className="w-6 h-6 text-amber-400" />,
                                glowColor: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] group-hover:border-amber-500/40"
                            }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                whileHover={{ y: -4 }}
                                className={`group relative bg-slate-950/50 backdrop-blur-md border border-primary/10 rounded-xl p-6 transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.03)] cursor-default overflow-hidden ${stat.glowColor}`}
                            >
                                {/* Inner micro border highlight */}
                                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent group-hover:via-primary/50 transition-all duration-500" />
                                
                                <div className="flex items-start justify-between">
                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-400 transition-colors">
                                            {stat.title}
                                        </h3>
                                        <p className="text-3xl font-black tracking-tight text-white group-hover:text-primary transition-colors">
                                            {stat.value}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg group-hover:bg-primary/25 group-hover:border-primary/50 transition-all duration-300">
                                        {stat.icon}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 mt-4">
                                    {stat.pulse ? (
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                        </span>
                                    ) : stat.trendUp ? (
                                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                                    ) : (
                                        <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                                    )}
                                    <span className={`text-[9px] font-bold uppercase tracking-wider ${stat.pulse ? "text-primary" : "text-emerald-400"}`}>
                                        {stat.sub}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </section>

                    {/* MAIN COMMAND GRID: CENTER PANEL & RIGHT SIDEBAR */}
                    <section className="grid lg:grid-cols-3 gap-8">
                        
                        {/* CENTER LIVE MONITORING PANEL (Spans 2 columns) */}
                        <div className="lg:col-span-2 flex flex-col gap-6 bg-slate-950/30 border border-primary/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
                            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
                            
                            {/* Heading and Action */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-primary/10 pb-6">
                                <div>
                                    <h2 className="text-lg font-black uppercase text-white tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-5 bg-primary rounded-sm inline-block shadow-[0_0_8px_rgba(212,175,55,1)]" />
                                        Live Cleanup Activity
                                    </h2>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                                        Real-time municipal cleaning operations across Madurai
                                    </p>
                                </div>

                                <button
                                    onClick={handleRefresh}
                                    disabled={isRefreshing}
                                    className="self-start sm:self-center flex items-center gap-2.5 px-4 py-2 border border-primary/30 bg-primary/10 hover:bg-primary/20 hover:border-primary hover:shadow-[0_0_12px_rgba(212,175,55,0.15)] rounded-lg transition-all text-xs font-black uppercase tracking-wider text-primary disabled:opacity-50"
                                >
                                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-[#F9D423]" : ""}`} />
                                    {isRefreshing ? "Syncing..." : "Sync Sensors"}
                                </button>
                            </div>

                            {/* Cleanup Operations Cards */}
                            <div className="grid sm:grid-cols-2 gap-6">
                                {activities.map((act) => {
                                    // Style configurations based on status
                                    let badgeColor = "border-primary/30 bg-primary/10 text-primary";
                                    let pulseColor = "bg-primary";
                                    let pulsePing = "bg-primary";
                                    let cardGlow = "hover:border-primary/30 hover:shadow-[0_0_20px_rgba(212,175,55,0.08)]";

                                    if (act.statusType === "completed") {
                                        badgeColor = "border-emerald-500/30 bg-emerald-950/20 text-emerald-400";
                                        pulseColor = "bg-emerald-500";
                                        pulsePing = "bg-emerald-400";
                                        cardGlow = "hover:border-emerald-500/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.08)]";
                                    } else if (act.statusType === "pending") {
                                        badgeColor = "border-amber-500/30 bg-amber-950/20 text-amber-400";
                                        pulseColor = "bg-amber-500";
                                        pulsePing = "bg-amber-400";
                                        cardGlow = "hover:border-amber-500/30 hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]";
                                    } else if (act.statusType === "emergency") {
                                        badgeColor = "border-red-500/30 bg-red-950/20 text-red-400 animate-pulse";
                                        pulseColor = "bg-red-500";
                                        pulsePing = "bg-red-400";
                                        cardGlow = "hover:border-red-500/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.12)] border-red-950/50 bg-red-950/[0.03]";
                                    }

                                    // Priority pill style
                                    let priorityColor = "border-slate-500/30 text-slate-400 bg-slate-950/60";
                                    if (act.priority === "High") priorityColor = "border-orange-500/30 text-orange-400 bg-orange-950/20";
                                    if (act.priority === "Critical") priorityColor = "border-red-500/40 text-red-400 bg-red-950/30 shadow-[0_0_6px_rgba(239,68,68,0.1)]";

                                    return (
                                        <motion.div
                                            key={act.id}
                                            layoutId={`activity-card-${act.id}`}
                                            className={`relative flex flex-col justify-between p-5 bg-slate-950/40 border border-primary/10 rounded-xl transition-all duration-300 group cursor-default ${cardGlow}`}
                                        >
                                            {/* Micro-glow indicator on top corner */}
                                            <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none overflow-hidden rounded-tr-xl">
                                                <div className={`absolute top-0 right-0 w-2 h-2 translate-x-1 -translate-y-1 rotate-45 ${pulseColor} shadow-[0_0_10px_currentColor]`} />
                                            </div>

                                            <div>
                                                {/* Header */}
                                                <div className="flex items-center justify-between border-b border-primary/5 pb-3.5 mb-4">
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="w-4 h-4 text-primary/80" />
                                                        <span className="text-sm font-black text-white group-hover:text-primary transition-colors">
                                                            {act.ward}
                                                        </span>
                                                    </div>
                                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                                                        {act.wardNo}
                                                    </span>
                                                </div>

                                                {/* Priority & Workers */}
                                                <div className="flex items-center gap-3 mb-4">
                                                    <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${priorityColor}`}>
                                                        Prio: {act.priority}
                                                    </span>
                                                    <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1">
                                                        <Users className="w-3 h-3 text-primary/70" />
                                                        {act.workers} Workers
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Footer with Status Badge */}
                                            <div className="flex items-center justify-between mt-2 pt-3.5 border-t border-primary/5">
                                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-[9px] font-black tracking-wider uppercase ${badgeColor}`}>
                                                    <span className="relative flex h-1.5 w-1.5">
                                                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${pulsePing}`}></span>
                                                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${pulseColor}`}></span>
                                                    </span>
                                                    {act.status}
                                                </div>
                                                <span className="text-[8px] font-black text-slate-600 uppercase flex items-center gap-1">
                                                    <Clock className="w-2.5 h-2.5" />
                                                    {act.updated}
                                                </span>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Additional Sensor Grid Visual */}
                            <div className="mt-4 p-4 border border-primary/5 bg-black/40 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                            AI Route Optimization Dispatch
                                        </p>
                                        <p className="text-[9px] text-slate-600 mt-0.5 leading-normal">
                                            Dynamic task allocation algorithm mapping active routes per telemetry data.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                                    <span className="text-[8px] font-bold text-slate-600 uppercase">ALGORITHM EFFICIENCY</span>
                                    <span className="text-xs font-black text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                                        +14.8%
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDEBAR — LIVE FEED & LEADERBOARD */}
                        <div className="flex flex-col gap-8">
                            
                            {/* Live Feed Scrolling Updates Panel */}
                            <div className="flex flex-col bg-slate-950/30 border border-primary/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden min-h-[320px]">
                                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
                                
                                <div className="flex items-center justify-between border-b border-primary/10 pb-4 mb-4">
                                    <h3 className="text-sm font-black uppercase text-white tracking-widest flex items-center gap-2">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                        </span>
                                        Telemetry Feed
                                    </h3>
                                    <span className="text-[8px] font-black text-primary/50 bg-[#1A1A1F] border border-primary/10 px-2 py-0.5 rounded uppercase">
                                        LIVE
                                    </span>
                                </div>

                                {/* Sliding items container */}
                                <div className="flex-grow flex flex-col gap-3 overflow-y-auto max-h-[250px] pr-2 custom-scrollbar">
                                    <AnimatePresence initial={false}>
                                        {feedItems.map((item) => {
                                            let iconBullet = "bg-primary shadow-[0_0_8px_rgba(212,175,55,0.8)]";
                                            if (item.type === "success") iconBullet = "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]";
                                            if (item.type === "warning") iconBullet = "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]";
                                            if (item.type === "emergency") iconBullet = "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse";

                                            return (
                                                <motion.div
                                                    key={item.id}
                                                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, x: 20, height: 0 }}
                                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                                    className="flex items-start gap-3 p-3 bg-slate-950/50 border border-primary/5 rounded-lg hover:border-primary/20 transition-all duration-300"
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${iconBullet}`} />
                                                    <div className="flex-grow">
                                                        <p className="text-[9px] text-slate-300 leading-relaxed font-light">
                                                            {item.text}
                                                        </p>
                                                        <span className="text-[8px] font-bold text-slate-600 block mt-1 uppercase">
                                                            {item.time}
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Top Performing Wards Leaderboard */}
                            <div className="flex flex-col bg-slate-950/30 border border-primary/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
                                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
                                
                                <div className="flex items-center justify-between border-b border-primary/10 pb-4 mb-4">
                                    <h3 className="text-sm font-black uppercase text-white tracking-widest flex items-center gap-2">
                                        <Trophy className="w-4 h-4 text-primary animate-pulse" />
                                        Municipal Efficiency
                                    </h3>
                                    <span className="text-[8px] font-bold text-slate-500 uppercase">
                                        Updated 2m ago
                                    </span>
                                </div>

                                <p className="text-[9px] font-bold text-primary uppercase tracking-wider mb-4">
                                    Top Performing Wards (Civic Points)
                                </p>

                                {/* List of Wards */}
                                <div className="space-y-4">
                                    {leaderboard.map((item, idx) => (
                                        <motion.div
                                            key={item.ward}
                                            whileHover={{ x: 2 }}
                                            className="group flex flex-col gap-2 p-2 rounded-lg transition-colors hover:bg-slate-900/20 cursor-default"
                                        >
                                            {/* Rank, Name, Score */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    {/* Rank Badge */}
                                                    <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-black border ${
                                                        idx === 0 
                                                            ? "bg-primary/20 border-primary/40 text-primary"
                                                            : idx === 1 
                                                            ? "bg-primary/10 border-primary/30 text-primary/80"
                                                            : "bg-slate-950 border-slate-500/20 text-slate-400"
                                                    }`}>
                                                        {idx === 0 ? (
                                                            <Trophy className="w-3 h-3 text-primary animate-bounce" />
                                                        ) : (
                                                            `#${item.rank}`
                                                        )}
                                                    </span>
                                                    <span className="text-[10px] font-black text-slate-300 group-hover:text-primary transition-colors uppercase">
                                                        {item.ward}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-black text-white">
                                                        {item.score} pts
                                                    </span>
                                                    <span className="text-[8px] font-black text-emerald-400 px-1 bg-emerald-950/20 border border-emerald-500/20 rounded">
                                                        {item.trend}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Custom progress bar */}
                                            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-primary/5">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(item.score / 9000) * 100}%` }}
                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                    className={`h-full bg-gradient-to-r ${item.color} rounded-full shadow-[0_0_8px_rgba(212,175,55,0.4)]`}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* BOTTOM PROGRESS SECTION */}
                    <section className="bg-slate-950/30 border border-primary/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
                        
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-primary/10 pb-6 mb-6">
                            <div>
                                <h3 className="text-sm font-black uppercase text-white tracking-widest flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-primary" />
                                    Madurai Cleanliness Analytics
                                </h3>
                                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                                    CleanSight platform operations dashboard monitoring total waste dispatch
                                </p>
                            </div>

                            {/* Overall progress display */}
                            <div className="flex items-center gap-4 shrink-0">
                                <span className="text-[9px] font-bold text-slate-500 uppercase">OVERALL CLEANLINESS INDEX</span>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-3xl font-black text-emerald-400 tracking-tight shadow-emerald-950/10">
                                        {stats.overallProgress}%
                                    </span>
                                    <span className="text-[9px] font-black text-emerald-500 tracking-widest uppercase">OPTIMAL</span>
                                </div>
                            </div>
                        </div>

                        {/* Layout: Main Cleanliness Index Bar on Left, Sub Analytics on Right */}
                        <div className="grid lg:grid-cols-3 gap-8 items-center">
                            
                            {/* Giant Progress Bar */}
                            <div className="lg:col-span-2 flex flex-col gap-3">
                                <div className="flex justify-between text-[9px] font-black text-slate-400 tracking-wider">
                                    <span>CRITICAL ZONE LEVEL (0%)</span>
                                    <span>STANDARD GOAL (70%)</span>
                                    <span>ELITE THRESHOLD (95%)</span>
                                </div>

                                <div className="relative h-6 bg-slate-950 border border-primary/20 rounded-lg p-0.5 overflow-hidden">
                                    {/* Major target tick mark */}
                                    <div className="absolute left-[70%] top-0 bottom-0 w-0.5 bg-primary/30 z-20" title="Target Line" />
                                    
                                    {/* Segmented/Glowing clean progress */}
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${stats.overallProgress}%` }}
                                        transition={{ duration: 1.2, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-primary via-amber-500 to-yellow-400 rounded-md relative flex items-center justify-end px-3 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                                    >
                                        <span className="text-[8px] font-black text-black tracking-widest bg-white/80 px-1.5 py-0.5 rounded select-none animate-pulse">
                                            ACTIVE Telemetry
                                        </span>
                                    </motion.div>
                                </div>

                                <p className="text-[8px] text-slate-600 leading-normal mt-1 uppercase">
                                    Index calculated dynamically: SLA compliance weighting (40%), Citizen reporting volume (30%), Sensor feedback loop (30%).
                                </p>
                            </div>

                            {/* Mini indicators grids */}
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: "Waste Collected", value: `${stats.wasteCollected} Tons`, desc: "Recyclable / Compostable" },
                                    { label: "Complaints Closed", value: stats.complaintsResolved, desc: "SLA compliance met" },
                                    { label: "Smart Bins Active", value: stats.smartBins, desc: "Fill sensor status active" },
                                    { label: "Emergencies Closed", value: stats.emergencyClosed, desc: "Critical dispatch resolved" }
                                ].map((indicator, idx) => (
                                    <div
                                        key={idx}
                                        className="p-3 bg-black/40 border border-primary/5 hover:border-primary/10 rounded-xl transition-all flex flex-col gap-1 cursor-default group"
                                    >
                                        <span className="text-[8px] font-black text-slate-500 group-hover:text-primary/60 uppercase tracking-widest transition-colors">
                                            {indicator.label}
                                        </span>
                                        <span className="text-lg font-black text-white tracking-tight group-hover:text-primary transition-colors">
                                            {indicator.value}
                                        </span>
                                        <span className="text-[7px] font-bold text-slate-600 uppercase tracking-wide">
                                            {indicator.desc}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                {/* 4. Mini Cyber Footer */}
                <footer className="w-full bg-black border-t border-primary/10 py-6 mt-12 z-10 shrink-0">
                    <div className="max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold text-slate-600 tracking-wider">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                            <span>MUNICIPAL DATA INTEGRITY VERIFIED</span>
                        </div>
                        <div className="uppercase">
                            © 2026 CLEAN_SIGHT SYSTEM OPERATING BOARD. MADURAI SMART CITY LTD.
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-primary/50">AQI: 62 (MODERATE)</span>
                            <span className="w-px h-3 bg-primary/10" />
                            <span>SLA SCORE: 94.6%</span>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
