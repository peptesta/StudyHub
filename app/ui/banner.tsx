'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useState } from 'react';

export default function Banner() {
  const [userString, setUserString] = useState<string>("/user/no_img.png");
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/home', label: 'Home' },
    { href: '/notes', label: 'Notes' },
    { href: '/map', label: 'Map' },
    { href: '/quizzes', label: 'Quizzes' },
    { href: '/tutoring', label: 'Tutoring' },
  ];

  const pathname = usePathname();

  return (
    <div className="md:px-2 bg-white flex items-center justify-between relative">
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

      {/* Navigation (desktop) */}
      <div className="hidden md:flex items-center h-[60px]">
        {links.map((link) => (
          <Link
            href={link.href}
            key={link.label}
            className={clsx(
              "w-full h-full text-xl text-gray-700 hover:text-white px-4 flex justify-center items-center hover:bg-blue-900 hover:shadow-xl transition",
              {
                'text-white bg-blue-900 shadow-xl': pathname === link.href,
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

      {/* Mobile menu button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md text-gray-700 hover:bg-gray-200 focus:outline-none"
        >
          {/* Icona hamburger / X */}
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu (dropdown) */}
      {isOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-white shadow-md flex flex-col items-start md:hidden z-50">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              className={clsx(
                "w-full px-4 py-3 text-lg text-gray-700 hover:text-white hover:bg-blue-900 transition",
                {
                  'text-white bg-blue-900': pathname === link.href,
                },
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* Profile mobile */}
          <Link
            href="/profile"
            className="w-full px-4 py-3 flex items-center gap-2 hover:bg-gray-100 transition"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src={userString}
              alt="Profile"
              width={36}
              height={36}
              className="rounded-full"
            />
            <span className="text-gray-700">Profilo</span>
          </Link>
        </div>
      )}
    </div>
  );
}
