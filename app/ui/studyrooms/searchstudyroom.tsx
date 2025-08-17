'use client';
 
import { SearchIcon } from 'lucide-react'; // Adjust the import path as necessary
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export default function Search({ placeholder }: { placeholder: string }) {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((term) => {
        console.log(`Searching... ${term}`);

        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 500);

    return (
    <div className="flex gap-4">
        <div className="flex items-center max-w-[20%]">
        <div className="relative flex-1">
            <input
            className="peer bg-white block w-full min-w-[350px] text-gray-500 rounded-md border border-gray-200 py-[9px] pl-10 text-lg outline-2 placeholder:text-gray-500"
            placeholder={placeholder}
            onChange={(e) => handleSearch(e.target.value)}
            />
            <SearchIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
        </div>
        </div>
    </div>
    );
}