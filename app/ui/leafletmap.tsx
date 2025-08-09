'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { StudyRoomRaw } from '../lib/definitions';
import { StudyRoomCard } from './studyroomcard';

// Fix icone leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/images/marker-icon-2x.png',
  iconUrl: '/leaflet/images/marker-icon.png',
  shadowUrl: '/leaflet/images/marker-shadow.png',
});

export default function LeafletMap({
  coords,
  studyRooms,
}: {
  coords: { lat: number; lng: number };
  studyRooms: StudyRoomRaw[];
}) {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Colonna sinistra */}
      <div className="w-1/3 p-4 overflow-auto">
        <div className="grid grid-cols-2 gap-4">
          {studyRooms.map((room) => (
            <div key={room.id}>
              <StudyRoomCard room={room} />
            </div>
          ))}
        </div>
      </div>

      {/* Colonna destra */}
      <div className="w-2/3">
        <MapContainer
          center={[coords.lat, coords.lng]}
          zoom={13}
          style={{ height: '100vh', width: '100%' }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[coords.lat, coords.lng]}>
            <Popup>Qui siamo!</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
