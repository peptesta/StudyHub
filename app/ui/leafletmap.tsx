'use client';

import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { StudyRoomRaw } from '../lib/definitions';
import { StudyRoomCard } from './studyrooms/studyroomcard';
import SearchStudyRoom from './studyrooms/searchstudyroom';
import { CreateStudyRoom } from './studyrooms/buttons';
import Features from './studyrooms/features';


export default function LeafletMap({
  studyRooms,
}: {
  studyRooms: StudyRoomRaw[];
}) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  // Icona standard
  const defaultIcon = new L.Icon({
    iconUrl: '/icons/marker.png',
    iconRetinaUrl: '/icons/marker.png',
    iconSize: [30, 40],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: '',
  });

  // Icona selezionata (esempio: marker rosso)
  const selectedIcon = new L.Icon({
    iconUrl: '/icons/marker-selected.png',
    iconRetinaUrl: '/icons/marker-selected.png',
    iconSize: [30, 40],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: '',
  });

  // Componente per centrare la mappa sulla stanza selezionata
  function MapCenterer({ position }: { position: [number, number] }) {
    const map = useMap();
    useEffect(() => {
      if (position) {
        map.flyTo(position, 15, { duration: 1 });
      }
    }, [position, map]);
    return null;
  }

  const selectedRoom = studyRooms.find((r) => r.id === selectedRoomId);

  const coordsMedie: { lat: number; lng: number } = {
    lat: studyRooms.reduce((sum, room) => sum + room.lat, 0) / studyRooms.length,
    lng: studyRooms.reduce((sum, room) => sum + room.lng, 0) / studyRooms.length,
  };

  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Colonna sinistra */}
      <div className="w-2/5 p-4 overflow-auto">
        <div className='flex items-center justify-between mb-4'>
          <SearchStudyRoom placeholder="Cerca per città..." />
          <CreateStudyRoom />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {studyRooms.map((room) => (
            <div key={room.id} onClick={() => setSelectedRoomId(room.id)} className="cursor-pointer">
              <StudyRoomCard room={room}/>
            </div>
          ))}
        </div>
      </div>

      {/* Colonna destra */}
      <div className="w-3/5">
        <MapContainer
          center={[coordsMedie.lat, coordsMedie.lng]}
          zoom={15}
          style={{ height: '100vh', width: '100%' }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapCenterer position={[coordsMedie.lat, coordsMedie.lng]} />

          {selectedRoom && <MapCenterer position={[selectedRoom.lat, selectedRoom.lng]} />}

          {studyRooms.map((room) => (
            <Marker
              key={room.id}
              position={[room.lat, room.lng]}
              icon={room.id === selectedRoomId ? selectedIcon : defaultIcon}
            >
              <Popup>
                <div className="text-sm">
                  <strong>{room.name}</strong>
                  <br />
                  <Features features={room.features}/>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
