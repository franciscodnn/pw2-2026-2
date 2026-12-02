'use client';

import { SubmitEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/services/supabase';
import { useAuth } from '@/app/_context/AuthContext';

const inputClass =
  'w-full border border-gray-300 rounded-md px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-500';
const labelClass = 'block text-xs font-bold text-gray-500 mb-0.5';

export default function LoginPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Já logado? Vai direto para a dashboard.
  useEffect(() => {
    if (user) router.replace('/');
  }, [user, router]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setSubmitting(true);
    // Equivalente ao POST /auth/v1/token?grant_type=password
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    });
    setSubmitting(false);

    if (error) {
      setError('E-mail ou senha inválidos.');
      return;
    }
    router.replace('/');
  }

  return (
    <div className="container lg:max-w-screen-lg mx-auto">
      <h1 className="text-center text-2xl my-12 font-bold">Investimentos</h1>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm mx-auto bg-white shadow-md rounded-lg p-4 space-y-2"
      >
        <h2 className="text-base font-semibold text-gray-700 text-center">Entrar</h2>

        <label htmlFor="email" className={labelClass}>E-mail</label>
        <input id="email" name="email" type="email" required className={inputClass} />

        <label htmlFor="password" className={labelClass}>Senha</label>
        <input id="password" name="password" type="password" required className={inputClass} />

        {error && <p className="text-xs text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="bg-gray-500 hover:bg-gray-700 disabled:opacity-50 text-white text-sm font-semibold px-3 py-1.5 rounded-full shadow-md transition"
        >
          {submitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
