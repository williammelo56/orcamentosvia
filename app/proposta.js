// app/proposta.js teste
import { loadLocal } from './store.js';
import { formatCurrency } from './calc.js';


document.addEventListener('DOMContentLoaded', () => {
const dados = loadLocal();
if (!dados) return;


const el = (id) => document.getElementById(id);
el('cliente-nome').textContent = dados.inputs?.clienteNome || '-';
el('objeto-proposta').textContent = `Projeto ${dados.tipoProjeto}`;


el('valor-equipamentos').textContent = formatCurrency(dados.resultados?.totalEquipamentos || 0);
el('valor-instalacao').textContent = formatCurrency(dados.resultados?.totalInstalacao || 0);
el('valor-total').textContent = formatCurrency(dados.total || 0);
});