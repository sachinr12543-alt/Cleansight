"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MdCameraAlt, MdLocationOn } from "react-icons/md";
import { FiSend } from "react-icons/fi";

const CATEGORIES = [
    "Garbage pile",
    "Overflowing bin",
    "Construction debris",
    "Drain blockage",
    "Dead animal",
];

const SEVERITIES = ["Low", "Medium", "High", "Critical"];

export default function WasteReportForm() {
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

    const handleGPSCapture = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (error) => console.error("GPS Error", error)
            );
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // TODO: implement actual Firebase Storage & Firestore upload
        setTimeout(() => {
            setLoading(false);
            alert("Report Submitted Successfully (MOCK)");
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-glass border border-glassBorder p-6 rounded-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <MdCameraAlt className="text-9xl text-primary" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-6 relative z-10 text-primary">Report an Issue</h2>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Waste Category</label>
                    <select required className="w-full bg-[#1A1A24] border border-glassBorder text-white p-3 rounded-xl focus:outline-none focus:border-primary transition-colors">
                        <option value="">Select Category</option>
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Severity Level</label>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {SEVERITIES.map(s => (
                            <label key={s} className="cursor-pointer">
                                <input type="radio" name="severity" value={s} required className="peer sr-only" />
                                <div className="text-center py-2 px-3 rounded-xl border border-glassBorder text-sm text-gray-400 hover:text-white hover:border-white transition-all peer-checked:bg-primary/20 peer-checked:border-primary peer-checked:text-primary peer-checked:shadow-[0_0_10px_rgba(212,175,55,0.2)]">
                                    {s}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Location & Image</label>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={handleGPSCapture}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-colors ${location ? 'border-success text-success bg-success/10' : 'border-glassBorder text-gray-400 hover:text-primary hover:border-primary bg-[#1A1A24]'}`}
                        >
                            <MdLocationOn /> {location ? "GPS Captured" : "Auto-Capture GPS"}
                        </button>
                        <button
                            type="button"
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-glassBorder text-gray-400 hover:text-primary hover:border-primary bg-[#1A1A24] transition-colors"
                        >
                            <MdCameraAlt /> Upload Photo
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading || !location}
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-yellow-500 text-black font-bold py-4 rounded-xl shadow-glow-gold transition-all disabled:opacity-50 disabled:shadow-none"
                >
                    {loading ? "Submitting..." : <><FiSend /> Submit Report</>}
                </button>
            </form>
        </motion.div>
    );
}
