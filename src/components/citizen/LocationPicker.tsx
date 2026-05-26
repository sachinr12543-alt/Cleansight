"use client"

import { useEffect, useState } from "react"
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents,
    useMap,
} from "react-leaflet"

import L from "leaflet"

// ✅ Fix Leaflet marker issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
})

interface LocationPickerProps {
    onSelect: (location: {
        lat: number
        lng: number
    }) => void
}

interface Position {
    lat: number
    lng: number
}

// ✅ Move map automatically
function FlyToLocation({
    position,
}: {
    position: Position
}) {
    const map = useMap()

    useEffect(() => {
        map.flyTo([position.lat, position.lng], 16, {
            duration: 1.5,
        })
    }, [position, map])

    return null
}

export function LocationPicker({
    onSelect,
}: LocationPickerProps) {

    const [position, setPosition] =
        useState<Position | null>(null)

    const [loading, setLoading] =
        useState(true)

    // ✅ Fetch live GPS location
    useEffect(() => {

        navigator.geolocation.getCurrentPosition(
            (pos) => {

                const currentLocation = {
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                }

                setPosition(currentLocation)

                // ✅ ONLY SEND PLAIN JSON
                onSelect(currentLocation)

                setLoading(false)
            },

            (error) => {
                console.error(
                    "Geolocation Error:",
                    error
                )

                setLoading(false)
            },

            {
                enableHighAccuracy: true,
                timeout: 10000,
            }
        )
    }, [onSelect])

    // ✅ Click to select new location
    function LocationMarker() {

        useMapEvents({
            click(e) {

                // ✅ CLEAN OBJECT ONLY
                const selectedLocation = {
                    lat: e.latlng.lat,
                    lng: e.latlng.lng,
                }

                setPosition(selectedLocation)

                onSelect(selectedLocation)
            },
        })

        if (!position) return null

        return (
            <Marker
                position={[
                    position.lat,
                    position.lng,
                ]}
            >
                <Popup>
                    Selected Report Location
                </Popup>
            </Marker>
        )
    }

    if (loading) {
        return (
            <div className="h-36 rounded-xl bg-[#050508]/80 border border-white/5 flex items-center justify-center text-slate-400 font-mono text-[9px] uppercase tracking-widest">
                Fetching live location...
            </div>
        )
    }

    return (
        <div className="space-y-2">

            {/* COORDINATES */}
            {position && (
                <div className="text-[8px] text-emerald-400 font-bold font-mono uppercase tracking-wider">
                    Latitude:
                    {" "}
                    {position.lat.toFixed(5)}
                    {" | "}
                    Longitude:
                    {" "}
                    {position.lng.toFixed(5)}
                </div>
            )}

            {/* MAP */}
            <MapContainer
                center={
                    position
                        ? [
                            position.lat,
                            position.lng,
                        ]
                        : [9.9252, 78.1198]
                }
                zoom={15}
                scrollWheelZoom={true}
                className="h-36 w-full rounded-2xl border border-white/5 z-0"
            >

                {/* MAP TILES */}
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* MARKER */}
                <LocationMarker />

                {/* AUTO FLY */}
                {position && (
                    <FlyToLocation position={position} />
                )}

            </MapContainer>
        </div>
    )
}