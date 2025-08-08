import Form from '@/app/ui/notes/edit-form';
import Breadcrumbs from '@/app/ui/notes/breadcrumbs';
import { fetchNoteById } from '@/app/lib/notes/noteFetch';

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const note = await fetchNoteById(id);
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Notes', href: '/notes' },
          {
            label: 'Delete Note',
            href: `/notes/${id}/delete`,
            active: true,
          },
        ]}
      />
      <p className='text-4xl text-gray-600'>metti il form di delete in ui/notes/delete-form</p>
      <Form note={note}/>
    </main>
  );
}