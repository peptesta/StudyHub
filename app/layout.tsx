import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Banner from "@/app/ui/banner";
import { urban } from '@/app/ui/fonts';
import Footer from "@/app/ui/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      <body className={`${urban.className} h-full antialiased bg-gray-50`}>
        <header className="w-full border-t-4 border-t-blue-900 border-b-1 border-b-blue-900 bg-white shadow-md">
          <Banner />
        </header>
        <div className="min-h-full bg-gray-50">
          {children}
        </div>
        <Footer/>
      </body>
    </html>
  );
}
