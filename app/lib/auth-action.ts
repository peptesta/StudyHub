'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import bcrypt from 'bcryptjs';
import postgres from 'postgres';
import { supabase } from '@/app/lib/supabase';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
  
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    //console.log(formData)
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

export async function register(
  prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  const name = formData.get('name') as string;
  const surname = formData.get('surname') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const faculty = formData.get('faculty') as string;
  const university = formData.get('university') as string;
  const bio = formData.get('bio') as string | undefined;
  const file = formData.get('img') as File;

  console.log(formData)

  if (!email || !password || !name || !surname || !faculty || !file) {
    return 'All fields are required.';
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    // Carica il file su Supabase
    const fileName = `${Date.now()}-${file.name}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('profilepics')
      .upload(fileName, file);

    if (uploadError || !uploadData) {
      console.error(uploadError);
      throw new Error('Errore durante il caricamento del file');
    }

    // Ottieni la URL pubblica del file
    const { data: publicData } = supabase.storage
      .from('profilepics')
      .getPublicUrl(uploadData.path);

    const fileurl = publicData.publicUrl;

    await sql`
        INSERT INTO users (name, surname, email, password, university, faculty, bio, img)
        VALUES (${name}, ${surname}, ${email}, ${hashedPassword}, ${university}, ${faculty}, ${bio || ''}, ${fileurl})
      `;

    // Auto-login after registration
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    return undefined;
  } catch (error) {

    console.error(error);
    return 'Something went wrong. Please try again.';
  }
}