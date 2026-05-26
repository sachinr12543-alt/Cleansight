interface Props {
    score: number
}

export function CivicScore({ score }: Props) {
    const level =
        score >= 500
            ? "City Guardian"
            : score >= 300
                ? "Community Leader"
                : score >= 100
                    ? "Active Citizen"
                    : "New Contributor"

    const progress = Math.min((score / 500) * 100, 100)

    return (
        <section className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-semibold text-[#E6C76A]">
                Civic Score
            </h3>

            <div>
                <p className="text-5xl font-bold">{score}</p>
                <p className="text-gray-400">{level}</p>
            </div>

            <div className="w-full bg-[#0B0F19] h-3 rounded-full">
                <div
                    className="bg-[#C6A14A] h-3 rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                <p>✅ Valid Report +20 pts</p>
                <p>🔥 High Severity +15 pts</p>
                <p>📸 Before/After +10 pts</p>
                <p>❌ False Report -30 pts</p>
            </div>
        </section>
    )
}
