// app/ui.js teste
<label>Qtd. de módulos
<input id="qtdModulos" type="number" step="1" value="24" />
</label>
<label>Estrutura (R$)
<input id="custoEstrutura" type="number" step="1" value="3800" />
</label>
<label>Elétrica (R$)
<input id="custoEletrica" type="number" step="1" value="1200" />
</label>
<label>Instalação (R$)
<input id="custoInstalacao" type="number" step="1" value="6000" />
</label>
<label>Pilar (R$)
<input id="custoPilar" type="number" step="1" value="0" />
</label>
<label>Sapata (R$)
<input id="custoSapata" type="number" step="1" value="0" />
</label>
<label>ACM (R$)
<input id="custoACM" type="number" step="1" value="0" />
</label>
</div>
<div class="actions">
<button id="btnCalcular" class="btn">💰 Calcular</button>
<button id="btnSalvar" class="btn">💾 Salvar</button>
<button id="btnProposta" class="btn">📄 Abrir Proposta</button>
</div>
</section>


<section id="resultado" class="card hidden"></section>
`;


root.querySelector('#btnCalcular').addEventListener('click', () => {
const inputs = readInputs(root);
const tipoProjeto = root.querySelector('#tipoProjeto').value;
const resultados = calcularOrcamento(tipoProjeto, inputs);


root.querySelector('#resultado').classList.remove('hidden');
root.querySelector('#resultado').innerHTML = `
<h3>Resumo</h3>
<ul class="lines">
<li><span>Equipamentos</span><b>${formatCurrency(resultados.totalEquipamentos)}</b></li>
<li><span>Materiais/Instalação</span><b>${formatCurrency(resultados.totalInstalacao)}</b></li>
<li class="total"><span>Total</span><b>${formatCurrency(resultados.total)}</b></li>
</ul>`;


onCalculate?.({ tipoProjeto, inputs, resultados });
});


root.querySelector('#btnSalvar').addEventListener('click', () => {
const inputs = readInputs(root);
const tipoProjeto = root.querySelector('#tipoProjeto').value;
onSave?.({ tipoProjeto, inputs });
});


root.querySelector('#btnProposta').addEventListener('click', () => onOpenProposal?.());
}


function readInputs(root) {
const val = (id) => Number(root.querySelector(`#${id}`)?.value || 0);
const str = (id) => (root.querySelector(`#${id}`)?.value || '').trim();
return {
clienteNome: str('clienteNome'),
largura: val('largura'),
altura: val('altura'),
valorModulo: val('valorModulo'),
qtdModulos: val('qtdModulos'),
custoEstrutura: val('custoEstrutura'),
custoEletrica: val('custoEletrica'),
custoInstalacao: val('custoInstalacao'),
custoPilar: val('custoPilar'),
custoSapata: val('custoSapata'),
custoACM: val('custoACM'),
};
}