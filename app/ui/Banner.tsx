'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-4 py-3 shadow-md bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image src="/logo.png" alt="Logo" width={40} height={40} />
        <span className="text-xl font-bold">StudyHub</span>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-18">
        <Link href="/home" className="text-sm font-medium hover:text-blue-600">Home</Link>
        <Link href="/notes" className="text-sm font-medium hover:text-blue-600">Notes</Link>
        <Link href="/quizzes" className="text-sm font-medium hover:text-blue-600">Quizzes</Link>
        <Link href="/tutoring" className="text-sm font-medium hover:text-blue-600">Tutoring</Link>

        {/* Profilo */}
        <Link href="/profile" className="flex items-center gap-6 hover:text-blue-600">
          <Image
            src="/users/default.png"
            alt="Profile"
            width={32}
            height={32}
            className="rounded-full"
          />
          <span className="text-sm font-medium hidden sm:inline">Profilo</span>
        </Link>
      </div>
    </nav>
  );
}
