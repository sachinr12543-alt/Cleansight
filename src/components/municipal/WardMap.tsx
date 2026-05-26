"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default marker icons in Leaflet
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon.src,
    iconRetinaUrl: markerIcon2x.src,
    shadowUrl: markerShadow.src,
})

type Props = {
    reports: any[]
    setSelectedWard: (ward: string) => void
}

export default function WardMap({ reports, setSelectedWard }: Props) {
    return (
        <div className="h-[400px] rounded-xl overflow-hidden border border-yellow-500 shadow-lg shadow-yellow-500/20 relative z-0">
            <MapContainer
                center={[9.9252, 78.1198]} // Madurai
                zoom={13}
                className="h-full w-full z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {reports.map((report, index) => {
                    // Fallback coordinate generation for hardcoded data that lacks lat/lng
                    const lat = report.lat || 9.9252 + (Math.random() - 0.5) * 0.05
                    const lng = report.lng || 78.1198 + (Math.random() - 0.5) * 0.05

                    return (
                        <Marker
                            key={report.id || index}
                            position={[lat, lng]}
                        >
                            <Popup className="custom-popup">
                                <div className="p-1 min-w-[150px]">
                                    <h4 className="font-bold text-gray-900 mb-1">{report.area || 'Unknown Area'}</h4>
                                    <p className="text-sm text-gray-600 mb-2">{report.issue}</p>

                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`px-2 py-0.5 text-xs rounded font-medium ${report.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                                                report.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                                                    report.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-blue-100 text-blue-700'
                                            }`}>
                                            {report.severity}
                                        </span>
                                        <span className="text-xs text-gray-400 font-medium">Ward {report.ward}</span>
                                    </div>

                                    <button
                                        onClick={() => setSelectedWard(report.ward)}
                                        className="w-full py-1.5 bg-yellow-500 hover:bg-yellow-600 text-black text-sm font-semibold rounded transition"
                                    >
                                        View Ward Reports
                                    </button>
                                </div>
                            </Popup>
                        </Marker>
                    )
                })}
            </MapContainer>
        </div>
    )
}
