import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  trustHost: true,
  callbacks: {
    authorized({ auth, request: { nextUrl }}) {
      const isLoggedIn = !!auth?.user;
      const isOnRegister = nextUrl.pathname.startsWith('/register');

      if(isOnRegister) {
        if(isLoggedIn){
          return Response.redirect(new URL('/home', nextUrl));
        }
        return true;
      }
      return isLoggedIn;

    },
  },
  providers: [],
  session: {
    maxAge: 30 * 60
  }
} satisfies NextAuthConfig;
