import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user; // blocca se non c'è utente
    },
  },
  providers: [], // aggiungerai i provider in seguito
} satisfies NextAuthConfig;
