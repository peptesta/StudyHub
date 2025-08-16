import { fecthStudyRoomById, fetchStudyRoomByRaw } from "@/app/lib/studyrooms/fetch";
import { ReviewsStudyRoom } from "@/app/ui/studyrooms/buttons";
import ImageGallery from "@/app/ui/imggallery"
import Link from "next/link";
import FeaturesRow from "@/app/ui/studyrooms/featurerow";
import Image from "next/image";
import JustLeafletMapWrapper from "@/app/ui/justonemapwrapper";
import ReviewViewer from "@/app/ui/studyrooms/reviewviewer";

export default async function Page(props: { params: Promise<{ id: string }> }) {

  //Lavorando sulla barca tolgo questo codice che non c'è internet
  const { id } = await props.params;
  const roomRaw = await fecthStudyRoomById(id);

  if(!roomRaw){
  <div>
      Aula non trovata...
  </div>
  return;
  }

  const room = await fetchStudyRoomByRaw(roomRaw)

  if(!room){
  <div>
    Aula non trovata...
  </div>
  return;
  }

  //Dichiaro una room statica per lavorare quando non ho connessione (non cìè authorId)
  /*
  const room = {
    id: 'c1d2e3f4-5678-90ab-cdef-1234567890ab',
    name: 'Sala Studio A',
    location: 'Piano Terra, Edificio Centrale',
    lat: 40.851774,
    lng: 14.268124,
    img: [
      '/studyrooms/sala-studio-a-1.jpg',
      '/studyrooms/sala-studio-a-2.jpg',
    ],
    rating: 3.5,
    features: {
      "wifi": true,
      "printers": true,
      "tableQuality": 5,
      "chairQuality": 5,
      "outlets": true,
      "quietness": 4,
      "capacity": '10',
      "closeToBars": true,
      "closeToWC": true,
      "AC": true,
      "windows": false,
      "pmr": true,
      "whiteboard": false,
      "vendingmachine": true
    },
    date: '2025-04-01',
  }
    */

  return (
    <div className="w-[80%] mx-auto bg-gray-50 p-6">
      <div className="w-full h-full shadow-lg">

        { /* Titolo e recensioni */ }
        <div className="grid grid-cols-6 gap-28 rounded-t w-full h-full bg-blue-900">
          <div className="col-span-5 p-4">
            <h1 className="font-bold text-4xl">{room.name}</h1>
          </div>
          <div className="col-span-1 p-4">
            <h1><ReviewsStudyRoom studyroomid={room.id} rating={room.rating}/></h1>
          </div>
        </div>

        { /* Immagini */ }
        <div className="w-full relative">
          <ImageGallery images={room.img || []}/>
            <Link
              href={`/studyrooms/${room.id}/edit/addimgs`}
              className="absolute text-lg top-2 right-2 bg-blue-900 hover:bg-blue-700 text-white px-3 py-1 rounded shadow"
            >
              Aggiungi foto
            </Link>
        </div>

        { /* Features */ }
        <div className="w-full">
          <FeaturesRow features={room.features}/>
        </div>

        { /*  Location */ }
        <div className="w-full grid grid-cols-10">
          <div className="col-span-1">
            <Image
              src='/icons/location.png'
              width={64}
              height={64}
              alt='lebron'
            ></Image>
          </div>
          <div className="col-span-9 mt-2">
            <h1 className="font-bold text-xl text-black">{room.location}</h1>
          </div>
        </div>

        { /*  Mappa */ }
        <div className="w-full h-100 border-t-4 border-t-blue-900 border-b-4 border-b-blue-900 p-4">
          <JustLeafletMapWrapper coords={{ lat: room.lat, lng: room.lng }}/>
        </div>

        { /*  Recensioni */ }
        <div className="w-full">
          <ReviewViewer rating={room.rating} reviews={room.reviews || []} id={room.id}/>
        </div>
        
      </div>
      
    </div>
  );
}
