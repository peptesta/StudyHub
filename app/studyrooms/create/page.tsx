import StudyroomForm from '@/app/ui/studyrooms/create-form';
import Breadcrumbs from '@/app/ui/breadcrumbs';
import { auth } from '@/auth';
import { getUser } from '@/app/lib/users/userFetch';
import { Suspense } from 'react';
 
export default async function Page() {

    const session = await auth();
    const user = await getUser(session!.user!.id!);
    const authorId = user.id;

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Map', href: '/studyroom' },
          {
            label: 'Create Studyroom',
            href: '/studyroom/create',
            active: true,
          },
        ]}
      />
      <Suspense>
        <StudyroomForm authorId={authorId}/>
      </Suspense>
    </main>
  );
}