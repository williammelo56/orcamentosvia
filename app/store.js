// app/store.js teste
import { supabase } from '../supabase.js';


// Estrutura padrão dos dados da proposta (flexível)
export function makeProposalPayload({ tipoProjeto, inputs, resultados }) {
return {
tipoProjeto,
inputs,
resultados,
total: resultados?.total ?? 0,
created_at: new Date().toISOString(),
};
}


export function saveLocal(dados) {
localStorage.setItem('dadosProposta', JSON.stringify(dados));
}


export function loadLocal() {
try { return JSON.parse(localStorage.getItem('dadosProposta')) || null; }
catch { return null; }
}


export async function saveProposalSupabase(dados) {
const { data: { user } } = await supabase.auth.getUser();
if (!user) throw new Error('Usuário não autenticado');


const { data, error } = await supabase
.from('propostas')
.insert([{ user_id: user.id, data: dados }])
.select()
.single();


if (error) throw error;
return data;
}


export async function fetchHistory() {
const { data: { user } } = await supabase.auth.getUser();
if (!user) throw new Error('Usuário não autenticado');


const { data, error } = await supabase
.from('propostas')
.select('*')
.eq('user_id', user.id)
.order('created_at', { ascending: false });


if (error) throw error;
return (data || []).map(r => r.data);
}