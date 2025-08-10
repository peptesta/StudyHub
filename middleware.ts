import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    '/notes/create',
    '/notes/(.*)/edit',
    '/notes/(.*)/delete',
    '/profile',
    '/login',
    '/register',
    '/studyrooms/create',
  ],
};
