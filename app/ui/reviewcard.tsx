import React from "react";
import { Review } from "@/app/lib/definitions"; // importa il tipo Review dal tuo file

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="border rounded-xl shadow-sm p-4 bg-white flex flex-col gap-2">
      {/* Header */}
      <div className="flex justify-between items-center">
        <span className="font-semibold text-2xl text-gray-800">
          {review.docente ?? ""}
        </span>
        <span className="text-yellow-500">
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </span>
      </div>

      {/* Commento */}
      {review.comment && (
        <p className="text-gray-600 text-sm">{review.comment}</p>
      )}

      {/* Footer */}
      <div className="text-xs text-gray-400">
        ID autore: {review.authorId}
      </div>
    </div>
  );
}
