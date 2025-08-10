'use server'

import { date, z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
import { supabase } from '@/app/lib/supabase';
import { extractFilePathFromPublicUrl } from '../utils';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const FormSchema = z.object({
  id: z.string(),
  authorId:z.string(),
  name: z.string(),
  description: z.string(),
  capacity: z.string(),
  location: z.string(),
  lat: z.string().transform((val) => Number(val)),
  lng: z.string().transform((val) => Number(val)),
  date: z.string(),
});

const CreateStudyRoom = FormSchema.omit({ id: true, date: true });

export async function createStudyRoom(formData: FormData) {
    const { authorId, name, description, capacity, location, lat, lng } = CreateStudyRoom.parse({
        authorId : formData.get('authorId'),
        name: formData.get('name'),
        description: formData.get('description'),
        capacity: formData.get('capacity'),
        location: formData.get('location'),
        lat: formData.get('lat'),
        lng: formData.get('lng'),
    });
    
    const date = new Date().toISOString().split('T')[0];

    const files = formData.getAll('img') as File[];
    console.log

    // Aspetta che tutte le immagini siano caricate e ottieni gli URL
    const imgUrls = await Promise.all(files.map(async (file) => {
        const fileName = `${Date.now()}-${file.name}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('studyrooms')
            .upload(fileName, file);

        if (uploadError || !uploadData) {
            console.error(uploadError);
            throw new Error('Errore durante il caricamento del file');
        }

        const { data: publicData } = await supabase.storage
            .from('studyrooms')
            .getPublicUrl(uploadData.path);        

        return publicData.publicUrl;
    }));

    // Ora inserisci nel database con tutti gli URL disponibili
    await sql`
        INSERT INTO studyrooms (name, authorId, description, capacity, location, lat, lng, img, date)
        VALUES (${name}, ${authorId}, ${description || ''}, ${capacity}, ${location || ''}, ${lat}, ${lng}, ${imgUrls}, ${date})
    `;
    
    revalidatePath('/map');
    redirect('/map');
}
