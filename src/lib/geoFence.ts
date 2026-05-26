// lib/geoFence.ts
// Handles coordinate to ward assignment using basic point-in-polygon logic

export interface Coordinate {
    lat: number;
    lng: number;
}

// Simple Ray-Casting algorithm to check if a point is inside a polygon
function pointInPolygon(point: Coordinate, polygon: Coordinate[]) {
    let isInside = false;
    let j = polygon.length - 1;
    for (let i = 0; i < polygon.length; i++) {
        if (
            (polygon[i].lat < point.lat && polygon[j].lat >= point.lat ||
                polygon[j].lat < point.lat && polygon[i].lat >= point.lat) &&
            (polygon[i].lng <= point.lng || polygon[j].lng <= point.lng)
        ) {
            if (polygon[i].lng + (point.lat - polygon[i].lat) / (polygon[j].lat - polygon[i].lat) * (polygon[j].lng - polygon[i].lng) < point.lng) {
                isInside = !isInside;
            }
        }
        j = i;
    }
    return isInside;
}

// In a real app, this would be loaded from a GeoJSON file
// For this architecture proof, we return a mock ward block if parsing fails
export const getWardByCoordinate = async (coord: Coordinate): Promise<string | null> => {
    try {
        // Example: fetch('/data/madurai_wards.geojson')
        // and iterate through features using pointInPolygon

        // Mock simulation
        if (coord.lat > 9.9 && coord.lng > 78.1) {
            return "W-14"; // Meenakshi Zone
        }

        return "W-22"; // Default fallback
    } catch (error) {
        console.error("GeoFencing Error:", error);
        return "W-01";
    }
};
