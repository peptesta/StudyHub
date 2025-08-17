'use client';

import dynamic from "next/dynamic";
import { StudyRoomRaw } from "../lib/definitions";

// Dynamically import LeafletMap to avoid SSR issues with Leaflet
const Map = dynamic(() => import('./leafletmap'), {
  ssr: false,
});

export default function LeafletMapWrapper({
  studyRooms,
  selectedRoom,
}: {
  studyRooms: StudyRoomRaw[];
  selectedRoom: StudyRoomRaw | null
}) {
  return <Map studyRooms={studyRooms} selectedRoom={selectedRoom}/>;
}