"use client"

import { Trophy, Crown, ShieldCheck, Star } from "lucide-react"

const roles = [
    { name: "Civic Participant", min: 0, icon: <Star className="w-6 h-6" />, color: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/20" },
    { name: "Ward Contributor", min: 100, icon: <ShieldCheck className="w-6 h-6" />, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
    { name: "Cleanliness Advocate", min: 250, icon: <Star className="w-6 h-6" />, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { name: "Ward Champion", min: 500, icon: <Trophy className="w-6 h-6" />, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
    { name: "Civic Guardian", min: 1000, icon: <Crown className="w-6 h-6" />, color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
    { name: "Smart City Ambassador", min: 2000, icon: <Crown className="w-6 h-6" />, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
]

export default function CivicRoleCenter({ points, stats }: any) {

    const nextRole = roles.find(r => r.min > points) || roles[roles.length - 1]
    const currentRole = [...roles].reverse().find(r => points >= r.min) || roles[0]

    const progressToNext = nextRole.min === 0 ? 100 : Math.min((points / nextRole.min) * 100, 100)

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0f18] to-[#111827] p-10 rounded-3xl border border-[#1F2937] shadow-2xl space-y-10">

            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#E6C76A] to-yellow-500 mb-2">
                        Civic Impact Center
                    </h2>
                    <p className="text-gray-400 text-lg">Track your influence, unlock roles, and lead your ward.</p>
                </div>

                {/* CURRENT ROLE BADGE */}
                <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl border ${currentRole.border} ${currentRole.bg} backdrop-blur-sm`}>
                    <div className={`p-3 rounded-xl bg-[#0a0f18]/50 ${currentRole.color}`}>
                        {currentRole.icon}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-400">Current Rank</p>
                        <p className={`text-xl font-bold ${currentRole.color}`}>{currentRole.name}</p>
                    </div>
                </div>
            </div>

            {/* CURRENT IMPACT STATS */}
            <div className="grid md:grid-cols-3 gap-6 relative z-10">
                <ImpactCard
                    title="Total Reports Submitted"
                    value={stats.total}
                    highlight="border-[#1F2937]"
                />
                <ImpactCard
                    title="Valid Reports"
                    value={stats.valid}
                    highlight="border-green-500/30 text-green-400"
                />
                <ImpactCard
                    title="High Severity Resolved"
                    value={stats.highSeverity || 0}
                    highlight="border-red-500/30 text-red-400"
                />
            </div>

            {/* WARNINGS / BADGES */}
            <div className="flex flex-wrap gap-4 relative z-10">
                {(stats.highSeverity >= 10) && (
                    <div className="px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full flex items-center gap-2">
                        <span className="text-orange-400 font-bold shrink-0">🔥 High Severity Hero</span>
                        <span className="text-sm text-gray-400">Top 10% impact contributor</span>
                    </div>
                )}

                {(stats.false >= 3) && (
                    <div className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full flex items-center gap-2">
                        <span className="text-red-400 font-bold shrink-0">⚠ Credibility Warning</span>
                        <span className="text-sm text-gray-400">Too many false reports</span>
                    </div>
                )}
            </div>

            {/* NEXT ROLE PROGRESS */}
            {points < (roles[roles.length - 1].min) && (
                <div className="bg-[#0B0F19] p-6 rounded-2xl border border-[#1F2937] space-y-4 relative z-10">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-gray-400 font-medium">Roadmap to Global Impact</p>
                            <h3 className="text-2xl font-bold text-white mt-1">Next: {nextRole.name}</h3>
                        </div>
                        <p className="text-xl font-bold text-[#E6C76A]">
                            {points} <span className="text-sm text-gray-500">/ {nextRole.min} pts</span>
                        </p>
                    </div>

                    <div className="w-full bg-[#111827] rounded-full h-5 border border-[#1F2937] overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2
                bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-300 relative`}
                            style={{ width: `${Math.max(progressToNext, 2)}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </div>
                    </div>
                    <p className="text-sm text-gray-500 text-right">
                        Earn <strong>{nextRole.min - points}</strong> more points to unlock premium privileges.
                    </p>
                </div>
            )}

            {/* ALL ROLES LIST (GRID) */}
            <div className="space-y-4 relative z-10">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Crown className="w-5 h-5 text-yellow-400" />
                    The Leadership Roadmap
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role, index) => {
                        const unlocked = points >= role.min

                        return (
                            <div
                                key={index}
                                className={`relative overflow-hidden p-6 rounded-2xl border transition-all duration-300 ${unlocked
                                        ? `${role.border} ${role.bg} transform hover:-translate-y-1`
                                        : "border-[#1F2937] bg-[#0a0f18] opacity-60 grayscale hover:grayscale-0"
                                    }`}
                            >
                                {unlocked && (
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                                )}
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-xl bg-[#0a0f18]/50 ${unlocked ? role.color : 'text-gray-500'}`}>
                                            {role.icon}
                                        </div>
                                        {unlocked && (
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">
                                                UNLOCKED
                                            </span>
                                        )}
                                    </div>

                                    <h3 className={`text-lg font-bold mb-1 ${unlocked ? role.color : 'text-gray-400'}`}>
                                        {role.name}
                                    </h3>

                                    <p className="text-sm text-gray-500 font-medium">
                                        {role.min === 0 ? "Entry level" : `Requires ${role.min}+ Civic Points`}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

function ImpactCard({ title, value, highlight }: any) {
    return (
        <div className={`bg-[#0a0f18]/50 p-6 rounded-2xl border backdrop-blur-sm transition-all hover:bg-[#0a0f18] ${highlight || 'border-[#1F2937]'}`}>
            <p className="text-sm text-gray-400 font-medium">{title}</p>
            <p className={`text-4xl font-black mt-2 ${highlight?.includes('text-') ? highlight.split(' ').find((c: string) => c.startsWith('text-')) : 'text-white'}`}>
                {value}
            </p>
        </div>
    )
}
