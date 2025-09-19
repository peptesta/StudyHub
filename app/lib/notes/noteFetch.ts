import postgres from 'postgres';
import { 
    Note,
    NoteRaw, 
    Review, 
} from '../definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchLatestNotes() {
    try {
        const data = await sql<Note[]>`
            SELECT * FROM notes
            ORDER BY date DESC
            LIMIT 10
        `;
        return data;
    } catch (error) {
        console.error('Error fetching notes:', error);
        throw new Error('Failed to fetch notes');
    }
}

export async function fetchNoteById(id: string){
    try {
        const data = await sql`
            SELECT * FROM notes
            WHERE id = ${id}
        `;
        if (data.length === 0) {
            throw new Error('Note not found');
        }
        return data[0] as NoteRaw;
    } catch (error) {
        console.error('Error fetching note by ID:', error);
        throw new Error('Failed to fetch note by ID');
    }
}

export async function getNoteByRaw(raw: NoteRaw): Promise<Note> {
  const reviews = await fetchReviewsOfNoteId(raw.id);
  return {
    ...raw,
    reviews,
  };
}

const ITEMS_PER_PAGE = 5;
export async function fetchNotesPages(query: string) {
    try {
        const data = await sql`
            SELECT COUNT(*) as count FROM notes
            WHERE title ILIKE ${`%${query}%`}
        `;
        return Math.ceil(data[0].count / ITEMS_PER_PAGE) === 0 ? 1 : Math.ceil(data[0].count / ITEMS_PER_PAGE); 
    } catch (error) {
        console.error('Error fetching notes pages:', error);
        throw new Error('Failed to fetch notes pages');
    }
}

export async function fetchReviewsOfNoteId(noteId: string): Promise<Review[]> {
  try{
    const data = await sql<Review[]>`
      SELECT * FROM reviews
      WHERE note_id = ${noteId}
    `;
    return data;
  } catch (error) {
    console.error('Error fetching reviews by note ID:', error);
    throw new Error('Failed to fetch reviews by note ID');
  }
}

export async function fetchFilteredNotes(
    query: string,
    currentPage: number,
) {
    const offset = (currentPage - 1) * ITEMS_PER_PAGE;

    try{
        const notes = await sql<Note[]>`
            SELECT *
            FROM notes
            WHERE
                title ILIKE ${`%${query}%`} OR
                subject ILIKE ${`%${query}%`} OR
                ${`%${query}%`} = ANY(tags) 
            ORDER BY date DESC
            LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset} 
        `;
        
        return notes;
    } catch (error) {
        console.error("Error fetching filtered notes: ", error);
        throw new Error('Failed to fetch filtered notes');
    }
}

export async function fetchSavedNotesId(userId: string): Promise<string[] | []>{
    const result = await sql<{ notesid: string }[]>`
    SELECT noteId
    FROM user_saved_notes
    WHERE userId = ${userId}
  `;

  // Postgres converte automaticamente i nomi in lowercase se non usi le virgolette
  return result.map(row => row.notesid);
}

export async function fetchSavedNotes(userId: string): Promise<NoteRaw[] | []> {
  // Prendi gli ID salvati
  const notesid = await fetchSavedNotesId(userId);

  if (notesid.length === 0) return [];

  // Per ogni ID, recupera la studyroom e mettila in un array
  const savedNotes: NoteRaw[] = await Promise.all(
    notesid.map(async (noteid) => {
      const result = await sql<NoteRaw[]>`
        SELECT *
        FROM studyrooms
        WHERE id = ${noteid}
      `;
      return result[0]; // prende il primo record, perché id è unico
    })
  );

  return savedNotes;
}
