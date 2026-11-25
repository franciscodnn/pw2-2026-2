import { createClient } from '@supabase/supabase-js';
import { InvestmentCardModel } from "@/data/data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

// O cliente cuida da URL /rest/v1 e dos headers apikey/Authorization
const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export async function loadAll() {
  if (!supabase) return;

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
  if (!supabase) return;

  const { id, date, ...cleanData } = data as Partial<InvestmentCardModel>;

  const { data: created, error } = await supabase
    .from('investments')
    .insert(cleanData)
    .select() // equivalente ao 'Prefer: return=representation'
    .single(); // retorna o objeto em vez de um array

  if (error) {
    console.error('Error creating investment:', error);
    return;
  }

  return created as InvestmentCardModel;
}

export async function remove(id: number) {
  if (!supabase) return false;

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
