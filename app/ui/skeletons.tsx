import { Eye, Download } from 'lucide-react';
import Image from 'next/image';

export function NotesTableSkeleton() {
  return (
    <div className="flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <div className="md:hidden">
            <NotesMobileSkeleton />
            <NotesMobileSkeleton />
            <NotesMobileSkeleton />
            <NotesMobileSkeleton />
            <NotesMobileSkeleton />
            <NotesMobileSkeleton />
          </div>
          <table className="hidden w-[90%] mx-auto text-gray-900 md:table">
            <thead className="rounded-lg bg-gray-100 text-left text-2xl font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  File e titolo
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Descrizione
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
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function NotesMobileSkeleton() {
  return (
    <div className="mb-2 w-full rounded-md bg-white p-4">
      <div className="flex items-center justify-between border-b border-gray-100 pb-8">
        <div className="flex items-center">
          <div className="mr-2 h-8 w-8 rounded-full bg-gray-100"></div>
          <div className="h-6 w-16 rounded bg-gray-100"></div>
        </div>
        <div className="h-6 w-16 rounded bg-gray-100"></div>
      </div>
      <div className="flex w-full items-center justify-between pt-4">
        <div>
          <div className="h-6 w-16 rounded bg-gray-100"></div>
          <div className="mt-2 h-6 w-24 rounded bg-gray-100"></div>
        </div>
        <div className="flex justify-end gap-2">
          <div className="h-10 w-10 rounded bg-gray-100"></div>
          <div className="h-10 w-10 rounded bg-gray-100"></div>
        </div>
      </div>
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <tr className="w-full border-b py-3 text-xl last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg">
      <td className="whitespace-nowrap py-3 pl-6 pr-3">
        { /* Doc e titolo */ }
        <div className="flex items-center gap-3">
            <Image
            width={48}
            height={48}
            className='mr-6'
            src='/icons/file.svg'
            alt='File'
          />
          <p className="h-6 w-48 rounded bg-gray-100"></p>
        </div>
      </td>
      { /* Descrizione */ }
      <td className="whitespace-nowrap px-3 py-3">
        <div className="h-6 w-140 rounded bg-gray-100"></div>
      </td>
      { /* Corso */ }
      <td className="whitespace-nowrap px-3 py-3">
        <div className="h-6 w-16 rounded bg-gray-100"></div>
      </td>
      { /* Data */ }
      <td className="whitespace-nowrap px-3 py-3 ml-2">
        <div className="h-6 w-32 rounded bg-gray-100"></div>
      </td>
      { /* Azioni */ }
      <td className="whitespace-nowrap py-3 pl-6 pr-3">
        <div className="flex justify-end items-center gap-3">
          <div className="h-[38px] w-[38px] rounded bg-gray-100"></div>
          <div className="h-[38px] w-[38px] rounded bg-gray-100"></div>
          <div className="h-[38px] w-34 rounded bg-gray-100"></div>
        </div>
      </td>
    </tr>
  );
}

export function MapSkeleton() {
  // Skeleton per la colonna sinistra (lista stanze)
  const skeletonCards = Array(6).fill(null);

  return (
    <div className="flex h-screen w-full bg-gray-50 animate-pulse">
      {/* Colonna sinistra */}
      <div className="w-2/5 p-4 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <div className="h-10 w-2/3 bg-gray-300 rounded"></div> {/* search input placeholder */}
          <div className="h-10 w-20 bg-gray-300 rounded"></div> {/* create button placeholder */}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          {skeletonCards.map((_, i) => (
            <div key={i} className="h-48 bg-gray-300 rounded-lg"></div>
          ))}
        </div>
      </div>

      {/* Colonna destra */}
      <div className="w-3/5 p-4 flex items-center justify-center">
        <div className="h-full w-full bg-gray-300 rounded animate-pulse"></div> {/* placeholder mappa */}
      </div>
    </div>
  );
}
