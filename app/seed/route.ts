'use server';

import bcrypt from 'bcryptjs';
import postgres from 'postgres';
import { 
    users, 
    notes, 
    quizzes, 
    questions, 
    answers, 
    reviews, 
    studyrooms, 
    tutoringOffers, 
    tutoringRequests, 
    reviewsStudyroom as studyroomreviews, 
    savedRooms
} from '../lib/placeholder-data';

import { supabase } from '../lib/supabase';
import { signOut } from '@/auth';

// This file seeds the database with initial data for users, appunti, quiz, domande, risposte, recensioni, tutoringOffers, and tutoringRequests.
// If false it will just create the tables and not insert any data.
// If true it will create the tables and insert the data as well.
const inProduction = false;

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function seedUsers() {
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

    await sql`
    CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) NOT NULL,
        surname VARCHAR(100) NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        university VARCHAR(100) NOT NULL,
        faculty VARCHAR(100) NOT NULL,
        bio TEXT,
        img TEXT,
        courses TEXT[],
        joinedAt TIMESTAMP WITH TIME ZONE DEFAULT now(),        
        UNIQUE (email)
    );
    `;

    if(inProduction){ return }

    const insertedUsers = await Promise.all(
    users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return sql`
        INSERT INTO users 
            (id, name, surname, email, 
            password, university, faculty, 
            bio, img, courses)
        VALUES (
            ${user.id}, ${user.name}, ${user.surname}, ${user.email},
            ${hashedPassword}, ${user.university}, ${user.faculty}, 
            ${user.bio}, ${user.img}, ${user.courses}
        )
        ON CONFLICT (id) DO NOTHING;
        `;
    })
    );

    return insertedUsers;
}

async function seedNotes() {
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

    await sql`
    CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        authorId UUID REFERENCES users(id) ON DELETE SET NULL,
        title VARCHAR(100) NOT NULL,
        subject VARCHAR(100) NOT NULL,
        tags TEXT[],
        interaction INTEGER DEFAULT 0,
        fileurl TEXT NOT NULL,
        rating REAL NOT NULL DEFAULT 0,
        date TIMESTAMP WITH TIME ZONE DEFAULT now()
    );
    `;

    if(inProduction){ return }

    const insertedNotes = await Promise.all(
    notes.map((note) => sql`
        INSERT INTO notes 
            (id, authorId, title, subject, tags, interaction, 
            fileurl, rating, date)
        VALUES (
            ${note.id}, ${note.authorId}, ${note.title}, ${note.subject}, ${note.tags}, ${note.interaction}, 
            ${note.fileurl}, ${note.rating}, ${note.date})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedNotes;
}

async function seedQuizzes() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

    await sql`
    CREATE TABLE IF NOT EXISTS quizzes (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        authorId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL
    );
    `;

    const insertedQuizzes = await Promise.all(
    quizzes.map((quiz) => sql`
        INSERT INTO quizzes (id, authorId, title, description)
        VALUES (${quiz.id}, ${quiz.authorId}, ${quiz.title}, ${quiz.description})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedQuizzes;
}

async function seedQuestions() {
    await sql`
    CREATE TABLE IF NOT EXISTS questions (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        quizId UUID NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
        text TEXT NOT NULL
    );
    `;

    const insertedQuestions = await Promise.all(
    questions.map((q) => sql`
        INSERT INTO questions (id, quizId, text)
        VALUES (${q.id}, ${q.quizId}, ${q.text})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedQuestions;
}

async function seedAnswers() {
    await sql`
    CREATE TABLE IF NOT EXISTS answers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        questionId UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
        text TEXT NOT NULL,
        correct BOOLEAN NOT NULL DEFAULT false
    );
    `;

    const insertedAnswers = await Promise.all(
    answers.map((a) => sql`
        INSERT INTO answers (id, questionId, text, correct)
        VALUES (${a.id}, ${a.questionId}, ${a.text}, ${a.correct})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedAnswers;
}

async function seedReviews() {
    await sql`
    CREATE TABLE IF NOT EXISTS reviews (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        noteId UUID REFERENCES notes(id),
        quizId UUID REFERENCES quizzes(id),
        studyroomId UUID REFERENCES studyrooms(id),
        docente VARCHAR(100),
        authorId UUID NOT NULL REFERENCES users(id),
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT
    );
    `;

    const insertedReviews = await Promise.all([
    ...reviews.map((r) => sql`
        INSERT INTO reviews (id, noteId, authorId, rating, comment)
        VALUES (${r.id}, ${r.noteId}, ${r.authorId}, ${r.rating}, ${r.comment})
        ON CONFLICT (id) DO NOTHING;
    `),

    ...studyroomreviews.map((r) => sql`
        INSERT INTO reviews (id, studyroomId, authorId, rating, comment)
        VALUES (${r.id}, ${r.studyroomId}, ${r.authorId}, ${r.rating}, ${r.comment})
        ON CONFLICT (id) DO NOTHING;
    `)
    ]);


    return insertedReviews;
}

async function seedStudyRooms() {

    await sql`
    CREATE TABLE IF NOT EXISTS studyrooms (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        authorId UUID REFERENCES users(id) NOT NULL,
        name VARCHAR(100) NOT NULL,
        location TEXT NOT NULL,
        lat FLOAT NOT NULL,
        lng FLOAT NOT NULL,
        img TEXT[],
        rating FLOAT NOT NULL DEFAULT 0,
        features JSONB NOT NULL DEFAULT '{}'::jsonb,
        date TIMESTAMP WITH TIME ZONE DEFAULT now()
    );
    `;

    const insertedStudyRooms = await Promise.all(
        studyrooms.map((s) => sql`
            INSERT INTO studyrooms (id, authorId, name, location, lat, lng, img, rating, features, date)
            VALUES (${s.id}, ${s.authorId}, ${s.name}, ${s.location}, ${s.lat}, ${s.lng}, ${s.img}, ${s.rating}, ${JSON.stringify(s.features)}, ${s.date})
            ON CONFLICT (id) DO NOTHING;
        `)
    );

    return insertedStudyRooms;
}

async function seedSavingsTables(){
    await sql`
    CREATE TABLE IF NOT EXISTS user_saved_notes (
        userId UUID REFERENCES users(id) ON DELETE CASCADE,
        noteId UUID REFERENCES notes(id) ON DELETE CASCADE,
        PRIMARY KEY (userId, noteId)
    );
    `;

    await sql`
    CREATE TABLE IF NOT EXISTS user_saved_studyrooms (
        userId UUID REFERENCES users(id) ON DELETE CASCADE,
        studyroomId UUID REFERENCES studyrooms(id) ON DELETE CASCADE,
        PRIMARY KEY (userId, studyroomId)
    );
    `;

    const insertedSaves = await Promise.all(
        savedRooms.map((s) => sql`
            INSERT INTO user_saved_studyrooms (userId, studyroomId)
            VALUES (${s.userId}, ${s.studyroomId}) 
        `)
    );

    return insertedSaves;
}

async function seedTutoringOffers() {
    await sql`
    CREATE TABLE IF NOT EXISTS tutoring_offers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        tutorId UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        course VARCHAR(100) NOT NULL,
        description TEXT,
        availability TEXT
    );
    `;

    const insertedTutoringOffers = await Promise.all(
    tutoringOffers.map((o) => sql`
        INSERT INTO tutoring_offers (id, tutorId, course, description, availability)
        VALUES (${o.id}, ${o.tutorId}, ${o.course}, ${o.description}, ${o.availability})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedTutoringOffers;
}

async function seedTutoringRequests() {
    await sql`
    CREATE TABLE IF NOT EXISTS tutoring_requests (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        offerId UUID NOT NULL REFERENCES tutoring_offers(id) ON DELETE CASCADE,
        studentId UUID NOT NULL REFERENCES users(id),
        description TEXT,
        state TEXT NOT NULL CHECK (state IN ('attesa', 'accettata', 'rifiutata')) DEFAULT 'attesa'
    );
    `;

    const insertedTutoringRequests = await Promise.all(
    tutoringRequests.map((r) => sql`
        INSERT INTO tutoring_requests (id, offerId, studentId, description)
        VALUES (${r.id}, ${r.offerId}, ${r.studentId}, ${r.description})
        ON CONFLICT (id) DO NOTHING;
    `)
    );

    return insertedTutoringRequests;
}

async function resetDatabase() {
  await sql`DROP TABLE IF EXISTS 
    studyrooms,
    tutoring_requests,
    tutoring_offers,
    reviews,
    answers,
    questions,
    quizzes,
    notes,
    users
    CASCADE;`;

    await clearStorage('notes');
    await clearStorage('profilepics');
    await clearStorage('studyrooms');
}

export async function GET() {
    try {
        // Sign out any existing user to avoid conflicts
        //await signOut({ redirectTo: '/' });
        await resetDatabase();
        await seedUsers();
        await seedNotes();
        await seedQuizzes();
        await seedQuestions();
        await seedAnswers();
        await seedStudyRooms();
        //await seedSavingsTables();
        await seedTutoringOffers();
        await seedTutoringRequests();
        await seedReviews();  //Per ultimo necessariamente


        return Response.json({ message: 'Database seeded successfully' });
    } catch (error) {
        return Response.json({ error }, { status: 500 });
    }
}

async function clearStorage(bucketName: string) {
  // Lista tutti i file nel bucket
  const { data: files, error } = await supabase.storage
    .from(bucketName)
    .list('', { limit: 1000, offset: 0 }); // lista tutti i file (modifica limit se tanti file)

  if (error) {
    console.error('Errore nel listare i file:', error);
    return;
  }

  if (!files || files.length === 0) {
    console.log('Nessun file da cancellare.');
    return;
  }

  // Rimuovi tutti i file
  const { error: deleteError } = await supabase.storage
    .from(bucketName)
    .remove(files.map(f => f.name));

  if (deleteError) {
    console.error('Errore nel cancellare i file:', deleteError);
  } else {
    console.log(`Cancellati ${files.length} file dal bucket ${bucketName}.`);
  }
}