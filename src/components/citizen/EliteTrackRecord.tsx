"use client"

import { Trophy, ShieldCheck, XCircle, Flame } from "lucide-react"

export default function EliteTrackRecord({ reports, stats }: any) {

    const calculateRole = (points: number) => {
        if (points >= 1000) return { role: "Civic Guardian", color: "text-yellow-400" }
        if (points >= 500) return { role: "Ward Champion", color: "text-purple-400" }
        if (points >= 250) return { role: "Cleanliness Advocate", color: "text-blue-400" }
        if (points >= 100) return { role: "Ward Contributor", color: "text-green-400" }
        return { role: "Civic Participant", color: "text-gray-400" }
    }

    const roleData = calculateRole(stats.points)

    return (
        <section className="bg-gradient-to-br from-[#111827] to-[#0a0f18] p-10 rounded-3xl border border-[#1F2937] shadow-xl space-y-8">

            {/* HEADER */}
            <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-500/10 rounded-xl">
                    <Trophy className="text-yellow-400 w-8 h-8" />
                </div>
                <div>
                    <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#E6C76A] to-yellow-500">
                        Civic Track Record
                    </h2>
                    <p className="text-gray-400">History of your resolutions and societal impact</p>
                </div>
            </div>

            {/* STATS GRID & ROLE DISPLAY */}
            <div className="grid md:grid-cols-5 gap-6">

                {/* Dynamic Role Display */}
                <div className="md:col-span-2 bg-gradient-to-br from-[#1F2937]/50 to-[#0B0F19] p-6 rounded-2xl border border-[#1F2937] text-center space-y-4 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50" />
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Current Civic Role</p>
                    <h3 className={`text-4xl font-black drop-shadow-lg ${roleData.color}`}>
                        {roleData.role}
                    </h3>
                    <p className="text-xs text-gray-500">
                        Role automatically allocated based on contribution metrics.
                    </p>
                </div>

                <StatCard
                    icon={<Flame className="text-yellow-400" />}
                    title="Civic Score"
                    value={stats.points}
                />

                <StatCard
                    icon={<ShieldCheck className="text-green-400" />}
                    title="Valid Reports"
                    value={stats.valid}
                />

                <StatCard
                    icon={<XCircle className="text-red-400" />}
                    title="False Reports"
                    value={stats.false}
                />
            </div>

            {/* REPORT HISTORY */}
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                <h3 className="text-xl font-bold text-white mb-2">Recent Submissions</h3>
                {reports.map((report: any) => (
                    <div
                        key={report.id}
                        className="p-5 bg-[#0B0F19]/80 backdrop-blur-sm border border-[#1F2937] hover:border-[#374151] transition-colors rounded-xl flex justify-between items-center"
                    >
                        <div>
                            <p className="font-bold text-lg text-gray-200">{report.category}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="px-2 py-0.5 bg-gray-800 text-xs text-gray-300 rounded font-medium">
                                    Ward {report.ward}
                                </span>
                                <span className={`px-2 py-0.5 text-xs rounded font-medium ${report.severity === 'High' ? 'bg-red-500/10 text-red-400' :
                                        report.severity === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                            'bg-blue-500/10 text-blue-400'
                                    }`}>
                                    {report.severity}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 font-medium">
                                STATUS: <span className={
                                    report.status === 'Resolved' ? 'text-green-400' :
                                        report.status === 'Rejected' ? 'text-red-400' : 'text-yellow-400'
                                }>{report.status.toUpperCase()}</span>
                            </p>
                        </div>

                        <div
                            className={`text-2xl font-black ${report.pointsAwarded > 0
                                    ? "text-green-400"
                                    : report.pointsAwarded < 0
                                        ? "text-red-400" : "text-gray-500"
                                }`}
                        >
                            {report.pointsAwarded > 0 ? "+" : ""}
                            {report.pointsAwarded || "0"}
                            <span className="text-xs font-normal ml-1">pts</span>
                        </div>
                    </div>
                ))}

                {reports.length === 0 && (
                    <div className="text-center py-10 bg-[#0B0F19] rounded-xl border border-dashed border-[#1F2937]">
                        <p className="text-gray-500 text-lg">No reports submitted yet.</p>
                        <p className="text-gray-600 text-sm mt-1">Your journey starts with your first report!</p>
                    </div>
                )}
            </div>
        </section>
    )
}

function StatCard({ icon, title, value }: any) {
    return (
        <div className="bg-[#0B0F19] p-6 rounded-2xl border border-[#1F2937] hover:bg-[#111827] transition-colors">
            <div className="flex items-center gap-2 text-sm text-gray-400 font-medium tracking-wide border-b border-[#1F2937] pb-3 mb-3">
                {icon}
                {title}
            </div>
            <p className="text-4xl font-black text-white">
                {value}
            </p>
        </div>
    )
}
