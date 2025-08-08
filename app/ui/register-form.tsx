'use client';

import { urban } from '@/app/ui/fonts';
import {
  UserIcon,
  EnvelopeIcon,
  LockClosedIcon,
  PhotoIcon,
  PencilIcon,
  AcademicCapIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { useActionState } from 'react';
import { register } from '../lib/auth-action';
import clsx from 'clsx';

export default function RegisterForm() {
    const [errorMessage, formAction, isPending] = useActionState<string | undefined, FormData>(
    register,
    undefined
    );

  return (
    <form action={formAction} className="space-y-3" encType="multipart/form-data">
      
    </form>
  );
}
