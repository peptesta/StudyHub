import { Suspense } from 'react';
import { NotesTableSkeleton } from '../ui/skeletons';
import Search from '@/app/ui/search';
import NotesTable from '@/app/ui/notes/notesTable';
import Pagination from '@/app/ui/pagination';
import { CreateNote } from '@/app/ui/notes/buttons';
import { fetchNotesPages } from '@/app/lib/notes/noteFetch'
export default async function Notes(props: {
    searchParams?: Promise<{
        query?: string;
        page?: string;
    }>;
}) {

    const searchParams = await props.searchParams;
    const query = searchParams?.query || '';
    const currentPage = Number(searchParams?.page) || 1;
    const totalPages = await fetchNotesPages(query);

    return (
        <div className='bg-gray-50 min-h-screen'>
            <div className='mx-auto px-4 py-12'>
                <div className='flex w-[30%] px-25 justify-start items-center mb-4'>
                    <Search placeholder="Cerca per titolo, corso o data..." />
                    <div className='ml-32'>
                        <CreateNote />
                    </div>
                </div>
                <Suspense key={query + currentPage} fallback={<NotesTableSkeleton/>}>
                    <NotesTable query={query} currentPage={currentPage} />
                </Suspense>
            </div>
            <div className="mt-5 flex w-full justify-center">
                <Pagination totalPages={totalPages} />
            </div>
        </div>
    );
}