'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { StudyRoomRaw } from '../lib/definitions';
import Features from './studyrooms/features';

export default function LeafletMap({ studyRooms, selectedRoom }: { studyRooms: StudyRoomRaw[] | [], selectedRoom: StudyRoomRaw | null }) {

  const defaultIcon = new L.Icon({
    iconUrl: '/icons/marker.png',
    iconRetinaUrl: '/icons/marker.png',
    iconSize: [30, 40],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: '',
  });

  const selectedIcon = new L.Icon({
    iconUrl: '/icons/marker-selected.png',
    iconRetinaUrl: '/icons/marker-selected.png',
    iconSize: [30, 40],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: '',
  });

  const coordsMedie = {
    lat: studyRooms.reduce((sum, room) => sum + room.lat, 0) / studyRooms.length,
    lng: studyRooms.reduce((sum, room) => sum + room.lng, 0) / studyRooms.length,
  };

  // Funzione per centrare la mappa con offset
  function MapShifter({ position }: { position: [number, number] | null }) {
    const map = useMap();

    useEffect(() => {
      // Se non ci sono stanze o la posizione è null, esci senza fare nulla
      if (!position || studyRooms.length === 0) return;

      const offset = studyRooms.length === 1 ? L.point(0, 0) : L.point(-200, 50);
      const targetPoint = map.latLngToContainerPoint(position as L.LatLngExpression);
      const shiftedPoint = targetPoint.add(offset);
      const shiftedLatLng = map.containerPointToLatLng(shiftedPoint);

      map.flyTo(shiftedLatLng, 15, { duration: 1 });
    }, [position, map]);

    return null;
  }

  // Controllo zoom personalizzato in alto a destra
  function ZoomControl() {
    const map = useMap();
    useEffect(() => {
      map.closePopup();
      const zoom = L.control.zoom({ position: 'topright' }).addTo(map);
      // Cleanup corretto: rimuove il controllo quando il componente si smonta
      return () => {
        zoom.remove();
      };
    }, [map]);
    return null;
  }

  function getZoom(){
    return 15;
  }

  return (
    <div className="h-full w-full z-1">
      <MapContainer
        center={
          studyRooms.length === 1
            ? [studyRooms[0].lat, studyRooms[0].lng]
            : [coordsMedie.lat, coordsMedie.lng]
        }        
        zoom={getZoom()}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
  
        <MapShifter position={selectedRoom ? [selectedRoom.lat, selectedRoom.lng] : [coordsMedie.lat, coordsMedie.lng]} />
        <ZoomControl />

        {studyRooms.map((room) => (
          <Marker
            key={room.id}
            position={[room.lat, room.lng]}
            icon={selectedRoom?.id === room.id ? selectedIcon : defaultIcon}
          >
            <Popup>
              <div className="text-sm">
                <strong>{room.name}</strong>
                <br />
                <Features features={room.features} />
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
