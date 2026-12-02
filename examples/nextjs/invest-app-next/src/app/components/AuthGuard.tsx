'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/app/_context/AuthContext';

// Mostra os filhos apenas para usuário logado; senão, vai para /login.
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  return user ? children : <p className="text-center my-12">Carregando...</p>;
}
