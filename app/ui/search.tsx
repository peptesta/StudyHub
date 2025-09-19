'use client';
 
import { useState } from 'react';
import { SearchIcon, FilterIcon } from 'lucide-react'; // Adjust the import path as necessary
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export default function Search({ placeholder }: { placeholder: string }) {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const [clicked, setClicked] = useState(false);

    const handleSearch = useDebouncedCallback((term) => {
        console.log(`Searching... ${term}`);

        const params = new URLSearchParams(searchParams);
        params.set('page', '1');
        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 300);

    return (
    <div className="flex flex-col gap-4 items-center">
        <div className="flex items-center gap-2 w-full max-w-xl">
        <div className="relative flex-1">
            <input
            className="peer block w-full min-w-[350px] text-gray-500 rounded-md border border-gray-200 py-[9px] pl-10 text-lg outline-2 placeholder:text-gray-500"
            placeholder={placeholder}
            onChange={(e) => handleSearch(e.target.value)}
            />
            <SearchIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
        </div>
        { /* Ricerca con filtri */ }
        <motion.button
            onClick={() => setClicked(!clicked)}
            className="px-4 py-2 text-gray-600"
            animate={{ x: clicked ? 330 : 0 }} // si sposta di 300px a destra
            transition={{ type: 'spring', stiffness: 80 }}
            >
            <FilterIcon className="relative h-[22px] w-[22x] text-gray-500 peer-focus:text-gray-900" />
        </motion.button>

        { clicked && (
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4"
            >
            {[...Array(3)].map((_, i) => (
              <motion.input
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.1 * i }}
                className="rounded border border-gray-300 px-2 py-1 w-20 h-10 text-sm"
                placeholder={`Filtro ${i + 1}`}
              />
            ))}
            </motion.div>
        )}
        </div>
    </div>
    );
}