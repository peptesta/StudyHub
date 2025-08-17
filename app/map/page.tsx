import 'leaflet/dist/leaflet.css';

import Map from '@/app/ui/leafletmapwrapper'
import { fetchStudyRoomsByCoord } from '@/app/lib/studyrooms/fetch';
import { Suspense } from 'react';
import { MapSkeleton } from '../ui/skeletons';
import Sidebar from "@/app/ui/studyrooms/mapsidebar"
import MapSidebarWrapper from '../ui/studyrooms/mapsidebarwrapper';

export default async function DashboardWithMap(props: {
    searchParams?: Promise<{
        query?: string;
    }>;
}) {

    const searchParams = await props.searchParams;
    const query = searchParams?.query || 'Napoli'; // Default query if not provided
    let coords = { lat: 40.851774, lng: 14.268124 }; // Coordinate di Napoli


    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      query
    )}&format=json&limit=1`;

    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error('Failed to fetch coordinates');
        }
        const data = await res.json();

        if (data.length === 0) {
            throw new Error('No coordinates found for the given query');
        }
        coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }; // Prendi le coordinate del primo risultato
        //console.log(`Coordinates for "${query}":`, coords);
        
    } catch (error) {
        console.error('Error fetching coordinates:', error);
        return <div>Error fetching coordinates</div>;
    }

    const studyRooms = await fetchStudyRoomsByCoord(coords);

    return (
        <div className="h-screen bg-gray-50 flex">
            <Suspense fallback={<MapSkeleton/>}>
                <MapSidebarWrapper studyRooms={studyRooms}/>
            </Suspense>
        </div>
    );
}
