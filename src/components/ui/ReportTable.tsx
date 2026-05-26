"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiCheckCircle, FiClock, FiCamera } from "react-icons/fi";

const MOCK_REPORTS = [
    { id: "REP-1201", category: "Garbage pile", severity: "Critical", status: "Pending", slaCountdown: "2h 15m", overdue: true },
    { id: "REP-1205", category: "Drain blockage", severity: "High", status: "In Progress", slaCountdown: "8h 40m", overdue: false },
    { id: "REP-1212", category: "Dead animal", severity: "Medium", status: "Resolved", slaCountdown: "--", overdue: false },
];

export default function ReportTable() {
    const [filter, setFilter] = useState("All");
    const [expandedRow, setExpandedRow] = useState<string | null>(null);

    const getSeverityColor = (sev: string) => {
        switch (sev) {
            case "Critical": return "bg-alert/20 text-red-400 border border-alert/50 shadow-[0_0_10px_rgba(239,68,68,0.5)]";
            case "High": return "bg-warning/20 text-orange-400 border border-warning/50";
            case "Medium": return "bg-primary/20 text-yellow-400 border border-primary/50";
            default: return "bg-success/20 text-green-400 border border-success/50";
        }
    };

    return (
        <div className="bg-glass border border-glassBorder rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-glassBorder flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h2 className="text-xl font-bold text-white">Assigned Ward Reports</h2>

                <div className="flex items-center gap-2">
                    <FiFilter className="text-gray-400" />
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-[#1A1A24] text-sm text-white px-3 py-2 rounded-lg border border-glassBorder focus:outline-none focus:border-primary"
                    >
                        <option value="All">All Reports</option>
                        <option value="Pending">Pending</option>
                        <option value="Critical">Critical Only</option>
                        <option value="Overdue">Overdue</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 text-xs uppercase tracking-wider text-gray-400">
                            <th className="p-4 font-medium">ID & Category</th>
                            <th className="p-4 font-medium">Severity</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium">SLA Timer</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-glassBorder">
                        {MOCK_REPORTS.map((report) => (
                            <React.Fragment key={report.id}>
                                <tr
                                    className={`hover:bg-white/5 transition-colors cursor-pointer ${report.overdue && report.status !== 'Resolved' ? 'bg-alert/5' : ''}`}
                                    onClick={() => setExpandedRow(expandedRow === report.id ? null : report.id)}
                                >
                                    <td className="p-4">
                                        <div className="text-white font-medium">{report.category}</div>
                                        <div className="text-gray-500 text-xs mt-1">{report.id}</div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getSeverityColor(report.severity)}`}>
                                            {report.severity}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            {report.status === 'Resolved' ? <FiCheckCircle className="text-success" /> : <FiClock className="text-warning" />}
                                            <span className={report.status === 'Resolved' ? 'text-success' : 'text-gray-300'}>{report.status}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`font-mono text-sm ${report.overdue && report.status !== 'Resolved' ? 'text-alert font-bold drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]' : 'text-gray-400'}`}>
                                            {report.slaCountdown}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button className="text-primary hover:text-yellow-200 text-sm font-medium transition-colors">
                                            {expandedRow === report.id ? 'Close' : 'Update'}
                                        </button>
                                    </td>
                                </tr>

                                {/* Expanded Action Panel */}
                                <AnimatePresence>
                                    {expandedRow === report.id && (
                                        <motion.tr
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="bg-[#0B0B0F]/50"
                                        >
                                            <td colSpan={5} className="p-0 border-b border-glassBorder">
                                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-400 mb-3">Update Status</h4>
                                                        <div className="flex gap-2">
                                                            {['Pending', 'In Progress', 'Resolved', 'Rejected'].map(s => (
                                                                <button
                                                                    key={s}
                                                                    className={`px-4 py-2 text-sm rounded-lg border transition-all ${report.status === s
                                                                        ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                                                                        : 'border-glassBorder text-gray-400 hover:border-white hover:text-white'
                                                                        }`}
                                                                >
                                                                    {s}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-400 mb-3">Proof of Cleanup</h4>
                                                        <div className="flex gap-4 items-center">
                                                            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-gray-600 text-gray-400 hover:border-primary hover:text-primary transition-colors bg-[#1A1A24]">
                                                                <FiCamera /> Upload Photo
                                                            </button>
                                                            <button className="px-6 py-2 bg-primary text-black font-bold rounded-lg shadow-glow-gold hover:bg-yellow-500 transition-colors">
                                                                Save
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    )}
                                </AnimatePresence>
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
