'use server'

import { date, z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
import { supabase } from '@/app/lib/supabase';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  capacity: z.number(),
  location: z.string(),
  lat: z.number(),
  lng: z.number(),
  date: z.string(),
});

const CreateStudyRoom = FormSchema.omit({ id: true, date: true });

export async function createStudyRoom(formData: FormData) {
    const { name, description, capacity, location, lat, lng } = CreateStudyRoom.parse({
        name: formData.get('name'),
        description: formData.get('description'),
        capacity: formData.get('capacity'),
        location: formData.get('location'),
        lat: formData.get('lat'),
        lng: formData.get('lng'),
    });
    
    // Imposta la data corrente come data della stanza di studio
    const date = new Date().toISOString().split('T')[0];

    const files = formData.getAll('img') as File[]; // array di file


    const imgUrls = await Promise.all(files.map(async (file) => {
        const fileName = `${Date.now()}-${file.name}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('studyrooms')
            .upload(fileName, file);
        if (uploadError || !uploadData) {
            throw new Error('Errore durante il caricamento del file');
        }
        const { data: publicData } = supabase.storage
            .from('studyrooms')
            .getPublicUrl(uploadData.path);
        return publicData.publicUrl;
    }));

    
    // Salva la stanza di studio nel database
    await sql`
        INSERT INTO studyrooms (name, description, capacity, location, lat, lng, img, date)
        VALUES (${name}, ${description || ''}, ${capacity}, ${location}, ${lat}, ${lng}, ${imgUrls}, ${date})
    `;
    
    revalidatePath('/map');
    redirect('/map');
}