'use client';

import { Review } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ReviewCard from "../reviewcard";

export default function ReviewViewer(props: { id: string; rating: number; reviews: Review[] }) {
  const { rating, reviews, id } = props;
  const itemsPerPage = 4; // 2 per colonna × 2 colonne


  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = getTotalPages();
  const [currentReviews, setCurrentReviews] = useState(reviews.slice(0,itemsPerPage))

  function getTotalPages(): number {
    if (reviews.length === 0) return 0;
    return Math.ceil(reviews.length / 4); // 4 recensioni per pagina
  }

  function renderReviews() {
    if (totalPages === 0) {
      return (
        <div className="flex justify-center font-bold text-3xl text-black p-16">
          <p>Nessuna recensione trovata...</p>
        </div>
      );
    }    

    return (
      <div className="flex gap-4">
        <div className="grid grid-cols-2 gap-4 flex-1">
          {currentReviews.map((review) => (
            <div key={review.id} className="p-8">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center w-full">
        <aside className="flex items-center gap-2">
          <Image src="/logo.png" width={64} height={64} alt="icona recensioni" />
          <h1 className="font-semibold text-black text-3xl">Recensioni {`${rating}/5`}</h1>
        </aside>

        <aside className="">
          <Link
            href={`/studyrooms/${id}/edit/addReview`}
            className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition"
          >
            Aggiungi recensione
          </Link>
        </aside>
      </div>
      {renderReviews()}
    </div>
  );
}
