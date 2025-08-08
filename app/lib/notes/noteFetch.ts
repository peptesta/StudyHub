import postgres from 'postgres';
import { 
    User, 
    Note,
    NoteRaw, 
    Quiz, 
    Question, 
    Answer, 
    Review, 
    TutoringOffer, 
    TutoringRequest,
} from '../definitions';

import { supabase } from '../supabase';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchLatestNotes() {
    try {
        const data = await sql<Note[]>`
            SELECT * FROM notes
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
        return Math.ceil(data[0].count / ITEMS_PER_PAGE); 
    } catch (error) {
        console.error('Error fetching notes pages:', error);
        throw new Error('Failed to fetch notes pages');
    }
}

export async function fetchNotesPerSubject(subject: string) {
    try {
        const data = await sql<Note[]>`
            SELECT * FROM notes
            WHERE subject = ${subject}
            ORDER BY created_at DESC
            LIMIT 10
        `;
        return data;
    } catch (error) {
        console.error('Error fetching notes by subject:', error);
        throw new Error('Failed to fetch notes by subject');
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
                description ILIKE ${`%${query}%`} OR
                date ILIKE ${`%${query}%`}
            ORDER BY date DESC
            LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset} 
        `;
        
        return notes;
    } catch (error) {
        console.error("Error fetching filtered notes: ", error);
        throw new Error('Failed to fetch filtered notes');
    }
}
