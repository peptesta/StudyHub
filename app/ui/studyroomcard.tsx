import { StudyRoomRaw } from "@/app/lib/definitions";
import Image from "next/image";

export function StudyRoomCard({ room }: { room: StudyRoomRaw }) {
  return (
    <div
        className="bg-white rounded-lg min-h-[250px] shadow max-h-[150px] overflow-hidden"
    >
        <div className="font-semibold text-xl p-2 mb-2 bg-blue-900">{room.name}</div>
        <Image
            src={room.img?.[0] || '/default-room-image.jpg'}
            alt={room.name}
            width={300}
            height={200}
            className="w-full h-32 object-cover"
        />
        <p className="text-sm p-2 text-gray-600">{room.description}</p>
    </div>    
  );
}