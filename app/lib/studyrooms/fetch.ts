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

  return studyRoomsRaw === undefined ? [] : studyRoomsRaw;
}

export async function fecthStudyRoomById(id: string) : Promise<StudyRoomRaw | null> {
    const studyRoomRaw: StudyRoomRaw[] = await sql`
        SELECT * FROM studyrooms WHERE id = ${id};
    `;

    if (studyRoomRaw.length === 0) {
        return null;
    }

    return {
        ...studyRoomRaw[0],
        features: typeof studyRoomRaw[0].features === "string"
          ? JSON.parse(studyRoomRaw[0].features)
          : studyRoomRaw[0].features
    } as StudyRoomRaw;
}

export async function fetchStudyRoomByRaw(room: StudyRoomRaw): Promise<StudyRoom | null> {

    const reviews = await sql<Review[]>`
        SELECT *
        FROM reviews
        WHERE studyroomId = ${room.id}
    `;
    
    return {
        ...room,
        location: room.location ?? "",
        reviews
    };
}


export async function fetchSavedStudyRoomsId(userId: string): Promise<string[]> {
  const result = await sql<{ studyroomid: string }[]>`
    SELECT studyroomId
    FROM user_saved_studyrooms
    WHERE userId = ${userId}
  `;

  // Postgres converte automaticamente i nomi in lowercase se non usi le virgolette
  return result.map(row => row.studyroomid);
}

export async function fetchSavedStudyRooms(userId: string): Promise<StudyRoomRaw[] | []> {
  // Prendi gli ID salvati
  const studyroomsid = await fetchSavedStudyRoomsId(userId);

  if (studyroomsid.length === 0) return [];

  // Per ogni ID, recupera la studyroom e mettila in un array
  const savedRooms: StudyRoomRaw[] = await Promise.all(
    studyroomsid.map(async (studyroomid) => {
      const result = await sql<StudyRoomRaw[]>`
        SELECT *
        FROM studyrooms
        WHERE id = ${studyroomid}
      `;
      return result[0]; // prende il primo record, perché id è unico
    })
  );

  return savedRooms;
}

export async function fetchSavedStudyRoomsWithCoords(userId: string, lat: number, lng: number): Promise<StudyRoomRaw[] | []> {
    const studyroomsid = await fetchSavedStudyRoomsId(userId);

    if (studyroomsid.length === 0) return [];

    const latMin = lat - 0.1;
    const latMax = lat + 0.1;
    const lngMin = lng - 0.1;
    const lngMax = lng + 0.1;

    const savedRooms: StudyRoomRaw[] = await Promise.all(
    studyroomsid.map(async (studyroomid) => {
        const result = await sql<StudyRoomRaw[]>`
        SELECT *
        FROM studyrooms
        WHERE lat BETWEEN ${latMin} AND ${latMax} AND
        lng BETWEEN ${lngMin} AND ${lngMax} AND
        id = ${studyroomid}

        `;
        return result[0]; // prende il primo record, perché id è unico
    })
    );

    return savedRooms;
}