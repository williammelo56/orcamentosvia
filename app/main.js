// app/main.js teste 
import { mountAuthUI, mountFormUI } from './ui.js';
import { signIn, signOut, signUp, getCurrentUser } from './auth.js';
import { makeProposalPayload, saveLocal, saveProposalSupabase } from './store.js';
import { calcularOrcamento } from './calc.js';


async function boot() {
const authRoot = document.getElementById('auth');
const appRoot = document.getElementById('app');


const user = await getCurrentUser();
mountAuthUI(authRoot, {
user,
onSignIn: async (email, password) => {
try { await signIn(email, password); location.reload(); }
catch (e) { alert(e.message); }
},
onSignUp: async (email, password) => {
try { await signUp(email, password); alert('Cadastro realizado. Verifique seu email.'); }
catch (e) { alert(e.message); }
},
onSignOut: async () => { await signOut(); location.reload(); }
});


mountFormUI(appRoot, {
onCalculate: ({ tipoProjeto, inputs, resultados }) => {
// Apenas pré-visualização — salvamento é separado
const dados = makeProposalPayload({ tipoProjeto, inputs, resultados });
saveLocal(dados);
},
onSave: async ({ tipoProjeto, inputs }) => {
try {
const resultados = calcularOrcamento(tipoProjeto, inputs);
const dados = makeProposalPayload({ tipoProjeto, inputs, resultados });
saveLocal(dados);
await saveProposalSupabase(dados);
alert('Proposta salva com sucesso!');
} catch (e) {
alert(e.message);
}
},
onOpenProposal: () => {
window.open('./proposta.html', '_blank');
}
});
}


boot();