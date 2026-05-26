export function CivicRank({ score }: any) {
    const rank =
        score > 1200
            ? "Crowned Protector 👑"
            : score > 700
                ? "Civic Guardian"
                : score > 300
                    ? "Ward Leader"
                    : "Active Citizen"

    return (
        <div className="bg-[#111827] p-6 rounded-xl border border-[#1F2937]">
            <h3 className="text-[#E6C76A] text-xl font-semibold">
                Your Rank
            </h3>
            <p className="text-3xl mt-2 font-bold">{rank}</p>
            <p className="text-gray-400 mt-1">Score: {score}</p>
        </div>
    )
}
