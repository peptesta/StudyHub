import Search from "../ui/studyrooms/searchstudyroom";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen">
        {/* Searchbar */}
        <div className="absolute top-0 left-0 w-full p-4 z-[97]">
            <Search placeholder="Cerca per città..." />
        </div>

        <div className="w-full overflow-hidden">
            {children}
        </div>
    </div>


  );
}