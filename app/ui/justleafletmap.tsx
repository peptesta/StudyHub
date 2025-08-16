'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

export default function LeafletMap({
  coords,
}: {
  coords: { lat: number; lng: number };
}) {

  // Icona standard
  const defaultIcon = new L.Icon({
    iconUrl: '/icons/marker.png',
    iconRetinaUrl: '/icons/marker.png',
    iconSize: [30, 40],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: '',
  });

  return (
    <div className="w-full h-full relative overflow-hidden">
    <MapContainer
        center={[coords.lat, coords.lng]}
        zoom={16}
        className="absolute inset-0" // riempie il padre al 100% senza sforare
    >
        <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[coords.lat, coords.lng]} icon={defaultIcon}/>
    </MapContainer>
    </div>


  );
}
