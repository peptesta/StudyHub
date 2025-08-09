'use client';

import dynamic from "next/dynamic";
import { StudyRoomRaw } from "../lib/definitions";

// Dynamically import LeafletMap to avoid SSR issues with Leaflet
const Map = dynamic(() => import('./leafletmap'), {
  ssr: false,
});

export default function LeafletMapWrapper({
  coords,
  studyRooms,
}: {
  coords: { lat: number; lng: number };
  studyRooms: StudyRoomRaw[];
}) {
  return <Map coords={coords} studyRooms={studyRooms} />;
}