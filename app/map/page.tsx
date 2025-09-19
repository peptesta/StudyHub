import 'leaflet/dist/leaflet.css';

import { fetchSavedStudyRoomsWithCoords, fetchStudyRoomsByCoord } from '@/app/lib/studyrooms/fetch';
import { Suspense } from 'react';
import { MapSkeleton } from '../ui/skeletons';
import MapSidebarWrapper from '../ui/studyrooms/mapsidebarwrapper';
import { auth } from '@/auth';
import { getUser } from '../lib/users/userFetch';
import { StudyRoomRaw } from '../lib/definitions';
import { redirect } from 'next/navigation';

export default async function DashboardWithMap(props: {
    searchParams?: Promise<{
        query?: string;
        saved?: boolean;
    }>;
}) {

    const session = await auth();

    const searchParams = await props.searchParams;
    const query = searchParams?.query || 'Napoli'; // Default query if not provided
    const saved = searchParams?.saved || false;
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

    if(!session?.user){
        if(saved) redirect('/map')
    }else{
        if(session?.user.id){
            const user = await getUser(session?.user?.id)
            return(
                <div className="h-screen bg-gray-50 flex">
                    <Suspense fallback={<MapSkeleton/>}>
                        <MapSidebarWrapper studyrooms={studyRooms} userId={session.user.id}/>
                    </Suspense>
                </div>
            )
        }
    }

    return (
        <div className="h-screen bg-gray-50 flex">
            <Suspense fallback={<MapSkeleton/>}>
                <MapSidebarWrapper studyrooms={studyRooms} userId={null}/>
            </Suspense>
        </div>
    );
}
