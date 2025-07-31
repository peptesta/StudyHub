import Link from 'next/link'
import { DownloadIcon, EyeIcon, StarHalfIcon, StarIcon, StarOff, StarOffIcon } from 'lucide-react';

export async function DownloadNote({ id }:{ id : string}) {
    return(
        <Link
            href={`/notes/${id}/edit`}
            className="rounded-md border h-[50%] p-2 hover:bg-gray-100"
            >
            <DownloadIcon className="w-5" />
        </Link>
    );
}

export async function ViewNote({ id }:{ id : string}) {
    return(
        <Link
            href={`/notes/${id}/view`}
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