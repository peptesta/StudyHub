import Link from "next/link";

export default function Trecolonne() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="grid grid-cols-6 h-screen">
        <aside className="col-span-1 p-4">
          <div className="justify-center flex h-full">
            <h1 className="text-blue-900">Colonna sinistra</h1>
          </div>
        </aside>

        <main className="col-span-4 p-4">
          <div className="justify-center flex h-full">
            <h1 className="text-blue-900">Colonna centrale</h1>
          </div>
        </main>

        <aside className="col-span-1 p-4">
          <div className="justify-center flex h-full">
            <h1 className="text-blue-900">Colonna destra</h1>
          </div>
        </aside>
      </div>

    </div>
  );
}
