'use client';

import { useAuth } from '@/app/_context/AuthContext';

// Nome do usuário logado: parte do e-mail antes do "@"
export function UserName() {
  const { user } = useAuth();
  return <span className="text-sm text-gray-500">{user?.email?.split('@')[0]}</span>;
}
