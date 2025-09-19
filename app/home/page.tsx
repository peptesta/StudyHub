import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="backdrop-blur-md p-6 flex items-center max-w-6xl mx-auto justify-center">
        <Image
          width={350}
          height={350}
          src="/img_home.png"
          alt="Logo"
          className="object-contain mr-6"
        />
        <div className="text-2xl text-gray-800">
          <span className="font-semibold text-3xl text-blue-900">
            La piattaforma pensata per gli studenti universitari!
          </span>
        </div>
      </div>


      {/* Funzionalità principali */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Cosa puoi fare su StudyHub</h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <FeatureCard icon="📘" title="Appunti" desc="Condividi o trova appunti per ogni corso." />
          <FeatureCard icon="❓" title="Quiz" desc="Metti alla prova le tue conoscenze." />
          <FeatureCard icon="⭐" title="Recensioni" desc="Leggi e scrivi feedback su esami e docenti." />
          <FeatureCard icon="🤝" title="Ripetizioni" desc="Offri o cerca aiuto tra studenti." />
        </div>
      </section>

      {/* Come funziona */}
      <section className="bg-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Come funziona?</h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <Step number="1" text="Registrati o accedi alla piattaforma" />
          <Step number="2" text="Cerca appunti, quiz o tutor" />
          <Step number="3" text="Condividi o richiedi supporto" />
          <Step number="4" text="Studia in modo più efficace!" />
        </div>
      </section>
    </div>
  );
}

// --- Subcomponenti ---

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function Step({ number, text }: { number: string, text: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold mb-3">
        {number}
      </div>
      <p className="max-w-[200px] text-sm">{text}</p>
    </div>
  );
}
