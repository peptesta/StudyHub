'use server'

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
import { supabase } from '@/app/lib/supabase';

 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
const FormSchema = z.object({
  id: z.string(),
  authorId: z.string(),
  title: z.string(),
  description: z.string(),
  subject: z.string(),
  date: z.string(),
});

const CreateNote = FormSchema.omit({ id: true, date: true })
 
export async function createNote(formData: FormData) {
  const { authorId, title, description, subject } = CreateNote.parse({
    authorId: formData.get('authorId'),
    title: formData.get('title'),
    description: formData.get('description'),
    subject: formData.get('subject'),
  });

  const file = formData.get('file') as File;

  if (!file) {
    throw new Error('Nessun file caricato');
  }

  // Imposta la data corrente come data della nota
  const date = new Date().toISOString().split('T')[0];

  // Carica il file su Supabase
  const fileName = `${Date.now()}-${file.name}`;

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('notes')
    .upload(fileName, file)

  if (uploadError || !uploadData) {
    console.error(uploadError);
    throw new Error('Errore durante il caricamento del file');
  }

  // Ottieni la URL pubblica del file
  const { data: publicData } = supabase.storage
    .from('notes')
    .getPublicUrl(uploadData.path);

  const fileurl = publicData.publicUrl;

  const { data, error } = await supabase
  .storage
  .from('studyroom')
  .createSignedUrl(fileurl, 60, {
  });

  // Salva la nota nel database
  await sql`
    INSERT INTO notes (authorId, title, description, subject, fileurl, date)
    VALUES (${authorId}, ${title}, ${description}, ${subject}, ${data?.signedUrl || ''}, ${date})
  `;

  revalidatePath('/notes');
  redirect('/notes');
}


const UpdateNote = FormSchema.omit({ id: true, date: true});

export async function updateNote(id: string, formData: FormData) {
  const { title, description, subject } = UpdateNote.parse({
    title: formData.get('title'),
    description: formData.get('description'),
    subject: formData.get('subject'),
  });

  const date = new Date().toISOString().split('T')[0];
  
  await sql`
    UPDATE notes
    SET title = ${title}, description = ${description}, subject = ${subject}, date = ${date}
    WHERE id = ${id}
  `;
 
  revalidatePath('/notes');
  redirect('/notes');
}

export async function deleteNote(id: string) {
  await sql`DELETE FROM notes WHERE id = ${id}`;
  revalidatePath('/notes');
}
