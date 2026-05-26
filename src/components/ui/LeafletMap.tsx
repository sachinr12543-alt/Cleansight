"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default Leaflet icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const INITIAL_REPORTS = [
    { id: "1", lat: 9.9252, lng: 78.1198, severity: "Critical", title: "Drain Blockage", status: "Open", date: "Oct 24, 2026" },
    { id: "2", lat: 9.9320, lng: 78.1150, severity: "High", title: "Construction Debris", status: "Pending", date: "Oct 24, 2026" },
    { id: "3", lat: 9.9180, lng: 78.1250, severity: "Medium", title: "Garbage Pile", status: "In Progress", date: "Oct 23, 2026" },
    { id: "4", lat: 9.9280, lng: 78.1350, severity: "Low", title: "Bin Overflow", status: "Open", date: "Oct 22, 2026" },
    // Adding extra points to demonstrate clustering
    { id: "5", lat: 9.9255, lng: 78.1200, severity: "High", title: "Pothole", status: "Reported", date: "Oct 24, 2026" },
    { id: "6", lat: 9.9248, lng: 78.1192, severity: "Low", title: "Streetlight Out", status: "Resolved", date: "Oct 20, 2026" },
];

export default function LeafletMap() {
    const [reports, setReports] = useState(INITIAL_REPORTS);
    const [filter, setFilter] = useState("All");

    // Real-time polling simulation
    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate minor location shifts and re-rendering to demonstrate real-time data push
            setReports((prev) =>
                prev.map(r => ({
                    ...r,
                    // Slightly jitter coordinates to show it's updating
                    lat: r.lat + (Math.random() - 0.5) * 0.0001,
                    lng: r.lng + (Math.random() - 0.5) * 0.0001
                }))
            );
        }, 10000); // 10 seconds

        return () => clearInterval(interval);
    }, []);

    const filteredReports = filter === "All" ? reports : reports.filter(r => r.severity === filter);

    const getSeverityColor = (sev: string) => {
        switch (sev) {
            case "Critical": return "#EF4444"; // Red
            case "High": return "#F97316";     // Orange
            case "Medium": return "#EAB308";   // Yellow
            case "Low": return "#22C55E";      // Green
            default: return "#6B7280";
        }
    };

    const createCustomIcon = (severity: string) => {
        const color = getSeverityColor(severity);

        // CSS classes for smooth fade animation on update
        return L.divIcon({
            className: "custom-marker-wrapper animate-in fade-in duration-700",
            iconSize: [24, 24],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12],
            html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color}"></div>`
        });
    };

    return (
        <div className="w-full h-[500px] sm:h-[600px] rounded-2xl overflow-hidden shadow-lg relative">
            <MapContainer
                center={[9.9252, 78.1198]} // Madurai coordinates
                zoom={14}
                style={{ height: "100%", width: "100%", zIndex: 10 }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MarkerClusterGroup
                    chunkedLoading
                    maxClusterRadius={40}
                >
                    {filteredReports.map((report) => (
                        <Marker
                            key={`${report.id}-${report.lat}`} // Key includes coords to trigger animation on update
                            position={[report.lat, report.lng]}
                            icon={createCustomIcon(report.severity)}
                        >
                            <Popup className="custom-popup">
                                <div className="p-1 min-w-[200px]">
                                    <h3 className="font-bold text-gray-900 text-base mb-1">{report.title}</h3>
                                    <div className="flex justify-between items-center mt-2 border-t pt-2 border-gray-100">
                                        <span className="text-xs text-gray-500">Severity</span>
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full`}
                                            style={{ backgroundColor: `${getSeverityColor(report.severity)}20`, color: getSeverityColor(report.severity) }}>
                                            {report.severity}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="text-xs text-gray-500">Status</span>
                                        <span className="text-xs text-gray-700 font-medium">{report.status}</span>
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="text-xs text-gray-500">Date</span>
                                        <span className="text-xs text-gray-700">{report.date}</span>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MarkerClusterGroup>
            </MapContainer>

            {/* Filter Dropdown */}
            <div className="absolute top-4 right-4 z-[400]">
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-800 text-sm font-medium rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                    <option value="All">All Severity</option>
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                    <option value="Critical">Critical Issues</option>
                </select>
            </div>

            {/* Legend */}
            <div className="absolute bottom-6 right-2 sm:right-6 z-[400] bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100 min-w-[150px]">
                <h4 className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wider border-b pb-1">Legend</h4>
                <div className="space-y-2">
                    {[
                        { label: "Critical", color: "#EF4444" },
                        { label: "High", color: "#F97316" },
                        { label: "Medium", color: "#EAB308" },
                        { label: "Low", color: "#22C55E" }
                    ].map(item => (
                        <div key={item.label} className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }}></span>
                            <span className="text-xs text-gray-600 font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                .custom-popup .leaflet-popup-content-wrapper {
                    border-radius: 12px;
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
                }
                .custom-popup .leaflet-popup-tip {
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
                }
                .custom-popup {
                    margin-bottom: 20px;
                }
            `}</style>
        </div>
    );
}
