import { createClient } from '@supabase/supabase-js';

// Cliente único da aplicação: após o login ele guarda o JWT e o envia
// em todas as requisições (como em public/requestes_auth.http).
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
