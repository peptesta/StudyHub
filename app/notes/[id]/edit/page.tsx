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
            label: 'Edit Note',
            href: `/notes/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form note={note}/>
    </main>
  );
}