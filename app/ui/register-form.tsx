'use client';

import { useState } from 'react';
import { useActionState } from 'react';
import { register } from '../lib/auth-action';
import Image from 'next/image';

export default function RegisterForm() {
  const [step, setStep] = useState(1);
  const totalSteps = 4; // aggiornato a 4 step

  const [errorMessage, formAction, isPending] = useActionState<string | undefined, FormData>(
    register,
    undefined
  );

  const stepsArray = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <form action={formAction} className="space-y-3 bg-white text-black p-6 rounded shadow-md">
      {/* Barra di progresso a step */}
      <div className="flex gap-2 mb-6">
        {stepsArray.map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 rounded transition-all duration-300 ${
              s <= step ? 'bg-blue-900' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Dati personali */}
      {step === 1 && (
        <aside className="h-48 p-4 rounded border border-gray-300">
          <h1 className="text-black text-2xl font-semibold mb-4">I tuoi dati personali</h1>

          <div className="flex items-center gap-2 mb-3">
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
        </aside>
      )}

      {/* Step 2: Dati account */}
      {step === 2 && (
        <aside className="h-48 p-4 rounded border border-gray-300">
          <h1 className="text-black text-2xl font-semibold mb-4">I dati del tuo account</h1>

          <div className="flex items-center gap-2 mb-3">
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
        </aside>
      )}

      {/* Step 3: Università */}
      {step === 3 && (
        <aside className="h-48 p-4 rounded border border-gray-300">
          <h1 className="text-black text-2xl font-semibold mb-4">La tua università</h1>

          <div className="flex items-center gap-2 mb-3">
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
        </aside>
      )}

      {/* Step 4: Immagine e descrizione */}
      {step === 4 && (
        <aside className="h-64 p-4 rounded border border-gray-300 flex flex-col gap-4">
          <h1 className="text-black text-2xl font-semibold mb-4">Carica la tua immagine e scrivi una descrizione</h1>

          <div className="flex flex-col items-center gap-2">
            <input
              type="file"
              name="img"
              accept="image/*"
              className="border p-2 w-full rounded text-black"
            />
          </div>

          <textarea
            name="description"
            placeholder="Scrivi una breve descrizione su di te"
            className="min-h-28 max-h-28 border p-2 w-full rounded text-black"
            rows={4}
          />
        </aside>
      )}

      {/* Pulsanti di navigazione */}
      <div className="flex justify-between mt-4">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="bg-gray-300 text-black p-2 rounded"
          >
            Indietro
          </button>
        )}

        {step < totalSteps ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="bg-blue-900 text-white p-2 rounded ml-auto"
          >
            Avanti
          </button>
        ) : (
          <button
            type="submit"
            className="bg-blue-900 text-white p-2 rounded w-full"
            disabled={isPending}
          >
            {isPending ? 'Registrazione in corso...' : 'Registrati'}
          </button>
        )}
      </div>

      {/* Messaggio di errore */}
      {errorMessage && <p className="text-red-600 mt-2">{errorMessage}</p>}
    </form>
  );
}
