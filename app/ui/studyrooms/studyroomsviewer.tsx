import { StudyRoomRaw } from "@/app/lib/definitions";
import { StudyRoomCard } from "./studyroomcard";

export default function StudyroomsViewer(props: { studyrooms: StudyRoomRaw[], onSelectRoom: (room: StudyRoomRaw | null) => void, selectedRoom: StudyRoomRaw | null }){

    const { studyrooms, onSelectRoom, selectedRoom } = props;

    return(
        <div>
            <div className="grid w-full grid-cols-1 gap-4 mt-4">
                {studyrooms.map((room) => (
                <div
                    key={room.id} 
                    onClick={() => {
                        if (selectedRoom?.id === room.id) {
                            onSelectRoom(null); // deseleziona se cliccata di nuovo
                        } else {
                            onSelectRoom(room);
                        }
                    }}                    
                    className={`cursor-pointer ${selectedRoom?.id === room.id ? 'bg-red-500 rounded-md p-2' : 'p-4'}`}
                >           
                    <StudyRoomCard room={room}/>
                </div>
                ))}
            </div>
        </div>
        
    );
}