import { fecthStudyRoomById } from "@/app/lib/studyrooms/fetch";
import Image from "next/image";

export default async function Page(props: { params: Promise<{ id: string }> }) {

    const { id } = await props.params;
    const room = await fecthStudyRoomById(id);

    if(!room){
        <div>
            Aula non trovata...
        </div>
        return;
    }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
      {/* Gallery immagini anteprime */}
      {room.img && room.img.length > 0 && (
        <div className="flex space-x-4 overflow-x-auto mb-6">
          {room.img.map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-32 h-24 rounded overflow-hidden border border-gray-200"
            >
              <Image
                src={src}
                alt={`${room.name} image ${i + 1}`}
                width={128}
                height={96}
                className="object-cover"
                unoptimized={true} // se usi URL esterni
              />
            </div>
          ))}
        </div>
      )}

      {/* Dettagli stanza */}
      <h1 className="text-2xl font-semibold mb-4">{room.name}</h1>
      {room.location && (
        <p className="mb-4 text-gray-700">{room.location}</p>
      )}

      <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-gray-800">
        <div>
          <span className="font-semibold">Capacità:</span> {room.capacity}
        </div>
        <div>
          <span className="font-semibold">Posizione:</span> {room.location}
        </div>
        <div>
          <span className="font-semibold">Valutazione:</span> {room.rating.toFixed(1)} / 5
        </div>
        <div>
          <span className="font-semibold">Data ultima modifica:</span> {new Date(room.date).toLocaleDateString()}
        </div>
        <div className="col-span-2">
          <span className="font-semibold">Coordinate:</span> {room.lat.toFixed(5)}, {room.lng.toFixed(5)}
        </div>
      </div>
    </div>
  );
}
