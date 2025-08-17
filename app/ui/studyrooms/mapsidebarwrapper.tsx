// MapSidebarWrapper.tsx (client component)
'use client';
import { useState } from 'react';
import Map from '../leafletmapwrapper';
import Sidebar from '../studyrooms/mapsidebar';
import { StudyRoomRaw } from '@/app/lib/definitions';

export default function MapSidebarWrapper({ studyRooms }: { studyRooms: StudyRoomRaw[] }) {
  const [selectedRoom, setSelectedRoom] = useState<StudyRoomRaw | null>(null);

  return (
    <>
      <Map studyRooms={studyRooms} selectedRoom={selectedRoom} />
      <Sidebar studyRooms={studyRooms} onSelectRoom={setSelectedRoom} selectedRoom={selectedRoom} />
    </>
  );
}
