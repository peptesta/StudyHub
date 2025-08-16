"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function ImageGallery(props:{ images: string[] }) {

  const { images } = props;
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  if (!images || images.length === 0) {
    return <p className="text-gray-500">Nessuna immagine disponibile</p>;
  }

  return (
    <div className="relative">
      {/* Immagine */}
      <Image
        width={1024}
        height={1024}
        src={images[currentIndex]}
        alt={`Immagine ${currentIndex + 1}`}
        className="w-full h-156 object-cover"
      />

        <div>
            {/* Freccia sinistra */}
            <button
                onClick={prevImage}
                className="absolute top-1/2 -translate-y-1/2 left-2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full"
            >
                <ChevronLeft size={24} />
            </button>
        </div>
      

        <div className="flex justify-end">
            {/* Freccia destra */}
            <button
                onClick={nextImage}
                className="absolute top-1/2 -translate-y-1/2 right-2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full"
            >
                <ChevronRight size={24} />
            </button>
        </div>
      

      {/* Indicatori */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 bg-black/40 px-3 py-1 rounded-full">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? "bg-blue-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
