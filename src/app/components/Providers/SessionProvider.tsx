'use client';

import { SessionProvider } from 'next-auth/react';
import React from 'react';

type Props = {
  children: React.ReactNode;
};

/**
 * Wraps the app to provide the NextAuth session context.
 */
export default function AuthProvider({ children }: Props) {
  return <SessionProvider>{children}</SessionProvider>;
}