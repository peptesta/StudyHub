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

export async function fetchAnswersByQuestionId(questionId: string): Promise<Answer[]> {
  // fetch risposte da db
  return [];
}