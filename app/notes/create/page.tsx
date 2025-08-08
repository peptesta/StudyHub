import Form from '@/app/ui/notes/create-form';
import Breadcrumbs from '@/app/ui/notes/breadcrumbs';
import { auth } from '@/auth';
import { getUser } from '@/app/lib/users/userFetch';
 
export default async function Page() {

    const session = await auth();
    const user = await getUser(session!.user!.id!);
    const authorId = user.id;

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Notes', href: '/notes' },
          {
            label: 'Create Note',
            href: '/notes/create',
            active: true,
          },
        ]}
      />
      <Form authorId={authorId}/>

    </main>
  );
}