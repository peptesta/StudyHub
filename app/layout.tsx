import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Banner from "@/app/ui/banner";
import { urban } from '@/app/ui/fonts';
import Footer from "@/app/ui/footer";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
  title: "StudyHub",
  description: "La piattaforma pensata per gli studenti universitari!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-gray-50">
      <SessionProvider>
        <body className={`${urban.className} h-full antialiased bg-gray-50`}>
          <header className="w-full border-t-4 border-t-blue-900 border-b-1 border-b-blue-900 bg-white shadow-md">
            <Banner />
          </header>
          <div className="min-h-full bg-gray-50">
            {children}
          </div>
          <Footer/>
        </body>
      </SessionProvider>
    </html>
  );
}
