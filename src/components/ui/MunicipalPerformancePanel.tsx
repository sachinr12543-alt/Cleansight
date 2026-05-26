"use client";

import { motion } from "framer-motion";

export default function MunicipalPerformancePanel() {
    const stats = [
        { label: "Assigned Today", value: "28", color: "text-white" },
        { label: "Pending", value: "11", color: "text-warning" },
        { label: "Resolved", value: "17", color: "text-success" },
        { label: "SLA Compliance", value: "89%", color: "text-primary" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s, i) => (
                <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-glass border border-glassBorder p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md"
                >
                    <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">{s.label}</span>
                    <span className={`text-4xl font-bold mt-2 ${s.color}`}>{s.value}</span>
                </motion.div>
            ))}
        </div>
    );
}
