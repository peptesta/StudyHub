import Link from 'next/link'
import { DownloadIcon, 
         EyeIcon, 
         StarHalfIcon, 
         StarIcon,
         PlusIcon,
         PencilIcon,
         TrashIcon } 
        from 'lucide-react';

import { deleteNote } from '@/app/lib/notes/actions';
import { supabase } from '@/app/lib/supabase';
import { extractFilePathFromPublicUrl } from '@/app/lib/utils';


export async function DownloadNote({ noteurl }: { noteurl: string }) {

  const filePath = extractFilePathFromPublicUrl(noteurl);
  console.log('File path:', filePath);

  if (!filePath) {
    console.error('File path is null or undefined, aborting signed URL creation');
    return;
  }

  const { data, error } = await supabase
  .storage
  .from('notes')
  .createSignedUrl(filePath, 60, {
    download: true,
  });

  return (
    <a
      href={data?.signedUrl || noteurl} 
      className="rounded-md border h-[50%] p-2 hover:bg-gray-100 inline-flex items-center"
    >
      <DownloadIcon className="w-5" />
    </a>
  );
}

export async function ViewNote({ noteurl }:{ noteurl : string}) {
    return(
        <Link
            href={noteurl}
            target='_blank'
            className="rounded-md border h-[50%] p-2 hover:bg-gray-100"
            >
            <EyeIcon className="w-5" />
        </Link>
    );
}

export async function ReviewsNote({ noteId, rating }: { noteId: string; rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <Link
      href={`/notes/${noteId}/reviews`}
      className="flex items-center gap-1 rounded-md border h-[50%] p-2 hover:bg-gray-100"
    >
      {[...Array(fullStars)].map((_, i) => (
        <StarIcon key={`full-${i}`} className="text-yellow-400 fill-yellow-400 w-5 h-5" />
      ))}
      {hasHalfStar && (
        <StarHalfIcon className="text-yellow-400 fill-yellow-400 w-5 h-5" />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <StarIcon key={`empty-${i}`} className="text-gray-300 w-5 h-5" />
      ))}
    </Link>
  );
}

export function CreateNote() {
  return (
    <Link
      href={`/notes/create`}
      className="flex h-12 items-center rounded-lg bg-blue-600 px-4 py-4 text-md font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Crea nota</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
}

export function UpdateNote({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/notes/${id}/edit`}
      className="rounded-md border p-2 hover:bg-gray-100"
    >
      <PencilIcon className="w-5" />
    </Link>
  );
}

export function DeleteNote({ id }: { id: string }) {
  const deleteNoteWithId = deleteNote.bind(null, id);
 
  return (
    <form action={deleteNoteWithId}>
      <button type="submit" className="rounded-md border p-2 hover:bg-gray-100">
        <span className="sr-only">Cancella</span>
        <TrashIcon className="w-4" />
      </button>
    </form>
  );
}