import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl }}) {
      const isLoggedIn = !!auth?.user;
      const isOnRegister = nextUrl.pathname.startsWith('/register');

      console.log('isOnRegister:', isOnRegister);
      console.log('isLogged: ', isLoggedIn)
      console.log('------')
      if(isOnRegister) {
        if(isLoggedIn){
          return Response.redirect(new URL('/home', nextUrl));
        }
        return true;
      }
      return isLoggedIn;

    },
  },
  providers: [], // aggiungerai i provider in seguito
} satisfies NextAuthConfig;
