'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useState } from 'react';
import { label } from 'framer-motion/client';

export default function Banner() {

  const [ userString, setUserString ] = useState<string>("/user/no_img.png");

  const links = [
  { href: '/home', label: 'Home' },
  { href: '/notes', label: 'Notes' },
  { href: '/map', label: 'Map' },
  { href: '/quizzes', label: 'Quizzes' },
  { href: '/tutoring', label: 'Tutoring' },
  ];

  const pathname = usePathname();

  return (
    <div className="md:px-2 bg-white flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center">
        <Image
          src="/logo.png" 
          alt="StudyHub Logo"
          width={40}
          height={40}
        />
        <span className="ml-2 text-2xl font-semibold text-gray-800">StudyHub</span>
      </div>

      {/* Navigation */}
      <div className="md:flex items-center h-[60px]">
        {links.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              className={clsx(
                            "w-full h-full text-xl text-gray-700 hover:text-white px-4 flex justify-center items-center hover:bg-blue-900 hover:shadow-xl transition",
                            {
                              'text-white bg-blue-900 shadow-xl' : pathname === link.href,
                            },
                          )}
              > 
              {link.label}
            </Link>
        ))}

        {/* Profile */}
        <Link href="/profile" className="flex justify-center items-center w-full">
          <Image
            src={userString}
            alt="Profile"
            width={48}
            height={48}
            className="rounded-full"
          />
        </Link>
      </div>

      {/* Mobile menu placeholder */}
      <div className="md:hidden">
        {/* Puoi aggiungere qui un menu hamburger se vuoi */}
      </div>
    </div>
  );
}
