import Image from 'next/image';
import { DownloadNote, ViewNote, ReviewsNote } from '@/app/ui/notes/buttons';
import { fetchFilteredNotes } from '@/app/lib/notes/noteFetch';
import { getIconByExtension } from '@/app/lib/utils';

export default async function NotesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const notes = await fetchFilteredNotes(query, currentPage);

  return (
    <div className="min-h-full mt-6 flow-root">
      <div className="inline-block min-w-full bg-gray-600 align-middle">
        <div className="bg-gray-50 p-2 md:pt-0">
          { /* Per mobile */ }
          <div className="md:hidden">
            {notes?.map((note) => (
              <div
                key={note.id}
                className="mb-2 w-full rounded-md bg-white p-4"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="mb-2 flex items-center">
                      <Image
                        src={getIconByExtension(note.fileurl)}
                        className="mr-2 rounded-full"
                        width={28}
                        height={28}
                        alt={`${note.title}`}
                      />
                      <p>{note.title}</p>
                    </div>
                    <p className="text-sm text-gray-500">{note.subject}</p>
                  </div>
                  <span className='text-xl'>{note.title}</span>
                </div>
                <div className="flex w-full items-center justify-between pt-4">
                  <div>
                    <p className="text-xl font-medium">
                      {note.subject}
                    </p>
                    <p>{note.tags}</p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <ViewNote noteurl={note.fileurl} />
                    <DownloadNote noteurl={note.fileurl} />
                    <ReviewsNote noteId={note.id} rating={note.rating!}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
          { /* ------------ */ }

          { /* Per desktop */ }
          <table className="hidden w-[90%] mx-auto text-gray-900 md:table">
            <thead className="rounded-lg bg-gray-100 text-left text-2xl font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  File e titolo
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Tags
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Corso
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Data
                </th>
                <th scope="col" className="relative py-3 pl-6 pr-3">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {notes?.map((note) => (
                <tr
                  key={note.id}
                  className="w-full border-b py-3 text-xl last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                        <Image
                        src={getIconByExtension(note.fileurl)}
                        className='mr-4'
                        width={38}
                        height={38}
                        alt={`${note.title}`}
                      />
                      <p className='font-semibold'>{note.title}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {note.tags?.join(', ')}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {note.subject}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {new Date(note.date).toLocaleDateString()}                  
                  </td>
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex justify-end items-center gap-3">
                        <ViewNote noteurl={note.fileurl} />
                        <DownloadNote noteurl={note.fileurl} />
                        <ReviewsNote noteId={note.id} rating={note.rating!}/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
