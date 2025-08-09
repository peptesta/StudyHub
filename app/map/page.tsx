import 'leaflet/dist/leaflet.css';

import Map from '@/app/ui/leafletmapwrapper'
import { fetchStudyRooms } from '@/app/lib/studyrooms/fetch';


export default async function DashboardWithMap() {

    const studyRooms = await fetchStudyRooms();

    const coords = { lat: 40.851774, lng: 14.268124 }; // Coordinate di Napoli

    return (
        <div className="h-screen bg-gray-50 flex">
            <Map coords={coords} studyRooms={studyRooms}/>
        </div>
    );
}
