// MapSidebarWrapper.tsx (client component)
'use client';
import { useState } from 'react';
import Map from '../leafletmapwrapper';
import Sidebar from '../studyrooms/mapsidebar';
import { StudyRoomRaw } from '@/app/lib/definitions';

export default function MapSidebarWrapper(props: {studyrooms: StudyRoomRaw[], userId: string | null}) {
  const [selectedRoom, setSelectedRoom] = useState<StudyRoomRaw | null>(null);
  const { studyrooms, userId } = props

  return (
    <>
      <Map studyRooms={studyrooms} selectedRoom={selectedRoom} />
      <Sidebar studyRooms={studyrooms} onSelectRoom={setSelectedRoom} selectedRoom={selectedRoom}/>
    </>
  );
}
