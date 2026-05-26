"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

type Props = {
    reports: any[]
    setSelectedWard: (ward: string) => void
}

export default function WardMap({ reports, setSelectedWard }: Props) {
    return (
        <div className="h-full w-full rounded-xl overflow-hidden">
            <MapContainer
                // @ts-ignore
                center={[9.9252, 78.1198]} // Madurai
                zoom={13}
                className="h-full w-full"
            >
                <TileLayer
                    attribution="&copy; OpenStreetMap"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {reports.map((report, index) => (
                    <Marker
                        key={index}
                        // @ts-ignore
                        position={[
                            9.9252 + Math.random() * 0.01,
                            78.1198 + Math.random() * 0.01,
                        ]}
                    >
                        <Popup>
                            <div>
                                <strong>{report.area}</strong>
                                <p>{report.issue}</p>
                                <button
                                    onClick={() => setSelectedWard(report.ward)}
                                    className="text-yellow-600 underline"
                                >
                                    View Ward Reports
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}
