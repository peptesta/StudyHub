'use client';

import Link from 'next/link';
import { UploadIcon, FileTextIcon, BookIcon, PencilIcon } from 'lucide-react';
import { createNote } from '@/app/lib/notes/actions';

export default function NoteForm(props: { authorId: string }) {

  const { authorId } = props;
  
  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white rounded-lg shadow-md p-6">
      <form action={createNote}>
        <div className="rounded-md">

          {/* Nascondo l'authorid */}
          <input type="hidden" name="authorId" value={authorId!} />
          
          {/* Titolo */}
          <div className="mb-4">
            <label htmlFor="title" className="mb-2 block text-3xl text-gray-600 font-medium">
              Titolo
            </label>
            <div className="relative mt-2">
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Inserisci il titolo"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-lg placeholder:text-gray-400 text-gray-600"
              />
              <FileTextIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          {/* Corso */}
          <div className="mb-4">
            <label htmlFor="subject" className="mb-2 block text-xl text-gray-600 font-medium">
              Corso
            </label>
            <div className="relative mt-2">
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Inserisci il nome del corso"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-md placeholder:text-gray-400 text-gray-600"
              />
              <BookIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          {/* Descrizione */}
          <div className="mb-4">
            <label htmlFor="description" className="mb-2 block text-xl text-gray-600 font-medium">
              Descrizione
            </label>
            <div className="relative mt-2">
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Scrivi una descrizione..."
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 pr-2 text-md placeholder:text-gray-400 text-gray-600 min-h-24 max-h-48"
              />
              <PencilIcon className="absolute left-3 top-4 h-[18px] w-[18px] text-gray-500" />
            </div>
          </div>

          {/* File */}
          <div className="mb-4">
            <label htmlFor="file" className="mb-2 block text-xl text-gray-600 font-medium">
              Carica file PDF
            </label>
            <div className="relative mt-2">
              <input
                id="file"
                name="file"
                type="file"
                accept=".pdf,.doc,.docx,.odt,.txt,.rtf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"                multiple={false} // permette solo un file
                className="block w-full rounded-md border border-gray-200 py-2 pl-3 text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
              />
              <UploadIcon className="absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
            </div>
          </div>

        </div>

        {/* Bottoni */}
        <div className="mt-6 flex justify-end gap-4">
          <Link
            href="/notes"
            className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          >
            Annulla
          </Link>
          <button
            type="submit"
            className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-medium"
          >
            Crea Nota
          </button>
        </div>
      </form>
    </div>
  );
}
