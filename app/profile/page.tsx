import { auth } from '@/auth';
import Image from "next/image";
import { getUser } from '@/app/lib/users/userFetch'
import { signOut } from '@/auth';
import { PowerIcon } from '@heroicons/react/24/outline';

export default async function UserProfile() {

    const session = await auth();
    const user = await getUser(session!.user!.id!)

    return (
        <div className="max-w-md mx-auto p-6 border rounded shadow">
            <div className="flex flex-col items-center gap-4">
            <Image
                src={user!.img || '/user/no_img.png'} 
                alt={`${user!.name} ${user!.surname}`}
                width={120}
                height={120}
                className="rounded-full object-cover"
            />
            <h2 className="text-xl font-bold">
                {user!.name} {user!.surname}
            </h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-sm text-gray-700">
                <strong>Corso:</strong> {user.faculty}
            </p>
            {user.description && (
                <p className="text-sm text-gray-500 italic text-center">{user.description}</p>
            )}
            </div>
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
    );
}