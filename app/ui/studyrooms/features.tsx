import { StudyRoomFeatures } from "@/app/lib/definitions";
import { features } from "process";

export default function Features(props: {features: StudyRoomFeatures}){

    const { features } = props;

    return(
        <div className="bg-gray-100 p-4 rounded-lg">
            <ul className="text-gray-800">
                <p>Wifi: {features.wifi ? 'NO' : 'SI'}</p>
                <p>Stampanti: {features.printers ? 'NO' : 'SI'}</p>
                <p>Prese della corrente: {features.outlets ? 'NO' : 'SI'}</p>
            </ul>
        </div>

    );
}