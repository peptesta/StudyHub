'use client';

import { useActionState } from 'react';
import { register } from '../lib/auth-action';
import Image from 'next/image';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RegisterForm() {
  const [errorMessage, formAction, isPending] = useActionState<string | undefined, FormData>(
    register,
    undefined
  );

  const router = useRouter();

  useEffect(() => {
    if (isPending) {
      router.push('/home');
    }
  }, [errorMessage, isPending, router]);

  return (
    <form
      action={formAction}
      className="space-y-4 bg-white text-black p-6 rounded shadow-md"
    >
      <h1 className="text-2xl font-semibold mb-4">Registrazione</h1>

      { /* Nascondo il campo descrizione per ora */ }
      <input type="hidden" name="bio" value="Nessuna bio" />

      {/* Upload immagine profilo */}
      <div className="flex items-center gap-3">
        <Image alt="foto profilo" src="/user/no_img.png" width={48} height={48} className="rounded-full" />
        <input
          type="file"
          name="img"
          accept="image/*"
          className="text-sm text-gray-700 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-900 file:text-white hover:file:bg-blue-700"
        />
      </div>

      {/* Dati personali */}
      <div className="flex items-center gap-2">
        <Image alt="utente" src="/user/no_img.png" width={32} height={32} />
        <input
          type="text"
          name="name"
          placeholder="Nome"
          className="border p-2 w-full rounded text-black"
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <Image alt="utente" src="/user/no_img.png" width={32} height={32} />
        <input
          type="text"
          name="surname"
          placeholder="Cognome"
          className="border p-2 w-full rounded text-black"
          required
        />
      </div>

      {/* Dati account */}
      <div className="flex items-center gap-2">
        <Image alt="email" src="/icons/email.png" width={32} height={32} />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 w-full rounded text-black"
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <Image alt="password" src="/icons/password.png" width={32} height={32} />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 w-full rounded text-black"
          required
        />
      </div>

      {/* Università */}
      <div className="flex items-center gap-2">
        <Image alt="università" src="/icons/universita.png" width={32} height={32} />
        <select
          name="university"
          className="border p-2 w-full rounded text-black"
          required
        >
          <option value="">Seleziona Università</option>
          <option value="unimi">Università degli Studi di Milano</option>
          <option value="unibo">Università di Bologna</option>
          <option value="uniroma1">Sapienza Università di Roma</option>
          <option value="unipd">Università di Padova</option>
          <option value="altro">Altro</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Image alt="facoltà" src="/icons/facolta.png" width={32} height={32} />
        <input
          type="text"
          name="faculty"
          placeholder="Facoltà"
          className="border p-2 w-full rounded text-black"
          required
        />
      </div>

      {/* Pulsante invio */}
      <button
        type="submit"
        className="bg-blue-900 text-white p-2 rounded w-full"
        disabled={isPending}
      >
        {isPending ? 'Registrazione in corso...' : 'Registrati'}
      </button>

      {/* Messaggio di errore */}
      {errorMessage && <p className="text-red-600 mt-2">{errorMessage}</p>}
    </form>
  );
}
