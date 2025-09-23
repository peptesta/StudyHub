'use server'

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
import { supabase } from '@/app/lib/supabase';
import { features } from 'process';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

const StudyRoomFeaturesSchema = z.object({
    wifi: z.boolean(),
    printers: z.boolean(),
    tableQuality: z.number().min(1).max(5).optional(),
    chairQuality: z.number().min(1).max(5).optional(),
    outlets: z.boolean(),
    quietness: z.number().min(1).max(5).optional(),
    capacity: z.string(),
    closeToBars: z.boolean(),
    closeToWC: z.boolean(),
    vendingmachine: z.boolean(),
    AC: z.boolean(),
    windows: z.boolean(),
    pmr: z.boolean(),
    whiteboard: z.boolean(),
});

const FormSchema = z.object({
  id: z.string(),
  authorId:z.string(),
  name: z.string(),
  description: z.string(),
  location: z.string(),
  lat: z.string().transform((val) => Number(val)),
  lng: z.string().transform((val) => Number(val)),
  features: StudyRoomFeaturesSchema.optional()
});

const CreateStudyRoom = FormSchema.omit({ id: true });

export async function createStudyRoom(formData: FormData) {
    const { authorId, name, location, lat, lng, features } = CreateStudyRoom.parse({
        authorId : formData.get('authorId'),
        name: formData.get('name'),
        description: formData.get('description'),
        location: formData.get('location'),
        lat: formData.get('lat'),
        lng: formData.get('lng'),
        features: {
            wifi: formData.get('wifi') === 'true',
            printers: formData.get('printers') === 'true',
            tableQuality: Number(formData.get('tableQuality') || 1),
            chairQuality: Number(formData.get('chairQuality') || 1),
            outlets: formData.get('outlets') === 'true',
            quietness: Number(formData.get('quietness') || 1),
            capacity: formData.get('capacity') || '10',
            closeToBars: formData.get('closeToBars') === 'true',
            closeToWC: formData.get('closeToWC') === 'true',
            vendingmachine: formData.get('vendingmachine') === 'true',
            AC: formData.get('AC') === 'true',
            windows: formData.get('windows') === 'true',
            pmr: formData.get('pmr') === 'true',
            whiteboard: formData.get('whiteboard') === 'true',
        }
    });
    
    const files = formData.getAll('img') as File[];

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
        INSERT INTO studyrooms (name, authorId, location, lat, lng, img, features)
        VALUES (${name}, ${authorId}, ${location || ''}, ${lat}, ${lng}, ${imgUrls}, ${JSON.stringify(features)})
    `;

    console.log('Studio room created:', name);
    console.log('Features:', features);
    console.log('Images:', imgUrls);
    console.log('Location:', location, lat, lng);
    
    revalidatePath('/map');
    redirect('/map');
}
