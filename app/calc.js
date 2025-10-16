// app/calc.js teste
export function formatCurrency(v) {
return (v ?? 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}


export function arredonda100(v) {
return Math.round((v ?? 0) / 100) * 100;
}


// Cálculo base — substitua/expanda com as regras atuais por tipo de projeto
export function calcularOrcamento(tipoProjeto, inputs) {
const {
largura = 0, altura = 0, valorModulo = 0, qtdModulos = 0,
custoEstrutura = 0, custoEletrica = 0, custoInstalacao = 0,
custoPilar = 0, custoSapata = 0, custoACM = 0,
} = inputs;


// Exemplo: custo de equipamentos pode vir de qtdModulos * valorModulo
const totalEquipamentos = (qtdModulos || Math.ceil(largura * altura)) * valorModulo;
const totalInstalacao = (custoEstrutura + custoEletrica + custoInstalacao + custoPilar + custoSapata + custoACM);
const total = arredonda100(totalEquipamentos + totalInstalacao);


return {
totalEquipamentos,
totalInstalacao,
total,
};
}