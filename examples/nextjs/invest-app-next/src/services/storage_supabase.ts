import { InvestmentCardModel } from "@/data/data";
import { supabase } from './supabase';

// O cliente cuida da URL /rest/v1 e dos headers apikey/Authorization.
// Como ele é o mesmo usado no login, as requisições já levam o JWT do usuário
// e o RLS do Supabase devolve apenas os registros dele.

export async function loadAll() {
  const { data, error } = await supabase
    .from('investments')
    .select('*');

  if (error) {
    console.error('Error loading investments:', error);
    return;
  }

  return data as InvestmentCardModel[];
}

export async function post(data: Omit<InvestmentCardModel, 'id' | 'date'>) {
  // uid do usuário logado: vincula o investimento ao dono (coluna "uid")
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const { id, date, ...cleanData } = data as Partial<InvestmentCardModel>;

  const { data: created, error } = await supabase
    .from('investments')
    .insert({ ...cleanData, uid: user.id })
    .select() // equivalente ao 'Prefer: return=representation'
    .single(); // retorna o objeto em vez de um array

  if (error) {
    console.error('Error creating investment:', error);
    return;
  }

  return created as InvestmentCardModel;
}

export async function remove(id: number) {
  const { error } = await supabase
    .from('investments')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error removing investment:', error);
    return false;
  }

  return true;
}
