import Image from "next/image";
import { fetchLatestNotes } from "./lib/notes/noteFetch";

export default async function Home() {

  return (
    <div className="relative w-full h-screen bg-[url('/redirect.png')] bg-cover bg-center flex items-center justify-center">
      <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-xl p-6 flex items-center max-w-6xl shadow-xl">
        <Image
          width={350}
          height={350}
          src="/img_home.png"
          alt="Logo"
          className="object-contain mr-6"
        />
        <div className="text-2xl text-gray-800">
          <span className="font-semibold text-3xl text-blue-900">La piattaforma pensata per gli studenti universitari!</span>
              <br /><br />
              Qui puoi trovare e condividere 
              <span className="font-medium text-blue-700"> appunti</span>, mettere alla prova le tue conoscenze con 
              <span className="font-medium text-blue-700"> quiz</span>, leggere e scrivere 
              <span className="font-medium text-blue-700"> recensioni su esami e docenti</span>
              , oppure offrire e richiedere 
              <span className="font-medium text-blue-700"> ripetizioni tra studenti</span>.
              <br /><br />
              StudyHub nasce per creare una community collaborativa dove 
              <span className="italic text-blue-800"> imparare è semplice, veloce e accessibile a tutti</span>
              . Che tu voglia migliorare i tuoi voti, aiutare altri studenti o semplicemente organizzare meglio lo studio, sei nel posto giusto.
        </div>
      </div>
    </div>

  );
}
