import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
 
export default function LoginPage() {

  return (
    <main className="flex bg-[url('/redirect.png')] bg-cover bg-center items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-center justify-center rounded-lg bg-white shadow shadow-xl p-3 md:h-36">
            <Image
                src="/logo.png"
                alt="StudyHub Logo"
                width={128}
                height={128}
            />
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
        <div className='bg-white rounded text-blue-900 p-4 text-md'>
          <div className='flex justify-center'>Don&apos;t have an account?</div>
            <div className='flex justify-center'>
              <Link
              href={`/register`}
              className='hover:underline'
              >
                Sign up
              </Link>
            </div>
        </div>
      </div>
    </main>
  );
}