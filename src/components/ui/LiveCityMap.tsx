"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import the map to avoid SSR issues with Leaflet
const LeafletMap = dynamic(() => import("./LeafletMap"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[500px] sm:h-[600px] rounded-2xl flex items-center justify-center bg-background border border-glassBorder shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
    )
});

export default function LiveCityMap() {
    return <LeafletMap />;
}
