import { StudyRoomRaw } from "@/app/lib/definitions";
import Image from "next/image";
import Link from "next/link";
import { ReviewsStudyRoom } from "./buttons";

export function StudyRoomCard({ room }: { room: StudyRoomRaw }) {
  return (
    <div className="bg-white rounded-lg shadow max-h-[300px] min-h-[300px] overflow-hidden flex flex-col relative">
      <div className="flex justify-between items-center p-2 bg-blue-900">
        <span className="font-semibold text-xl">{room.name}</span>
          <ReviewsStudyRoom studyroomid={room.id} rating={room.rating}/>
      </div>

      <Image
        src={room.img?.[0] || "/default-study-room.png"}
        alt={room.name}
        width={300}
        height={300}
        className="w-full h-40 object-cover"
      />

      <div className="bg-blue-900 flex-1 text-md p-1 grid grid-cols-6 items-center">
        <p className="col-span-5 text-lg">{room.location}</p>
        <div className="col-span-1 flex justify-end">
          <Link
            href={`studyrooms/${room.id}/view`}
            className="mt-8 mr-1 underline hover:text-blue-400"
          >
            Vedi
          </Link>
        </div>
      </div>
    </div>
  );
}

