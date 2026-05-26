"use client";

import { motion } from "framer-motion";

export default function PublicCityStats() {
    const stats = [
        { label: "Total Reports", value: "1,245", color: "text-white" },
        { label: "Active Reports", value: "34", color: "text-warning" },
        { label: "Resolved Today", value: "112", color: "text-success" },
        { label: "SLA Compliance", value: "94%", color: "text-primary" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
                <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-glass border border-glassBorder p-4 rounded-2xl flex flex-col items-center justify-center text-center"
                >
                    <span className="text-sm text-gray-400">{s.label}</span>
                    <span className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</span>
                </motion.div>
            ))}
        </div>
    );
}
