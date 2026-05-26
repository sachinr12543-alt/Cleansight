export function StatsGrid() {
    return (
        <section className="grid md:grid-cols-4 gap-6">
            <Stat title="Total Reports" value="1,245" />
            <Stat title="Active Reports" value="34" />
            <Stat title="Resolved Today" value="112" />
            <Stat title="SLA Compliance" value="94%" />
        </section>
    )
}

function Stat({ title, value }: { title: string, value: string | number }) {
    return (
        <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-xl">
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    )
}
