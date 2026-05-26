"use client"

export function TrackRecord({ reports = [], stats = { total: 0, points: 0 } }: any) {
    return (
        <section className="bg-[#111827] p-8 rounded-2xl border border-[#1F2937] space-y-6">

            <h3 className="text-2xl text-[#E6C76A] font-semibold">
                Your Civic Track Record
            </h3>

            {/* Summary */}
            <div className="grid md:grid-cols-3 gap-6">
                <StatCard title="Total Reports" value={stats.total} />
                <StatCard title="Total Points Earned" value={stats.points} />
                <StatCard title="Current Rank" value="Ward Leader" />
            </div>

            {/* Report History */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
                {reports.map((r: any) => (
                    <div
                        key={r.id}
                        className="p-4 bg-[#0B0F19] rounded-lg border border-[#1F2937] flex justify-between"
                    >
                        <div>
                            <p className="font-semibold">{r.category}</p>
                            <p className="text-sm text-gray-400">
                                Ward {r.ward} • {r.severity}
                            </p>
                            <p className="text-xs text-gray-500">
                                Status: {r.status}
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="text-green-400 font-bold">
                                +{r.pointsAwarded}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

function StatCard({ title, value }: any) {
    return (
        <div className="bg-[#0B0F19] p-6 rounded-xl border border-[#1F2937]">
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
    )
}
