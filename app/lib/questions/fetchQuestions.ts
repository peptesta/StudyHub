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
} from '../definitions';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchQuestionsByQuizId(quizId: string): Promise<Question[]> {
  // fetch domande da db
  return [];
}