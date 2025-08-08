import { Suspense } from 'react';
import Image from 'next/image';
import RegisterForm from '../ui/register-form';
 
export default function RegisterPage() {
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
          <RegisterForm />
        </Suspense>
      </div>
    </main>
  );
}