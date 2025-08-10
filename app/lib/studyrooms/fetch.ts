import postgres from 'postgres';
import { 
    StudyRoom,
    StudyRoomRaw,
    Review 
} from '../definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchStudyRoomsByCoord(coords: { lat: number; lng: number }): Promise<StudyRoomRaw[]> {
  const latMin = coords.lat - 0.1;
  const latMax = coords.lat + 0.1;
  const lngMin = coords.lng - 0.1;
  const lngMax = coords.lng + 0.1;

  const studyRoomsRaw: StudyRoomRaw[] = await sql`
    SELECT * FROM studyrooms
    WHERE lat BETWEEN ${latMin} AND ${latMax}
    AND lng BETWEEN ${lngMin} AND ${lngMax}
  `;

  return studyRoomsRaw;
}

export async function fecthStudyRoomById(id: string) : Promise<StudyRoomRaw | null> {
    const studyRoomRaw: StudyRoomRaw[] = await sql`
        SELECT * FROM studyrooms WHERE id = ${id};
    `;

    if (studyRoomRaw.length === 0) {
        return null;
    }

    return studyRoomRaw[0] as StudyRoomRaw;
}

export async function fetchStudyRooms(): Promise<StudyRoomRaw[]> {
    const studyRoomsRaw: StudyRoomRaw[] = await sql`
        SELECT * FROM studyrooms;
    `;

    return studyRoomsRaw;
}

export async function fetchStudyRoomsByRaw(): Promise<StudyRoom[]> {
    const studyRoomsRaw: StudyRoomRaw[] = await fetchStudyRooms();

    const studyRooms: StudyRoom[] = [];
    for (const room of studyRoomsRaw) {
        const reviews: Review[] = await sql`
            SELECT * FROM reviews WHERE studyroomId = ${room.id};
        `;
        studyRooms.push({
            ...room,
            reviews: reviews
        });
    }
    
    return studyRooms;
}