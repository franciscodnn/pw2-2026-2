import { InvestmentCardModel } from "@/data/data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

console.log(`Supabase URL: ${supabaseUrl}`);
console.log(`Supabase Key: ${supabaseKey}`);

// Os métodos estão implementados com fetch() sem o envio do JWT pelo usuário.

export async function loadAll() {
  let result;

  if(!supabaseKey || !supabaseUrl) return;

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/investments`, {
      method: 'GET',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
      },
    });
    result = await response.json();
  } catch (error) {
    console.error('Error loading investments:', error);
  }
  return result;
}

export async function post(data: Omit<InvestmentCardModel, 'id' | 'date'>) {
  let result: InvestmentCardModel | undefined;

  if(!supabaseKey || !supabaseUrl) return;

  const { id, date, ...cleanData } = data as Partial<InvestmentCardModel>;

  // console.log('data');
  // console.log(cleanData);

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/investments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Prefer': 'return=representation' // sem isso o Supabase devolve corpo vazio
      },
      body: JSON.stringify(cleanData),
    });
    const created = await response.json(); // o Supabase devolve um array
    console.log(created);
    
    result = created[0];
  } catch (error) {
    console.error('Error creating investment:', error);
  }
  return result;
}

async function remove(id: string): Promise<boolean> {
  let result;

  if(!supabaseKey || !supabaseUrl) return false;

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/investments?id=eq.${id}`, {
      method: 'DELETE',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
      },
    });
    // result = await response.json();
  } catch (error) {
    console.error('Error loading investments:', error);
    return false;
  }
  return true;
}