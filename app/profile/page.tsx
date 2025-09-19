import { auth } from '@/auth';
import Image from "next/image";
import { getUserFull } from '@/app/lib/users/userFetch'
import { signOut } from '@/auth';
import { PowerIcon } from '@heroicons/react/24/outline';
import { BookOpen } from "lucide-react";

export default async function UserProfile() {

    const session = await auth();
    const user = await getUserFull(session!.user!.id!)

    return (
      <div className="max-w-md mx-auto p-6 border rounded shadow">
        <div className="flex flex-col items-center gap-4">
        {/* HEADER */}
          <div className="flex flex-col items-center text-center p-6 bg-gray-100">
            {/* Avatar */}
            <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden mb-4">
              {user.img ? (
                <Image src={user.img || 'user/no_img.png'} width={128} height={128} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl border-4 font-semibold text-black">
                  {user.name.charAt(0)}
                  {user.surname.charAt(0)}
                </span>
              )}
            </div>

            <h2 className="text-2xl font-bold text-black">{user.name} {user.surname}</h2>
            <p className="text-gray-600 text-sm">{user.bio || "Nessuna bio disponibile"}</p>
          </div>

          {/* BODY */}
          <div className="p-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-medium">Email: </span>
              <span id='email' className="text-gray-800">{` ${user.email}`}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-medium">Università:</span>
              <span className="text-gray-800">{user.university}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-medium">Facoltà:</span>
              <span className="text-gray-800">{user.faculty}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-medium">Iscritto dal:</span>
              <span className="text-gray-800">{new Date(user.joinedAt).toLocaleDateString()}</span>
            </div>

            {user.courses && user.courses.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-blue-500" /> Corsi
                </h3>
                <ul className="grid grid-cols-2 gap-2">
                  {user.courses.map((course, index) => (
                    <li key={index} className="bg-gray-100 p-2 rounded-lg text-center text-gray-700 text-sm">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <form
              action={async () => {
                'use server';
                await signOut({ redirectTo: '/' });
              }}
            >
              <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
                <PowerIcon className="w-6" />
                <div className="hidden md:block">Sign Out</div>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
}