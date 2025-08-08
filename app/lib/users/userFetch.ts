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

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function getUser(id: string) {
    try {
        const data = await sql`
            SELECT * FROM users
            WHERE id = ${id}
        `;
        return data[0];
    } catch (error) {
        console.error('Error fetching user by id:', error);
        throw new Error('Failed to fetch user by id');
    }
}