"use client";

import { motion } from "framer-motion";

const MOCK_REPORTS = [
    { id: "REP-1029", category: "Garbage pile", status: "Resolved", severity: "High", date: "Oct 24, 2026" },
    { id: "REP-1094", category: "Drain blockage", status: "In Progress", severity: "Medium", date: "Oct 26, 2026" },
];

export default function MyReportsList() {
    return (
        <div className="bg-glass border border-glassBorder p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-4">My Recent Reports</h2>

            {MOCK_REPORTS.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No reports submitted yet.</p>
            ) : (
                <div className="space-y-3">
                    {MOCK_REPORTS.map((report, i) => (
                        <motion.div
                            key={report.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-4 rounded-xl border border-white/5 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                            <div>
                                <h3 className="text-white font-medium">{report.category}</h3>
                                <p className="text-xs text-gray-400 mt-1">{report.id} • {report.date}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`text-xs px-2 py-1 rounded-md border ${report.severity === 'Critical' ? 'bg-alert/10 border-alert text-alert' :
                                        report.severity === 'High' ? 'bg-warning/10 border-warning text-warning' :
                                            report.severity === 'Medium' ? 'bg-primary/10 border-primary text-primary' :
                                                'bg-success/10 border-success text-success'
                                    }`}>
                                    {report.severity}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-md border ${report.status === 'Resolved' ? 'bg-success/10 border-success text-success' :
                                        'bg-white/10 border-white/20 text-gray-300'
                                    }`}>
                                    {report.status}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
