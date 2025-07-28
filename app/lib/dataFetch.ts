import postgres from 'postgres';
import { 
    User, 
    Note, 
    Quiz, 
    Question, 
    Answer, 
    Review, 
    TutoringOffer, 
    TutoringRequest,
} from './definitions';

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