import Link from 'next/link'
import { 
  PlusIcon,
  StarIcon,
  StarHalfIcon,
} from 'lucide-react';

import { supabase } from '@/app/lib/supabase';
import { extractFilePathFromPublicUrl } from '@/app/lib/utils';

export async function ViewStudyRoom({ noteurl }:{ noteurl : string}) {
    return(
        <Link
            href={noteurl}
            target='_blank'
            className="rounded-md border h-[50%] p-2 hover:bg-gray-100"
            >
        </Link>
    );
}

export function CreateStudyRoom() {
  return (
    <Link
      href={`/studyrooms/create`}
      className="flex h-12 items-center rounded-lg bg-blue-600 px-4 py-4 text-md font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Crea aula studio</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
}

export function ReviewsStudyRoom({ studyroomid, rating }: { studyroomid: string; rating: number }) {
  const fullStars = Math.floor(rating) || 0;
  const hasHalfStar = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <Link
      href={`/studyrooms/${studyroomid}/reviews`}
      className="flex items-center gap-1 rounded-md border h-[50%] p-2 bg-blue-900 hover:bg-blue-800 w-[7.25rem]" // larghezza fissa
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
