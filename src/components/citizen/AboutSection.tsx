"use client"

export function AboutSection() {
    const scrollToReport = () => {
        document
            .getElementById("report-section")
            ?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <section className="text-center space-y-6">
            <h2 className="text-4xl font-bold text-[#E6C76A]">
                Building a Cleaner Madurai Together
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
                CleanSight empowers citizens to report waste issues,
                monitor resolutions, and earn Civic Score points
                while contributing to a smarter and cleaner city.
            </p>

            <button
                onClick={scrollToReport}
                className="bg-[#C6A14A] hover:bg-[#E6C76A] text-black px-8 py-3 rounded-xl font-semibold"
            >
                Report an Issue
            </button>
        </section>
    )
}
