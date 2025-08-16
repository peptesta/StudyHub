import { StudyRoomFeatures } from "@/app/lib/definitions";

export default function Features(props: {features: StudyRoomFeatures}){

    const { features } = props;

    return(
        <div className="bg-gray-100 p-4 rounded-lg">
            <ul className="text-gray-800">
                <p>Wifi: {features.wifi ? 'SI' : 'NO'}</p>
                <p>Stampanti: {features.printers ? 'SI' : 'NO'}</p>
                <p>Prese della corrente: {features.outlets ? 'SI' : 'NO'}</p>
            </ul>
        </div>

    );
}