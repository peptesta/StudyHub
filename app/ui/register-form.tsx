'use client';

import { MailIcon, LockIcon, UserIcon, GraduationCapIcon, UniversityIcon } from 'lucide-react';
import { useActionState } from 'react';
import { register } from '../lib/auth-action';
import Image from 'next/image';

export default function RegisterForm() {
  const [errorMessage, formAction, isPending] = useActionState<string | undefined, FormData>(
    register,
    undefined
  );

  return (
    <form action={formAction} className="space-y-3" encType="multipart/form-data">
      <div className="bg-white grid grid-cols-3">
      {/* I tuoi dati personali */}
      <aside className="col-span-1 h-32 p-4 border border-t-4 border-l-0 border-b-0 border-r-0">
        <h1 className="text-blue-900 text-2xl font-semibold mb-4">I tuoi dati personali</h1>

        <div className="flex items-center gap-2 mb-3">
          <Image
            alt='lebron'
            src='/user/no_img.png'
            width={32}
            height={32}
          />
          <input
            type="text"
            name="name"
            placeholder="Nome"
            className="border p-2 text-black w-full rounded"
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <Image
            alt='lebron'
            src='/user/no_img.png'
            width={32}
            height={32}
          />            
          <input
            type="text"
            name="surname"
            placeholder="Cognome"
            className="border p-2 text-black w-full rounded"
            required
          />
        </div>
      </aside>

      {/* I dati del tuo account */}
      <aside className="col-span-1 p-4 border border-t-4 border-l-0 border-b-0 border-r-0">
        <h1 className="text-blue-900 text-2xl font-semibold mb-4">I dati del tuo account</h1>

        <div className="flex items-center gap-2 mb-3">
          <Image
            alt='lebron'
            src='/icons/email.png'
            width={32}
            height={32}/>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <Image
            alt='lebron'
            src='/icons/password.png'
            width={32}
            height={32}/>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border p-2 w-full rounded"
            required
          />
        </div>
      </aside>

      {/* La tua università */}
      <aside className="col-span-1 p-4 border border-t-4 border-l-0 border-b-0 border-r-0">
        <h1 className="text-blue-900 text-2xl font-semibold mb-4">La tua università</h1>

        <div className="flex items-center gap-2 mb-3">
          <Image
            alt='lebron'
            src='/icons/universita.png'
            width={32}
            height={32}/>
          <select
            name="university"
            className="border p-2 text-black w-full rounded"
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
          <Image
            alt='lebron'
            src='/icons/facolta.png'
            width={32}
            height={32}/>
            <input
              type="text"
              name="faculty"
              placeholder="Facoltà"
              className="border p-2 text-black w-full rounded"
              required
            />
        </div>
      </aside>
        <div className="col-span-3 p-4">
          <button
            type="submit"
            className="w-full bg-blue-900 text-white p-2 rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
            disabled={isPending}
            >
            {isPending ? 'Registrazione in corso...' : 'Registrati'}
          </button>
        </div>
      </div>
    </form>
  );
}
