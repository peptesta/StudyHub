import postgres from 'postgres';
import { 
    User,
} from '../definitions';
import { fetchSavedStudyRooms } from '../studyrooms/fetch';
import { fetchSavedNotes } from '../notes/noteFetch';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function getUser(id: string): Promise<User> {
    try {
        const userRawArr = await sql`
            SELECT * FROM users
            WHERE id = ${id}
        `;

        if (!userRawArr || userRawArr.length === 0) {
            throw new Error('User not found');
        }

        const userRaw = userRawArr[0];

        const savedStudyrooms = await fetchSavedStudyRooms(id);
        const savedNotes = await fetchSavedNotes(id);

        const user: User = {
            id: userRaw.id,
            name: userRaw.name,
            surname: userRaw.surname,
            email: userRaw.email,
            university: userRaw.university,
            faculty: userRaw.faculty,
            img: userRaw.img,
            joinedAt: userRaw.joinedAt,
            password: userRaw.password,
            // Add all other required User properties here, mapping from userRaw as needed
            // Example:
            // createdAt: userRaw.created_at,
            // updatedAt: userRaw.updated_at,
            // ... (add other fields as required by the User type)
            savedNotes,
            savedStudyrooms
        };

        return user;
    } catch (error) {
        console.error('Error fetching user by id:', error);
        throw new Error('Failed to fetch user by id');
    }
}

export async function getUserFull(id: string): Promise<User> {
    try {
        const user = await getUser(id);

        if (!user) {
            throw new Error('User not found');
        }

        const savedStudyrooms = await fetchSavedStudyRooms(id);
        const savedNotes = await fetchSavedNotes(id);

        const userFull: User = {
            id: user.id,
            name: user.name,
            surname: user.surname,
            email: user.email,
            university: user.university,
            faculty: user.faculty,
            img: user.img,
            joinedAt: user.joinedAt,
            password: user.password,
            bio: user.bio,
            courses: user.courses,
            savedNotes,
            savedStudyrooms
        };

        return userFull;
    } catch (error) {
        console.error('Error fetching user by id:', error);
        throw new Error('Failed to fetch user by id');
    }
}