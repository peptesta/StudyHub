'use client';

import { NoteRaw } from '@/app/lib/definitions';
import { updateNote } from '@/app/lib/notes/actions';
export default function EditNoteForm({ note }: { note: NoteRaw }) {

    const updateNotesWithId = updateNote.bind(null, note.id);

    return (
        <form action={updateNotesWithId} className="max-w-xl mx-auto p-6 bg-white rounded-md shadow">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Modifica Nota</h2>

            <label className="block mb-2 text-gray-700">Titolo</label>
            <input
                type="text"
                name="title"
                defaultValue={note.title}
                className="w-full mb-4 text-gray-400 p-2 border rounded"
                required
            />

            <label className="block mb-2 text-gray-700">Descrizione</label>
            <textarea
            name="content"
            defaultValue={note.description}
            rows={5}
            className="w-full min-h-24 mb-4 text-gray-400 p-2 border rounded"
            required
            />

            <label className="block mb-2 text-gray-700">Materia</label>
            <input
            type="text"
            name="subject"
            defaultValue={note.subject}
            className="w-full mb-4 text-gray-400 p-2 border rounded"
            required
            />

            <div className="flex justify-between">
            <button
                type="button"
                onClick={() => window.history.back()}
                className="text-gray-600 hover:underline"
            >
                Annulla
            </button>

            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                Salva modifiche
            </button>
            </div>
        </form>
    );
}
