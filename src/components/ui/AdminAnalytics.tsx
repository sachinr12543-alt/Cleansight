"use client";

import { motion } from "framer-motion";

export default function AdminAnalytics() {
    const wards = [
        { id: "W-14", compliance: 96, label: "Meenakshi Zone", color: "text-success" },
        { id: "W-22", compliance: 84, label: "Anna Nagar", color: "text-primary" },
        { id: "W-08", compliance: 68, label: "Simmakkal", color: "text-warning" },
        { id: "W-41", compliance: 52, label: "Arapalayam", color: "text-alert" },
    ];

    return (
        <div className="bg-glass border border-glassBorder p-6 rounded-2xl h-full">
            <h2 className="text-xl font-bold text-white mb-6">Ward Performance</h2>

            <div className="space-y-4">
                {wards.map((ward, i) => (
                    <motion.div
                        key={ward.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col gap-2"
                    >
                        <div className="flex justify-between items-end">
                            <div>
                                <span className="text-sm font-medium text-white">{ward.id}</span>
                                <span className="text-xs text-gray-500 ml-2">{ward.label}</span>
                            </div>
                            <span className={`text-sm font-bold ${ward.color}`}>{ward.compliance}%</span>
                        </div>

                        <div className="w-full bg-[#1A1A24] h-2 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${ward.compliance > 90 ? "bg-success shadow-[0_0_10px_rgba(16,185,129,0.5)]" :
                                        ward.compliance > 75 ? "bg-primary shadow-[0_0_10px_rgba(212,175,55,0.5)]" :
                                            ward.compliance > 60 ? "bg-warning shadow-[0_0_10px_rgba(249,115,22,0.5)]" :
                                                "bg-alert shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                                    }`}
                                style={{ width: `${ward.compliance}%` }}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-glassBorder grid grid-cols-2 gap-4">
                <div className="text-center">
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Avg Resolution</p>
                    <p className="text-2xl font-bold text-white mt-1">11.4<span className="text-sm font-normal text-gray-400"> hrs</span></p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-gray-500 uppercase tracking-wider">City Score</p>
                    <p className="text-2xl font-bold text-primary mt-1">B+</p>
                </div>
            </div>
        </div>
    );
}
