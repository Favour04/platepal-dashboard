// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import EmailProvider from 'next-auth/providers/email';

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    EmailProvider({
      // Configuration for magic links/email sign-in
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: process.env.EMAIL_SERVER_PORT,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],
  // Add database setup here for production (e.g., Prisma Adapter)
  // adapter: ...,
  pages: {
    signIn: '/auth/signin', // Custom sign-in page for Email/Password flow
  },
  // Custom callbacks for JWT/Session if needed to include phone/address
  // callbacks: { ... }
});

export { handler as GET, handler as POST };