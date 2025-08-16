import { Suspense } from 'react';
import Image from 'next/image';
import RegisterForm from '../ui/register-form';
import Link from 'next/link'; 

export default function RegisterPage() {

  return (
    <main className="flex bg-[url('/redirect.png')] bg-cover bg-center items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[850px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="grid grid-cols-16 h-36 bg-white rounded-lg">
          <div className="col-span-4 flex items-center justify-center">
            <Image
                src="/logo.png"
                alt="StudyHub Logo"
                width={110}
                height={110}
            />
          </div>
          <div className="col-span-12 flex items-center justify-center">
            <h1 className="text-2xl font-semibold text-gray-800">Registrati su StudyHub</h1>
          </div>
        </div>
        <Suspense>
          <RegisterForm />
        </Suspense>
        <div className='bg-white rounded text-blue-900 p-4 text-md'>
          <div className='flex justify-center'>Already have an account?</div>
          <div className='flex justify-center'>
            <Link
            href={`/login`}
            className='hover:underline'
            >
              Sign in
            </Link></div>
        </div>
      </div>
    </main>
  );
}

